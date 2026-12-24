"use client";

import { useRef, useState } from "react";

import { hasPhoto, photoStyle } from "@/components/photo";
import { DICTIONARY } from "@/lib/dictionary";

const WORKS = DICTIONARY.gallery.works;

export function Gallery() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState<(typeof WORKS)[number] | null>(null);

  function openWork(work: (typeof WORKS)[number]) {
    setActive(work);
    dialogRef.current?.showModal();
  }

  function closeDialog() {
    dialogRef.current?.close();
  }

  const previewFilled = active ? hasPhoto(active.name) : false;

  return (
    <>
      <section className="gallery" id="gallery">
        <h2>
          {DICTIONARY.gallery.titleBefore}
          <em>{DICTIONARY.gallery.titleEm}</em>
        </h2>
        <div className="wall">
          {WORKS.map((work) => {
            const filled = hasPhoto(work.name);
            return (
              <button
                key={work.name}
                className="ph"
                type="button"
                data-photo={work.name}
                style={photoStyle(work.name)}
                role={filled ? "img" : undefined}
                aria-label={filled ? work.caption : undefined}
                onClick={() => openWork(work)}
              >
                {work.caption}
              </button>
            );
          })}
        </div>
      </section>
      <dialog ref={dialogRef}>
        <button className="close" type="button" onClick={closeDialog}>
          {DICTIONARY.gallery.close}
        </button>
        <div
          className="ph"
          style={active ? photoStyle(active.name) : undefined}
        >
          {active
            ? previewFilled
              ? ""
              : `${active.caption} (${DICTIONARY.gallery.photoSoon})`
            : null}
        </div>
      </dialog>
    </>
  );
}
