"use client";

import { useEffect, useId, useState } from "react";
import type { JSX } from "react";

import { SiteLogo } from "@/components/site-logo";
import { DICTIONARY } from "@/lib/dictionary";

const NAV = [
  { href: "#about", label: DICTIONARY.nav.about },
  { href: "#services", label: DICTIONARY.nav.services },
  { href: "#gallery", label: DICTIONARY.nav.gallery },
  { href: "#training", label: DICTIONARY.nav.training },
  { href: "#care", label: DICTIONARY.nav.care },
] as const;

const DESKTOP_NAV_QUERY = "(min-width: 1025px)";

export const SiteHeader = (): JSX.Element => {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuId = useId();

  useEffect(() => {
    const media = window.matchMedia(DESKTOP_NAV_QUERY);

    const closeOnDesktop = (): void => {
      if (media.matches) {
        setMenuOpen(false);
      }
    };

    const closeOnEscape = (event: KeyboardEvent): void => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    media.addEventListener("change", closeOnDesktop);
    window.addEventListener("keydown", closeOnEscape);

    return () => {
      media.removeEventListener("change", closeOnDesktop);
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, []);

  useEffect(() => {
    document.body.classList.toggle("menu-open", menuOpen);

    return () => {
      document.body.classList.remove("menu-open");
    };
  }, [menuOpen]);

  const closeMenu = (): void => {
    setMenuOpen(false);
  };

  const toggleMenu = (): void => {
    setMenuOpen((open) => !open);
  };

  return (
    <header className={menuOpen ? "is-menu-open" : undefined}>
      <a
        className="logo"
        href="#top"
        aria-label={DICTIONARY.nav.homeAria}
        onClick={closeMenu}
      >
        <SiteLogo />
      </a>
      <nav id={menuId} aria-label={DICTIONARY.nav.primaryAria}>
        {NAV.map((item) => (
          <a key={item.href} href={item.href} onClick={closeMenu}>
            {item.label}
          </a>
        ))}
      </nav>
      <div className="header-actions">
        <a className="btn" href="#book" onClick={closeMenu}>
          {DICTIONARY.nav.book}
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls={menuId}
          onClick={toggleMenu}
        >
          <span aria-hidden="true" />
          <span aria-hidden="true" />
          <span aria-hidden="true" />
          <span className="sr-only">
            {menuOpen ? DICTIONARY.nav.closeMenu : DICTIONARY.nav.openMenu}
          </span>
        </button>
      </div>
    </header>
  );
};
