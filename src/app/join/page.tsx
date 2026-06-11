"use client";

import { motion } from "framer-motion";
import { useState, FormEvent } from "react";
import { ArrowLeft, Check } from "lucide-react";
import Link from "next/link";
import { fadeInUp } from "@/lib/motion";
import { createBrowserClient } from "@/lib/supabase/client";

const referralOptions = [
  "TikTok",
  "Instagram",
  "X / Twitter",
  "Friend or family",
  "Search",
  "Other",
];

const inputClass =
  "w-full rounded-2xl border border-white/[0.08] bg-white/[0.04] px-4 py-3.5 text-white placeholder:text-white/25 outline-none transition-colors focus:border-white/20 focus:bg-white/[0.06]";

export default function JoinPage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [platform, setPlatform] = useState<"ios" | "android" | "">("");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!platform) return;

    const form = e.currentTarget;
    const data = new FormData(form);

    setLoading(true);
    setError("");

    try {
      const name = String(data.get("name") ?? "").trim();
      const phone = String(data.get("phone") ?? "").trim();
      const referral = String(data.get("referral") ?? "").trim();

      if (name.length < 2) {
        setError("Please enter your full name.");
        return;
      }

      const supabase = createBrowserClient();
      const { error: insertError } = await supabase.from("waitlist").insert({
        name,
        phone,
        platform,
        referral_source: referral,
      });

      if (insertError) {
        if (insertError.code === "23505") {
          setError("This phone number is already on the waitlist.");
        } else {
          setError("Could not save your signup. Try again.");
        }
        return;
      }

      setSubmitted(true);
    } catch {
      setError("Setup error — check Supabase env vars and try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-black text-white">
      <header className="px-6 pt-6 sm:px-10">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-white/50 transition-colors hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to HopOff
        </Link>
      </header>

      <main className="flex flex-1 items-center justify-center px-6 py-16 sm:px-10">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
          className="w-full max-w-md"
        >
          {submitted ? (
            <div className="glass rounded-3xl p-10 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-white">
                <Check className="h-7 w-7 text-black" strokeWidth={2.5} />
              </div>
              <h1 className="mt-6 text-2xl font-bold tracking-tight">
                You&apos;re on the list.
              </h1>
              <p className="mt-3 text-base text-white/50">
                We&apos;ll text you the moment HopOff launches. Time to reclaim
                yours.
              </p>
              <Link
                href="/"
                className="mt-8 inline-flex rounded-full bg-white px-8 py-3.5 text-sm font-bold text-black transition-all hover:scale-[1.02] hover:bg-white/95"
              >
                Back to home
              </Link>
            </div>
          ) : (
            <>
              <div className="mb-10 text-center">
                <p className="text-sm font-semibold uppercase tracking-widest text-white/40">
                  Early Access
                </p>
                <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
                  Join the waitlist
                </h1>
                <p className="mt-4 text-base text-white/50">
                  HopOff isn&apos;t live yet. Leave your info and we&apos;ll reach
                  out the day it drops.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="glass space-y-5 rounded-3xl p-8 sm:p-10">
                <div>
                  <label htmlFor="name" className="mb-2 block text-sm font-medium text-white/60">
                    Full name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Jane Doe"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="mb-2 block text-sm font-medium text-white/60">
                    Phone number
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    autoComplete="tel"
                    placeholder="(555) 123-4567"
                    className={inputClass}
                  />
                </div>

                <div>
                  <span className="mb-2 block text-sm font-medium text-white/60">
                    Platform
                  </span>
                  <div className="grid grid-cols-2 gap-3">
                    {(["ios", "android"] as const).map((value) => (
                      <button
                        key={value}
                        type="button"
                        onClick={() => setPlatform(value)}
                        className={`rounded-2xl border px-4 py-3.5 text-sm font-semibold transition-all ${
                          platform === value
                            ? "border-white bg-white text-black"
                            : "border-white/[0.08] bg-white/[0.04] text-white/60 hover:border-white/15 hover:text-white"
                        }`}
                      >
                        {value === "ios" ? "iOS" : "Android"}
                      </button>
                    ))}
                  </div>
                  <input type="hidden" name="platform" value={platform} />
                </div>

                <div>
                  <label htmlFor="referral" className="mb-2 block text-sm font-medium text-white/60">
                    How did you hear about us?
                  </label>
                  <select
                    id="referral"
                    name="referral"
                    required
                    defaultValue=""
                    className={`${inputClass} appearance-none`}
                  >
                    <option value="" disabled className="bg-black text-white/50">
                      Select one
                    </option>
                    {referralOptions.map((option) => (
                      <option key={option} value={option} className="bg-black text-white">
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                {error && (
                  <p className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-center text-sm text-white/70">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={loading || !platform}
                  className="w-full rounded-full bg-white py-4 text-base font-bold tracking-tight text-black transition-all hover:scale-[1.02] hover:bg-white/95 active:scale-[0.98] disabled:opacity-60"
                >
                  {loading ? "Joining..." : "Notify Me at Launch"}
                </button>

                <p className="text-center text-xs text-white/30">
                  No spam. Unsubscribe anytime.
                </p>
              </form>
            </>
          )}
        </motion.div>
      </main>
    </div>
  );
}
