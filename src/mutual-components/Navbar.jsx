"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { HiMenu, HiX } from "react-icons/hi";
import { FaApple } from "react-icons/fa";
import {
  getHomeHref,
  getShellTranslations,
} from "@/content/siteShellTranslations";
import { getAppStoreUrl } from "@/lib/markets";
import HomeLogoLink from "./HomeLogoLink";

export default function Navbar({ locale = "en" }) {
  const [isOpen, setIsOpen] = useState(false);
  const copy = getShellTranslations(locale);
  const homeHref = getHomeHref(locale);
  const appStoreUrl = getAppStoreUrl(locale);
  const navLinks = [
    { label: copy.nav.home, href: homeHref },
    { label: copy.nav.blog, href: "/blog" },
    { label: copy.nav.about, href: "/about" },
    { label: copy.nav.contact, href: "/contact" },
  ];

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  return (
    <header
      lang={copy.languageTag}
      className="absolute left-0 top-0 z-50 w-full bg-transparent"
    >
      <div className="mycontainer flex items-center gap-2 py-3.5 min-[480px]:grid min-[480px]:grid-cols-[1fr_auto_1fr] lg:py-5">
        <button
          onClick={toggleMenu}
          aria-label={copy.menuToggle}
          aria-expanded={isOpen}
          className="flex items-center justify-self-start p-1 text-white lg:hidden"
        >
          {isOpen ? <HiX size={28} /> : <HiMenu size={28} />}
        </button>

        <HomeLogoLink
          href={homeHref}
          onClick={closeMenu}
          className="flex items-center gap-2 text-white min-[480px]:justify-self-center min-[480px]:gap-2.5 lg:justify-self-start"
        >
          <Image
            src="/carix.png"
            alt={copy.logoAlt}
            width={52}
            height={52}
            loading="eager"
            sizes="(max-width: 479px) 34px, (max-width: 1023px) 40px, 52px"
            className="h-[34px] w-[34px] rounded-[10px] object-cover min-[480px]:h-10 min-[480px]:w-10 lg:h-[52px] lg:w-[52px]"
          />
          <span className="text-[17px] font-bold min-[480px]:text-xl lg:text-[22px]">
            Carix
          </span>
        </HomeLogoLink>

        <nav className="hidden items-center justify-center gap-12 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-base font-semibold text-white transition-opacity hover:opacity-75"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <Link
          href={appStoreUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={copy.downloadLabel}
          className="ml-auto flex items-center gap-2 whitespace-nowrap rounded-full bg-[#FFFFFF4D] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/40 min-[480px]:px-5 min-[480px]:py-[11px] min-[480px]:text-sm lg:px-[30px] lg:py-3.5 lg:text-[15px]"
        >
          <FaApple className="text-base min-[480px]:text-lg lg:text-xl" />
          {copy.appCta}
        </Link>
      </div>
      {isOpen && (
        <nav className="mx-3.5 flex flex-col gap-1 rounded-2xl bg-black/55 p-3 backdrop-blur-[10px] min-[480px]:mx-5 lg:hidden">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={closeMenu}
              className="rounded-[10px] px-3.5 py-3 text-base font-semibold text-white hover:bg-white/15"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
