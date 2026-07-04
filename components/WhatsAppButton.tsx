import Link from "next/link";
import WhatsAppIcon from "./WhatsAppIcon";
import { cn } from "@/lib/utils";

interface Props {
  href: string;
  children?: React.ReactNode;
  className?: string;
  variant?: "solid" | "outline";
  size?: "md" | "lg";
}

/** A WhatsApp CTA link (opens wa.me in a new tab). */
export default function WhatsAppButton({
  href,
  children = "Order on WhatsApp",
  className,
  variant = "solid",
  size = "md",
}: Props) {
  return (
    <Link
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-transform active:scale-[0.98] hover:-translate-y-0.5",
        size === "lg" ? "px-8 py-3.5 text-base" : "px-5 py-2.5 text-sm",
        variant === "solid"
          ? "bg-whatsapp text-white shadow-lg shadow-whatsapp/30"
          : "border border-whatsapp text-whatsapp hover:bg-whatsapp/10",
        className
      )}
    >
      <WhatsAppIcon className={size === "lg" ? "w-5 h-5" : "w-4 h-4"} />
      {children}
    </Link>
  );
}
