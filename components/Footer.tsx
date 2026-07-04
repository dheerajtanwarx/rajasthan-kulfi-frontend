import Link from "next/link";
import Image from "next/image";
import { Instagram, Facebook, MapPin, Phone, Clock } from "lucide-react";
import { nav, site } from "@/lib/site";

function OwnerFrame({
  src,
  name,
  role,
}: {
  src: string;
  name: string;
  role: string;
}) {
  return (
    <figure className="hidden xl:block shrink-0 w-28 text-center">
      <div className="rounded-2xl p-[3px] bg-gradient-gold shadow-lg">
        <div className="rounded-[13px] p-1 bg-primary">
          <div className="relative aspect-[4/5] rounded-[10px] overflow-hidden ring-1 ring-cream/15">
            <Image src={src} alt={name} fill sizes="112px" className="object-cover" />
          </div>
        </div>
      </div>
      <figcaption className="mt-2.5">
        <span className="block font-display text-sm text-saffron">{name}</span>
        <span className="block text-[11px] text-cream/60">{role}</span>
      </figcaption>
    </figure>
  );
}

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-[88rem] mx-auto px-6 py-16 flex items-center justify-center gap-10">
        <OwnerFrame src="/images/owner-1.jpg" name="Founder" role="Since 1965" />

        <div className="flex-1 grid gap-10 md:grid-cols-4">
        <div className="md:col-span-2 max-w-sm">
          <div className="flex items-center gap-2.5">
            <span className="w-10 h-10 rounded-full bg-gradient-gold flex items-center justify-center">
              <span className="font-display font-bold text-primary-foreground text-xl">R</span>
            </span>
            <span className="font-display text-xl">{site.name}</span>
          </div>
          <p className="mt-4 text-cream/70 leading-relaxed text-sm">
            {site.tagline}. Handcrafted in {site.city} since {site.established} — pure
            dairy, slow-cooked, and served the traditional way for over 60 years.
          </p>
          <div className="mt-6 flex gap-3">
            <a
              href={site.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="w-10 h-10 rounded-full border border-cream/20 flex items-center justify-center hover:bg-cream/10 transition"
            >
              <Instagram size={18} />
            </a>
            <a
              href={site.socials.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="w-10 h-10 rounded-full border border-cream/20 flex items-center justify-center hover:bg-cream/10 transition"
            >
              <Facebook size={18} />
            </a>
          </div>
        </div>

        <div>
          <h3 className="font-display text-lg mb-4 text-saffron">Explore</h3>
          <ul className="space-y-2.5 text-sm text-cream/80">
            {nav.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-cream transition">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-lg mb-4 text-saffron">Visit Us</h3>
          <ul className="space-y-3 text-sm text-cream/80">
            <li className="flex gap-2.5">
              <MapPin size={16} className="mt-0.5 shrink-0 text-saffron" />
              <span>{site.address.full}</span>
            </li>
            <li className="flex gap-2.5">
              <Phone size={16} className="mt-0.5 shrink-0 text-saffron" />
              <a href={`tel:${site.phones[0].replace(/\s/g, "")}`} className="hover:text-cream">
                {site.phones[0]}
              </a>
            </li>
            <li className="flex gap-2.5">
              <Clock size={16} className="mt-0.5 shrink-0 text-saffron" />
              <span>{site.hours}</span>
            </li>
          </ul>
        </div>
        </div>

        <OwnerFrame src="/images/owner-2.jpg" name="Owner" role="Master Kulfi Maker" />
      </div>

      <div className="border-t border-cream/15">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-cream/60">
          <p>
            © {new Date().getFullYear()} {site.name} · Handcrafted with pure dairy love
          </p>
          <p>
            {site.city}, {site.state} · Made fresh daily
          </p>
        </div>
      </div>
    </footer>
  );
}
