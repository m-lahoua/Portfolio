"use client";

import { useRef } from "react";

export default function ImageModal({ src, alt }: { src: string; alt: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const close = () => dialog.current?.close();

  return (
    <>
      <button type="button" className="zoom" onClick={() => dialog.current?.showModal()} aria-label={`Enlarge ${alt}`}>
        <img src={src} alt={alt} loading="lazy" />
      </button>
      {/* Clicking anywhere or pressing Esc closes it */}
      <dialog ref={dialog} className="modal" onClick={close} aria-label={alt}>
        <button type="button" className="close" aria-label="Close">✕</button>
        <img src={src} alt={alt} loading="lazy" />
      </dialog>
    </>
  );
}