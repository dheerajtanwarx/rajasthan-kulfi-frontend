import Link from "next/link";
import { getProducts, getCategories, getTestimonials } from "@/lib/api";
import { site } from "@/lib/site";
import { whatsappGeneral } from "@/lib/whatsapp";
import Hero from "@/components/home/Hero";
import Marquee from "@/components/Marquee";
import SectionHeading from "@/components/SectionHeading";
import ProductCard from "@/components/ProductCard";
import TestimonialSlider from "@/components/TestimonialSlider";
import { Reveal, Stagger } from "@/components/motion/Reveal";
import { ArrowRight, Leaf, Award, HandHeart, Clock } from "lucide-react";

export const revalidate = 60;

const highlights = [
  { icon: Leaf, title: "100% Pure Dairy", text: "No preservatives, no shortcuts — just full-cream milk." },
  { icon: Clock, title: "Slow-Cooked", text: "Milk simmered for six hours the traditional way." },
  { icon: HandHeart, title: "Handmade Daily", text: "Fresh small batches, hand-crushed nuts each morning." },
  { icon: Award, title: "60 Years of Trust", text: "A family recipe loved across Karnal for generations." },
];

export default async function HomePage() {
  const [featured, categories, testimonials] = await Promise.all([
    getProducts({ featured: true, available: true }),
    getCategories(),
    getTestimonials(),
  ]);

  return (
    <>
      <Hero products={featured} />
      <Marquee />

      {/* Highlights */}
      <section className="py-16 md:py-20 px-6 bg-background">
        <Stagger className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {highlights.map((h) => (
            <Reveal key={h.title} className="rounded-3xl bg-card border border-border/60 p-6 shadow-creamy">
              <h.icon className="w-8 h-8 text-caramel" />
              <h3 className="mt-4 font-display text-xl text-foreground">{h.title}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">{h.text}</p>
            </Reveal>
          ))}
        </Stagger>
      </section>

      {/* Featured menu */}
      <section className="relative py-20 md:py-28 px-6 bg-cream-gradient">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            eyebrow="Our Menu"
            title={<>A taste of <span className="font-script text-caramel italic">tradition</span></>}
            subtitle="Every recipe passed down three generations, made fresh each morning in small batches."
          />

          {categories.length > 0 && (
            <Reveal className="mt-10 flex flex-wrap justify-center gap-2.5">
              {categories.slice(0, 8).map((c) => (
                <Link
                  key={c._id}
                  href={`/menu?category=${c.slug}`}
                  className="rounded-full bg-card border border-border px-4 py-2 text-sm text-foreground/80 hover:border-caramel hover:text-caramel transition"
                >
                  {c.name}
                </Link>
              ))}
            </Reveal>
          )}

          <Stagger className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {featured.slice(0, 6).map((p) => (
              <ProductCard key={p._id} product={p} />
            ))}
          </Stagger>

          <Reveal className="mt-14 text-center">
            <Link
              href="/menu"
              className="inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-8 py-3.5 font-medium hover:opacity-90 transition shadow-creamy"
            >
              See the full menu <ArrowRight size={18} />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Story teaser */}
      <section className="relative py-24 md:py-28 px-6 bg-primary text-primary-foreground overflow-hidden">
        <div className="absolute -right-40 -top-40 w-96 h-96 rounded-full bg-saffron/10 blur-3xl animate-swirl-slow" />
        <div className="relative max-w-4xl mx-auto text-center">
          <div className="text-xs uppercase tracking-[0.3em] text-saffron mb-4">Our Story</div>
          <Reveal>
            <h2 className="font-display text-4xl md:text-6xl leading-tight">
              Six decades of{" "}
              <span className="font-script italic text-gradient-gold">creamy nostalgia</span>
            </h2>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-8 text-cream/80 text-lg leading-relaxed">
              It began over 60 years ago with a single earthen matka and a family recipe.
              Today, {site.name} still simmers milk for six hours over a slow flame, still
              hand-crushes every pistachio, still layers saffron thread by thread. Because
              some things should never change.
            </p>
          </Reveal>
          <Reveal delay={0.25}>
            <Link
              href="/story"
              className="mt-9 inline-flex items-center gap-2 rounded-full border border-cream/30 px-7 py-3 hover:bg-cream/10 transition"
            >
              Read our journey <ArrowRight size={18} />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Testimonials */}
      {testimonials.length > 0 && (
        <section className="py-20 md:py-28 px-6 bg-background">
          <div className="max-w-7xl mx-auto">
            <SectionHeading
              eyebrow="Loved in Karnal"
              title={<>What our <span className="font-script text-caramel italic">families</span> say</>}
            />
            <div className="mt-12">
              <TestimonialSlider testimonials={testimonials} />
            </div>
          </div>
        </section>
      )}

      {/* Visit / CTA */}
      <section className="py-20 md:py-24 px-6 bg-cream-gradient">
        <div className="max-w-5xl mx-auto text-center">
          <Reveal>
            <h2 className="font-display text-4xl md:text-5xl text-foreground">Come taste with us</h2>
            <p className="mt-4 text-muted-foreground">{site.hours}</p>
          </Reveal>
          <Reveal delay={0.1} className="mt-10 grid md:grid-cols-3 gap-5 text-left">
            <div className="rounded-2xl bg-card border border-border p-6 shadow-creamy">
              <div className="text-xs uppercase tracking-[0.25em] text-caramel">Visit</div>
              <div className="mt-3 font-display text-lg text-foreground whitespace-pre-line">
                {site.address.line1}
                {"\n"}
                {site.address.line2}
              </div>
            </div>
            <div className="rounded-2xl bg-card border border-border p-6 shadow-creamy">
              <div className="text-xs uppercase tracking-[0.25em] text-caramel">Call</div>
              <div className="mt-3 font-display text-lg text-foreground whitespace-pre-line">
                {site.phones.join("\n")}
              </div>
            </div>
            <div className="rounded-2xl bg-card border border-border p-6 shadow-creamy">
              <div className="text-xs uppercase tracking-[0.25em] text-caramel">Order</div>
              <a
                href={whatsappGeneral()}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 block font-display text-lg text-whatsapp hover:underline"
              >
                Chat on WhatsApp →
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
