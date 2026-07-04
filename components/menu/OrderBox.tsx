"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import WhatsAppButton from "@/components/WhatsAppButton";
import { whatsappOrder } from "@/lib/whatsapp";
import { formatPrice } from "@/lib/utils";
import type { Product } from "@/lib/types";

export default function OrderBox({ product }: { product: Product }) {
  const [qty, setQty] = useState(1);

  return (
    <div className="rounded-3xl bg-card border border-border p-6 shadow-creamy">
      <div className="flex items-end justify-between">
        <div>
          <div className="font-display text-3xl text-caramel">{formatPrice(product.price)}</div>
          <div className="text-xs uppercase tracking-wider text-muted-foreground">
            {product.unit}
          </div>
        </div>
        <span
          className={`rounded-full px-3 py-1 text-xs font-medium ${
            product.available
              ? "bg-pistachio/20 text-caramel"
              : "bg-destructive/15 text-destructive"
          }`}
        >
          {product.available ? "Available today" : "Currently unavailable"}
        </span>
      </div>

      <div className="mt-6 flex items-center gap-4">
        <span className="text-sm text-muted-foreground">Quantity</span>
        <div className="flex items-center rounded-full border border-border overflow-hidden">
          <button
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            className="w-10 h-10 flex items-center justify-center hover:bg-secondary transition"
            aria-label="Decrease quantity"
          >
            <Minus size={16} />
          </button>
          <span className="w-10 text-center font-medium tabular-nums">{qty}</span>
          <button
            onClick={() => setQty((q) => q + 1)}
            className="w-10 h-10 flex items-center justify-center hover:bg-secondary transition"
            aria-label="Increase quantity"
          >
            <Plus size={16} />
          </button>
        </div>
      </div>

      <WhatsAppButton
        href={whatsappOrder(product.name, qty)}
        size="lg"
        className="mt-6 w-full"
      >
        Order {qty > 1 ? `${qty} ` : ""}on WhatsApp
      </WhatsAppButton>
      <p className="mt-3 text-center text-xs text-muted-foreground">
        Prices may vary by season · Confirm availability on WhatsApp
      </p>
    </div>
  );
}
