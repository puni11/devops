import Link from "next/link";
import { Inter, IBM_Plex_Mono } from "next/font/google";
import Image from "next/image";

const inter = Inter({ subsets: ["latin"] });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "600"] });

const points = [
  {
    title: "Hands-on labs",
    text: "Practical exercises with instructor guidance",
    icon: "M9 3h6 M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3 M8 15h8",
  },
  {
    title: "Cloud-native",
    text: "Infrastructure, automation and deployment",
    icon: "M7 18h10a4 4 0 0 0 .5-8A6 6 0 0 0 6 9a4.5 4.5 0 0 0 1 9z",
  },
];

function Label({ children }) {
  return (
    <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-slate-500">
      <span aria-hidden="true" className="h-1.5 w-1.5 bg-[#e2533b]" />
      {children}
    </p>
  );
}

export default function IntroSection() {
  return (
    <section id="introduction" className={`${inter.className}  px-6 py-16 text-left text-[#17211e] sm:py-24`}>
      <div className="mx-auto grid max-w-7xl gap-y-14 lg:grid-cols-[1.7fr_1fr]">
        {/* Left column */}
        <div className="flex flex-col border-l border-slate-900/10 pl-5 sm:pl-8 lg:pr-16">
          <Label>Introduction</Label>
          <h2 className="mt-6 text-3xl font-medium leading-tight tracking-tight sm:text-4xl lg:text-[42px]">
            Build the Skills That Modern IT Teams Need.{" "}
            <span className="text-slate-500">
              DevOps has become an important part of modern software development and infrastructure management.
            </span>
          </h2>
          <p className="mt-6 max-w-2xl leading-relaxed text-slate-600">
            Organisations need professionals who understand how to manage infrastructure, automate workflows,
            deploy applications and work with cloud-native technologies.
          </p>

          <ul className="mt-14 grid gap-8 sm:grid-cols-2 lg:mt-auto lg:pt-20">
            {points.map(({ title, text, icon }) => (
              <li key={title}>
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="#374ce8" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
                  <path d={icon} />
                </svg>
                <h3 className="mt-5 text-2xl font-medium tracking-tight">{title}</h3>
                <p className="mt-1 text-sm text-slate-600">{text}</p>
              </li>
            ))}
          </ul>
        </div>

        {/* Right column */}
        <div className="flex flex-col border-l border-slate-900/10 pl-5 sm:pl-8">
         <Label>Our approach</Label>

{/* Save your picture as public/approach.png */}
<div className="relative mt-6 aspect-[4/3] w-full overflow-hidden rounded-2xl bg-slate-100">
  <Image
    src="/dev.jpg"
    alt="Students practising DevOps with an instructor"
    fill
    sizes="(min-width: 1024px) 35vw, 100vw"
    className="object-cover"
  />
</div>

<div className="mt-6 text-sm leading-7">
  <p>
    At Grras Solutions, our DevOps training focuses on building practical technical knowledge through
    structured learning, instructor guidance and hands-on lab exercises.
  </p>
  <p className="mt-4">
    Whether you are starting your IT journey or looking to develop specialised technical skills,
    this programme helps you build a stronger foundation in DevOps.
  </p>
</div>
          {/* Change href to your training page */}
          <button className="open-enquiry mt-8 inline-flex w-fit items-center gap-3 rounded-full bg-[#f76e19] shadow-[inset_0_2px_6px_rgba(255,255,255,0.45),inset_0_-4px_8px_rgba(0,0,0,0.3)] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#e2533b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e2533b] focus-visible:ring-offset-2">
            EXPLORE DEVOPS TRAINING
            <span aria-hidden="true">↗</span>
          </button>
        </div>
      </div>
    </section>
  );
}