"use client";

import { useState } from "react";
import { API_URL } from "@/lib/api";
import { whatsappBulk } from "@/lib/whatsapp";
import WhatsAppIcon from "./WhatsAppIcon";

const EVENT_TYPES = [
  "Wedding",
  "Party",
  "Corporate Event",
  "Function",
  "Birthday Celebration",
  "Other",
];

const empty = {
  name: "",
  phone: "",
  eventDate: "",
  eventType: "",
  guests: "",
  message: "",
};

export default function BulkOrderForm() {
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [error, setError] = useState("");

  const update = (k: keyof typeof form) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const waHref = whatsappBulk({
    name: form.name,
    phone: form.phone,
    eventType: form.eventType,
    date: form.eventDate,
    guests: form.guests,
    requirements: form.message,
  });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!form.name || !form.phone) {
      setError("Please add your name and phone number.");
      return;
    }
    setStatus("sending");
    try {
      // Save the enquiry for admin follow-up (best-effort — WhatsApp opens regardless).
      await fetch(`${API_URL}/api/bulk-orders`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, guests: Number(form.guests) || 0 }),
      });
      setStatus("done");
    } catch {
      setStatus("done"); // don't block the user from reaching WhatsApp
    }
    window.open(waHref, "_blank", "noopener,noreferrer");
  }

  const field =
    "w-full rounded-xl border border-border bg-card px-4 py-3 text-sm outline-none focus:border-caramel focus:ring-2 focus:ring-ring/30 transition";

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm mb-1.5 text-foreground/80">Name *</label>
          <input className={field} value={form.name} onChange={update("name")} placeholder="Your name" />
        </div>
        <div>
          <label className="block text-sm mb-1.5 text-foreground/80">Phone *</label>
          <input
            className={field}
            value={form.phone}
            onChange={update("phone")}
            placeholder="+91 …"
            type="tel"
          />
        </div>
        <div>
          <label className="block text-sm mb-1.5 text-foreground/80">Event Date</label>
          <input className={field} value={form.eventDate} onChange={update("eventDate")} type="date" />
        </div>
        <div>
          <label className="block text-sm mb-1.5 text-foreground/80">Event Type</label>
          <select className={field} value={form.eventType} onChange={update("eventType")}>
            <option value="">Select…</option>
            {EVENT_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label className="block text-sm mb-1.5 text-foreground/80">Number of Guests</label>
          <input
            className={field}
            value={form.guests}
            onChange={update("guests")}
            type="number"
            min={1}
            placeholder="e.g. 250"
          />
        </div>
        <div className="sm:col-span-2">
          <label className="block text-sm mb-1.5 text-foreground/80">Message / Requirements</label>
          <textarea
            className={`${field} min-h-28 resize-y`}
            value={form.message}
            onChange={update("message")}
            placeholder="Which items, delivery details, timing…"
          />
        </div>
      </div>

      {error && <p className="text-sm text-destructive">{error}</p>}
      {status === "done" && (
        <p className="text-sm text-caramel">
          Thanks! We’ve opened WhatsApp with your details — hit send and we’ll get back with a quote.
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-whatsapp text-white px-6 py-4 font-medium hover:-translate-y-0.5 transition-transform disabled:opacity-60 shadow-lg shadow-whatsapp/30"
      >
        <WhatsAppIcon className="w-5 h-5" />
        {status === "sending" ? "Preparing…" : "Get Quote on WhatsApp"}
      </button>
      <p className="text-center text-xs text-muted-foreground">
        We’ll also save your enquiry so our team can follow up.
      </p>
    </form>
  );
}
