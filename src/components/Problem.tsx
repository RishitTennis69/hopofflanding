"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { fadeInUp } from "@/lib/motion";
import TimeWasteVisualization from "@/components/TimeWasteVisualization";
import SpectrumDiagram from "@/components/SpectrumDiagram";
import { CONTAINER, SECTION_PX } from "@/lib/layout";

export default function Problem() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className={`py-24 sm:py-32 ${SECTION_PX}`} id="problem">
      <motion.div
        ref={ref}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        variants={fadeInUp}
        className={CONTAINER}
      >
        <p className="mb-4 text-center text-sm font-semibold uppercase tracking-widest text-white/40">
          The Problem
        </p>
        <h2 className="text-center text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl md:text-5xl">
          Your brain wasn&apos;t built for infinite scroll.
        </h2>
      </motion.div>

      <TimeWasteVisualization />
      <SpectrumDiagram />
    </section>
  );
}
