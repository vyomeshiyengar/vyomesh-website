"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteAssets } from "@/data/siteContent";
import styles from "./Navbar.module.css";

const navLinks = [
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: siteAssets.resume, label: "Resume", external: true },
];

export default function Navbar() {
  const pathname = usePathname();
  const isWorkActive = pathname === "/work";
  const isAboutActive = pathname.startsWith("/about");

  return (
    <header className={styles.wrap}>
      <div className={styles.shell}>
        <div className={styles.bar}>
          <Link href="/landing" aria-label="Vyomesh Iyengar home" className={styles.badge}>
            <div>
              <Image
                src={siteAssets.heroIllustration}
                alt="Illustrated portrait of Vyomesh Iyengar"
                width={92}
                height={126}
                className={styles.badgeArt}
                priority
              />
            </div>
          </Link>

          <nav className={styles.links} aria-label="Primary navigation">
            {navLinks.map((link) =>
              link.external ? (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.link}
                >
                  {link.label.toLowerCase()}
                </a>
              ) : (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`${styles.link} ${
                    (link.href === "/work" && isWorkActive) ||
                    (link.href === "/about" && isAboutActive)
                      ? styles.active
                      : ""
                  }`}
                  aria-current={
                    (link.href === "/work" && isWorkActive) ||
                    (link.href === "/about" && isAboutActive)
                      ? "page"
                      : undefined
                  }
                >
                  {link.label.toLowerCase()}
                </Link>
              )
            )}
          </nav>
        </div>
      </div>
    </header>
  );
}
