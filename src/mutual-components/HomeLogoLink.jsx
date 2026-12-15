"use client";

import Link from "next/link";

function normalizePath(path) {
  return path.replace(/\/+$/, "") || "/";
}

export default function HomeLogoLink({
  href,
  className,
  onClick,
  children,
}) {
  function handleClick(event) {
    onClick?.(event);

    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    if (normalizePath(window.location.pathname) !== normalizePath(href)) {
      return;
    }

    event.preventDefault();
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)")
      .matches
      ? "auto"
      : "smooth";
    window.scrollTo({ top: 0, behavior });
  }

  return (
    <Link href={href} onClick={handleClick} className={className}>
      {children}
    </Link>
  );
}
