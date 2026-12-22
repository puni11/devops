import Link from "next/link";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

const steps = [
  { title: "Learn", text: "Understand Linux, cloud and DevOps fundamentals.", icon: "M12 6c-2-2-5-2-9-1v13c4-1 7-1 9 1 2-2 5-2 9-1V5c-4-1-7-1-9 1z M12 6v13" },
  { title: "Practise", text: "Work on guided hands-on lab exercises.", icon: "M9 3h6 M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3 M8 15h8" },
  { title: "Implement", text: "Understand how DevOps tools and technologies work together.", icon: "M10 3h4v4h-4z M3 17h4v4H3z M10 17h4v4h-4z M17 17h4v4h-4z M12 7v10 M5 17v-5h14v5" },
  { title: "Develop", text: "Strengthen your technical understanding through practical learning and trainer guidance.", icon: "M3 17l6-6 4 4 8-9 M15 6h6v6" },
];

export default function TrainingApproachSection() {
  return (
    <section id="training-approach" className={`${inter.className} relative overflow-hidden bg-[#5059ff] px-6 py-16 text-left text-white sm:py-24 sm:text-center`}>
      {/* Background video */}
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

      {/* Blue tint for readability */}
      <div aria-hidden="true" className="absolute inset-0 bg-[#5059ff]/85" />

      <p className="relative text-sm font-medium text-white/80">Our training approach</p>
      <h2 className="relative mx-auto mt-3 max-w-3xl text-3xl font-light leading-tight tracking-tight sm:text-5xl">
        From Learning Fundamentals to Practical Implementation
      </h2>

      <div className="relative mx-auto mt-14 max-w-6xl">
        {/* Timeline line: vertical on mobile, horizontal on desktop */}
        <span aria-hidden="true" className="absolute bottom-0 left-6 top-0 w-px bg-white/20 md:bottom-auto md:left-0 md:right-0 md:top-1/2 md:h-px md:w-auto" />

        <ol className="relative flex flex-col gap-10 md:grid md:grid-cols-4 md:gap-0">
          {steps.map(({ title, text, icon }, i) => {
            const iconOnTop = i % 2 === 0;
            return (
              <li key={title} className="flex items-center gap-5 text-left md:grid md:grid-rows-[13rem_1rem_13rem] md:justify-items-center md:gap-0 md:text-center">
                {/* Icon and stem */}
                <div aria-hidden="true" className={`flex shrink-0 flex-col items-center md:h-full ${iconOnTop ? "md:row-start-1" : "md:row-start-3 md:flex-col-reverse"}`}>
                  <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-white">
                    <svg viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
                      <path d={icon} />
                    </svg>
                  </span>
                  <span className="hidden w-px flex-1 bg-white/20 md:block" />
                </div>

                <span aria-hidden="true" className="hidden h-3.5 w-3.5 self-center rounded-full bg-white ring-4 ring-white/20 md:row-start-2 md:block" />

                <div className={`md:px-4 ${iconOnTop ? "md:row-start-3 md:self-start md:pt-6" : "md:row-start-1 md:self-end md:pb-6"}`}>
                  <h3 className="text-xl font-bold">
                    <span className="block text-xs font-normal">Step {i + 1}</span>
                    {title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-white/80">{text}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>

      {/* Change href to your training or enquiry page */}
      <button className="open-enquiry relative mt-14 inline-block rounded-full bg-black px-8 py-4 text-sm font-semibold shadow-[inset_0_2px_6px_rgba(255,255,255,0.45),inset_0_-4px_8px_rgba(0,0,0,0.3)] transition hover:bg-neutral-800">
        START LEARNING DEVOPS
      </button>
    </section>
  );
}