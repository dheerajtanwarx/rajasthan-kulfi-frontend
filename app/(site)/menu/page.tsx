import type { Metadata } from "next";
import { getProducts, getCategories } from "@/lib/api";
import SectionHeading from "@/components/SectionHeading";
import MenuBrowser from "@/components/menu/MenuBrowser";
import Marquee from "@/components/Marquee";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Menu — Kulfi, Faluda, Rabdi & More",
  description:
    "Explore our full menu of handmade kulfi, kulfi faluda, rabdi faluda, milk shakes, milk badam, rabdi and gulab jamun. Order fresh on WhatsApp from Karnal.",
  alternates: { canonical: "/menu" },
};

export default async function MenuPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const [products, categories] = await Promise.all([
    getProducts(),
    getCategories(),
  ]);

  return (
    <>
      <section className="pt-32 pb-8 px-6 bg-hero-gradient">
        <SectionHeading
          eyebrow="Handcrafted Daily"
          title={<>Our full <span className="font-script text-caramel italic">menu</span></>}
          subtitle="Slow-cooked pure dairy, made fresh each morning. Tap any item for details or order instantly on WhatsApp."
        />
      </section>

      <section className="py-14 px-6 bg-cream-gradient min-h-[60vh]">
        <div className="max-w-7xl mx-auto">
          <MenuBrowser
            products={products}
            categories={categories}
            initialCategory={category || "all"}
          />
        </div>
      </section>

      <Marquee />
    </>
  );
}
