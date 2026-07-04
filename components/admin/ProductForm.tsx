"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { adminFetch } from "@/lib/admin-api";
import { API_URL } from "@/lib/api";
import ImageUploader from "./ImageUploader";
import type { Product, Category, ProductImage } from "@/lib/types";

type FormState = {
  name: string;
  category: string;
  tag: string;
  price: string;
  unit: string;
  shortDescription: string;
  description: string;
  ingredients: string;
  available: boolean;
  featured: boolean;
  images: ProductImage[];
};

const empty: FormState = {
  name: "",
  category: "",
  tag: "",
  price: "",
  unit: "per plate",
  shortDescription: "",
  description: "",
  ingredients: "",
  available: true,
  featured: false,
  images: [],
};

export default function ProductForm({ product }: { product?: Product }) {
  const router = useRouter();
  const [categories, setCategories] = useState<Category[]>([]);
  const [form, setForm] = useState<FormState>(
    product
      ? {
          name: product.name,
          category: product.category,
          tag: product.tag || "",
          price: String(product.price),
          unit: product.unit || "per plate",
          shortDescription: product.shortDescription || "",
          description: product.description || "",
          ingredients: (product.ingredients || []).join(", "),
          available: product.available,
          featured: product.featured || false,
          images: product.images || [],
        }
      : empty
  );
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`${API_URL}/api/categories`)
      .then((r) => r.json())
      .then((d) => {
        setCategories(d.categories || []);
        setForm((f) => (f.category ? f : { ...f, category: d.categories?.[0]?.slug || "" }));
      })
      .catch(() => {});
  }, []);

  function set<K extends keyof FormState>(key: K, val: FormState[K]) {
    setForm((f) => ({ ...f, [key]: val }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!form.name || !form.category || !form.price) {
      setError("Name, category and price are required.");
      return;
    }
    setSaving(true);
    const categoryName = categories.find((c) => c.slug === form.category)?.name || "";
    const payload = {
      name: form.name,
      category: form.category,
      categoryName,
      tag: form.tag,
      price: Number(form.price),
      unit: form.unit,
      shortDescription: form.shortDescription,
      description: form.description,
      ingredients: form.ingredients
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      available: form.available,
      featured: form.featured,
      images: form.images,
    };
    try {
      if (product) {
        await adminFetch(`/products/${product._id}`, { method: "PUT", json: payload });
      } else {
        await adminFetch(`/products`, { method: "POST", json: payload });
      }
      router.push("/admin/products");
      router.refresh();
    } catch (err) {
      setError((err as Error).message);
      setSaving(false);
    }
  }

  const field =
    "w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-caramel focus:ring-2 focus:ring-ring/30 transition";
  const label = "block text-sm mb-1.5 text-foreground/80";

  return (
    <form onSubmit={handleSubmit} className="max-w-3xl space-y-5">
      <div className="rounded-2xl bg-card border border-border p-6 shadow-creamy space-y-5">
        <div>
          <label className={label}>Product images</label>
          <ImageUploader value={form.images} onChange={(imgs) => set("images", imgs)} />
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className={label}>Name *</label>
            <input className={field} value={form.name} onChange={(e) => set("name", e.target.value)} />
          </div>
          <div>
            <label className={label}>Category *</label>
            <select className={field} value={form.category} onChange={(e) => set("category", e.target.value)}>
              {categories.map((c) => (
                <option key={c._id} value={c.slug}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className={label}>Tag (e.g. Signature)</label>
            <input className={field} value={form.tag} onChange={(e) => set("tag", e.target.value)} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={label}>Price (₹) *</label>
              <input
                className={field}
                type="number"
                min={0}
                value={form.price}
                onChange={(e) => set("price", e.target.value)}
              />
            </div>
            <div>
              <label className={label}>Unit</label>
              <input className={field} value={form.unit} onChange={(e) => set("unit", e.target.value)} />
            </div>
          </div>
        </div>

        <div>
          <label className={label}>Short description</label>
          <input
            className={field}
            value={form.shortDescription}
            onChange={(e) => set("shortDescription", e.target.value)}
            placeholder="One-line summary shown on cards"
          />
        </div>
        <div>
          <label className={label}>Full description</label>
          <textarea
            className={`${field} min-h-24 resize-y`}
            value={form.description}
            onChange={(e) => set("description", e.target.value)}
          />
        </div>
        <div>
          <label className={label}>Ingredients (comma separated)</label>
          <input
            className={field}
            value={form.ingredients}
            onChange={(e) => set("ingredients", e.target.value)}
            placeholder="Milk, Saffron, Pistachio"
          />
        </div>

        <div className="flex flex-wrap gap-6">
          <label className="flex items-center gap-2 text-sm cursor-pointer">
            <input
              type="checkbox"
              checked={form.available}
              onChange={(e) => set("available", e.target.checked)}
              className="w-4 h-4 accent-[var(--color-primary)]"
            />
            Available
          </label>
          <label className="flex items-center gap-2 text-sm cursor-pointer">
            <input
              type="checkbox"
              checked={form.featured}
              onChange={(e) => set("featured", e.target.checked)}
              className="w-4 h-4 accent-[var(--color-primary)]"
            />
            Featured on homepage
          </label>
        </div>
      </div>

      {error && <p className="text-sm text-destructive">{error}</p>}

      <div className="flex gap-3">
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-6 py-3 font-medium hover:opacity-90 transition disabled:opacity-60"
        >
          {saving && <Loader2 className="w-4 h-4 animate-spin" />}
          {product ? "Save changes" : "Create product"}
        </button>
        <button
          type="button"
          onClick={() => router.push("/admin/products")}
          className="rounded-full border border-border px-6 py-3 text-sm hover:bg-secondary transition"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
