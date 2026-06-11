"use client";

import { motion } from "framer-motion";
import PhoneMockup from "@/components/PhoneMockup";
import { fadeInUp, staggerContainer } from "@/lib/motion";
import { HERO_CONTAINER, SECTION_PX } from "@/lib/layout";

export default function Hero() {
  return (
    <section className={`relative overflow-hidden pb-20 pt-32 sm:pb-28 sm:pt-40 ${SECTION_PX}`}>
      <div className="pointer-events-none absolute left-1/2 top-0 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-white/[0.03] blur-[120px]" />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className={`${HERO_CONTAINER} grid items-center gap-12 lg:grid-cols-2 lg:gap-20 xl:gap-28`}
      >
        <div className="text-center lg:text-left">
          <motion.h1
            variants={fadeInUp}
            className="text-5xl font-bold leading-[1.15] tracking-tight text-white sm:text-6xl md:text-7xl lg:text-[4.25rem] lg:leading-[1.12]"
          >
            <span className="block">Stop scrolling.</span>
            <span className="mt-0.5 block text-white/85">Start living.</span>
          </motion.h1>

          <motion.p
            variants={fadeInUp}
            className="mx-auto mt-8 max-w-md text-lg leading-relaxed text-white/50 sm:text-xl lg:mx-0"
          >
            HopOff fights your doomscrolling habits by providing you with
            motivation and discipline.
          </motion.p>

          <motion.div
            variants={fadeInUp}
            className="mt-12 flex flex-col items-center gap-4 sm:flex-row lg:justify-start"
          >
            <a
              href="/join"
              className="inline-flex w-full items-center justify-center rounded-full bg-white px-10 py-4 text-base font-bold tracking-tight text-black transition-all hover:scale-[1.02] hover:bg-white/95 active:scale-[0.98] sm:w-auto"
            >
              Get Started
            </a>
            <a
              href="/join"
              className="glass glass-hover inline-flex w-full items-center justify-center rounded-full px-10 py-4 text-base font-semibold text-white sm:w-auto"
            >
              Join Today
            </a>
          </motion.div>
        </div>

        <motion.div variants={fadeInUp} className="flex justify-center lg:justify-end">
          <PhoneMockup />
        </motion.div>
      </motion.div>
    </section>
  );
}
