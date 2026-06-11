"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { fadeInUp } from "@/lib/motion";
import { CONTAINER } from "@/lib/layout";

const markers = [
  {
    position: "15%",
    spectrumLabel: "Too passive",
    title: "Doomscroll apps",
    verdict: "Exploit you",
  },
  {
    position: "50%",
    spectrumLabel: "Just right",
    title: "HopOff",
    verdict: "Real consequences",
  },
  {
    position: "85%",
    spectrumLabel: "Too aggressive",
    title: "Opal & Brick",
    verdict: "Too harsh to stick",
  },
];

const CYCLE_MS = 4000;

const smoothTransition = {
  duration: 0.85,
  ease: [0.25, 0.1, 0.25, 1] as const,
};

export default function SpectrumDiagram() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  const [active, setActive] = useState(1);

  useEffect(() => {
    const id = setInterval(() => {
      setActive((prev) => (prev + 1) % markers.length);
    }, CYCLE_MS);
    return () => clearInterval(id);
  }, []);

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={fadeInUp}
      className={`${CONTAINER} mt-24 border-t border-white/[0.06] pt-20 sm:mt-28 sm:pt-24`}
      aria-label="Where HopOff sits on the discipline spectrum"
    >
      <p className="text-center text-xs font-semibold uppercase tracking-widest text-white/35">
        Why nothing else works
      </p>
      <p className="mt-3 text-center text-lg font-medium text-white/50 sm:text-xl">
        The tools out there sit at the wrong extremes.
      </p>

      <div className="mt-12 grid grid-cols-3 text-[11px] font-semibold uppercase tracking-widest">
        {markers.map((marker, index) => (
          <motion.span
            key={marker.spectrumLabel}
            animate={{
              color:
                active === index
                  ? "rgba(255,255,255,0.7)"
                  : "rgba(255,255,255,0.3)",
            }}
            transition={smoothTransition}
            className={
              index === 0 ? "text-left" : index === 2 ? "text-right" : "text-center"
            }
          >
            {marker.spectrumLabel}
          </motion.span>
        ))}
      </div>

      <div className="relative mt-10 h-px bg-white/[0.12]">
        {markers.map((marker, index) => {
          const isActive = active === index;
          return (
            <div
              key={marker.title}
              className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2"
              style={{ left: marker.position }}
            >
              <motion.div
                animate={{
                  scale: isActive ? 1 : 0.7,
                  backgroundColor: isActive
                    ? "rgba(255,255,255,1)"
                    : "rgba(0,0,0,1)",
                  borderColor: isActive
                    ? "rgba(255,255,255,1)"
                    : "rgba(255,255,255,0.3)",
                }}
                transition={smoothTransition}
                className="h-4 w-4 rounded-full border-2"
              />
            </div>
          );
        })}
      </div>

      <div className="mt-12 grid grid-cols-3 gap-2 sm:gap-4">
        {markers.map((marker, index) => {
          const isActive = active === index;
          return (
            <button
              key={marker.title}
              type="button"
              onClick={() => setActive(index)}
              className="text-center"
              aria-pressed={isActive}
            >
              <motion.p
                animate={{
                  color: isActive
                    ? "rgba(255,255,255,1)"
                    : "rgba(255,255,255,0.28)",
                  scale: isActive ? 1 : 0.92,
                }}
                transition={smoothTransition}
                className="origin-center font-bold tracking-tight text-xl sm:text-2xl md:text-3xl"
              >
                {marker.title}
              </motion.p>
              <motion.p
                animate={{
                  color: isActive
                    ? "rgba(255,255,255,0.55)"
                    : "rgba(255,255,255,0.22)",
                  opacity: isActive ? 1 : 0.85,
                }}
                transition={smoothTransition}
                className="mt-1.5 text-xs sm:text-sm"
              >
                {marker.verdict}
              </motion.p>
            </button>
          );
        })}
      </div>
    </motion.div>
  );
}
