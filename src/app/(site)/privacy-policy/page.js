import LegalPage from "@/components/LegalPage";
import { privacyPolicy } from "@/content/privacyPolicy";

export const metadata = {
  title: "Privacy Policy",
  description: "Learn how Carix collects, uses, and protects your information.",
};

export default function PrivacyPolicyPage() {
  return <LegalPage data={privacyPolicy} />;
}
