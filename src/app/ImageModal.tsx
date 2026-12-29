"use client";

import Image, { type StaticImageData } from "next/image";
import { useRef } from "react";

export default function ImageModal({ src, alt }: { src: StaticImageData; alt: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const close = () => dialog.current?.close();

  return (
    <>
      <button type="button" className="shot" onClick={() => dialog.current?.showModal()} aria-label={`Enlarge ${alt}`}>
        <Image src={src} alt={alt} sizes="(max-width: 900px) 84vw, (max-width: 1400px) 42vw, 580px" />
        <svg width="34" height="34" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.7" fill="none" aria-hidden="true">
          <path d="M14 4h6v6m0-6-7 7M10 20H4v-6m0 6 7-7" />
        </svg>
      </button>
      {/* Clicking anywhere or pressing Esc closes it */}
      <dialog ref={dialog} className="modal" onClick={close} aria-label={alt}>
        <button type="button" className="close" aria-label="Close">✕</button>
        <Image src={src} alt={alt} sizes="94vw" />
      </dialog>
    </>
  );
}
