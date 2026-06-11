"use client";

import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { scaleIn } from "@/lib/motion";

type PhoneMockupProps = {
  videoSrc?: string;
};

export default function PhoneMockup({ videoSrc }: PhoneMockupProps) {
  return (
    <motion.div
      variants={scaleIn}
      initial="hidden"
      animate="visible"
      className="relative mx-auto w-full max-w-[302px] sm:max-w-[346px]"
    >
      <div className="relative rounded-[3rem] border border-white/[0.12] bg-white/[0.04] p-3 shadow-[0_0_80px_rgba(255,255,255,0.06)] backdrop-blur-xl">
        <div className="absolute left-1/2 top-5 z-10 h-6 w-24 -translate-x-1/2 rounded-full bg-black" />

        <div className="relative aspect-[9/19.5] overflow-hidden rounded-[2.25rem] bg-black">
          <div className="absolute inset-0 flex flex-col">
            <div className="flex items-center justify-between px-6 pt-12 pb-2">
              <span className="text-[10px] font-semibold text-white/80">9:41</span>
              <div className="flex gap-1">
                <div className="h-2 w-2 rounded-full bg-white/60" />
                <div className="h-2 w-2 rounded-full bg-white/60" />
                <div className="h-2 w-3 rounded-sm bg-white/60" />
              </div>
            </div>

            <div className="flex flex-1 flex-col items-center px-5 pb-8 pt-2">
              <p className="text-center text-base font-bold leading-snug tracking-tight text-white sm:text-lg">
                Set down your phone.
                <br />
                Enjoy real life.
              </p>

              <div className="glass mt-5 w-full flex-1 overflow-hidden rounded-2xl">
                <div className="relative h-full min-h-[200px] w-full bg-gradient-to-br from-white/[0.06] to-white/[0.02]">
                  {videoSrc ? (
                    <video
                      src={videoSrc}
                      className="h-full w-full object-cover"
                      autoPlay
                      loop
                      muted
                      playsInline
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/10 backdrop-blur-sm">
                        <Play className="ml-1 h-6 w-6 fill-white text-white" />
                      </div>
                    </div>
                  )}
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/10">
                    <div className="h-full w-1/3 bg-white/40" />
                  </div>
                </div>
              </div>

              <button
                type="button"
                className="mt-5 w-full shrink-0 rounded-full bg-white px-4 py-3.5 text-sm font-bold tracking-tight text-black transition-transform hover:scale-[1.02] active:scale-[0.98]"
              >
                I&apos;ll commit to do better
              </button>

              <p className="mt-4 text-center text-[11px] text-white/25">
                I&apos;m going to waste my life...
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute -inset-8 -z-10 rounded-full bg-white/[0.02] blur-3xl" />
    </motion.div>
  );
}
