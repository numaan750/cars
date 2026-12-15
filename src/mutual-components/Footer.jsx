import Link from "next/link";
import Image from "next/image";
import {
  FaApple,
  FaHeart,
  FaLinkedinIn,
  FaFacebookF,
  FaInstagram,
  FaYoutube,
} from "react-icons/fa";

const footerLinks = [
  { label: "Home", href: "/" },
  { label: "Blogs", href: "/blog" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
  { label: "Contact Us", href: "/contact" },
];

const socialLinks = [
  { label: "LinkedIn", href: "#", Icon: FaLinkedinIn },
  { label: "Facebook", href: "#", Icon: FaFacebookF },
  { label: "Instagram", href: "#", Icon: FaInstagram },
  { label: "YouTube", href: "#", Icon: FaYoutube },
];

export default function Footer() {
  return (
    <footer className="bg-black pb-8 pt-16 sm:pb-10 sm:pt-18 lg:pt-26">
      <div className="mycontainer">
        {/* CTA card */}
        <div className="rounded-[70px] bg-[#36090F] px-5 py-8 text-center sm:px-10 sm:py-12 lg:px-16 lg:py-16">
          <h2 className="text-2xl font-bold text-white sm:text-3xl lg:text-5xl">
            Start Building Your Dream Car With AI
          </h2>
          <p className="mx-auto mt-3 max-w-[830px] text-sm leading-relaxed text-white sm:mt-4 sm:text-base lg:mt-5 lg:text-xl lg:leading-9">
            Download Carix – AI Car Builder &amp; Modifier and instantly design,
            customize, and transform your vehicles with AI.
          </p>

          <Link
            href="https://apps.apple.com/pk/app/car-modification-carix/id6754066173"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Download Carix app"
            className="mt-6 inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-[#FFFFFF4D] px-5 py-[11px] text-sm font-semibold text-white transition-colors hover:bg-white/40 sm:mt-8 lg:mt-10 lg:px-[30px] lg:py-3.5 lg:text-[15px]"
          >
            <FaApple className="text-lg lg:text-xl" />
            Get The App
          </Link>
        </div>

        {/* Logo */}
        <div className="mt-10 flex flex-col items-center sm:mt-12 lg:mt-16">
          <Link href="/" className="flex flex-col items-center gap-3">
            <Image
              src="/carix.png"
              alt="Carix logo"
              width={64}
              height={64}
              className="h-12 w-12 rounded-xl object-cover sm:h-14 sm:w-14 lg:h-16 lg:w-16"
            />
            <span className="text-xl font-bold text-white sm:text-2xl">
              Carix
            </span>
          </Link>

          {/* Links */}
          <nav className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 sm:mt-8 sm:gap-x-10">
            {footerLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-sm font-semibold text-white transition-opacity hover:opacity-75 sm:text-base"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Copyright */}
          <p className="mt-6 max-w-xs text-center text-xs leading-relaxed text-white/70 sm:mt-8 sm:text-sm">
            © 2026 Carix. Built with{" "}
            <FaHeart className="inline align-[-1px] text-[#FF0A45]" /> by
            Devsrank Pvt. Ltd. All rights reserved
          </p>

          {/* Social icons */}
          {/* <div className="mt-5 flex items-center gap-4 sm:mt-6 sm:gap-5">
            {socialLinks.map(({ label, href, Icon }) => (
              <Link
                key={label}
                href={href}
                aria-label={label}
                className="text-lg text-white transition-opacity hover:opacity-75 sm:text-xl"
              >
                <Icon />
              </Link>
            ))}
          </div> */}
        </div>
      </div>
    </footer>
  );
}
