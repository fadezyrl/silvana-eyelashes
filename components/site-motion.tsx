"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function SiteMotion() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("section:not(.hero) h2").forEach((heading) => {
        gsap.from(heading, {
          y: 30,
          opacity: 0,
          duration: 0.9,
          scrollTrigger: { trigger: heading, start: "top 88%" },
        });
      });
    });

    return () => {
      ctx.revert();
    };
  }, []);

  return null;
}
