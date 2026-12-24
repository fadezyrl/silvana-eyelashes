"use client";

import { hasPhoto, photoStyle } from "@/components/photo";
import { useRef, useState } from "react";

const WORKS = [
  { name: "work1", caption: "Soft classic set" },
  { name: "work2", caption: "Hybrid portrait" },
  { name: "work3", caption: "Mega volume set" },
  { name: "work4", caption: "Wispy editorial look" },
  { name: "work5", caption: "Mega volume portrait" },
] as const;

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
          Every Set, <em>A Signature.</em>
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
          Close
        </button>
        <div
          className="ph"
          style={active ? photoStyle(active.name) : undefined}
        >
          {active
            ? previewFilled
              ? ""
              : `${active.caption} (photo to come)`
            : null}
        </div>
      </dialog>
    </>
  );
}
