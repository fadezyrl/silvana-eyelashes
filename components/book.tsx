import { SITE } from "@/lib/site";

export function Book() {
  const whatsappHref = SITE.whatsapp ? `https://wa.me/${SITE.whatsapp}` : undefined;

  return (
    <section className="book" id="book">
      <h2>Ready for Your Signature Look?</h2>
      <a className="btn" href={SITE.instagram} target="_blank" rel="noopener">
        Message on Instagram
      </a>
      {whatsappHref ? (
        <a className="btn" id="wa" href={whatsappHref} target="_blank" rel="noopener">
          Message on WhatsApp
        </a>
      ) : null}
      <dl>
        <div>
          <dt>Studio</dt>
          <dd id="loc">{SITE.location || "Location to be confirmed"}</dd>
        </div>
        <div>
          <dt>Hours</dt>
          <dd id="hrs">{SITE.hours || "Hours to be confirmed"}</dd>
        </div>
      </dl>
    </section>
  );
}
