"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { site } from "@/lib/site";
import { whatsappGeneral } from "@/lib/whatsapp";
import type { Product } from "@/lib/types";

const FALLBACK = [
  { name: "Malai Kulfi", tag: "Signature", slug: "malai-kulfi", images: [{ url: "/images/hero-kulfi.jpg" }] },
  { name: "Kaju Pista Kulfi", tag: "Royal", slug: "kaju-pista-kulfi", images: [{ url: "/images/product-kaju.jpg" }] },
  { name: "Rose Falooda", tag: "Classic", slug: "kulfi-faluda", images: [{ url: "/images/product-falooda.jpg" }] },
  { name: "Mango Milkshake", tag: "Seasonal", slug: "mango-milkshake", images: [{ url: "/images/product-shake.jpg" }] },
  { name: "Kesar Rabdi", tag: "Traditional", slug: "kesar-rabdi", images: [{ url: "/images/product-rabdi.jpg" }] },
] as unknown as Product[];

export default function Hero({ products }: { products: Product[] }) {
  const items = products.length ? products.slice(0, 6) : FALLBACK;
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const [slide, setSlide] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setSlide((s) => (s + 1) % items.length), 3500);
    return () => clearInterval(id);
  }, [items.length]);
  const active = items[slide];
  const activeImg = active.images?.[0]?.url || "/images/hero-kulfi.jpg";

  return (
    <section
      ref={heroRef}
      className="relative bg-hero-gradient min-h-[100svh] flex items-center overflow-hidden pt-24 pb-16"
    >
      {/* floating dairy dots */}
      <motion.span
        className="absolute top-28 left-10 w-6 h-6 rounded-full bg-pistachio/70 blur-[1px]"
        animate={{ y: [0, -30, 0], rotate: [0, 180, 360] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.span
        className="absolute bottom-40 right-16 w-4 h-4 rounded-full bg-saffron blur-[1px]"
        animate={{ y: [0, -40, 0], x: [0, 20, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.span
        className="absolute top-1/2 left-1/4 w-3 h-3 rounded-full bg-cream/70"
        animate={{ y: [0, -25, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      />

      <div className="relative max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-8 items-center w-full">
        <motion.div style={{ y, opacity }} className="z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="inline-flex items-center gap-2 rounded-full border border-caramel/20 bg-cream/60 backdrop-blur px-4 py-1.5 text-xs uppercase tracking-[0.22em] text-caramel mb-6"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-saffron animate-pulse" />
            Since {site.established} · Handcrafted Daily
          </motion.div>

          <h1 className="font-display text-5xl md:text-6xl lg:text-8xl leading-[1.05] text-foreground">
            <motion.span
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="block"
            >
              Royal taste of
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="block font-script text-6xl md:text-7xl lg:text-9xl text-gradient-gold italic pb-2"
            >
              Rajasthan
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="block"
            >
              in every scoop
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="mt-6 max-w-md text-muted-foreground text-lg leading-relaxed"
          >
            Slow-simmered pure dairy milk, saffron, and hand-crushed nuts — the way
            our family has made kulfi in {site.city} for over 60 years.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2 }}
            className="mt-9 flex flex-wrap gap-3"
          >
            <Link
              href="/menu"
              className="rounded-full bg-gradient-gold text-primary-foreground px-7 py-3.5 font-medium shadow-saffron-glow hover:scale-105 transition-transform"
            >
              Explore the Menu
            </Link>
            <a
              href={whatsappGeneral()}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-whatsapp text-white px-7 py-3.5 font-medium hover:scale-105 transition-transform"
            >
              Order on WhatsApp
            </a>
            <Link
              href="/bulk-orders"
              className="rounded-full border border-caramel/40 text-foreground px-7 py-3.5 hover:bg-cream/60 transition"
            >
              Bulk Orders
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.4 }}
            className="mt-11 flex items-center gap-8 text-muted-foreground text-sm"
          >
            <div>
              <div className="font-display text-2xl text-foreground">60+</div>
              years of craft
            </div>
            <div className="w-px h-10 bg-caramel/20" />
            <div>
              <div className="font-display text-2xl text-foreground">100%</div>
              pure dairy
            </div>
            <div className="w-px h-10 bg-caramel/20" />
            <div>
              <div className="font-display text-2xl text-foreground">20+</div>
              flavours
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="relative"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 rounded-full bg-saffron/20 blur-3xl"
          />
          <div className="relative w-full max-w-[520px] mx-auto aspect-square">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.slug + slide}
                className="absolute inset-0"
                initial={{ opacity: 0, scale: 0.9, rotate: -4 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, scale: 1.05, rotate: 4 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              >
                <Image
                  src={activeImg}
                  alt={active.name}
                  fill
                  priority
                  sizes="(max-width: 768px) 90vw, 520px"
                  className="object-cover rounded-[2rem] drop-shadow-2xl"
                />
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="mt-6 flex flex-col items-center gap-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.slug + "-label"}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.4 }}
                className="text-center"
              >
                <div className="text-[10px] uppercase tracking-[0.3em] text-caramel">
                  {active.tag}
                </div>
                <div className="font-display text-2xl text-foreground mt-1">
                  {active.name}
                </div>
              </motion.div>
            </AnimatePresence>
            <div className="flex gap-2">
              {items.map((p, i) => (
                <button
                  key={p.slug || i}
                  onClick={() => setSlide(i)}
                  aria-label={`Show ${p.name}`}
                  className={`h-2 rounded-full transition-all ${
                    i === slide ? "w-8 bg-caramel" : "w-2 bg-caramel/30 hover:bg-caramel/50"
                  }`}
                />
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-caramel/60 text-xs uppercase tracking-[0.3em]"
      >
        Scroll ↓
      </motion.div>
    </section>
  );
}
