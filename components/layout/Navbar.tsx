"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteAssets } from "@/data/siteContent";

const navLinks = [
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: siteAssets.resume, label: "Resume", external: true },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="nav-frame">
      <div className="site-shell nav-inner">
        <Link href="/landing" aria-label="Vyomesh Iyengar home">
          <Image
            src={siteAssets.logo}
            alt="Vyomesh Iyengar logo"
            width={42}
            height={42}
            priority
          />
        </Link>

        <nav className="nav-links" aria-label="Primary navigation">
          {navLinks.map((link) =>
            link.external ? (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="nav-link"
              >
                {link.label}
              </a>
            ) : (
              <Link
                key={link.label}
                href={link.href}
                className="nav-link"
                aria-current={pathname === link.href ? "page" : undefined}
              >
                {link.label}
              </Link>
            )
          )}
        </nav>
      </div>
    </header>
  );
}
