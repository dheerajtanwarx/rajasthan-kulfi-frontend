"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import StarRating from "./StarRating";
import type { Testimonial } from "@/lib/types";

export default function TestimonialSlider({
  testimonials,
}: {
  testimonials: Testimonial[];
}) {
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);
  const count = testimonials.length;

  const go = useCallback(
    (d: number) => {
      setDir(d);
      setIndex((i) => (i + d + count) % count);
    },
    [count]
  );

  useEffect(() => {
    if (count <= 1) return;
    const id = setInterval(() => {
      setDir(1);
      setIndex((i) => (i + 1) % count);
    }, 5500);
    return () => clearInterval(id);
  }, [count]);

  if (!count) return null;
  const t = testimonials[index];

  return (
    <div className="relative max-w-3xl mx-auto">
      <div className="relative overflow-hidden min-h-[320px] sm:min-h-[280px]">
        <AnimatePresence mode="wait" custom={dir}>
          <motion.blockquote
            key={t._id}
            custom={dir}
            initial={{ opacity: 0, x: dir * 60 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: dir * -60 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="bg-card rounded-3xl border border-border/60 shadow-creamy p-8 sm:p-10 text-center"
          >
            <Quote className="w-10 h-10 text-saffron/40 mx-auto" />
            <StarRating rating={t.rating} size={18} />
            <p className="mt-5 font-display text-xl sm:text-2xl leading-relaxed text-foreground italic">
              “{t.quote}”
            </p>
            <div className="mt-6 flex items-center justify-center gap-3">
              {t.photo?.url ? (
                <Image
                  src={t.photo.url}
                  alt={t.name}
                  width={48}
                  height={48}
                  className="w-12 h-12 rounded-full object-cover border-2 border-saffron/40"
                />
              ) : (
                <span className="w-12 h-12 rounded-full bg-gradient-gold flex items-center justify-center font-display text-lg text-primary-foreground">
                  {t.name.charAt(0)}
                </span>
              )}
              <div className="text-left">
                <div className="font-medium text-foreground">{t.name}</div>
                {t.role && (
                  <div className="text-xs text-muted-foreground">{t.role}</div>
                )}
              </div>
            </div>
          </motion.blockquote>
        </AnimatePresence>
      </div>

      {count > 1 && (
        <div className="mt-6 flex items-center justify-center gap-4">
          <button
            onClick={() => go(-1)}
            aria-label="Previous review"
            className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-foreground hover:bg-secondary transition"
          >
            <ChevronLeft size={18} />
          </button>
          <div className="flex gap-2">
            {testimonials.map((tt, i) => (
              <button
                key={tt._id}
                onClick={() => {
                  setDir(i > index ? 1 : -1);
                  setIndex(i);
                }}
                aria-label={`Review ${i + 1}`}
                className={`h-2 rounded-full transition-all ${
                  i === index ? "w-8 bg-caramel" : "w-2 bg-caramel/30 hover:bg-caramel/50"
                }`}
              />
            ))}
          </div>
          <button
            onClick={() => go(1)}
            aria-label="Next review"
            className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-foreground hover:bg-secondary transition"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      )}
    </div>
  );
}
