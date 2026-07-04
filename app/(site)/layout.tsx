import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StickyWhatsApp from "@/components/StickyWhatsApp";
import JsonLd from "@/components/JsonLd";

export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <JsonLd />
      <Navbar />
      <main className="min-h-screen overflow-x-hidden">{children}</main>
      <Footer />
      <StickyWhatsApp />
    </>
  );
}
