import { site } from "./site";

const base = `https://wa.me/${site.whatsapp}`;

function link(text: string) {
  return `${base}?text=${encodeURIComponent(text)}`;
}

/** Generic "order this product" WhatsApp link. */
export function whatsappOrder(productName: string, quantity = 1) {
  const text = `Hello ${site.name},

I would like to order:

Product: ${productName}
Quantity: ${quantity}

Please share the details.`;
  return link(text);
}

/** Bulk / event enquiry WhatsApp link. */
export function whatsappBulk(opts: {
  eventType?: string;
  date?: string;
  guests?: string | number;
  requirements?: string;
  name?: string;
  phone?: string;
}) {
  const text = `Hello ${site.name},

I want to place a bulk order.

Event: ${opts.eventType || "-"}
Date: ${opts.date || "-"}
Guests: ${opts.guests || "-"}
Requirements: ${opts.requirements || "-"}${
    opts.name ? `\n\nName: ${opts.name}` : ""
  }${opts.phone ? `\nPhone: ${opts.phone}` : ""}`;
  return link(text);
}

/** General enquiry / "Order on WhatsApp" with no specific product. */
export function whatsappGeneral(message?: string) {
  const text =
    message ||
    `Hello ${site.name}, I'd like to know more about your kulfi and place an order.`;
  return link(text);
}
