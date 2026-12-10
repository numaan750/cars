import { createHmac, randomBytes } from "crypto";
import { NextResponse } from "next/server";

function createSignature(payload) {
  const secret = process.env.EMAIL_APP_PASSWORD;
  if (!secret) throw new Error("EMAIL_APP_PASSWORD is not configured.");
  return createHmac("sha256", secret).update(payload).digest("base64url");
}

function createCaptchaCode() {
  const characters =
    "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789";
  const random = randomBytes(6);
  return Array.from(
    random,
    (byte) => characters[byte % characters.length],
  ).join("");
}

export async function GET() {
  try {
    const code = createCaptchaCode();
    const nonce = randomBytes(12).toString("hex");
    const payload = Buffer.from(
      JSON.stringify({ code, nonce, exp: Date.now() + 10 * 60 * 1000 }),
    ).toString("base64url");
    const challengeId = `${payload}.${createSignature(payload)}`;

    const letters = code
      .split("")
      .map((letter, index) => {
        const x = 18 + index * 34;
        const y = 32 + (index % 2) * 6;
        const color = index % 2 === 0 ? "#FF003C" : "#FFFFFF";
        return `<text x="${x}" y="${y}" fill="${color}" font-family="Arial, sans-serif" font-size="24" font-weight="700" transform="rotate(${index % 2 ? 8 : -8} ${x} ${y})">${letter}</text>`;
      })
      .join("");

    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="220" height="52" viewBox="0 0 220 52"><rect width="220" height="52" rx="10" fill="#3C0811"/><path d="M6 42L38 10M52 44L82 8M96 42L126 12M140 44L174 14M184 42L214 14" stroke="#FF003C" stroke-width="2" opacity=".7"/>${letters}<path d="M8 27C48 16 132 38 212 21" fill="none" stroke="#FFFFFF" stroke-width="2" opacity=".5"/></svg>`;

    return NextResponse.json({
      challengeId,
      image: `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`,
    });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
