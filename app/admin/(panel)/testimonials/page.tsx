"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Plus, Trash2, Loader2 } from "lucide-react";
import { adminFetch } from "@/lib/admin-api";
import { API_URL } from "@/lib/api";
import ImageUploader from "@/components/admin/ImageUploader";
import StarRating from "@/components/StarRating";
import type { Testimonial, ProductImage } from "@/lib/types";

export default function AdminTestimonialsPage() {
  const [items, setItems] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ name: "", role: "", quote: "", rating: 5 });
  const [photo, setPhoto] = useState<ProductImage[]>([]);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function load() {
    const res = await fetch(`${API_URL}/api/testimonials?all=true`).then((r) => r.json());
    setItems(res.testimonials || []);
    setLoading(false);
  }
  useEffect(() => {
    load();
  }, []);

  async function add(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!form.name || !form.quote) {
      setError("Name and quote are required.");
      return;
    }
    setSaving(true);
    try {
      await adminFetch("/testimonials", {
        method: "POST",
        json: {
          ...form,
          rating: Number(form.rating),
          photo: photo[0] ? { url: photo[0].url, publicId: photo[0].publicId } : undefined,
          order: items.length + 1,
        },
      });
      setForm({ name: "", role: "", quote: "", rating: 5 });
      setPhoto([]);
      await load();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setSaving(false);
    }
  }

  async function togglePublish(t: Testimonial) {
    const published = !t.published;
    setItems((prev) => prev.map((x) => (x._id === t._id ? { ...x, published } : x)));
    try {
      await adminFetch(`/testimonials/${t._id}`, { method: "PUT", json: { published } });
    } catch (e) {
      alert((e as Error).message);
    }
  }

  async function remove(t: Testimonial) {
    if (!confirm(`Delete review from ${t.name}?`)) return;
    try {
      await adminFetch(`/testimonials/${t._id}`, { method: "DELETE" });
      setItems((prev) => prev.filter((x) => x._id !== t._id));
    } catch (e) {
      alert((e as Error).message);
    }
  }

  const field =
    "w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-caramel";

  return (
    <div className="max-w-5xl">
      <h1 className="font-display text-3xl text-foreground mb-1">Testimonials</h1>
      <p className="text-sm text-muted-foreground mb-6">Customer reviews shown on the website.</p>

      <div className="grid lg:grid-cols-[380px_1fr] gap-6">
        <form onSubmit={add} className="rounded-2xl bg-card border border-border p-6 shadow-creamy space-y-4 h-fit">
          <h2 className="font-display text-xl text-foreground">New review</h2>
          <div>
            <label className="block text-sm mb-1.5 text-foreground/80">Customer photo (optional)</label>
            <ImageUploader value={photo} onChange={setPhoto} multiple={false} />
          </div>
          <div>
            <label className="block text-sm mb-1.5 text-foreground/80">Name</label>
            <input className={field} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </div>
          <div>
            <label className="block text-sm mb-1.5 text-foreground/80">Role / context</label>
            <input
              className={field}
              value={form.role}
              onChange={(e) => setForm({ ...form, role: e.target.value })}
              placeholder="Wedding order · Karnal"
            />
          </div>
          <div>
            <label className="block text-sm mb-1.5 text-foreground/80">Quote</label>
            <textarea
              className={`${field} min-h-24 resize-y`}
              value={form.quote}
              onChange={(e) => setForm({ ...form, quote: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-sm mb-1.5 text-foreground/80">Rating</label>
            <select
              className={field}
              value={form.rating}
              onChange={(e) => setForm({ ...form, rating: Number(e.target.value) })}
            >
              {[5, 4, 3, 2, 1].map((r) => (
                <option key={r} value={r}>
                  {r} star{r > 1 ? "s" : ""}
                </option>
              ))}
            </select>
          </div>
          {error && <p className="text-sm text-destructive">{error}</p>}
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-5 py-2.5 text-sm font-medium hover:opacity-90 disabled:opacity-60"
          >
            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus size={16} />} Add review
          </button>
        </form>

        <div>
          {loading ? (
            <div className="flex items-center gap-2 text-muted-foreground">
              <Loader2 className="w-5 h-5 animate-spin" /> Loading…
            </div>
          ) : items.length === 0 ? (
            <p className="text-muted-foreground">No reviews yet.</p>
          ) : (
            <div className="space-y-3">
              {items.map((t) => (
                <div key={t._id} className="rounded-2xl bg-card border border-border p-4 shadow-creamy flex gap-4">
                  {t.photo?.url ? (
                    <Image src={t.photo.url} alt={t.name} width={48} height={48} className="w-12 h-12 rounded-full object-cover shrink-0" />
                  ) : (
                    <span className="w-12 h-12 rounded-full bg-gradient-gold flex items-center justify-center font-display text-lg text-primary-foreground shrink-0">
                      {t.name.charAt(0)}
                    </span>
                  )}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-foreground">{t.name}</span>
                      <StarRating rating={t.rating} size={13} />
                    </div>
                    {t.role && <div className="text-xs text-muted-foreground">{t.role}</div>}
                    <p className="mt-1 text-sm text-foreground/80 line-clamp-2">“{t.quote}”</p>
                  </div>
                  <div className="flex flex-col items-end gap-2 shrink-0">
                    <button
                      onClick={() => remove(t)}
                      className="w-8 h-8 rounded-lg flex items-center justify-center text-destructive hover:bg-destructive/10"
                      aria-label="Delete"
                    >
                      <Trash2 size={15} />
                    </button>
                    <button
                      onClick={() => togglePublish(t)}
                      className={`text-[10px] uppercase tracking-wide px-2 py-1 rounded-full ${
                        t.published ? "bg-pistachio/20 text-caramel" : "bg-secondary text-muted-foreground"
                      }`}
                    >
                      {t.published ? "Published" : "Hidden"}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
