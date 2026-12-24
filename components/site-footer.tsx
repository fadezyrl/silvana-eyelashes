import { SITE } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer>
      <span className="logo serif">Silvana Eyelashes</span>
      <span>
        <a href="#services">Services</a>
        {" \u00a0 "}
        <a href="#training">Training</a>
        {" \u00a0 "}
        <a href={SITE.instagram} target="_blank" rel="noopener">
          Instagram
        </a>
      </span>
      <span>© 2026 Silvana Eyelashes</span>
    </footer>
  );
}
