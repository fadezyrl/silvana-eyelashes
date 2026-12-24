"use client";

import { useEffect } from "react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const REVEAL_EASE = "power3.out";
const REVEAL_START = "top 86%";

const revealUp = (
  targets: gsap.TweenTarget,
  trigger: Element,
  extras: gsap.TweenVars = {},
): void => {
  gsap.from(targets, {
    y: 42,
    opacity: 0,
    duration: 1.15,
    ease: REVEAL_EASE,
    stagger: 0.12,
    scrollTrigger: {
      trigger,
      start: REVEAL_START,
      toggleActions: "play none none none",
    },
    ...extras,
  });
};

const revealMedia = (media: HTMLElement): void => {
  gsap.from(media, {
    clipPath: "inset(14% 12% 14% 12%)",
    scale: 1.06,
    duration: 1.45,
    ease: REVEAL_EASE,
    scrollTrigger: {
      trigger: media,
      start: "top 88%",
      toggleActions: "play none none none",
    },
  });
};

export const SiteMotion = (): null => {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const heroVideo = document.querySelector<HTMLElement>(".hero video");
      if (heroVideo) {
        gsap.from(heroVideo, {
          scale: 1.08,
          opacity: 0.55,
          duration: 1.7,
          ease: "power2.out",
        });
      }

      gsap.utils.toArray<HTMLElement>("section:not(.hero):not(.moment)").forEach((section) => {
        const heading = section.querySelector("h2");
        if (heading) {
          revealUp(heading, heading);
        }
      });

      const about = document.querySelector<HTMLElement>(".about");
      if (about) {
        const copy = about.querySelector("p");
        if (copy) {
          revealUp(copy, about, { delay: 0.12, y: 28 });
        }
      }

      gsap.utils.toArray<HTMLElement>(".svc").forEach((row) => {
        const copy = row.querySelector("div");
        if (copy) {
          revealUp(copy.children, row, { y: 30 });
        }
      });

      gsap.utils.toArray<HTMLElement>("main .ph").forEach((media) => {
        if (media.closest("dialog")) {
          return;
        }

        revealMedia(media);
      });

      const momentCard = document.querySelector<HTMLElement>(".moment div + div");
      if (momentCard) {
        revealUp(momentCard.children, momentCard, { y: 26, delay: 0.08 });
      }

      const training = document.querySelector<HTMLElement>(".training");
      if (training) {
        const trainingBits = training.querySelectorAll("p, .btn");
        revealUp(trainingBits, training, { delay: 0.1, y: 24 });
      }

      const care = document.querySelector<HTMLElement>(".care");
      if (care) {
        const careBits = care.querySelectorAll(".note, details");
        revealUp(careBits, care, { y: 22 });
      }

      const book = document.querySelector<HTMLElement>(".book");
      if (book) {
        const bookBits = book.querySelectorAll(".btn, dl");
        revealUp(bookBits, book, { delay: 0.1, y: 24 });
      }

      const footer = document.querySelector<HTMLElement>("footer");
      if (footer) {
        revealUp(footer.children, footer, { y: 18, duration: 1 });
      }
    });

    return () => {
      ctx.revert();
    };
  }, []);

  return null;
};
