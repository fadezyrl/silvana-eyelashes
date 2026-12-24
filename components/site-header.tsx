import { SiteLogo } from "@/components/site-logo";

const NAV = [
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#gallery", label: "Gallery" },
  { href: "#training", label: "Training" },
  { href: "#care", label: "Aftercare" },
] as const;

export function SiteHeader() {
  return (
    <header>
      <a className="logo" href="#top" aria-label="Silvana Eyelashes">
        <SiteLogo />
      </a>
      <nav>
        {NAV.map((item) => (
          <a key={item.href} href={item.href}>
            {item.label}
          </a>
        ))}
      </nav>
      <a className="btn" href="#book">
        Book
      </a>
    </header>
  );
}
