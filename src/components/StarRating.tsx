import { Star } from "lucide-react";
import type { Locale } from "@/lib/i18n/types";
import { getDictionary } from "@/lib/i18n/dictionary";

export default function StarRating({
  rating,
  size = 16,
  locale = "vi",
}: {
  rating: number;
  size?: number;
  locale?: Locale;
}) {
  const d = getDictionary(locale);
  const rounded = Math.round(rating);
  return (
    <div className="flex items-center gap-0.5" aria-label={`${d.starRating.ariaPrefix} ${rating}/5`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          width={size}
          height={size}
          className={
            i <= rounded
              ? "fill-accent-500 text-accent-500"
              : "fill-gray-200 text-gray-200 dark:fill-gray-700 dark:text-gray-700"
          }
        />
      ))}
    </div>
  );
}
