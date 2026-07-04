"use client";

import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { whatsappGeneral } from "@/lib/whatsapp";
import WhatsAppIcon from "./WhatsAppIcon";

/** Floating + bottom sticky WhatsApp CTA. Hidden inside the admin panel. */
export default function StickyWhatsApp() {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return null;

  return (
    <>
      {/* Floating bubble (all screens) */}
      <motion.a
        href={whatsappGeneral()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Order on WhatsApp"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1, type: "spring", stiffness: 200, damping: 15 }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-24 sm:bottom-6 right-5 z-40 w-14 h-14 rounded-full bg-whatsapp text-white flex items-center justify-center shadow-lg shadow-whatsapp/40"
      >
        <span className="absolute inset-0 rounded-full bg-whatsapp animate-ping opacity-30" />
        <WhatsAppIcon className="w-7 h-7 relative" />
      </motion.a>

      {/* Bottom sticky bar (mobile only) */}
      <div className="sm:hidden fixed bottom-0 left-0 right-0 z-40 p-3 bg-background/90 backdrop-blur-md border-t border-border">
        <a
          href={whatsappGeneral()}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 w-full rounded-full bg-whatsapp text-white py-3.5 font-medium text-base active:scale-[0.98] transition-transform"
        >
          <WhatsAppIcon className="w-5 h-5" />
          Order on WhatsApp
        </a>
      </div>
    </>
  );
}
