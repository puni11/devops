"use client";

import { Children, useRef } from "react";
import {
  motion,
  MotionConfig,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "framer-motion";
import { Figtree } from "next/font/google";

const figtree = Figtree({ subsets: ["latin"] });

// Photo shown on the right side. Save it as public/sr.png
// (or change this path to match your file).
const HERO_IMAGE = "/sr.png";

const tools = ["Linux", "AWS", "Docker", "Kubernetes", "CI/CD", "Automation"];

const commands = [
  "$ docker build -t app:v1 .",
  "$ kubectl apply -f deploy.yaml",
  "$ aws s3 sync ./dist s3://site",
  "$ chmod +x pipeline.sh",
];

const card =
  "h-44 w-44 shrink-0 overflow-hidden rounded-2xl p-4 text-left ring-1 ring-white/50 lg:h-48 lg:w-48";
const light = `${card} bg-white text-slate-900`;
const sky = `${card} flex flex-col justify-end bg-[linear-gradient(160deg,#bfe0fb,#5aa7e8)] text-lg font-semibold leading-snug text-[#0b2f66]`;

const cards = (
  <>
    <div className={sky}>Live instructor-led training</div>

    <div className={light}>
      <ul className="flex flex-wrap gap-1.5">
        {tools.map((tool) => (
          <li key={tool} className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-medium">
            {tool}
          </li>
        ))}
      </ul>
      <p className="mt-4 text-sm text-slate-500">Tools you’ll practise</p>
    </div>

    <div className={`${card} bg-[#0d1117] font-mono text-[10px] leading-6 text-[#dcff6b]`}>
      {commands.map((command) => (
        <p key={command} className="truncate">{command}</p>
      ))}
      <p className="mt-3 font-sans text-sm text-white">Hands-on practical labs</p>
    </div>

    <div className={sky}>Industry-relevant technologies</div>

    <div className={light}>
      <p className="text-sm text-slate-500">A CI/CD pipeline</p>
      <ul className="mt-3 space-y-2 text-sm font-semibold">
        {["Build", "Test", "Deploy"].map((stage) => (
          <li key={stage} className="flex justify-between rounded-lg bg-slate-100 px-3 py-2">
            {stage}
            <span aria-hidden="true" className="text-emerald-600">✓</span>
          </li>
        ))}
      </ul>
    </div>

    <div className={`${card} flex items-center bg-[#111418] text-xl font-medium leading-snug text-white/55`}>
      <p>
        <span className="text-white">Training</span> that combines{" "}
        <span className="text-white">Linux, Cloud</span> and{" "}
        <span className="text-white">Automation.</span>
      </p>
    </div>
  </>
);

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

// Seconds for half the track to scroll past. Lower is faster.
const MARQUEE_SECONDS = 60;

function CardMarquee() {
  const reduceMotion = useReducedMotion();
  const paused = useRef(false);
  const progress = useMotionValue(0);
  const x = useTransform(progress, (value) => `-${value}%`);

  useAnimationFrame((_, delta) => {
    if (reduceMotion || paused.current) return;
    const step = (delta / 1000) * (50 / MARQUEE_SECONDS);
    progress.set((progress.get() + step) % 50);
  });

  return (
    <div className="relative z-10 w-full overflow-hidden pb-6 pt-4 motion-reduce:overflow-x-auto">
      <motion.div
        className="flex w-max"
        style={{ x }}
        onHoverStart={() => (paused.current = true)}
        onHoverEnd={() => (paused.current = false)}
      >
        {[0, 1, 2, 3].map((copy) => (
          <div key={copy} aria-hidden={copy > 0} className="flex shrink-0 gap-3 pr-3">
            {Children.toArray(cards.props.children).map((child, i) => (
              // Outer layer floats in a wave; inner layer reacts to the pointer.
              <motion.div
                key={i}
                className="shrink-0"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3.6, delay: i * 0.3, repeat: Infinity, ease: "easeInOut" }}
              >
                <motion.div
                  className="group relative overflow-hidden rounded-2xl"
                  whileHover={{ scale: 1.07, rotate: i % 2 ? 2 : -2 }}
                  transition={{ type: "spring", stiffness: 300, damping: 18 }}
                >
                  {child}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-white/30 blur-md transition-transform duration-700 group-hover:translate-x-[500%]"
                  />
                </motion.div>
              </motion.div>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
}

export default function HeroSection() {
  return (
    <MotionConfig reducedMotion="user">
    <section
      className={`${figtree.className} relative flex flex-col md:min-h-screen overflow-hidden rounded-2xl bg-[linear-gradient(180deg,#0b66b5_0%,#3b93d6_55%,#a9d4f5_100%)] text-white`}
    >
      {/* Background video. The sky gradient shows if it can't load. */}
      <video
        aria-hidden="true"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover motion-reduce:hidden"
      >
        <source src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260815_034306_165449ef-7d2e-4e81-850f-1939c5cb442d.mp4" type="video/mp4" />
      </video>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(8,30,80,0.85)_0%,rgba(8,30,80,0.55)_55%,rgba(8,30,80,0.3)_100%),linear-gradient(0deg,rgba(8,30,80,0.6)_0%,transparent_40%)]"
      />

      {/* Two columns on large screens: text left, photo right */}
      <div className="relative flex flex-1">
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative flex flex-1 flex-col justify-center px-6 pb-4 pt-24 md:px-12 md:pb-10 lg:pr-[42%]"
      >
        <motion.h1 variants={item} className="text-[clamp(40px,5.6vw,80px)] font-sans font-semibold leading-[1.02] tracking-[-0.035em]">
          DevOps is a career.
          <br />
          <span className="text-white/65">Not a crash course.</span>
        </motion.h1>

        {/* Mobile only: buttons under the heading, in addition to the sticky bar */}
        
        <motion.p variants={item} className="mt-5 max-w-md leading-relaxed text-white/90">
          Move beyond theory. Build practical skills in Linux, AWS, Docker, Kubernetes,
          CI/CD and Automation through instructor-led DevOps training.
        </motion.p>
<motion.div variants={item} className="mt-6 flex flex-col gap-3 md:hidden">
          <button
            type="button"
            aria-haspopup="dialog"
            className="open-enquiry w-full cursor-pointer rounded-full bg-[#f76e19] px-4 py-3.5 text-sm font-bold text-white shadow-[inset_0_2px_6px_rgba(255,255,255,0.45),inset_0_-4px_8px_rgba(0,0,0,0.3)]"
          >
            Enquire now
          </button>
          <a
            href="tel:+918290008535"
            className="w-full rounded-full border border-white/50 px-4 py-3.5 text-center text-sm font-semibold text-white"
          >
            Talk to a counsellor
          </a>
        </motion.div>
        {/* Actions: stuck to the bottom on mobile, in the page flow on desktop */}
        <div className="fixed inset-x-0 bottom-0 z-40 flex items-center gap-2 bg-white p-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] shadow-2xl md:static md:mt-8 md:self-start md:gap-4 md:bg-transparent md:p-0 md:shadow-none">
          <button
            type="button"
            aria-haspopup="dialog"
            className="open-enquiry group flex flex-1 cursor-pointer items-center justify-center gap-4 whitespace-nowrap rounded-full bg-[#f76e19] shadow-[inset_0_2px_6px_rgba(255,255,255,0.45),inset_0_-4px_8px_rgba(0,0,0,0.3)] py-2 pl-5 pr-2 text-xs font-bold text-[#fff] transition hover:bg-[#f76e19] md:flex-none md:pl-7 md:text-sm"
          >
            Enquire now
            <span aria-hidden="true" className="grid h-9 w-9 place-items-center rounded-full bg-[#10240a] text-lg text-white transition group-hover:rotate-45">
              ↗
            </span>
          </button>
          <a
            href="tel:+918290008535"
            className="flex-1 rounded-full border border-slate-300 px-4 py-3.5 text-center text-xs font-semibold text-[#0b2f66] md:flex-none md:border-white/50 md:text-sm md:text-white md:hover:bg-white/15"
          >
            Talk to a counsellor
          </a>
        </div>
        <motion.p variants={item} className="mt-6 text-sm text-white/80">Online and classroom batches</motion.p>
      </motion.div>

      </div>

      {/* Sits behind the cards (they use z-10). The mask fades the bottom edge
          so it doesn't show in the gaps between cards. */}
      <motion.img
        src={HERO_IMAGE}
        alt="DevOps student practising on a laptop"
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="pointer-events-none absolute bottom-24 right-6 hidden h-[72%] w-[40%] object-contain object-bottom [mask-image:linear-gradient(to_bottom,black_75%,transparent)] lg:block"
      />

      <CardMarquee />
    </section>
    </MotionConfig>
  );
}