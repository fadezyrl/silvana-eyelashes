import { Photo } from "@/components/photo";
import { DICTIONARY } from "@/lib/dictionary";
import { SITE } from "@/lib/site";

export function Training() {
  return (
    <section className="training" id="training">
      <h2>{DICTIONARY.training.title}</h2>
      <p>{DICTIONARY.training.body}</p>
      <a
        className="btn"
        data-contact="training"
        href={SITE.instagram}
        target="_blank"
        rel="noopener"
      >
        {DICTIONARY.training.cta}
      </a>
      <div className="strip">
        <Photo name="training1">{DICTIONARY.training.mappingAlt}</Photo>
        <Photo name="training2">{DICTIONARY.training.collageAlt}</Photo>
      </div>
    </section>
  );
}
