"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import { fadeUpItem } from "@/components/motion/Reveal";
import type { Product, Category } from "@/lib/types";
import { cn } from "@/lib/utils";

export default function MenuBrowser({
  products,
  categories,
  initialCategory = "all",
}: {
  products: Product[];
  categories: Category[];
  initialCategory?: string;
}) {
  const [active, setActive] = useState(initialCategory);
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const catOk = active === "all" || p.category === active;
      const q = query.trim().toLowerCase();
      const qOk =
        !q ||
        p.name.toLowerCase().includes(q) ||
        (p.shortDescription || "").toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [products, active, query]);

  const chips = [{ slug: "all", name: "All", _id: "all" } as Category, ...categories];

  return (
    <div>
      {/* Controls */}
      <div className="flex flex-col gap-4 mb-10">
        <div className="relative max-w-md mx-auto w-full">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search kulfi, faluda, rabdi…"
            className="w-full rounded-full border border-border bg-card pl-11 pr-4 py-3 text-sm outline-none focus:border-caramel focus:ring-2 focus:ring-ring/30 transition"
          />
        </div>
        <div className="flex flex-wrap justify-center gap-2.5">
          {chips.map((c) => (
            <button
              key={c._id}
              onClick={() => setActive(c.slug)}
              className={cn(
                "rounded-full px-4 py-2 text-sm border transition-colors",
                active === c.slug
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-card border-border text-foreground/80 hover:border-caramel hover:text-caramel"
              )}
            >
              {c.name}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className="text-center text-muted-foreground py-20">
          No items found. Try another category or search.
        </p>
      ) : (
        <motion.div
          layout
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((p) => (
              <motion.div
                key={p._id}
                layout
                variants={fadeUpItem}
                initial="hidden"
                animate="show"
                exit={{ opacity: 0, scale: 0.95 }}
              >
                <ProductCard product={p} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}
