"use client";

import Image from "next/image";
import { useState } from "react";
import { motion } from "framer-motion";
import type { ProductImage } from "@/lib/types";

export default function ProductGallery({
  images,
  name,
}: {
  images: ProductImage[];
  name: string;
}) {
  const pics = images?.length ? images : [{ url: "/images/hero-kulfi.jpg", alt: name }];
  const [active, setActive] = useState(0);

  return (
    <div>
      <motion.div
        key={active}
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="relative aspect-square rounded-[2rem] overflow-hidden bg-secondary shadow-creamy"
      >
        <Image
          src={pics[active].url}
          alt={pics[active].alt || name}
          fill
          priority
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover"
        />
      </motion.div>

      {pics.length > 1 && (
        <div className="mt-4 flex gap-3 flex-wrap">
          {pics.map((img, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              aria-label={`View image ${i + 1}`}
              className={`relative w-20 h-20 rounded-2xl overflow-hidden border-2 transition ${
                i === active ? "border-caramel" : "border-transparent opacity-70 hover:opacity-100"
              }`}
            >
              <Image src={img.url} alt="" fill sizes="80px" className="object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
