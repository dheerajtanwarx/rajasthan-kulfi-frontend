import type { Metadata } from "next";
import { site } from "@/lib/site";
import SectionHeading from "@/components/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import WhatsAppButton from "@/components/WhatsAppButton";
import { whatsappGeneral } from "@/lib/whatsapp";
import { MapPin, Phone, Clock, Mail, Navigation } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact & Visit Us in Karnal",
  description:
    "Visit Rajasthan Kulfi Bhandar in Karnal, Haryana. Find our address, phone number, business hours and order on WhatsApp.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const cards = [
    {
      icon: MapPin,
      title: "Address",
      lines: [site.address.line1, site.address.line2],
    },
    {
      icon: Phone,
      title: "Phone",
      lines: site.phones,
      hrefs: site.phones.map((p) => `tel:${p.replace(/\s/g, "")}`),
    },
    {
      icon: Clock,
      title: "Hours",
      lines: ["Open daily", "11:00 AM – 11:00 PM"],
    },
    {
      icon: Mail,
      title: "Email",
      lines: [site.email],
      hrefs: [`mailto:${site.email}`],
    },
  ];

  return (
    <>
      <section className="pt-32 pb-14 px-6 bg-hero-gradient">
        <SectionHeading
          eyebrow="Contact"
          title={<>Come <span className="font-script text-caramel italic">visit</span> us</>}
          subtitle={`Find us in the heart of ${site.city}. Walk in for a fresh kulfi, or order ahead on WhatsApp.`}
        />
      </section>

      <section className="py-14 px-6 bg-background">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-10 items-start">
          {/* Info */}
          <div>
            <div className="grid sm:grid-cols-2 gap-4">
              {cards.map((c) => (
                <Reveal key={c.title} className="rounded-2xl bg-card border border-border/60 p-6 shadow-creamy">
                  <span className="w-11 h-11 rounded-full bg-gradient-gold flex items-center justify-center">
                    <c.icon className="w-5 h-5 text-primary-foreground" />
                  </span>
                  <h3 className="mt-4 font-display text-lg text-foreground">{c.title}</h3>
                  <div className="mt-1 text-sm text-muted-foreground space-y-0.5">
                    {c.lines.map((line, i) =>
                      c.hrefs?.[i] ? (
                        <a key={line} href={c.hrefs[i]} className="block hover:text-caramel transition">
                          {line}
                        </a>
                      ) : (
                        <p key={line}>{line}</p>
                      )
                    )}
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.1} className="mt-6 rounded-2xl bg-cream-gradient border border-border p-6 shadow-creamy">
              <h3 className="font-display text-xl text-foreground">Order or enquire instantly</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">
                The fastest way to reach us is on WhatsApp.
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <WhatsAppButton href={whatsappGeneral()} size="lg">
                  Chat on WhatsApp
                </WhatsAppButton>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${site.address.mapsQuery}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-caramel/40 px-6 py-3.5 font-medium text-foreground hover:bg-cream/60 transition"
                >
                  <Navigation size={18} /> Get directions
                </a>
              </div>
            </Reveal>
          </div>

          {/* Map */}
          <Reveal delay={0.15} className="rounded-[2rem] overflow-hidden border border-border shadow-creamy h-[400px] lg:h-full min-h-[400px]">
            <iframe
              title={`Map to ${site.name}`}
              src={site.address.mapsEmbed}
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: 400 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </Reveal>
        </div>
      </section>
    </>
  );
}
