import { About } from "@/components/about";
import { Book } from "@/components/book";
import { Care } from "@/components/care";
import { Gallery } from "@/components/gallery";
import { Hero } from "@/components/hero";
import { Moment } from "@/components/moment";
import { Services } from "@/components/services";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SiteMotion } from "@/components/site-motion";
import { Training } from "@/components/training";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="top">
        <Hero />
        <About />
        <Services />
        <Gallery />
        <Moment />
        <Training />
        <Care />
        <Book />
      </main>
      <SiteFooter />
      <SiteMotion />
    </>
  );
}
