import { HeroVideo } from "@/components/hero-video";
import { DICTIONARY } from "@/lib/dictionary";

export function Hero() {
  return (
    <section className="hero">
      <h1 className="sr-only">{DICTIONARY.hero.title}</h1>
      <HeroVideo />
    </section>
  );
}
