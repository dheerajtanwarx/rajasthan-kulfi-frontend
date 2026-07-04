import type { Metadata } from "next";
import { getGallery } from "@/lib/api";
import SectionHeading from "@/components/SectionHeading";
import GalleryMasonry from "@/components/gallery/GalleryMasonry";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Gallery — Our Kulfi, Store & Happy Moments",
  description:
    "A peek into Rajasthan Kulfi Bhandar — our handmade kulfi and faluda, our Karnal store, event counters and happy customer moments.",
  alternates: { canonical: "/gallery" },
};

export default async function GalleryPage() {
  const items = await getGallery();

  return (
    <>
      <section className="pt-32 pb-14 px-6 bg-hero-gradient">
        <SectionHeading
          eyebrow="Gallery"
          title={<>Moments worth <span className="font-script text-caramel italic">savouring</span></>}
          subtitle="Our desserts, our store, and the celebrations we’ve been part of across Karnal."
        />
      </section>

      <section className="py-14 px-6 bg-cream-gradient min-h-[60vh]">
        <div className="max-w-7xl mx-auto">
          <GalleryMasonry items={items} />
        </div>
      </section>
    </>
  );
}
