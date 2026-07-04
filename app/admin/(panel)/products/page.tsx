"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Plus, Pencil, Trash2, Loader2, Search } from "lucide-react";
import { adminFetch } from "@/lib/admin-api";
import { API_URL } from "@/lib/api";
import { formatPrice } from "@/lib/utils";
import type { Product } from "@/lib/types";

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [deleting, setDeleting] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    const res = await fetch(`${API_URL}/api/products`).then((r) => r.json());
    setProducts(res.products || []);
    setLoading(false);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  async function handleDelete(p: Product) {
    if (!confirm(`Delete "${p.name}"? This also removes its images.`)) return;
    setDeleting(p._id);
    try {
      await adminFetch(`/products/${p._id}`, { method: "DELETE" });
      setProducts((prev) => prev.filter((x) => x._id !== p._id));
    } catch (e) {
      alert((e as Error).message);
    } finally {
      setDeleting(null);
    }
  }

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <div className="max-w-5xl">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="font-display text-3xl text-foreground">Products</h1>
          <p className="text-sm text-muted-foreground">{products.length} items in your menu</p>
        </div>
        <Link
          href="/admin/products/new"
          className="inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-5 py-2.5 text-sm font-medium hover:opacity-90 transition"
        >
          <Plus size={16} /> Add product
        </Link>
      </div>

      <div className="relative max-w-sm mb-5">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search products…"
          className="w-full rounded-full border border-border bg-card pl-11 pr-4 py-2.5 text-sm outline-none focus:border-caramel"
        />
      </div>

      {loading ? (
        <div className="flex items-center gap-2 text-muted-foreground py-10">
          <Loader2 className="w-5 h-5 animate-spin" /> Loading…
        </div>
      ) : (
        <div className="rounded-2xl bg-card border border-border shadow-creamy overflow-hidden">
          {filtered.length === 0 ? (
            <p className="p-8 text-center text-muted-foreground text-sm">No products found.</p>
          ) : (
            <ul className="divide-y divide-border">
              {filtered.map((p) => (
                <li key={p._id} className="flex items-center gap-4 p-3 sm:p-4">
                  <div className="relative w-14 h-14 rounded-xl overflow-hidden bg-secondary shrink-0">
                    {p.images?.[0]?.url && (
                      <Image src={p.images[0].url} alt="" fill sizes="56px" className="object-cover" />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-foreground truncate">{p.name}</span>
                      {p.featured && (
                        <span className="text-[10px] uppercase tracking-wide bg-saffron/20 text-caramel px-2 py-0.5 rounded-full">
                          Featured
                        </span>
                      )}
                      {!p.available && (
                        <span className="text-[10px] uppercase tracking-wide bg-destructive/15 text-destructive px-2 py-0.5 rounded-full">
                          Hidden
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-muted-foreground capitalize">
                      {(p.categoryName || p.category).replace(/-/g, " ")} · {formatPrice(p.price)}
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <Link
                      href={`/admin/products/${p._id}`}
                      className="w-9 h-9 rounded-lg flex items-center justify-center text-foreground/70 hover:bg-secondary transition"
                      aria-label="Edit"
                    >
                      <Pencil size={16} />
                    </Link>
                    <button
                      onClick={() => handleDelete(p)}
                      disabled={deleting === p._id}
                      className="w-9 h-9 rounded-lg flex items-center justify-center text-destructive hover:bg-destructive/10 transition"
                      aria-label="Delete"
                    >
                      {deleting === p._id ? (
                        <Loader2 size={16} className="animate-spin" />
                      ) : (
                        <Trash2 size={16} />
                      )}
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
