"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Check } from "lucide-react";
import Link from "next/link";
import { fadeInUp, staggerContainer } from "@/lib/motion";
import { CONTAINER, SECTION_PX } from "@/lib/layout";

const perks = [
  "Powered securely by App Store / Google Play via RevenueCat",
  "Cancel anytime in 1-tap",
  "Zero ads, zero data tracking",
];

const plans = [
  {
    name: "Monthly",
    price: "$9.99",
    period: "/mo",
    highlight: false,
  },
  {
    name: "Annual",
    price: "$59.99",
    period: "/yr",
    highlight: true,
    badge: "Best Value",
    savings: "Save 50%",
  },
];

export default function Pricing() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section className={`py-24 sm:py-32 ${SECTION_PX}`} id="pricing">
      <div className={CONTAINER}>
        <motion.div
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={fadeInUp}
          className="text-center"
        >
          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-white/40">
            Pricing
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
            Simple. Transparent. No tricks.
          </h2>
        </motion.div>

        <motion.div
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={fadeInUp}
          className="mt-8 flex justify-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-white/[0.04] px-5 py-2.5 backdrop-blur-xl">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white/40 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
            </span>
            <span className="text-sm font-semibold text-white">
              Launching soon — join the waitlist for early access
            </span>
          </div>
        </motion.div>

        <motion.div
          ref={ref}
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="mt-12 grid gap-6 sm:grid-cols-2"
        >
          {plans.map((plan) => (
            <motion.article
              key={plan.name}
              variants={fadeInUp}
              className={`relative flex flex-col rounded-3xl p-8 ${
                plan.highlight
                  ? "border border-white/20 bg-white/[0.06] shadow-[0_0_60px_rgba(255,255,255,0.06)] backdrop-blur-xl"
                  : "glass glass-hover"
              }`}
            >
              {plan.badge && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-white px-4 py-1 text-xs font-bold tracking-tight text-black">
                  {plan.badge}
                </span>
              )}

              <h3 className="text-lg font-semibold text-white/60">{plan.name}</h3>

              <div className="mt-4 flex items-baseline gap-1">
                <span className="text-5xl font-bold tracking-tight text-white">
                  {plan.price}
                </span>
                <span className="text-lg text-white/40">{plan.period}</span>
              </div>

              {plan.savings && (
                <p className="mt-2 text-sm font-semibold text-white/50">
                  {plan.savings}
                </p>
              )}

              <ul className="mt-8 flex-1 space-y-3">
                {perks.map((perk) => (
                  <li key={perk} className="flex items-start gap-3 text-sm text-white/50">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-white/70" strokeWidth={2.5} />
                    {perk}
                  </li>
                ))}
              </ul>

              <Link
                href="/join"
                className={`mt-8 block rounded-full py-4 text-center text-base font-bold tracking-tight transition-all hover:scale-[1.02] active:scale-[0.98] ${
                  plan.highlight
                    ? "bg-white text-black hover:bg-white/95"
                    : "glass glass-hover text-white"
                }`}
              >
                Join Waitlist
              </Link>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
