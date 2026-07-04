"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import type { GalleryItem } from "@/lib/types";
import { cn } from "@/lib/utils";

const FILTERS: { slug: string; label: string }[] = [
  { slug: "all", label: "All" },
  { slug: "products", label: "Products" },
  { slug: "store", label: "Our Store" },
  { slug: "events", label: "Events" },
  { slug: "customers", label: "Customers" },
];

export default function GalleryMasonry({ items }: { items: GalleryItem[] }) {
  const [active, setActive] = useState("all");
  const [lightbox, setLightbox] = useState<GalleryItem | null>(null);

  const filtered = useMemo(
    () => (active === "all" ? items : items.filter((i) => i.category === active)),
    [items, active]
  );

  return (
    <div>
      <div className="flex flex-wrap justify-center gap-2.5 mb-10">
        {FILTERS.map((f) => (
          <button
            key={f.slug}
            onClick={() => setActive(f.slug)}
            className={cn(
              "rounded-full px-4 py-2 text-sm border transition-colors",
              active === f.slug
                ? "bg-primary text-primary-foreground border-primary"
                : "bg-card border-border text-foreground/80 hover:border-caramel hover:text-caramel"
            )}
          >
            {f.label}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="text-center text-muted-foreground py-16">No photos in this category yet.</p>
      ) : (
        <div className="columns-2 md:columns-3 lg:columns-4 gap-4 [column-fill:_balance]">
          <AnimatePresence>
            {filtered.map((item, i) => (
              <motion.button
                key={item._id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: (i % 8) * 0.05 }}
                onClick={() => setLightbox(item)}
                className="mb-4 block w-full break-inside-avoid overflow-hidden rounded-2xl group relative"
              >
                <Image
                  src={item.image.url}
                  alt={item.title || "Gallery photo"}
                  width={item.image.width || 800}
                  height={item.image.height || 1000}
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {item.title && (
                  <span className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/60 to-transparent text-white text-xs opacity-0 group-hover:opacity-100 transition-opacity">
                    {item.title}
                  </span>
                )}
              </motion.button>
            ))}
          </AnimatePresence>
        </div>
      )}

      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-[60] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <button
              onClick={() => setLightbox(null)}
              aria-label="Close"
              className="absolute top-5 right-5 w-11 h-11 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-white/20"
            >
              <X size={22} />
            </button>
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-3xl w-full max-h-[85vh]"
            >
              <Image
                src={lightbox.image.url}
                alt={lightbox.title || "Gallery photo"}
                width={lightbox.image.width || 1200}
                height={lightbox.image.height || 1500}
                className="w-full h-auto max-h-[85vh] object-contain rounded-2xl"
              />
              {lightbox.title && (
                <p className="mt-3 text-center text-white/90 text-sm">{lightbox.title}</p>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
