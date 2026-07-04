"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { nav, site } from "@/lib/site";
import { whatsappGeneral } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "backdrop-blur-md bg-background/80 border-b border-border/50 shadow-sm"
          : "bg-transparent"
      )}
    >
      <nav className="max-w-7xl mx-auto px-5 sm:px-6 py-3.5 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5 shrink-0" aria-label={site.name}>
          <span className="w-10 h-10 rounded-full bg-gradient-gold flex items-center justify-center shadow-saffron-glow">
            <span className="font-display font-bold text-primary-foreground text-xl leading-none">R</span>
          </span>
          <span className="leading-tight">
            <span className="block font-display font-semibold text-foreground text-base">
              Rajasthan Kulfi
            </span>
            <span className="block text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
              Bhandar · Est. {site.established}
            </span>
          </span>
        </Link>

        <div className="hidden lg:flex items-center gap-7 text-sm">
          {nav.map((l) => {
            const active = pathname === l.href;
            return (
              <Link
                key={l.href}
                href={l.href}
                className={cn(
                  "relative group transition-colors",
                  active ? "text-foreground" : "text-foreground/70 hover:text-foreground"
                )}
              >
                {l.label}
                <span
                  className={cn(
                    "absolute -bottom-1 left-0 h-px bg-saffron transition-all duration-300",
                    active ? "w-full" : "w-0 group-hover:w-full"
                  )}
                />
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <a
            href={whatsappGeneral()}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex rounded-full bg-primary text-primary-foreground px-5 py-2 text-sm font-medium hover:opacity-90 transition shadow-creamy"
          >
            Order Now
          </a>
          <button
            onClick={() => setOpen((o) => !o)}
            className="lg:hidden w-10 h-10 rounded-full border border-border flex items-center justify-center text-foreground"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden overflow-hidden border-t border-border/50 bg-background/95 backdrop-blur-md"
          >
            <div className="px-5 py-4 flex flex-col gap-1">
              {nav.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className={cn(
                    "py-3 px-3 rounded-xl text-base transition-colors",
                    pathname === l.href
                      ? "bg-secondary text-foreground font-medium"
                      : "text-foreground/80 hover:bg-secondary/60"
                  )}
                >
                  {l.label}
                </Link>
              ))}
              <a
                href={whatsappGeneral()}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 rounded-full bg-primary text-primary-foreground px-5 py-3 text-center font-medium"
              >
                Order on WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
