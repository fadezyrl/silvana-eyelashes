import { Photo } from "@/components/photo";
import { DICTIONARY } from "@/lib/dictionary";

export function About() {
  return (
    <section className="about" id="about">
      <Photo name="portrait">{DICTIONARY.about.portraitAlt}</Photo>
      <div>
        <h2>{DICTIONARY.about.title}</h2>
        <p>{DICTIONARY.about.body}</p>
      </div>
      <Photo name="working">{DICTIONARY.about.workingAlt}</Photo>
    </section>
  );
}
