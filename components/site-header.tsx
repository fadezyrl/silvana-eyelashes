"use client";

import { useEffect, useId, useState } from "react";
import type { JSX } from "react";

import { SiteLogo } from "@/components/site-logo";

const NAV = [
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#gallery", label: "Gallery" },
  { href: "#training", label: "Training" },
  { href: "#care", label: "Aftercare" },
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
      <a className="logo" href="#top" aria-label="Silvana Eyelashes" onClick={closeMenu}>
        <SiteLogo />
      </a>
      <nav id={menuId} aria-label="Primary">
        {NAV.map((item) => (
          <a key={item.href} href={item.href} onClick={closeMenu}>
            {item.label}
          </a>
        ))}
      </nav>
      <div className="header-actions">
        <a className="btn" href="#book" onClick={closeMenu}>
          Book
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
          <span className="sr-only">{menuOpen ? "Close menu" : "Open menu"}</span>
        </button>
      </div>
    </header>
  );
};
