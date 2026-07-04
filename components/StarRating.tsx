import { Star } from "lucide-react";

export default function StarRating({
  rating = 5,
  size = 16,
}: {
  rating?: number;
  size?: number;
}) {
  return (
    <div className="flex gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={size}
          className={i < rating ? "fill-saffron text-saffron" : "text-border"}
        />
      ))}
    </div>
  );
}
