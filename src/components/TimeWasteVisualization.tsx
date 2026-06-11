"use client";

import { motion, useInView, AnimatePresence, animate } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { fadeInUp } from "@/lib/motion";
import { CONTAINER } from "@/lib/layout";

/** 2h 9m/day × 365 — widely cited 2025 US average */
const DAILY_MINUTES = 2 * 60 + 9;
const YEARLY_HOURS = Math.round((DAILY_MINUTES * 365) / 60);
const YEARLY_DAYS = Math.round(YEARLY_HOURS / 24);

const alternatives = [
  "fly round-trip to Tokyo — four times",
  "hike the entire Appalachian Trail",
  "read the Harry Potter series — 12 times over",
  "get your private pilot's license",
  "run from San Francisco to Los Angeles",
  "learn conversational Spanish — fluently",
  "write two full-length novels",
  "volunteer every Saturday for a full year",
  "master 200 songs on guitar",
  "train for and finish an ultramarathon",
];

function AnimatedCounter({ value, isInView }: { value: number; isInView: boolean }) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const controls = animate(0, value, {
      duration: 1.8,
      ease: [0.25, 0.1, 0.25, 1],
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [isInView, value]);

  return <span>{display.toLocaleString()}</span>;
}

export default function TimeWasteVisualization() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  const [altIndex, setAltIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setAltIndex((prev) => (prev + 1) % alternatives.length);
    }, 4000);
    return () => clearInterval(id);
  }, []);

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={fadeInUp}
      className={`${CONTAINER} mt-16 sm:mt-20`}
      aria-label="Yearly social media time visualization"
    >
      <div className="grid items-center gap-10 lg:grid-cols-[1fr_1px_1fr] lg:gap-0">
        <div className="lg:pr-10">
          <p className="text-xs font-semibold uppercase tracking-widest text-white/35">
            The average American loses
          </p>

          <div className="mt-3 flex flex-wrap items-end gap-x-4 gap-y-1">
            <p className="text-[4.5rem] font-bold leading-[0.9] tracking-tighter text-white sm:text-[5.5rem] lg:text-[6rem]">
              <AnimatedCounter value={YEARLY_HOURS} isInView={isInView} />
            </p>
            <div className="pb-2 sm:pb-3">
              <p className="text-lg font-semibold text-white/80 sm:text-xl">hours</p>
              <p className="text-sm text-white/40">per year on social</p>
            </div>
          </div>

          <p className="mt-6 max-w-xs text-base leading-relaxed text-white/45">
            <span className="font-semibold text-white">{YEARLY_DAYS} full days.</span>{" "}
            Over a month of your life — every year — gone to the scroll.
          </p>
        </div>

        <div className="hidden h-28 bg-white/[0.1] lg:block" aria-hidden />

        <div className="lg:pl-10">
          <p className="text-xs font-semibold uppercase tracking-widest text-white/35">
            That&apos;s enough time to
          </p>

          <div className="relative mt-4 min-h-[5.5rem] sm:min-h-[4.5rem]">
            <AnimatePresence mode="wait">
              <motion.p
                key={altIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.55, ease: [0.25, 0.1, 0.25, 1] }}
                className="text-2xl font-bold leading-snug tracking-tight text-white sm:text-3xl lg:text-[1.75rem] lg:leading-tight"
              >
                {alternatives[altIndex]}
              </motion.p>
            </AnimatePresence>
          </div>

          <p className="mt-8 text-sm text-white/25">
            And most people will do it again next year.
          </p>
        </div>
      </div>
    </motion.div>
  );
}
