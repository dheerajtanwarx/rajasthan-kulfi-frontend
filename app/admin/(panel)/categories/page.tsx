"use client";

import { useCallback, useEffect, useState } from "react";
import { Plus, Trash2, Loader2 } from "lucide-react";
import { adminFetch } from "@/lib/admin-api";
import { API_URL } from "@/lib/api";
import type { Category } from "@/lib/types";

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    const res = await fetch(`${API_URL}/api/categories`).then((r) => r.json());
    setCategories(res.categories || []);
    setLoading(false);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  async function add(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!name.trim()) return;
    setSaving(true);
    try {
      await adminFetch("/categories", {
        method: "POST",
        json: { name: name.trim(), description: description.trim(), order: categories.length + 1 },
      });
      setName("");
      setDescription("");
      await load();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setSaving(false);
    }
  }

  async function remove(c: Category) {
    if (!confirm(`Delete category "${c.name}"? Products keep their category tag.`)) return;
    try {
      await adminFetch(`/categories/${c._id}`, { method: "DELETE" });
      setCategories((prev) => prev.filter((x) => x._id !== c._id));
    } catch (e) {
      alert((e as Error).message);
    }
  }

  const field =
    "w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-caramel";

  return (
    <div className="max-w-4xl">
      <h1 className="font-display text-3xl text-foreground mb-1">Categories</h1>
      <p className="text-sm text-muted-foreground mb-6">Organise your menu into sections.</p>

      <div className="grid md:grid-cols-2 gap-6">
        <form onSubmit={add} className="rounded-2xl bg-card border border-border p-6 shadow-creamy space-y-4 h-fit">
          <h2 className="font-display text-xl text-foreground">New category</h2>
          <div>
            <label className="block text-sm mb-1.5 text-foreground/80">Name</label>
            <input className={field} value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Seasonal Specials" />
          </div>
          <div>
            <label className="block text-sm mb-1.5 text-foreground/80">Description</label>
            <input className={field} value={description} onChange={(e) => setDescription(e.target.value)} />
          </div>
          {error && <p className="text-sm text-destructive">{error}</p>}
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-5 py-2.5 text-sm font-medium hover:opacity-90 disabled:opacity-60"
          >
            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus size={16} />} Add
          </button>
        </form>

        <div className="rounded-2xl bg-card border border-border shadow-creamy overflow-hidden">
          {loading ? (
            <div className="p-6 flex items-center gap-2 text-muted-foreground">
              <Loader2 className="w-5 h-5 animate-spin" /> Loading…
            </div>
          ) : (
            <ul className="divide-y divide-border">
              {categories.map((c) => (
                <li key={c._id} className="flex items-center justify-between gap-3 p-4">
                  <div>
                    <div className="font-medium text-foreground">{c.name}</div>
                    <div className="text-xs text-muted-foreground">{c.productCount || 0} products</div>
                  </div>
                  <button
                    onClick={() => remove(c)}
                    className="w-9 h-9 rounded-lg flex items-center justify-center text-destructive hover:bg-destructive/10 transition"
                    aria-label="Delete"
                  >
                    <Trash2 size={16} />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
