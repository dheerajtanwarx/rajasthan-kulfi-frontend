import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProduct } from "@/lib/api";
import { site } from "@/lib/site";
import ProductGallery from "@/components/menu/ProductGallery";
import OrderBox from "@/components/menu/OrderBox";
import ProductCard from "@/components/ProductCard";
import { Reveal, Stagger } from "@/components/motion/Reveal";
import { Check, ChevronLeft } from "lucide-react";

export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const { product } = await getProduct(slug);
  if (!product) return { title: "Product not found" };
  return {
    title: product.name,
    description: product.shortDescription || product.description,
    alternates: { canonical: `/menu/${product.slug}` },
    openGraph: {
      title: `${product.name} · ${site.name}`,
      description: product.shortDescription || product.description,
      images: product.images?.[0]?.url ? [{ url: product.images[0].url }] : undefined,
    },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { product, related } = await getProduct(slug);
  if (!product) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    image: product.images?.map((i) => i.url) || [],
    description: product.description || product.shortDescription,
    brand: { "@type": "Brand", name: site.name },
    category: product.categoryName || product.category,
    offers: {
      "@type": "Offer",
      priceCurrency: "INR",
      price: product.price,
      availability: product.available
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="pt-28 pb-16 px-6 bg-hero-gradient">
        <div className="max-w-6xl mx-auto">
          <Link
            href="/menu"
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-caramel transition mb-8"
          >
            <ChevronLeft size={16} /> Back to menu
          </Link>

          <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-start">
            <Reveal>
              <ProductGallery images={product.images} name={product.name} />
            </Reveal>

            <Reveal delay={0.1}>
              {product.tag && (
                <span className="inline-block rounded-full bg-cream border border-caramel/20 px-3 py-1 text-[10px] uppercase tracking-widest text-caramel font-medium">
                  {product.tag}
                </span>
              )}
              <h1 className="mt-4 font-display text-4xl md:text-5xl text-foreground leading-tight">
                {product.name}
              </h1>
              {product.categoryName && (
                <p className="mt-2 text-sm text-muted-foreground uppercase tracking-wider">
                  {product.categoryName}
                </p>
              )}
              <p className="mt-5 text-muted-foreground text-lg leading-relaxed">
                {product.description || product.shortDescription}
              </p>

              {product.ingredients && product.ingredients.length > 0 && (
                <div className="mt-7">
                  <h2 className="font-display text-xl text-foreground">Ingredients</h2>
                  <ul className="mt-3 grid grid-cols-2 gap-2">
                    {product.ingredients.map((ing) => (
                      <li key={ing} className="flex items-center gap-2 text-sm text-foreground/80">
                        <Check size={15} className="text-pistachio shrink-0" />
                        {ing}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="mt-8">
                <OrderBox product={product} />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="py-20 px-6 bg-cream-gradient">
          <div className="max-w-7xl mx-auto">
            <Reveal className="text-center mb-12">
              <div className="text-xs uppercase tracking-[0.3em] text-caramel mb-3">
                You may also love
              </div>
              <h2 className="font-display text-3xl md:text-4xl text-foreground">
                More from our kitchen
              </h2>
            </Reveal>
            <Stagger className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {related.map((p) => (
                <ProductCard key={p._id} product={p} />
              ))}
            </Stagger>
          </div>
        </section>
      )}
    </>
  );
}
