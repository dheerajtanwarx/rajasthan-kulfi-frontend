import type { Metadata } from "next";
import { site } from "@/lib/site";
import SectionHeading from "@/components/SectionHeading";
import BulkOrderForm from "@/components/BulkOrderForm";
import { Reveal } from "@/components/motion/Reveal";
import { PartyPopper, HeartHandshake, Building2, Cake, Users } from "lucide-react";

export const metadata: Metadata = {
  title: "Bulk Orders — Weddings, Parties & Events",
  description:
    "Order kulfi, faluda and rabdi in bulk for weddings, parties, corporate events, functions and birthdays in Karnal. Get a quick quote on WhatsApp.",
  alternates: { canonical: "/bulk-orders" },
};

const occasions = [
  { icon: HeartHandshake, title: "Weddings", text: "Live kulfi counters & thousands of servings." },
  { icon: PartyPopper, title: "Parties", text: "Faluda, rabdi & shakes for any crowd." },
  { icon: Building2, title: "Corporate", text: "Office festivals and client events." },
  { icon: Cake, title: "Birthdays", text: "Sweet spreads kids and elders both love." },
  { icon: Users, title: "Functions", text: "Poojas, reunions and community gatherings." },
];

export default function BulkOrdersPage() {
  return (
    <>
      <section className="pt-32 pb-14 px-6 bg-hero-gradient">
        <SectionHeading
          eyebrow="Bulk & Event Orders"
          title={<>Kulfi for your <span className="font-script text-caramel italic">celebrations</span></>}
          subtitle={`From 50 guests to 5,000 — ${site.name} caters weddings, parties and functions across Karnal with the same handmade quality.`}
        />
      </section>

      <section className="py-14 px-6 bg-background">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-5 gap-10">
          {/* Occasions */}
          <div className="lg:col-span-2">
            <Reveal>
              <h2 className="font-display text-2xl text-foreground mb-6">We cater for</h2>
              <div className="space-y-3">
                {occasions.map((o) => (
                  <div
                    key={o.title}
                    className="flex items-start gap-4 rounded-2xl bg-card border border-border/60 p-4 shadow-creamy"
                  >
                    <span className="w-11 h-11 rounded-full bg-gradient-gold flex items-center justify-center shrink-0">
                      <o.icon className="w-5 h-5 text-primary-foreground" />
                    </span>
                    <div>
                      <h3 className="font-display text-lg text-foreground">{o.title}</h3>
                      <p className="text-sm text-muted-foreground">{o.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            <Reveal delay={0.1} className="rounded-3xl bg-cream-gradient border border-border p-6 sm:p-8 shadow-creamy">
              <h2 className="font-display text-2xl text-foreground mb-1">Get a quote</h2>
              <p className="text-sm text-muted-foreground mb-6">
                Fill this in and we’ll open WhatsApp with your details pre-filled.
              </p>
              <BulkOrderForm />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
