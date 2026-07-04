"use client";

import { motion } from "framer-motion";

const WORDS = [
  "Kulfi", "Falooda", "Rabdi", "Milkshakes", "Kesar",
  "Kaju Pista", "Malai", "Rose", "Mango", "Gulab Jamun",
];

/** Infinite horizontal marquee band used between sections. */
export default function Marquee() {
  return (
    <div className="bg-primary text-primary-foreground overflow-hidden py-5 border-y border-caramel/40 select-none">
      <motion.div
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        className="flex gap-16 whitespace-nowrap font-display text-2xl italic w-max"
      >
        {[0, 1].map((dup) => (
          <div key={dup} className="flex gap-16 items-center shrink-0" aria-hidden={dup === 1}>
            {WORDS.map((w) => (
              <span key={w} className="flex items-center gap-16">
                {w}
                <span className="text-saffron not-italic">✦</span>
              </span>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
}
