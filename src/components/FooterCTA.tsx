"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import { fadeInUp } from "@/lib/motion";
import { CONTAINER, SECTION_PX } from "@/lib/layout";

const footerLinks = [
  { label: "Privacy Policy", href: "#" },
  { label: "Terms of Service", href: "#" },
  { label: "Support", href: "#" },
];

export default function FooterCTA() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <footer className={`pb-12 pt-8 ${SECTION_PX}`}>
      <motion.div
        ref={ref}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        variants={fadeInUp}
        className={CONTAINER}
      >
        <div className="glass rounded-3xl px-6 py-16 text-center sm:px-12 sm:py-20">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
            Ready to reclaim your time?
          </h2>
          <Link
            href="/join"
            className="mt-8 inline-flex items-center justify-center rounded-full bg-white px-10 py-4 text-base font-bold tracking-tight text-black transition-all hover:scale-[1.02] hover:bg-white/95 active:scale-[0.98]"
          >
            Join the Waitlist
          </Link>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-6 border-t border-white/[0.06] pt-8 sm:flex-row">
          <span className="text-lg font-bold tracking-tight text-white">
            HopOff
          </span>
          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap justify-center gap-6 sm:gap-8">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-white/40 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <p className="text-xs text-white/25">
            &copy; {new Date().getFullYear()} HopOff. All rights reserved.
          </p>
        </div>
      </motion.div>
    </footer>
  );
}
