"use client";

import { useEffect, useState } from "react";
import { Loader2, Trash2, Phone } from "lucide-react";
import { adminFetch } from "@/lib/admin-api";
import type { BulkOrder } from "@/lib/types";

const STATUSES: BulkOrder["status"][] = ["new", "contacted", "confirmed", "closed"];

const statusColor: Record<BulkOrder["status"], string> = {
  new: "bg-saffron/20 text-caramel",
  contacted: "bg-pistachio/20 text-caramel",
  confirmed: "bg-primary/15 text-primary",
  closed: "bg-secondary text-muted-foreground",
};

export default function AdminBulkOrdersPage() {
  const [orders, setOrders] = useState<BulkOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    adminFetch<{ orders: BulkOrder[] }>("/bulk-orders")
      .then((d) => setOrders(d.orders))
      .catch((e) => setError((e as Error).message))
      .finally(() => setLoading(false));
  }, []);

  async function updateStatus(o: BulkOrder, status: BulkOrder["status"]) {
    setOrders((prev) => prev.map((x) => (x._id === o._id ? { ...x, status } : x)));
    try {
      await adminFetch(`/bulk-orders/${o._id}`, { method: "PATCH", json: { status } });
    } catch (e) {
      alert((e as Error).message);
    }
  }

  async function remove(o: BulkOrder) {
    if (!confirm(`Delete enquiry from ${o.name}?`)) return;
    try {
      await adminFetch(`/bulk-orders/${o._id}`, { method: "DELETE" });
      setOrders((prev) => prev.filter((x) => x._id !== o._id));
    } catch (e) {
      alert((e as Error).message);
    }
  }

  return (
    <div className="max-w-5xl">
      <h1 className="font-display text-3xl text-foreground mb-1">Bulk Orders</h1>
      <p className="text-sm text-muted-foreground mb-6">Event & bulk enquiries from the website.</p>

      {loading ? (
        <div className="flex items-center gap-2 text-muted-foreground">
          <Loader2 className="w-5 h-5 animate-spin" /> Loading…
        </div>
      ) : error ? (
        <p className="text-destructive">{error}</p>
      ) : orders.length === 0 ? (
        <p className="text-muted-foreground">No enquiries yet.</p>
      ) : (
        <div className="space-y-4">
          {orders.map((o) => (
            <div key={o._id} className="rounded-2xl bg-card border border-border p-5 shadow-creamy">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-medium text-foreground text-lg">{o.name}</h3>
                    <span className={`text-[10px] uppercase tracking-wide px-2 py-0.5 rounded-full ${statusColor[o.status]}`}>
                      {o.status}
                    </span>
                  </div>
                  <a
                    href={`tel:${o.phone}`}
                    className="mt-1 inline-flex items-center gap-1.5 text-sm text-caramel hover:underline"
                  >
                    <Phone size={13} /> {o.phone}
                  </a>
                </div>
                <button
                  onClick={() => remove(o)}
                  className="w-9 h-9 rounded-lg flex items-center justify-center text-destructive hover:bg-destructive/10 transition"
                  aria-label="Delete"
                >
                  <Trash2 size={16} />
                </button>
              </div>

              <div className="mt-3 grid sm:grid-cols-3 gap-2 text-sm text-muted-foreground">
                <div><span className="text-foreground/60">Event:</span> {o.eventType || "—"}</div>
                <div><span className="text-foreground/60">Date:</span> {o.eventDate || "—"}</div>
                <div><span className="text-foreground/60">Guests:</span> {o.guests || "—"}</div>
              </div>
              {o.message && (
                <p className="mt-3 text-sm text-foreground/80 bg-secondary/50 rounded-xl p-3">{o.message}</p>
              )}

              <div className="mt-4 flex flex-wrap gap-2">
                {STATUSES.map((s) => (
                  <button
                    key={s}
                    onClick={() => updateStatus(o, s)}
                    className={`text-xs rounded-full px-3 py-1.5 border transition capitalize ${
                      o.status === s
                        ? "bg-primary text-primary-foreground border-primary"
                        : "border-border text-foreground/70 hover:bg-secondary"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
