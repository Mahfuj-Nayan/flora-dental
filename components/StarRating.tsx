// components/StarRating.tsx

import { Star } from "lucide-react";

interface StarRatingProps {
  rating: number;
  max?: number;
}

export default function StarRating({ rating, max = 5 }: StarRatingProps) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: max }).map((_, i) => (
        <Star
          key={i}
          className={`w-4 h-4 ${i < rating ? "star-filled" : "star-empty"}`}
        />
      ))}
    </div>
  );
}
