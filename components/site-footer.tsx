import { DICTIONARY } from "@/lib/dictionary";
import { SITE } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer>
      <span className="logo serif">Silvana Eyelashes</span>
      <span>
        <a href="#services">{DICTIONARY.footer.services}</a>
        {" \u00a0 "}
        <a href="#training">{DICTIONARY.footer.training}</a>
        {" \u00a0 "}
        <a href={SITE.instagram} target="_blank" rel="noopener">
          {DICTIONARY.footer.instagram}
        </a>
      </span>
      <span>{DICTIONARY.footer.copyright}</span>
    </footer>
  );
}
