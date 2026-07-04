import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";
import SectionHeading from "@/components/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import Marquee from "@/components/Marquee";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Our Story — 60 Years of Handmade Kulfi",
  description:
    "The story of Rajasthan Kulfi Bhandar — a family business handcrafting pure-dairy kulfi in Karnal for over 60 years, one earthen matka at a time.",
  alternates: { canonical: "/story" },
};

const timeline = [
  {
    year: "1965",
    title: "A single matka",
    text: "Our grandfather began churning kulfi in one earthen matka, selling it from a handcart on the streets of Karnal.",
  },
  {
    year: "1980s",
    title: "A family name",
    text: "Word spread. The family opened its first shop, and “Rajasthan Kulfi Bhandar” became a name Karnal trusted for pure dairy.",
  },
  {
    year: "2000s",
    title: "New flavours, same soul",
    text: "The second generation added faluda, rabdi and milk shakes — new recipes, but the same six-hour slow-cooked method.",
  },
  {
    year: "Today",
    title: "Loved by generations",
    text: "From weddings to weeknight treats, three generations of Karnal families grew up on our kulfi. And we still make it by hand.",
  },
];

const values = [
  { title: "Pure dairy, always", text: "Full-cream buffalo milk, never powders or preservatives." },
  { title: "The slow way", text: "Milk reduced for six hours over a gentle flame for that dense, creamy body." },
  { title: "By hand", text: "Nuts hand-crushed, saffron layered by thread, set the traditional matka way." },
];

export default function StoryPage() {
  return (
    <>
      {/* Intro */}
      <section className="pt-32 pb-16 px-6 bg-hero-gradient">
        <SectionHeading
          eyebrow="Our Story"
          title={<>Six decades of <span className="font-script text-caramel italic">creamy nostalgia</span></>}
          subtitle={`It started with one earthen matka on a Karnal street. Over 60 years later, ${site.name} still makes kulfi the way family always has — slowly, purely, by hand.`}
        />
      </section>

      {/* Feature image + copy */}
      <section className="py-16 md:py-20 px-6 bg-background">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          <Reveal className="relative aspect-[4/3] rounded-[2rem] overflow-hidden shadow-creamy">
            <Image
              src="/images/hero-kulfi.jpg"
              alt="Handmade malai kulfi"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="font-display text-3xl md:text-4xl text-foreground">
              A recipe you can’t rush
            </h2>
            <p className="mt-5 text-muted-foreground leading-relaxed">
              Real kulfi has no shortcuts. We simmer pure milk until it thickens into
              something rich and golden, fold in hand-crushed pistachios and cashews, and
              set it slowly in traditional matkas. It’s the same recipe our grandfather
              perfected — and the reason our regulars say nothing else tastes quite like it.
            </p>
            <div className="mt-8 grid sm:grid-cols-3 gap-5">
              {[["60+", "years"], ["3", "generations"], ["100%", "pure dairy"]].map(([n, l]) => (
                <div key={l}>
                  <div className="font-display text-3xl text-caramel">{n}</div>
                  <div className="text-sm text-muted-foreground">{l}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <Marquee />

      {/* Timeline */}
      <section className="py-20 md:py-28 px-6 bg-cream-gradient">
        <div className="max-w-4xl mx-auto">
          <SectionHeading eyebrow="The Journey" title="From a handcart to a household name" />
          <div className="mt-14 relative">
            <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-px bg-caramel/25 sm:-translate-x-1/2" />
            <div className="space-y-10">
              {timeline.map((item, i) => (
                <Reveal
                  key={item.year}
                  delay={i * 0.05}
                  className={`relative pl-12 sm:pl-0 sm:grid sm:grid-cols-2 sm:gap-10 ${
                    i % 2 === 0 ? "" : "sm:[&>div]:col-start-2"
                  }`}
                >
                  <span className="absolute left-4 sm:left-1/2 top-2 w-3 h-3 rounded-full bg-saffron ring-4 ring-background sm:-translate-x-1/2" />
                  <div className={i % 2 === 0 ? "sm:text-right sm:pr-10" : "sm:pl-10"}>
                    <div className="font-display text-2xl text-caramel">{item.year}</div>
                    <h3 className="mt-1 font-display text-xl text-foreground">{item.title}</h3>
                    <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                      {item.text}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 md:py-24 px-6 bg-primary text-primary-foreground">
        <div className="max-w-6xl mx-auto">
          <SectionHeading eyebrow="What never changes" title="Our promise" tone="dark" />
          <div className="mt-12 grid md:grid-cols-3 gap-6">
            {values.map((v, i) => (
              <Reveal
                key={v.title}
                delay={i * 0.08}
                className="rounded-3xl border border-cream/15 p-7 bg-cream/5"
              >
                <div className="font-display text-2xl text-saffron">0{i + 1}</div>
                <h3 className="mt-3 font-display text-xl">{v.title}</h3>
                <p className="mt-2 text-sm text-cream/75 leading-relaxed">{v.text}</p>
              </Reveal>
            ))}
          </div>
          <div className="mt-14 text-center">
            <Link
              href="/menu"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-gold text-primary-foreground px-8 py-3.5 font-medium hover:scale-105 transition-transform shadow-saffron-glow"
            >
              Taste the tradition <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
