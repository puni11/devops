"use client";

import { useRef } from "react";
import Image from "next/image";
import { Inter } from "next/font/google";
import EnquiryForm from "./EnquiryForm"; // adjust the path to match your project

const inter = Inter({ subsets: ["latin"] });

export default function CtaSection() {
  const dialogRef = useRef(null);

  return (
    <section id="contact" className={`${inter.className} px-4 py-12 text-left sm:px-6 sm:py-16`}>
      <div className="relative mx-auto grid max-w-7xl items-stretch gap-8 overflow-hidden rounded-3xl bg-[linear-gradient(180deg,#2b0710_0%,#7a1c20_32%,#b8431f_62%,#dc842f_80%,#f6e2b4_100%)] p-6 text-[#fff3d6] sm:p-10 lg:grid-cols-2">
        {/* Grain */}
        <svg aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full opacity-40 mix-blend-overlay">
          <filter id="cta-grain">
            <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" stitchTiles="stitch" />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <rect width="100%" height="100%" filter="url(#cta-grain)" />
        </svg>

        <div className="relative flex flex-col justify-center">
          <h2 className="text-4xl font-normal leading-[1.05] tracking-tight sm:text-5xl">
            Your DevOps Journey Starts Here.
          </h2>
          <p className="mt-6 max-w-md leading-relaxed">
            Build practical skills. Understand industry tools. Prepare for the opportunities ahead.
          </p>
          <p className="mt-2 font-semibold">Learn DevOps with Grras Solutions.</p>

          <button
            type="button"
            aria-haspopup="dialog"
            onClick={() => dialogRef.current.showModal()}
            className="mt-8 w-full cursor-pointer rounded-full bg-[#2b0710] px-8 py-3.5 text-sm font-semibold text-[#fff3d6] shadow-[inset_0_2px_6px_rgba(255,255,255,0.3),inset_0_-4px_8px_rgba(0,0,0,0.4)] transition hover:bg-[#4a101a] sm:w-fit"
          >
            ENQUIRE NOW
          </button>

          <div className="mt-6 space-y-2 text-sm text-[#2b0710]">
            <p>
              <a href="tel:+918290008535" className="underline-offset-4 hover:underline">Call</a>
              {" / "}
              <a href="https://wa.me/918290008535" target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:underline">WhatsApp</a>
              : <span className="font-semibold">+91 82900 08535</span>
            </p>
          </div>
        </div>

        {/* Image: public/gir.jpg */}
        <div className="relative min-h-[280px] overflow-hidden rounded-2xl bg-white/10 lg:min-h-[440px]">
          <Image src="/gir.jpg" alt="DevOps training at Grras Solutions" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
        </div>
      </div>

      <dialog
        ref={dialogRef}
        aria-label="Enquiry form"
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
    </section>
  );
}