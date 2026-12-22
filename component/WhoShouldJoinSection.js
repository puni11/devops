"use client";

import { useState } from "react";
import Link from "next/link";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

const groups = [
  { title: "Engineering Students", text: "Build practical IT skills alongside your academic education.", focus: "Practical skills", stage: "While you study" },
  { title: "Final-Year Students", text: "Prepare for technology-focused career opportunities before graduation.", focus: "Career prep", stage: "Before graduation" },
  { title: "Fresh Graduates", text: "Develop technical knowledge and practical skills for entry-level IT roles.", focus: "Entry level", stage: "After graduation" },
  { title: "IT Professionals", text: "Expand your technical skill set and explore DevOps and Cloud technologies.", focus: "Upskill", stage: "While you work" },
  { title: "Aspiring Cloud & DevOps Professionals", text: "Build a foundation in Linux, AWS, Docker, Kubernetes and automation.", focus: "Foundation", stage: "Starting out in DevOps" },
];

export default function WhoShouldJoinSection() {
  const [open, setOpen] = useState(0);

  return (
    <section id="who-should-join" className={`${inter.className} bg-white px-6 py-16 text-left text-[#0c0c24] sm:px-6 sm:py-20`}>
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-6 pb-12 lg:grid-cols-[1fr_2fr]">
          <div>
            <p className="text-sm font-medium">Who should join?</p>
            <p className="mt-6 max-w-[14rem] text-sm text-slate-500">Select a profile to see how the programme fits you. ↘</p>
          </div>
          <div>
            <h2 className="max-w-4xl text-3xl leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              Is DevOps Training Right for You?
            </h2>
            <p className="mt-4 text-slate-500">This programme is suitable for:</p>
          </div>
        </div>

        <ul className="border-t border-slate-200">
          {groups.map(({ title, text, focus, stage }, i) => {
            const active = open === i;
            return (
              <li key={title} className={`border-b border-slate-200 transition-colors ${active ? "rounded bg-[linear-gradient(100deg,#f6f6f7_40%,#dfe1f3_75%,#bbbfe4_100%)]" : ""}`}>
                <h3>
                  <button
                    type="button"
                    id={`join-button-${i}`}
                    aria-expanded={active}
                    aria-controls={`join-panel-${i}`}
                    onClick={() => setOpen(active ? -1 : i)}
                    className="grid w-full grid-cols-[auto_1fr_auto] items-center  gap-4 rounded-3xl px-3 py-6 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1b1f6b] sm:px-6 lg:grid-cols-[1fr_2fr_auto]"
                  >
                    <span aria-hidden="true" className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-300 text-sm">0{i + 1}</span>
                    <span className="text-base font-medium sm:text-lg">{title}</span>
                    <span aria-hidden="true" className="text-2xl font-light text-[#1b1f6b]">{active ? "↗" : "↘"}</span>
                  </button>
                </h3>

                <div id={`join-panel-${i}`} role="region" aria-labelledby={`join-button-${i}`} hidden={!active}>
                  <div className="grid gap-6 px-3 pb-8 sm:px-6 lg:grid-cols-[1fr_2fr] lg:items-end">
                    <div className="max-w-xs rounded-2xl bg-white p-5">
                      <p className="text-3xl font-light tracking-tight">{focus}</p>
                      <p className="mt-4 border-t border-slate-200 pt-3 text-right text-xs font-medium">{stage}</p>
                    </div>
                    <div className="flex flex-col items-start gap-5 md:flex-row md:items-end md:justify-between">
                      <p className="max-w-lg text-2xl font-light leading-snug">{text}</p>
                      {/* Change href to your training page */}
                      <button className="open-enquiry shrink-0 rounded-full bg-black shadow-[inset_0_2px_6px_rgba(255,255,255,0.45),inset_0_-4px_8px_rgba(0,0,0,0.3)] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#1b1f6b]">
                        Learn more
                      </button>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}