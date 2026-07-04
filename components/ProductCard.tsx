"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { fadeUpItem } from "./motion/Reveal";
import { whatsappOrder } from "@/lib/whatsapp";
import { formatPrice } from "@/lib/utils";
import WhatsAppIcon from "./WhatsAppIcon";
import type { Product } from "@/lib/types";

export default function ProductCard({ product }: { product: Product }) {
  const img = product.images?.[0]?.url || product.image || "/images/hero-kulfi.jpg";

  return (
    <motion.article
      variants={fadeUpItem}
      whileHover={{ y: -8 }}
      className="group relative bg-card rounded-3xl overflow-hidden shadow-creamy border border-border/50 flex flex-col"
    >
      <Link href={`/menu/${product.slug}`} className="relative block aspect-[4/5] overflow-hidden bg-secondary">
        <Image
          src={img}
          alt={product.images?.[0]?.alt || product.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.08]"
        />
        {product.tag && (
          <span className="absolute top-4 left-4 rounded-full bg-background/90 backdrop-blur px-3 py-1 text-[10px] uppercase tracking-widest text-caramel font-medium">
            {product.tag}
          </span>
        )}
        {!product.available && (
          <span className="absolute top-4 right-4 rounded-full bg-destructive/90 px-3 py-1 text-[10px] uppercase tracking-widest text-destructive-foreground font-medium">
            Sold out
          </span>
        )}
      </Link>

      <div className="p-5 sm:p-6 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-3">
          <Link href={`/menu/${product.slug}`}>
            <h3 className="font-display text-2xl text-foreground leading-tight hover:text-caramel transition-colors">
              {product.name}
            </h3>
          </Link>
          <div className="text-right shrink-0">
            <div className="font-display text-xl text-caramel">{formatPrice(product.price)}</div>
            <div className="text-[10px] uppercase tracking-wider text-muted-foreground">
              {product.unit}
            </div>
          </div>
        </div>
        <p className="mt-2 text-sm text-muted-foreground leading-relaxed line-clamp-2">
          {product.shortDescription || product.description}
        </p>

        <div className="mt-5 pt-4 border-t border-border/60 flex items-center gap-3 mt-auto">
          <a
            href={whatsappOrder(product.name)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-whatsapp/10 text-whatsapp border border-whatsapp/30 px-3 py-2.5 text-sm font-medium hover:bg-whatsapp hover:text-white transition-colors"
          >
            <WhatsAppIcon className="w-4 h-4" />
            Order
          </a>
          <Link
            href={`/menu/${product.slug}`}
            className="rounded-full px-4 py-2.5 text-sm text-caramel font-medium hover:bg-secondary transition-colors whitespace-nowrap"
          >
            Details →
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
