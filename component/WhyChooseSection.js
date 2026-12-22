import { Inter, Instrument_Serif } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: "italic" });

const cards = [
  {
    label: "Practice",
    big: "Labs",
    title: "Hands-On Practical Labs",
    text: "Practise concepts through guided lab exercises.",
    icon: "M9 3h6 M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3 M8 15h8",
  },
  {
    label: "Technology",
    big: "Tools",
    title: "Industry-Relevant Technologies",
    text: "Develop knowledge of tools and technologies used in modern IT environments.",
    icon: "M6 6h12v12H6z M9 2v4 M15 2v4 M9 18v4 M15 18v4 M2 9h4 M2 15h4 M18 9h4 M18 15h4",
  },
  {
    label: "Path",
    big: "Step by step",
    title: "Structured Learning Approach",
    text: "Progress from foundational concepts to advanced DevOps topics.",
    icon: "M3 20h6v-5h6v-5h6V4",
  },
  {
    label: "Mode",
    big: "Your way",
    title: "Online & Classroom Options",
    text: "Choose the available training mode that suits your learning requirements.",
    icon: "M3 4h18v12H3z M8 20h8 M12 16v4",
  },
];

function Label({ icon, children }) {
  return (
    <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider opacity-60">
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
        <path d={icon} />
      </svg>
      {children}
    </p>
  );
}

export default function WhyChooseSection() {
  return (
    <section id="why-grras" className={`${inter.className} ] px-6 py-16 text-left text-[#141414] sm:py-20`}>
      <div className="mx-auto max-w-7xl">
        <p className="inline-block rounded border border-[#d5d5d5] px-2 py-0.5 text-sm">Why choose Grras Solutions?</p>
        <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-5xl">
          Learn with Practical{" "}
          <span className={`${serif.className} text-[1.12em] font-normal`}>Industry-Focused Training</span>
        </h2>
        <p className="mt-3 text-lg text-slate-600">Practical training with instructor guidance, online or in the classroom.</p>

        <ul className="mt-12 grid gap-3 md:grid-cols-2 lg:grid-cols-4">
          {/* Large feature card */}
         <li className="relative isolate flex min-h-[380px] flex-col justify-between overflow-hidden bg-[#f76e19] p-7 text-white md:col-span-2 lg:row-span-2">

  {/* Grain / Noise Texture */}
  <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 z-0 opacity-[0.16] mix-blend-overlay"
    style={{
      backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.65'/%3E%3C/svg%3E")`,
    }}
  />

  {/* Dotted White Glow */}
  <div
    aria-hidden="true"
    className="pointer-events-none absolute -top-10 right-0 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.9)_0%,rgba(255,255,255,0.45)_40%,transparent_70%)] [mask-image:radial-gradient(circle,#fff_1.5px,transparent_2px)] [mask-size:6px_6px]"
  />

  {/* Content */}
  <div className="relative z-10">
    <Label icon="M3 5h12v14H3z M15 10l6-4v12l-6-4 text-white">
      Live training
    </Label>
  </div>

  <div className="relative z-10">
    <p
      aria-hidden="true"
      className="text-8xl font-semibold tracking-tighter sm:text-9xl"
    >
      Live
    </p>

    <h3 className="mt-4 text-xl font-semibold">
      Live Instructor-Led Sessions
    </h3>

    <p className="mt-1 text-white/70">
      Learn directly from experienced technical trainers.
    </p>
  </div>
</li>

          {cards.map(({ label, big, title, text, icon }) => (
            <li key={title} className=" border border-[#eeece6] bg-white p-6">
              <Label icon={icon}>{label}</Label>
              <p aria-hidden="true" className="mt-4 text-2xl font-semibold tracking-tight">{big}</p>
              <h3 className="mt-3 text-sm font-semibold">{title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">{text}</p>
            </li>
          ))}

          {/* Full-width card */}
          <li className="flex flex-col gap-4 border border-[#e9e5da] bg-white p-6 md:col-span-2 md:flex-row md:items-center md:justify-between lg:col-span-4">
            <Label icon="M4 5h16v11H9l-5 4z M8 10h8">Support</Label>
            <h3 className="text-2xl font-semibold tracking-tight">Trainer Guidance</h3>
            <p className="max-w-xl text-sm leading-relaxed text-slate-600">
              Get support in understanding technical concepts and resolving practical learning challenges.
            </p>
          </li>
        </ul>
      </div>
    </section>
  );
}