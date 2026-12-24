import { Photo } from "@/components/photo";

export function About() {
  return (
    <section className="about" id="about">
      <Photo name="portrait">Portrait of Silvana</Photo>
      <div>
        <h2>Precision. Passion. Artistry.</h2>
        <p>
          I’m Silvana, a certified lash technician. I work with lashes and brows,
          shaping each look around the person wearing it, with close attention
          to the small details.
        </p>
      </div>
      <Photo name="working">Silvana at work in the studio</Photo>
    </section>
  );
}
