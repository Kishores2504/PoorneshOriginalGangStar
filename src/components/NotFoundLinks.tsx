"use client";

import Link from "next/link";

const links = [
  { href: "/portfolio",    label: "View Portfolio", color: "var(--spectrum-1)" },
  { href: "/about",        label: "About Me",       color: "var(--spectrum-2)" },
  { href: "/blog",         label: "Read Blog",      color: "var(--spectrum-3)" },
  { href: "/testimonials", label: "Testimonials",   color: "var(--spectrum-5)" },
];

export default function NotFoundLinks() {
  return (
    <div
      style={{
        display: "flex",
        gap: "2rem",
        justifyContent: "center",
        flexWrap: "wrap",
      }}
    >
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "13px",
            color: "var(--text-muted)",
            transition: "color 0.3s",
          }}
          onMouseEnter={(e) =>
            ((e.currentTarget as HTMLAnchorElement).style.color = link.color)
          }
          onMouseLeave={(e) =>
            ((e.currentTarget as HTMLAnchorElement).style.color = "var(--text-muted)")
          }
        >
          → {link.label}
        </Link>
      ))}
    </div>
  );
}
