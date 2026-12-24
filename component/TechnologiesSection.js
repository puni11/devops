"use client";

import { motion, MotionConfig } from "framer-motion";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

const technologies = [
  {
    title: "Linux Administration",
    text: "Understand Linux fundamentals, command-line operations, system administration and server management.",
    panel: "Terminal",
    lines: ["$ ls -la /var/log", "$ chmod +x deploy.sh", "$ systemctl status nginx"],
    bg: "radial-gradient(90% 70% at 70% 25%,#f3a26b 0%,#c4603a 45%,#3b1f22 100%)",
    dark: false,
  },
  {
    title: "AWS & Cloud Computing",
    text: "Explore cloud infrastructure, AWS services and essential cloud concepts used in modern IT environments.",
    panel: "Cloud services",
    lines: ["EC2 · compute", "S3 · storage", "VPC · networking"],
    bg: "radial-gradient(100% 80% at 30% 20%,#9db6c9 0%,#5e7f9c 50%,#2c4863 100%)",
    dark: true,
  },
  {
    title: "Docker & Containerisation",
    text: "Learn how to create, manage and deploy applications using containers.",
    panel: "Containers",
    lines: ["$ docker build -t app .", "$ docker run -p 80:80 app", "$ docker ps"],
    bg: "radial-gradient(80% 70% at 30% 30%,#6f8a5c 0%,#34492f 50%,#152016 100%)",
    dark: false,
  },
  {
    title: "Kubernetes",
    text: "Understand container orchestration, cluster management and application deployment.",
    panel: "Cluster",
    lines: ["$ kubectl get pods", "$ kubectl apply -f app.yaml", "$ kubectl scale deploy app"],
    bg: "radial-gradient(90% 75% at 65% 30%,#a9a3e0 0%,#5a55a8 50%,#1f1c4a 100%)",
    dark: true,
  },
  {
    title: "CI/CD Pipeline",
    text: "Learn continuous integration and continuous delivery concepts to streamline software deployment.",
    panel: "Pipeline",
    lines: ["1. Build", "2. Test", "3. Deploy"],
    bg: "radial-gradient(90% 70% at 35% 25%,#e9b7a8 0%,#b0606a 50%,#46202f 100%)",
    dark: false,
  },
  {
    title: "Automation",
    text: "Understand automation practices that improve infrastructure management and operational efficiency.",
    panel: "Workflow",
    lines: ["Provision servers", "Configure services", "Schedule routine tasks"],
    bg: "radial-gradient(100% 80% at 70% 20%,#8fc7bd 0%,#347a77 50%,#10333a 100%)",
    dark: true,
  },
];

const grain =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

// "hover" is passed down from the card to its panel.
const floating = {
  show: { y: 0, scale: 1 },
  hover: { y: -10, scale: 1.06, transition: { type: "spring", stiffness: 260, damping: 18 } },
};
const line = {
  hidden: { opacity: 0, x: -16 },
  show: (i) => ({ opacity: 1, x: 0, transition: { delay: 0.3 + i * 0.18 } }),
};

export default function TechnologiesSection() {
  // "never" animates even if the device has animations turned off.
  // Change to "user" to respect that setting.
  return (
    <MotionConfig reducedMotion="never">
      <section id="technologies" className={`${inter.className} bg-[#fdfdfb] px-6 py-16 text-left text-[#171a18] sm:py-24`}>
        <div className="mx-auto max-w-7xl">
          <p className="inline-block rounded-md border border-slate-200 px-2.5 py-1 font-mono text-xs uppercase tracking-widest">
            Technologies you will learn
          </p>

          <div className="mt-5 grid gap-6 border-t border-slate-200 pt-6 lg:grid-cols-[2fr_1fr] lg:gap-16">
            <h2 className="max-w-2xl text-4xl font-light leading-[1.1] tracking-tight sm:text-5xl">
              Learn the Technologies Behind Modern DevOps
            </h2>
            <p className="max-w-md leading-relaxed text-slate-500">
              Six core areas, from Linux fundamentals to automation, that support modern software delivery.
            </p>
          </div>

          <ul className="mt-14 grid gap-x-2 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {technologies.map(({ title, text, panel, lines, bg, dark }, index) => (
              <motion.li
                key={title}
                initial="hidden"
                whileInView="show"
                whileHover="hover"
                viewport={{ once: true, amount: 0.3 }}
                variants={{
                  hidden: { opacity: 0, y: 48 },
                  show: { opacity: 1, y: 0, transition: { duration: 0.6, delay: (index % 3) * 0.12 } },
                }}
                className="group"
              >
                <div aria-hidden="true" className="relative flex aspect-square items-center justify-center overflow-hidden rounded-2xl p-8">
                  {/* Gradient drifts and zooms non-stop */}
                  <motion.div
                    className="absolute inset-0"
                    style={{ background: bg }}
                    animate={{ scale: [1.3, 1.6, 1.3], x: ["-8%", "8%", "-8%"], y: ["6%", "-6%", "6%"] }}
                    transition={{ duration: 9, delay: index * -1.5, repeat: Infinity, ease: "easeInOut" }}
                  />
                  {/* Soft glow circling behind the panel */}
                  <motion.div
                    className="absolute inset-[-25%]"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                  >
                    <div className="absolute left-[18%] top-[18%] h-1/3 w-1/3 rounded-full bg-white/30 blur-3xl" />
                  </motion.div>
                  <div className="absolute inset-0 opacity-30 mix-blend-overlay" style={{ backgroundImage: grain }} />

                  <motion.div variants={floating} className={`relative w-full max-w-[260px] rounded-xl p-4 shadow-2xl ${dark ? "bg-[#17191a] text-white" : "bg-white text-[#171a18]"}`}>
                    <p className="text-xs font-semibold">{panel}</p>
                    <div className="mt-4 space-y-2 font-mono text-[11px]">
                      {lines.map((text, i) => (
                        <motion.p key={text} custom={i} variants={line} className={`truncate rounded-md px-2.5 py-2 ${dark ? "bg-white/10" : "bg-slate-100"}`}>
                          {text}
                        </motion.p>
                      ))}
                    </div>
                  </motion.div>
                </div>
                <h3 className="mt-4 text-lg transition-colors group-hover:text-[#f76e19]">{title}</h3>
                <p className="mt-1 max-w-sm text-sm leading-relaxed text-slate-500">{text}</p>
              </motion.li>
            ))}
          </ul>
        </div>
      </section>
    </MotionConfig>
  );
}