import Image from "next/image";
import Link from "next/link";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

const modes = [
  {
    title: "Online Training",
    text: "Attend instructor-led sessions from your preferred location.",
    icon: "M3 4h18v12H3z M8 20h8 M12 16v4",
  },
  {
    title: "Classroom Training – Jaipur",
    text: "Learn in an interactive classroom environment with practical guidance.",
    icon: "M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11z M9.500 10a2.500 2.500 0 1 0 5 0a2.500 2.500 0 1 0-5 0",
  },
];

export default function TrainingModesSection() {
  return (
    <section id="training-modes" className={`${inter.className} overflow-hidden bg-white text-left text-black`}>
      <div className="mx-auto grid max-w-7xl items-stretch lg:grid-cols-2">
        {/* Content */}
        <div className="px-6 py-16 sm:py-24 lg:pr-12">
          <h2 className="mt-5 max-w-md text-4xl leading-[1.05] tracking-tight sm:text-5xl">
            Learn the Way That Works for You
          </h2>

          <ul className="mt-10 divide-y divide-slate-200 border-y border-slate-200">
            {modes.map(({ title, text, icon }) => (
              <li key={title} className="flex gap-4 py-6">
                <span aria-hidden="true" className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#ff934c] text-[#fff] shadow-[inset_0_2px_6px_rgba(255,255,255,0.45),inset_0_-4px_8px_rgba(0,0,0,0.3)]">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
                    <path d={icon} />
                  </svg>
                </span>
                <div>
                  <h3 className="text-xl font-semibold">{title}</h3>
                  <p className="mt-1 leading-relaxed text-slate-600">{text}</p>
                </div>
              </li>
            ))}
          </ul>

          {/* Change href to your batches page */}
          <button className=" open-enquiry mt-10 inline-block rounded-full bg-[#f76e19] shadow-[inset_0_2px_6px_rgba(255,255,255,0.45),inset_0_-4px_8px_rgba(0,0,0,0.3)] px-8 py-4 text-sm font-semibold text-white transition hover:bg-[#f76e19]">
            CHECK AVAILABLE BATCHES
          </button>
        </div>

        {/* Image: save your PNG as public/training.png */}
        <div className="relative min-h-[380px] lg:min-h-[600px]">
          <Image src="/sr.png" alt="Student attending DevOps training" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-contain object-bottom" />

          {/* White fade: bottom edge on all screens, text side on desktop */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-white via-white/70 to-transparent" />
          <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 hidden w-1/4 bg-gradient-to-r from-white to-transparent lg:block" />
        </div>
      </div>
    </section>
  );
}