"use client";

import { useEffect, useRef } from "react";
import EnquiryForm from "./EnquiryForm"; // adjust the path to match your project

// Render this once. Any element with this class opens the popup.
const TRIGGER = ".open-enquiry";

export default function EnquiryModal() {
  const dialogRef = useRef(null);

  useEffect(() => {
    function handleClick(e) {
      if (!e.target.closest(TRIGGER)) return;
      e.preventDefault();
      if (!dialogRef.current.open) dialogRef.current.showModal();
    }
    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-label="Course details form"
      onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
      className="m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-5xl overflow-y-auto rounded-3xl bg-transparent p-0 backdrop:bg-slate-950/70"
    >
      <div className="relative">
        <EnquiryForm />
        <button type="button" aria-label="Close" onClick={() => dialogRef.current.close()} className="absolute right-4 top-2 h-7 w-8 text-2xl leading-none text-white/70 hover:text-white">
          ×
        </button>
      </div>
    </dialog>
  );
}