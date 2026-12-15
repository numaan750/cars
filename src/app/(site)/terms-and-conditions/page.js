import LegalPage from "@/components/LegalPage";
import { termsAndConditions } from "@/content/termsAndConditions";

export const metadata = {
  title: "Terms & Conditions",
  description: "Review the terms that govern your use of Carix.",
};

export default function TermsAndConditionsPage() {
  return <LegalPage data={termsAndConditions} />;
}
