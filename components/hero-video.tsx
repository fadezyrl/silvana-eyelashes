"use client";

import { useEffect, useRef } from "react";

import { DICTIONARY } from "@/lib/dictionary";

export function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) {
      return;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      video.pause();
      return;
    }

    void video.play().catch(() => {
      // Autoplay can be blocked; the first frame still shows.
    });
  }, []);

  return (
    <video
      ref={videoRef}
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      aria-label={DICTIONARY.hero.videoLabel}
    >
      <source src="/assets/video/hero.mp4" type="video/mp4" />
    </video>
  );
}
