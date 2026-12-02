import Link from "next/link";
import Image from "next/image";
import { MapPin } from "lucide-react";
import type { Post } from "@/lib/types";
import type { Locale } from "@/lib/i18n/types";
import { getLocalizedCategoryById } from "@/lib/i18n/localize";
import { getDictionary } from "@/lib/i18n/dictionary";
import { formatCurrency, timeAgo } from "@/lib/format";
import StarRating from "./StarRating";

const basePathByType: Record<Post["type"], string> = {
  rao_vat: "/rao-vat",
  dich_vu: "/dich-vu",
  dac_san: "/dac-san",
  dia_danh: "/dia-danh",
};

export default function PostCard({ post, locale }: { post: Post; locale: Locale }) {
  const d = getDictionary(locale);
  const category = getLocalizedCategoryById(post.categoryId, locale);
  // Đặc sản chỉ để giới thiệu cho du khách: không hiển thị giá/đánh giá.
  const isSpecialty = post.type === "dac_san";
  const price = isSpecialty ? undefined : formatCurrency(post.price ?? undefined, locale);
  const href = `${basePathByType[post.type]}/${post.slug}`;

  return (
    <Link
      href={href}
      className="group bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow border border-gray-100 dark:border-gray-700 flex flex-col"
    >
      <div className="relative h-48 bg-gray-200 dark:bg-gray-700 overflow-hidden">
        <Image
          src={post.images[0]}
          alt={post.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {post.featured && (
          <span className="absolute top-3 left-3 bg-accent-500 text-white text-xs font-semibold px-2 py-1 rounded-md shadow">
            {d.postCard.featured}
          </span>
        )}
      </div>
      <div className="p-4 flex flex-col flex-1">
        {category && (
          <span className="text-xs font-semibold text-accent-600 bg-accent-50 dark:bg-accent-900/30 dark:text-accent-400 px-2 py-1 rounded-md mb-2 inline-block w-fit">
            {category.name}
          </span>
        )}
        <h3 className="font-bold text-lg mb-1 line-clamp-2 text-gray-900 dark:text-gray-100 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
          {post.title}
        </h3>

        {!isSpecialty && (price || post.priceLabel) && (
          <p className="text-brand-600 dark:text-brand-400 font-bold text-xl mb-2">
            {price ?? post.priceLabel}
          </p>
        )}

        {!isSpecialty && post.rating !== undefined && (
          <div className="flex items-center gap-2 mb-2">
            <StarRating rating={post.rating} size={14} />
            <span className="text-xs text-gray-500 dark:text-gray-400">
              {post.rating} ({post.reviewCount ?? 0} {d.postCard.reviewsSuffix})
            </span>
          </div>
        )}

        <div className="mt-auto pt-2 flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
          <div className="flex items-center min-w-0">
            <MapPin className="w-4 h-4 mr-1 shrink-0" />
            <span className="line-clamp-1">{post.ward ?? post.address}</span>
          </div>
          <span className="shrink-0 ml-2">{timeAgo(post.createdAt, locale)}</span>
        </div>
      </div>
    </Link>
  );
}
