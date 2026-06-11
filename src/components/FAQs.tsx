"use client";

import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { fadeInUp, staggerContainer } from "@/lib/motion";
import { CONTAINER, SECTION_PX } from "@/lib/layout";

const faqs = [
  {
    question: "How does it actually block apps?",
    answer:
      "HopOff uses Android Accessibility & Usage Access permissions alongside iOS Screen Time and Family Controls frameworks. When you hit your limit, HopOff takes over with your personal intervention screen — no easy dismiss, no \"ignore for today.\"",
  },
  {
    question: "Is my data safe?",
    answer:
      "Yes. Everything is processed locally on-device. Your scrolling habits, video library, and usage patterns never leave your phone. We don't sell data because we don't collect it.",
  },
  {
    question: "Can I customize the videos?",
    answer:
      "Absolutely. You build your own personal library from clips that actually move the needle for you — saved via Share sheets, short URLs, or direct uploads. No generic stock motivation. Your voice, your rules.",
  },
];

function FaqItem({
  question,
  answer,
  isOpen,
  onToggle,
}: {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="glass glass-hover overflow-hidden rounded-3xl">
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left sm:px-8 sm:py-6"
        aria-expanded={isOpen}
      >
        <span className="text-base font-semibold tracking-tight text-white sm:text-lg">
          {question}
        </span>
        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="shrink-0"
        >
          <ChevronDown className="h-5 w-5 text-white/50" />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="px-6 pb-6 text-base leading-relaxed text-white/50 sm:px-8 sm:pb-8">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQs() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className={`py-24 sm:py-32 ${SECTION_PX}`} id="faqs">
      <div className={CONTAINER}>
        <motion.div
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={fadeInUp}
          className="text-center"
        >
          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-white/40">
            FAQs
          </p>
          <h2 className="text-3xl font-black tracking-tighter text-white sm:text-4xl md:text-5xl">
            Questions? Answered.
          </h2>
        </motion.div>

        <motion.div
          ref={ref}
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="mt-12 space-y-4"
        >
          {faqs.map((faq, index) => (
            <motion.div key={faq.question} variants={fadeInUp}>
              <FaqItem
                question={faq.question}
                answer={faq.answer}
                isOpen={openIndex === index}
                onToggle={() =>
                  setOpenIndex(openIndex === index ? null : index)
                }
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
