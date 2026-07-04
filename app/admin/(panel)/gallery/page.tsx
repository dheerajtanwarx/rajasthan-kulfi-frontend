"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Plus, Trash2, Loader2 } from "lucide-react";
import { adminFetch, uploadImage } from "@/lib/admin-api";
import { API_URL } from "@/lib/api";
import type { GalleryItem } from "@/lib/types";

const CATEGORIES: GalleryItem["category"][] = ["products", "store", "events", "customers"];

export default function AdminGalleryPage() {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<GalleryItem["category"]>("products");
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  async function load() {
    const res = await fetch(`${API_URL}/api/gallery`).then((r) => r.json());
    setItems(res.items || []);
    setLoading(false);
  }
  useEffect(() => {
    load();
  }, []);

  async function handleFile(file: File | undefined) {
    if (!file) return;
    setError("");
    setUploading(true);
    try {
      const res = await uploadImage(file);
      await adminFetch("/gallery", {
        method: "POST",
        json: {
          title,
          category,
          image: { url: res.url, publicId: res.publicId, width: res.width, height: res.height },
          order: items.length,
        },
      });
      setTitle("");
      await load();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setUploading(false);
    }
  }

  async function remove(item: GalleryItem) {
    if (!confirm("Delete this photo?")) return;
    try {
      await adminFetch(`/gallery/${item._id}`, { method: "DELETE" });
      setItems((prev) => prev.filter((x) => x._id !== item._id));
    } catch (e) {
      alert((e as Error).message);
    }
  }

  const field =
    "w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-caramel";

  return (
    <div className="max-w-5xl">
      <h1 className="font-display text-3xl text-foreground mb-1">Gallery</h1>
      <p className="text-sm text-muted-foreground mb-6">Photos of your products, store, events and customers.</p>

      <div className="rounded-2xl bg-card border border-border p-6 shadow-creamy mb-8">
        <h2 className="font-display text-xl text-foreground mb-4">Add photo</h2>
        <div className="grid sm:grid-cols-3 gap-4 items-end">
          <div>
            <label className="block text-sm mb-1.5 text-foreground/80">Title (optional)</label>
            <input className={field} value={title} onChange={(e) => setTitle(e.target.value)} />
          </div>
          <div>
            <label className="block text-sm mb-1.5 text-foreground/80">Category</label>
            <select
              className={field}
              value={category}
              onChange={(e) => setCategory(e.target.value as GalleryItem["category"])}
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c} className="capitalize">
                  {c}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm mb-1.5 text-foreground/80">Image</label>
            <label className="inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-5 py-2.5 text-sm font-medium hover:opacity-90 cursor-pointer w-fit">
              {uploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus size={16} />}
              {uploading ? "Uploading…" : "Upload & add"}
              <input
                type="file"
                accept="image/*"
                className="hidden"
                disabled={uploading}
                onChange={(e) => handleFile(e.target.files?.[0])}
              />
            </label>
          </div>
        </div>
        {error && <p className="mt-3 text-sm text-destructive">{error}</p>}
      </div>

      {loading ? (
        <div className="flex items-center gap-2 text-muted-foreground">
          <Loader2 className="w-5 h-5 animate-spin" /> Loading…
        </div>
      ) : items.length === 0 ? (
        <p className="text-muted-foreground">No photos yet.</p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {items.map((item) => (
            <div key={item._id} className="relative aspect-square rounded-xl overflow-hidden border border-border group">
              <Image src={item.image.url} alt={item.title || ""} fill sizes="200px" className="object-cover" />
              <span className="absolute bottom-0 inset-x-0 px-2 py-1 text-[10px] text-white bg-black/50 capitalize">
                {item.category}
              </span>
              <button
                onClick={() => remove(item)}
                className="absolute top-2 right-2 w-8 h-8 rounded-full bg-black/60 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition"
                aria-label="Delete"
              >
                <Trash2 size={15} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
