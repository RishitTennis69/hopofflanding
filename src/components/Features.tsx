"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Zap, Library, Target } from "lucide-react";
import { fadeInUp, staggerContainer } from "@/lib/motion";
import { CONTAINER, SECTION_PX } from "@/lib/layout";

const features = [
  {
    step: "01",
    icon: Zap,
    title: "Motivational Interventions",
    subtitle: "The Loop",
    description:
      "When you cross your custom app limit, HopOff instantly triggers. Instead of a boring system block screen, it plays your own saved motivational clips to shock you out of the loop.",
  },
  {
    step: "02",
    icon: Library,
    title: "Personal Library",
    subtitle: "Your Discipline",
    description:
      "Save video clips directly via native Share sheets or short URLs. This is your personal collection of raw discipline, not generic stock quotes.",
  },
  {
    step: "03",
    icon: Target,
    title: "Goal Integration",
    subtitle: "Intent Over Scroll",
    description:
      "Replaces wasted time with intent. Connects seamlessly with Apple Notes, Reminders, or Notion so you see exactly what you should be doing instead of scrolling.",
  },
];

export default function Features() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section className={`py-24 sm:py-32 ${SECTION_PX}`} id="solution">
      <div className={CONTAINER}>
        <motion.div
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={fadeInUp}
          className="text-center"
        >
          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-white/40">
            The Solution
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
            Discipline that actually sticks.
          </h2>
        </motion.div>

        <motion.div
          ref={ref}
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="relative mt-16"
        >
          <div
            className="absolute left-[23px] top-7 bottom-7 hidden w-px bg-white/[0.12] md:block"
            aria-hidden
          />

          <div className="space-y-6">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <div key={feature.step} className="flex gap-0 md:gap-6">
                  <div className="relative hidden w-12 shrink-0 md:flex md:items-start md:justify-center md:pt-7">
                    <div
                      className="relative z-10 h-3.5 w-3.5 rounded-full border-2 border-white bg-black"
                      aria-hidden
                    />
                  </div>

                  <motion.article
                    variants={fadeInUp}
                    className="glass glass-hover min-w-0 flex-1 rounded-3xl p-6 sm:p-8"
                  >
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-6">
                      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/[0.06] bg-white/[0.05]">
                        <Icon className="h-6 w-6 text-white" strokeWidth={1.5} />
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-baseline gap-3">
                          <span className="text-xs font-bold uppercase tracking-widest text-white/30">
                            Step {feature.step}
                          </span>
                          <span className="text-xs font-medium text-white/40">
                            {feature.subtitle}
                          </span>
                        </div>
                        <h3 className="mt-2 text-xl font-bold tracking-tight text-white sm:text-2xl">
                          {feature.title}
                        </h3>
                        <p className="mt-3 text-base leading-relaxed text-white/50">
                          {feature.description}
                        </p>
                      </div>
                    </div>
                  </motion.article>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
