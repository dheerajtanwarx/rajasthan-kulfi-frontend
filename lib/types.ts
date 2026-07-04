export interface ProductImage {
  url: string;
  publicId?: string;
  alt?: string;
}

export interface Product {
  _id: string;
  name: string;
  slug: string;
  category: string;
  categoryName?: string;
  tag?: string;
  shortDescription?: string;
  description?: string;
  ingredients?: string[];
  price: number;
  unit?: string;
  available: boolean;
  featured?: boolean;
  images: ProductImage[];
  image?: string; // virtual — first image url
  order?: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface Category {
  _id: string;
  name: string;
  slug: string;
  description?: string;
  order?: number;
  productCount?: number;
}

export interface Testimonial {
  _id: string;
  name: string;
  role?: string;
  quote: string;
  rating: number;
  photo?: { url?: string; publicId?: string };
  published?: boolean;
  order?: number;
}

export interface GalleryItem {
  _id: string;
  title?: string;
  category: "store" | "products" | "events" | "customers";
  image: { url: string; publicId?: string; width?: number; height?: number };
  order?: number;
}

export interface BulkOrder {
  _id: string;
  name: string;
  phone: string;
  eventDate?: string;
  eventType?: string;
  guests?: number;
  message?: string;
  status: "new" | "contacted" | "confirmed" | "closed";
  createdAt?: string;
}

export interface DashboardStats {
  stats: {
    products: number;
    availableProducts: number;
    categories: number;
    testimonials: number;
    galleryItems: number;
    totalBulkOrders: number;
    newBulkOrders: number;
  };
  recentOrders: BulkOrder[];
  byCategory: { _id: string; count: number }[];
}
