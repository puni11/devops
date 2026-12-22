"use client";

import { useState } from "react";
import Image from "next/image";
import { Urbanist } from "next/font/google";

const urbanist = Urbanist({ subsets: ["latin"] });

const faqs = [
  ["What is DevOps training?", "DevOps training helps learners understand the tools, practices and workflows used to connect software development and IT operations."],
  ["Who can join DevOps training?", "Engineering students, graduates, freshers and IT professionals interested in learning DevOps and Cloud technologies can enquire about the programme."],
  ["What technologies are covered?", "The training covers Linux, AWS and Cloud, Docker, Kubernetes, CI/CD and Automation."],
  ["Is the training available online?", "Yes. Online and classroom training options are available."],
  ["Where is classroom training conducted?", "Classroom training is available in Jaipur."],
  ["Does the programme include practical training?", "Yes. The training approach includes hands-on practical labs and instructor guidance."],
  ["How can I get the course fee and batch details?", "Submit the enquiry form or contact our team directly to receive the latest fee, batch schedule and programme details."],
  ["Will this training guarantee me a job?", "The programme is designed to develop practical DevOps skills relevant to industry requirements. Employment outcomes depend on individual skills, qualifications, experience and hiring requirements."],
];

export default function FaqSection() {
  const [open, setOpen] = useState(0);

  return (
    <section id="faqs" className={`${urbanist.className} overflow-hidden bg-white px-4 py-16 text-left text-[#111411] sm:px-6 sm:py-24`}>
      <div className="mx-auto max-w-7xl">
        <div className="relative flex items-start justify-between gap-6">
          <h2 className="relative z-10 max-w-md text-4xl font-medium leading-[1.05] tracking-tight sm:text-5xl">
            Questions deserve clear answers.
          </h2>
          {/* Large faded letters behind the heading row */}
          <p aria-hidden="true" className="pointer-events-none hidden select-none gap-16 text-[150px] font-bold leading-none text-slate-100 lg:flex">
            <span>F</span><span>A</span><span>Q</span>
          </p>
        </div>

        <div className="mt-10 grid gap-4 lg:grid-cols-2">
          {/* Image: save your picture as public/faq.png */}
          <div className="relative min-h-[460px] overflow-hidden rounded-3xl bg-[#eef2e8] lg:min-h-full">
            <Image src="/ima.jpg" alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover object-top" />
            <div className="absolute bottom-4 left-4 max-w-xs rounded-2xl bg-white/95 p-5 shadow-xl">
              <span aria-hidden="true" className="absolute right-4 top-4 h-3 w-3 rounded-full bg-[#f76e19] ring-4 ring-[#f76e19]/25" />
              <p className="pr-8 text-lg font-semibold leading-tight">Still have a question?</p>
              <p className="mt-2 text-sm text-slate-600">Contact our team for fee, batch and programme details.</p>
              <a href="tel:+918290008535" className="mt-3 inline-block text-sm font-bold underline">+91 82900 08535</a>
            </div>
          </div>

          <ul className="flex flex-col gap-3">
            {faqs.map(([question, answer], i) => {
              const active = open === i;
              return (
                <li key={question} className={`flex gap-4 rounded-2xl border-b border-slate-100 p-3transition-colors ${active ? "bg-slate-50" : "bg-white"}`}>
                  <span aria-hidden="true" className={`flex w-14 shrink-0 items-center justify-center self-stretch rounded-xl text-sm font-semibold transition-colors ${active ? "bg-[#f76e19]" : "min-h-14 bg-slate-50 text-slate-500"}`}>
                    0{i + 1}
                  </span>
                  <div className="flex-1">
                    <h3>
                      <button
                        type="button"
                        id={`faq-button-${i}`}
                        aria-expanded={active}
                        aria-controls={`faq-panel-${i}`}
                        onClick={() => setOpen(active ? -1 : i)}
                        className="flex min-h-14 w-full items-center justify-between gap-4 rounded-lg pr-2 text-left text-base font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111411] sm:text-lg"
                      >
                        {question}
                        <span aria-hidden="true" className="text-xl font-normal">{active ? "−" : "+"}</span>
                      </button>
                    </h3>
                    <div id={`faq-panel-${i}`} role="region" aria-labelledby={`faq-button-${i}`} hidden={!active}>
                      <p className="pb-3 pr-6 text-sm leading-6 text-slate-600">{answer}</p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}