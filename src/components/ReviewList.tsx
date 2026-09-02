import type { Review } from "@/lib/types";
import type { Locale } from "@/lib/i18n/types";
import { getDictionary } from "@/lib/i18n/dictionary";
import { formatDate } from "@/lib/format";
import StarRating from "./StarRating";

export default function ReviewList({ reviews, locale }: { reviews: Review[]; locale: Locale }) {
  const d = getDictionary(locale);
  if (reviews.length === 0) {
    return (
      <p className="text-gray-500 dark:text-gray-400 text-sm italic">
        {d.reviewList.empty}
      </p>
    );
  }

  return (
    <div className="space-y-5">
      {reviews.map((review) => (
        <div key={review.id} className="flex gap-4">
          <div className="w-10 h-10 rounded-full bg-brand-100 dark:bg-brand-900/50 flex items-center justify-center text-brand-700 dark:text-brand-300 font-bold shrink-0">
            {review.authorName.charAt(0)}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <span className="font-semibold text-gray-900 dark:text-gray-100">{review.authorName}</span>
              <span className="text-xs text-gray-400">{formatDate(review.createdAt, locale)}</span>
            </div>
            <StarRating rating={review.rating} size={14} locale={locale} />
            <p className="text-gray-600 dark:text-gray-300 text-sm mt-1.5">{review.content}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
