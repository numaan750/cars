import { createHmac, timingSafeEqual } from "node:crypto";
import { revalidatePath, revalidateTag } from "next/cache";
import { BLOG_POSTS_CACHE_TAG } from "@/lib/blogs";

const maxWebhookBytes = 2_000_000;
const slugPattern = /^[a-z0-9][a-z0-9_-]{0,199}$/i;

function constantTimeMatch(receivedValue, expectedValue) {
  const received = Buffer.from(receivedValue);
  const expected = Buffer.from(expectedValue);
  return (
    received.length === expected.length &&
    timingSafeEqual(received, expected)
  );
}

function hasValidBearerToken(request, expectedToken) {
  const authorization = request.headers.get("authorization") ?? "";
  const match = authorization.match(/^Bearer\s+(.+)$/i);
  return match ? constantTimeMatch(match[1], expectedToken) : false;
}

function hasValidSignature(rawBody, signature, secret) {
  if (!/^[a-f0-9]{64}$/i.test(signature)) {
    return false;
  }
  const received = Buffer.from(signature, "hex");
  const expected = createHmac("sha256", secret).update(rawBody).digest();
  return (
    received.length === expected.length &&
    timingSafeEqual(received, expected)
  );
}

function normalizedOrigin(value) {
  try {
    const url = new URL(value);
    if (
      url.protocol !== "https:" ||
      url.username ||
      url.password ||
      url.origin === "null"
    ) {
      return null;
    }
    return url.origin;
  } catch {
    return null;
  }
}

async function readLimitedBody(request) {
  if (!request.body) {
    return "";
  }
  const reader = request.body.getReader();
  const chunks = [];
  let totalBytes = 0;

  while (true) {
    const { done, value } = await reader.read();
    if (done) {
      break;
    }
    totalBytes += value.byteLength;
    if (totalBytes > maxWebhookBytes) {
      await reader.cancel();
      return null;
    }
    chunks.push(value);
  }

  const body = new Uint8Array(totalBytes);
  let offset = 0;
  for (const chunk of chunks) {
    body.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return new TextDecoder().decode(body);
}

export async function POST(request) {
  const secret = process.env.RANKONPILOT_WEBHOOK_SECRET;
  const bearerToken = process.env.RANKONPILOT_WEBHOOK_BEARER_TOKEN;
  const websiteUrl = process.env.RANKONPILOT_WEBSITE_URL;
  const webhookUrl = process.env.RANKONPILOT_WEBHOOK_URL;

  if (!secret || !bearerToken || !websiteUrl || !webhookUrl) {
    console.error("RankOnPilot webhook authentication is not configured.");
    return Response.json(
      { error: "Webhook is not configured." },
      { status: 500 },
    );
  }
  const webhookOrigin = normalizedOrigin(webhookUrl);
  if (!webhookOrigin) {
    console.error("RankOnPilot webhook destination is not configured correctly.");
    return Response.json(
      { error: "Webhook is not configured." },
      { status: 500 },
    );
  }

  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > maxWebhookBytes) {
    return Response.json({ error: "Payload is too large." }, { status: 413 });
  }

  const rawBody = await readLimitedBody(request);
  if (rawBody === null) {
    return Response.json({ error: "Payload is too large." }, { status: 413 });
  }
  if (!hasValidBearerToken(request, bearerToken)) {
    return Response.json({ error: "Unauthorized." }, { status: 401 });
  }

  const signature = request.headers.get("x-rankonpilot-signature") ?? "";
  if (!hasValidSignature(rawBody, signature, secret)) {
    return Response.json({ error: "Invalid signature." }, { status: 401 });
  }

  let payload;
  try {
    payload = JSON.parse(rawBody);
  } catch {
    return Response.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const article = payload?.article;
  const slug = article?.slug;
  if (
    payload?.event !== "article.publish" ||
    !["published", "draft"].includes(payload?.status) ||
    typeof slug !== "string" ||
    !slugPattern.test(slug)
  ) {
    return Response.json({ error: "Invalid article event." }, { status: 400 });
  }

  const configuredOrigin = normalizedOrigin(websiteUrl);
  if (
    !configuredOrigin ||
    normalizedOrigin(payload?.website?.url) !== configuredOrigin
  ) {
    return Response.json({ error: "Website does not match." }, { status: 403 });
  }

  revalidateTag(BLOG_POSTS_CACHE_TAG, { expire: 0 });
  revalidatePath("/blog");
  revalidatePath(`/blog/${slug}`);

  const externalUrl = new URL(
    `/blog/${encodeURIComponent(slug)}`,
    webhookOrigin,
  ).toString();
  return Response.json({ ok: true, externalUrl });
}
