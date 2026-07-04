"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  IceCream,
  FolderTree,
  Star,
  Images,
  PartyPopper,
  CircleCheck,
  Loader2,
  Plus,
} from "lucide-react";
import { adminFetch } from "@/lib/admin-api";
import type { DashboardStats } from "@/lib/types";

const cardDefs = [
  { key: "products", label: "Products", icon: IceCream, href: "/admin/products" },
  { key: "availableProducts", label: "Available", icon: CircleCheck, href: "/admin/products" },
  { key: "categories", label: "Categories", icon: FolderTree, href: "/admin/categories" },
  { key: "totalBulkOrders", label: "Bulk Orders", icon: PartyPopper, href: "/admin/bulk-orders" },
  { key: "testimonials", label: "Testimonials", icon: Star, href: "/admin/testimonials" },
  { key: "galleryItems", label: "Gallery", icon: Images, href: "/admin/gallery" },
] as const;

export default function DashboardPage() {
  const [data, setData] = useState<DashboardStats | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    adminFetch<DashboardStats>("/stats")
      .then(setData)
      .catch((e) => setError((e as Error).message));
  }, []);

  if (error)
    return <p className="text-destructive">Failed to load stats: {error}</p>;
  if (!data)
    return (
      <div className="flex items-center gap-2 text-muted-foreground">
        <Loader2 className="w-5 h-5 animate-spin" /> Loading dashboard…
      </div>
    );

  return (
    <div className="max-w-6xl">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="font-display text-3xl text-foreground">Dashboard</h1>
          <p className="text-sm text-muted-foreground">
            Overview of your catalog and enquiries.
          </p>
        </div>
        <Link
          href="/admin/products/new"
          className="inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-5 py-2.5 text-sm font-medium hover:opacity-90 transition"
        >
          <Plus size={16} /> Add product
        </Link>
      </div>

      {data.stats.newBulkOrders > 0 && (
        <Link
          href="/admin/bulk-orders"
          className="block mb-6 rounded-2xl bg-saffron/15 border border-saffron/30 px-5 py-4 text-sm text-caramel hover:bg-saffron/20 transition"
        >
          🔔 You have <strong>{data.stats.newBulkOrders}</strong> new bulk-order{" "}
          {data.stats.newBulkOrders === 1 ? "enquiry" : "enquiries"} to follow up.
        </Link>
      )}

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {cardDefs.map((c) => (
          <Link
            key={c.key}
            href={c.href}
            className="rounded-2xl bg-card border border-border p-5 shadow-creamy hover:-translate-y-0.5 transition-transform"
          >
            <c.icon className="w-7 h-7 text-caramel" />
            <div className="mt-3 font-display text-3xl text-foreground">
              {data.stats[c.key as keyof typeof data.stats]}
            </div>
            <div className="text-sm text-muted-foreground">{c.label}</div>
          </Link>
        ))}
      </div>

      <div className="mt-8 grid lg:grid-cols-2 gap-6">
        <div className="rounded-2xl bg-card border border-border p-6 shadow-creamy">
          <h2 className="font-display text-xl text-foreground mb-4">Recent enquiries</h2>
          {data.recentOrders.length === 0 ? (
            <p className="text-sm text-muted-foreground">No enquiries yet.</p>
          ) : (
            <ul className="divide-y divide-border">
              {data.recentOrders.map((o) => (
                <li key={o._id} className="py-3 flex items-center justify-between gap-3">
                  <div>
                    <div className="font-medium text-foreground">{o.name}</div>
                    <div className="text-xs text-muted-foreground">
                      {o.eventType || "Event"} · {o.guests || "—"} guests · {o.phone}
                    </div>
                  </div>
                  <span className="text-xs rounded-full bg-secondary px-2.5 py-1 capitalize text-foreground/70">
                    {o.status}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="rounded-2xl bg-card border border-border p-6 shadow-creamy">
          <h2 className="font-display text-xl text-foreground mb-4">Products by category</h2>
          {data.byCategory.length === 0 ? (
            <p className="text-sm text-muted-foreground">No products yet.</p>
          ) : (
            <ul className="space-y-3">
              {data.byCategory.map((c) => {
                const max = Math.max(...data.byCategory.map((x) => x.count));
                return (
                  <li key={c._id}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="capitalize text-foreground/80">
                        {c._id.replace(/-/g, " ")}
                      </span>
                      <span className="text-muted-foreground">{c.count}</span>
                    </div>
                    <div className="h-2 rounded-full bg-secondary overflow-hidden">
                      <div
                        className="h-full bg-gradient-gold rounded-full"
                        style={{ width: `${(c.count / max) * 100}%` }}
                      />
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
