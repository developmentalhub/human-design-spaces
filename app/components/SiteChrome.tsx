"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import styles from "./SiteChrome.module.css";

const sectors = [
  { label: "Hospitality & Tourism", href: "/hospitality" },
  { label: "Healthcare & Rehabilitation", href: "/healthcare" },
  { label: "Aged Care & Retirement Living", href: "/aged-care" },
  { label: "Early Childhood & Education", href: "/education" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const sectorMenu = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    if (sectorMenu.current) {
      sectorMenu.current.open = false;
    }
  }, [pathname]);

  const active = (href: string) =>
    pathname === href ||
    (href !== "/" && pathname.startsWith(href + "/"));

  const sectorActive = sectors.some((sector) => active(sector.href));

  return (
    <header className={styles.header}>

      <a href="#main-content" className={styles.skipLink}>
        Skip to main content
      </a>

      <div className={styles.headerInner}>

        <Link href="/" className={styles.brand}>
          <span className={styles.brandName}>
            Robyn Papworth
          </span>

          <span className={styles.tagline}>
            Human-Centred Design & Allied Health Consultancy
          </span>
        </Link>

        <nav className={styles.navigation} aria-label="Main navigation">

          <Link
            href="/"
            className={styles.navLink}
            aria-current={active("/") ? "page" : undefined}
          >
            Home
          </Link>

          <Link
            href="/consultancy"
            className={styles.navLink}
            aria-current={active("/consultancy") ? "page" : undefined}
          >
            Consultancy
          </Link>

          <details
            ref={sectorMenu}
            className={styles.sectorMenu}
            onKeyDown={(event) => {
              if (event.key === "Escape" && sectorMenu.current) {
                sectorMenu.current.open = false;
                sectorMenu.current.querySelector("summary")?.focus();
              }
            }}
          >

            <summary
              className={`${styles.sectorSummary} ${
                sectorActive ? styles.activeSector : ""
              }`}
            >
              Sectors
            </summary>

            <div className={styles.sectorList}>

              {sectors.map((sector) => (
                <Link
                  key={sector.href}
                  href={sector.href}
                  aria-current={active(sector.href) ? "page" : undefined}
                  onClick={() => {
                    if (sectorMenu.current) {
                      sectorMenu.current.open = false;
                    }
                  }}
                >
                  {sector.label}
                </Link>
              ))}

            </div>

          </details>

          <Link
            href="/portfolio"
            className={styles.navLink}
            aria-current={active("/portfolio") ? "page" : undefined}
          >
            Portfolio
          </Link>

          <Link
            href="/assessment-tools"
            className={styles.navLink}
            aria-current={active("/assessment-tools") ? "page" : undefined}
          >
            Assessment Tools
          </Link>

          <Link
            href="/about"
            className={styles.navLink}
            aria-current={active("/about") ? "page" : undefined}
          >
            About
          </Link>

          <Link
            href="/enquiries"
            className={styles.enquiryButton}
            aria-current={active("/enquiries") ? "page" : undefined}
          >
            Project Enquiries
          </Link>

        </nav>

      </div>

    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className={styles.footer}>

      <div className={styles.footerInner}>

        <div className={styles.footerIdentity}>

          <Link href="/" className={styles.footerBrand}>
            Robyn Papworth
          </Link>

          <p>
            Human-Centred Design & Allied Health Consultancy
          </p>

          <p>
            Melbourne, Australia · International consultancy
          </p>

        
          <p>
            Consultancy services provided by Play Move Improve Pty Ltd
            <br />
            ABN 17 415 190 263
          </p>

</div>

        <nav className={styles.footerNav} aria-label="Footer navigation">

          <Link href="/consultancy">Consultancy</Link>
          <Link href="/portfolio">Portfolio</Link>
          <Link href="/assessment-tools">Assessment Tools</Link>
          <Link href="/about">About</Link>
          <Link href="/privacy">Privacy Notice</Link>

        </nav>

        <div className={styles.footerContact}>

          <Link href="/enquiries">Project Enquiries</Link>

          <a href="mailto:hello@humandesignspaces.com">
            hello@humandesignspaces.com
          </a>

        </div>

      </div>

    </footer>
  );
}