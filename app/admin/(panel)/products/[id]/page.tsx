"use client";

import { use, useEffect, useState } from "react";
import Link from "next/link";
import { ChevronLeft, Loader2 } from "lucide-react";
import { API_URL } from "@/lib/api";
import ProductForm from "@/components/admin/ProductForm";
import type { Product } from "@/lib/types";

export default function EditProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const [product, setProduct] = useState<Product | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`${API_URL}/api/products/${id}`)
      .then((r) => r.json())
      .then((d) => {
        if (d.product) setProduct(d.product);
        else setError("Product not found.");
      })
      .catch((e) => setError(e.message));
  }, [id]);

  return (
    <div>
      <Link
        href="/admin/products"
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-caramel mb-4"
      >
        <ChevronLeft size={16} /> Products
      </Link>
      <h1 className="font-display text-3xl text-foreground mb-6">Edit product</h1>
      {error ? (
        <p className="text-destructive">{error}</p>
      ) : !product ? (
        <div className="flex items-center gap-2 text-muted-foreground">
          <Loader2 className="w-5 h-5 animate-spin" /> Loading…
        </div>
      ) : (
        <ProductForm product={product} />
      )}
    </div>
  );
}
