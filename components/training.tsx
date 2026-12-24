import { Photo } from "@/components/photo";
import { SITE } from "@/lib/site";

export function Training() {
  return (
    <section className="training" id="training">
      <h2>Learn the Art of Lashes.</h2>
      <p>
        Silvana also teaches lash artistry. Get in touch to ask about current
        training, dates and what’s included.
      </p>
      <a
        className="btn"
        data-contact="training"
        href={SITE.instagram}
        target="_blank"
        rel="noopener"
      >
        Ask about training
      </a>
      <div className="strip">
        <Photo name="training1">Brow mapping detail</Photo>
        <Photo name="training2">Finished lash set collage</Photo>
      </div>
    </section>
  );
}
