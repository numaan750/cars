import "../globals.css";
import Navbar from "@/mutual-components/Navbar";
import Footer from "@/mutual-components/Footer";
import kanitFont from "@/lib/kanitFont";

export const metadata = {
  title: {
    default: "Carix | AI Car Builder & Modifier",
    template: "%s | Carix",
  },
  description:
    "Design, customize, and visualize your dream car with AI-powered tools from Carix.",
  applicationName: "Carix",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#000000",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${kanitFont.variable} h-full antialiased`}>
      <body className="flex min-h-full min-w-0 flex-col">
        <Navbar locale="en" />
        {children}
        <Footer locale="en" />
      </body>
    </html>
  );
}
