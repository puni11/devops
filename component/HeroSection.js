
import { Inter, Newsreader } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });
const newsreader = Newsreader({ subsets: ["latin"], weight: "500" });

const commands = [
  "$ docker build -t app:v1 .",
  "$ kubectl apply -f deploy.yaml",
  "$ aws s3 sync ./dist s3://site",
  "$ chmod +x pipeline.sh",
];

const highlights = [
  "Live Instructor-Led Training",
  "Hands-On Practical Labs",
  "Industry-Relevant Technologies",
  "Online & Classroom Training",
];

export default function HeroSection() {

  return (
    <section className={`${inter.className} relative flex min-h-screen flex-col items-center justify-center rounded-2xl overflow-hidden bg-[linear-gradient(180deg,#152c78_0%,#2a4ca8_48%,#5379c9_70%,#b9cff3_100%)] text-center text-white`}>
      {/* Background video. The section gradient shows if it can't load. */}
      <video
        aria-hidden="true"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover motion-reduce:hidden"
      >
        <source src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260808_075824_7c8a2ef3-826c-43ca-81a1-162429faa306.mp4" type="video/mp4" />
      </video>

      {/* Blue tint keeps the white text readable over the video */}
      <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,rgba(21,44,120,0.88)_0%,rgba(42,76,168,0.78)_55%,rgba(21,44,120,0.72)_100%)] motion-reduce:hidden" />

      {/* Faint terminal commands */}
      <pre aria-hidden="true" className="absolute bottom-8 left-8 hidden text-left font-mono text-sm leading-8 opacity-30 xl:block">
        {commands.join("\n")}
      </pre>

      {/* Grain */}
      <svg aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full opacity-40 mix-blend-overlay">
        <filter id="hero-grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#hero-grain)" />
      </svg>

      <div className="relative flex max-w-4xl flex-col items-center gap-5 px-6 pt-16">
        <h1 className={`${newsreader.className} text-[clamp(48px,4.8vw,64px)] leading-[1.08] tracking-tight`}>
          DevOps is a career.
          <br />
          Not a crash course.
        </h1>
        <p className="text-lg font-medium md:text-xl">
          Build Industry-Relevant DevOps Skills with Practical, Hands-On Training
        </p>
        <p className="max-w-2xl leading-relaxed">
          Move beyond theoretical learning. Develop practical skills in Linux, AWS, Docker,
          Kubernetes, CI/CD and Automation through structured, instructor-led DevOps training.
        </p>

      {/* Action bar: stuck to the bottom on mobile, in the page flow on desktop */}
<div className="fixed inset-x-0 bottom-0 z-40 flex w-full items-center gap-2 border-t border-slate-200 bg-white p-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] shadow-2xl md:static md:mt-2 md:w-auto md:rounded-full md:border md:border-white/30 md:bg-white/20 md:p-2 md:backdrop-blur-md">
  <button
    type="button"
    aria-haspopup="dialog"
    className="open-enquiry flex-1 cursor-pointer whitespace-nowrap rounded-full bg-[#f76e19] px-4 py-3 text-xs font-semibold text-white shadow-[inset_0_2px_6px_rgba(255,255,255,0.45),inset_0_-4px_8px_rgba(0,0,0,0.3)] transition hover:bg-[#c35632] md:flex-none md:px-8 md:text-sm"
  >
    ENQUIRE NOW
  </button>
  <a
    href="tel:+918290008535"
    className="flex-1 rounded-full border border-slate-300 px-3 py-2.5 text-center text-xs font-semibold text-[#172c73] transition md:flex-none md:border-transparent md:px-6 md:py-3 md:text-sm md:text-white md:hover:bg-white/15"
  >
    TALK TO A COUNSELLOR
  </a>
</div>

<ul className="mb-28 mt-4 grid w-full grid-cols-2 gap-px md:mb-16 md:mt-8 md:grid-cols-4">
  {highlights.map((item) => (
    <li key={item} className="bg-[#172c73]/20 px-4 py-5 text-center text-sm font-semibold leading-snug">
      {item}
    </li>
  ))}
</ul>
      </div>
    </section>
  );
}