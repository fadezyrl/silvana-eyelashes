import { Photo } from "@/components/photo";
import { DICTIONARY } from "@/lib/dictionary";

export function Services() {
  return (
    <section className="services" id="services">
      <h2>{DICTIONARY.services.title}</h2>
      {DICTIONARY.services.items.map((service) => (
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
