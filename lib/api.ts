import type {
  Product,
  Category,
  Testimonial,
  GalleryItem,
} from "./types";

export const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001";

/**
 * Server-side fetch helper. Uses ISR-style revalidation so pages stay fast
 * and SEO-friendly while staying reasonably fresh. Fails soft (returns
 * fallback) so the marketing site never hard-crashes if the API is down.
 */
async function apiGet<T>(
  path: string,
  fallback: T,
  revalidate = 60
): Promise<T> {
  try {
    const res = await fetch(`${API_URL}/api${path}`, {
      next: { revalidate },
      headers: { Accept: "application/json" },
    });
    if (!res.ok) throw new Error(`API ${res.status} for ${path}`);
    return (await res.json()) as T;
  } catch (err) {
    console.error("[api] fetch failed:", (err as Error).message);
    return fallback;
  }
}

export async function getProducts(params?: {
  category?: string;
  featured?: boolean;
  available?: boolean;
  search?: string;
}): Promise<Product[]> {
  const qs = new URLSearchParams();
  if (params?.category) qs.set("category", params.category);
  if (params?.featured) qs.set("featured", "true");
  if (params?.available) qs.set("available", "true");
  if (params?.search) qs.set("search", params.search);
  const data = await apiGet<{ products: Product[] }>(
    `/products?${qs.toString()}`,
    { products: [] }
  );
  return data.products;
}

export async function getProduct(
  slug: string
): Promise<{ product: Product | null; related: Product[] }> {
  const data = await apiGet<{ product: Product | null; related: Product[] }>(
    `/products/${slug}`,
    { product: null, related: [] }
  );
  return data;
}

export async function getCategories(): Promise<Category[]> {
  const data = await apiGet<{ categories: Category[] }>(`/categories`, {
    categories: [],
  });
  return data.categories;
}

export async function getTestimonials(): Promise<Testimonial[]> {
  const data = await apiGet<{ testimonials: Testimonial[] }>(`/testimonials`, {
    testimonials: [],
  });
  return data.testimonials;
}

export async function getGallery(category?: string): Promise<GalleryItem[]> {
  const qs = category ? `?category=${category}` : "";
  const data = await apiGet<{ items: GalleryItem[] }>(`/gallery${qs}`, {
    items: [],
  });
  return data.items;
}
