import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

const roles = [
  {
    title: "DevOps Engineer",
    text: "Works across development and operations to automate how software is built and released.",
    icon: "M12 12c-2-3-3.500-4-5.500-4a4 4 0 0 0 0 8c2 0 3.500-1 5.500-4s3.500-4 5.500-4a4 4 0 0 1 0 8c-2 0-3.500-1-5.500-4z",
  },
  {
    title: "Cloud Engineer",
    text: "Sets up and manages cloud infrastructure and the services that run on it.",
    icon: "M7 18h10a4 4 0 0 0 .5-8A6 6 0 0 0 6 9a4.5 4.5 0 0 0 1 9z",
  },
  {
    title: "Linux Administrator",
    text: "Looks after Linux servers, including users, services, security and performance.",
    icon: "M3 4h18v16H3z M7 9l3 3-3 3 M12 15h5",
  },
  {
    title: "Site Reliability Engineering (SRE)",
    note: "Foundational pathway",
    text: "Focuses on keeping systems reliable through monitoring, automation and incident response.",
    icon: "M12 3l8 3v6c0 5-3.500 8-8 9-4.500-1-8-4-8-9V6z M8.500 12l2.500 2.500 4.500-5",
  },
  {
    title: "Infrastructure / Automation Engineer",
    text: "Builds scripts and repeatable processes to provision and configure infrastructure.",
    icon: "M4 7h16 M4 17h16 M9 4v6 M15 14v6",
  },
];

export default function WhyDevOpsSection() {
  return (
    <section id="why-devops" className={`${inter.className} relative overflow-hidden bg-[#5059ff] px-6 py-16 text-left text-white sm:py-12`}>
      {/* Grain */}
      <svg aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full opacity-50 mix-blend-overlay">
        <filter id="why-grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#why-grain)" />
      </svg>

      <div className="relative mx-auto max-w-7xl">
        <h2 className="mt-14 max-w-5xl text-3xl font-light leading-tight sm:text-4xl lg:text-5xl">
          Don’t Just Learn Tools. Understand How Technology Works Together.
        </h2>
        <p className="mt-5 max-w-2xl leading-relaxed">
          DevOps connects development, operations, automation and cloud infrastructure. With practical DevOps
          knowledge, you can develop skills relevant to roles such as:
        </p>

        <ul className="mt-16 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-5">
          {roles.map(({ title, note, text, icon }, i) => (
            <li key={title}>
              <div aria-hidden="true" className="flex items-center gap-5">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-9 w-9 shrink-0">
                  <path d={icon} />
                </svg>
                {i < roles.length - 1 && <span className="hidden h-px flex-1 bg-white/40 lg:block" />}
              </div>
              <h3 className="mt-10 text-lg font-bold leading-snug lg:min-h-[3.5rem]">{title}</h3>
              {note && <p className="mb-2 text-xs font-semibold">{note}</p>}
              <p className="mt-2 text-sm leading-6">{text}</p>
            </li>
          ))}
        </ul>

        <p className="mt-16 border-t border-white/30 pt-5 text-sm">
          Job roles depend on your existing qualifications, skills and experience.
        </p>
      </div>
    </section>
  );
}