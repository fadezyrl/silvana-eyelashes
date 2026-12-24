import { DICTIONARY } from "@/lib/dictionary";
import { SITE } from "@/lib/site";

export function Book() {
  const whatsappHref = SITE.whatsapp ? `https://wa.me/${SITE.whatsapp}` : undefined;

  return (
    <section className="book" id="book">
      <h2>{DICTIONARY.book.title}</h2>
      <a className="btn" href={SITE.instagram} target="_blank" rel="noopener">
        {DICTIONARY.book.instagram}
      </a>
      {whatsappHref ? (
        <a className="btn" id="wa" href={whatsappHref} target="_blank" rel="noopener">
          {DICTIONARY.book.whatsapp}
        </a>
      ) : null}
      <dl>
        <div>
          <dt>{DICTIONARY.book.studio}</dt>
          <dd id="loc">{SITE.location || DICTIONARY.book.locationFallback}</dd>
        </div>
        <div>
          <dt>{DICTIONARY.book.hours}</dt>
          <dd id="hrs">{SITE.hours || DICTIONARY.book.hoursFallback}</dd>
        </div>
      </dl>
    </section>
  );
}
