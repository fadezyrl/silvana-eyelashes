import { Photo } from "@/components/photo";

const SERVICES = [
  {
    title: "Classic Lashes",
    description: "One extension to one natural lash, for clean, natural definition.",
    photo: "classic",
    caption: "Classic set close-up",
  },
  {
    title: "Volume Lashes",
    description: "Fine handmade fans that give a fuller, soft finish.",
    photo: "volume",
    caption: "Volume set close-up",
  },
  {
    title: "Mega Volume",
    description: "Very fine fans layered for the densest, most dramatic line.",
    photo: "mega",
    caption: "Mega volume close-up",
  },
  {
    title: "Wispy Lashes",
    description: "Varied lengths that create a feathered, textured effect.",
    photo: "wispy",
    caption: "Wispy set close-up",
  },
  {
    title: "Hybrid Lashes",
    description: "A blend of classic and volume, defined yet full.",
    photo: "hybrid",
    caption: "Hybrid set close-up",
  },
  {
    title: "Lash & Brow Lamination",
    description:
      "Lifts natural lashes and sets brows into a neat shape, without extensions.",
    photo: "lamination",
    caption: "Lamination result",
  },
] as const;

export function Services() {
  return (
    <section className="services" id="services">
      <h2>A Style for Every Expression.</h2>
      {SERVICES.map((service) => (
        <div className="svc" key={service.photo}>
          <div>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </div>
          <Photo name={service.photo}>{service.caption}</Photo>
        </div>
      ))}
    </section>
  );
}
