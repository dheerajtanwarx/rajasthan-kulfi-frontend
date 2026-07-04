"use client";

import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import ProductForm from "@/components/admin/ProductForm";

export default function NewProductPage() {
  return (
    <div>
      <Link
        href="/admin/products"
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-caramel mb-4"
      >
        <ChevronLeft size={16} /> Products
      </Link>
      <h1 className="font-display text-3xl text-foreground mb-6">Add product</h1>
      <ProductForm />
    </div>
  );
}
