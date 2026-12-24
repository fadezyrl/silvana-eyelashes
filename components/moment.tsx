import { Photo } from "@/components/photo";
import { DICTIONARY } from "@/lib/dictionary";

export function Moment() {
  return (
    <section className="moment">
      <Photo name="studio">{DICTIONARY.moment.studioAlt}</Photo>
      <div>
        <h2>{DICTIONARY.moment.title}</h2>
        <p>{DICTIONARY.moment.body}</p>
      </div>
    </section>
  );
}
