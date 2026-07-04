import type { Metadata } from "next";
import Image from "next/image";
import { getTestimonials } from "@/lib/api";
import SectionHeading from "@/components/SectionHeading";
import TestimonialSlider from "@/components/TestimonialSlider";
import StarRating from "@/components/StarRating";
import { Reveal, Stagger } from "@/components/motion/Reveal";
import { whatsappGeneral } from "@/lib/whatsapp";
import WhatsAppButton from "@/components/WhatsAppButton";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Reviews — Loved by Karnal Families",
  description:
    "Read what customers say about Rajasthan Kulfi Bhandar — wedding orders, birthday parties and 20-year regulars share why our handmade kulfi keeps them coming back.",
  alternates: { canonical: "/testimonials" },
};

export default async function TestimonialsPage() {
  const testimonials = await getTestimonials();

  return (
    <>
      <section className="pt-32 pb-14 px-6 bg-hero-gradient">
        <SectionHeading
          eyebrow="Reviews"
          title={<>Loved by <span className="font-script text-caramel italic">Karnal</span> families</>}
          subtitle="Weddings, birthdays and everyday cravings — here’s what our customers have to say."
        />
      </section>

      {testimonials.length > 0 ? (
        <>
          <section className="py-16 px-6 bg-background">
            <div className="max-w-7xl mx-auto">
              <TestimonialSlider testimonials={testimonials} />
            </div>
          </section>

          <section className="pb-20 md:pb-28 px-6 bg-cream-gradient pt-16">
            <div className="max-w-7xl mx-auto">
              <SectionHeading eyebrow="More kind words" title="Every review, from the heart" />
              <Stagger className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {testimonials.map((t) => (
                  <Reveal key={t._id} className="h-full">
                    <div className="h-full rounded-3xl bg-card border border-border/60 shadow-creamy p-6 flex flex-col">
                      <div className="flex items-center gap-3">
                        {t.photo?.url ? (
                          <Image
                            src={t.photo.url}
                            alt={t.name}
                            width={44}
                            height={44}
                            className="w-11 h-11 rounded-full object-cover"
                          />
                        ) : (
                          <span className="w-11 h-11 rounded-full bg-gradient-gold flex items-center justify-center font-display text-lg text-primary-foreground">
                            {t.name.charAt(0)}
                          </span>
                        )}
                        <div>
                          <div className="font-medium text-foreground">{t.name}</div>
                          {t.role && <div className="text-xs text-muted-foreground">{t.role}</div>}
                        </div>
                      </div>
                      <div className="mt-4">
                        <StarRating rating={t.rating} />
                      </div>
                      <p className="mt-3 text-sm text-muted-foreground leading-relaxed flex-1">
                        “{t.quote}”
                      </p>
                    </div>
                  </Reveal>
                ))}
              </Stagger>
            </div>
          </section>
        </>
      ) : (
        <section className="py-24 text-center text-muted-foreground">No reviews yet.</section>
      )}

      <section className="py-16 px-6 bg-primary text-primary-foreground text-center">
        <Reveal className="max-w-xl mx-auto">
          <h2 className="font-display text-3xl md:text-4xl">Tasted our kulfi?</h2>
          <p className="mt-3 text-cream/75">
            We’d love to hear about it — share your experience with us on WhatsApp.
          </p>
          <div className="mt-6 flex justify-center">
            <WhatsAppButton href={whatsappGeneral("Hi! I'd love to share my experience with your kulfi.")} size="lg">
              Share your review
            </WhatsAppButton>
          </div>
        </Reveal>
      </section>
    </>
  );
}
