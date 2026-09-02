import Link from "next/link";
import Image from "next/image";
import { Newspaper, Flame } from "lucide-react";
import type { NewsItem } from "@/lib/types";
import type { Locale } from "@/lib/i18n/types";
import { getDictionary } from "@/lib/i18n/dictionary";
import { formatDate } from "@/lib/format";

export default function NewsCard({ news, locale }: { news: NewsItem; locale: Locale }) {
  const d = getDictionary(locale);
  return (
    <Link
      href={`/tin-tuc/${news.slug}`}
      className="group bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow border border-gray-100 dark:border-gray-700 flex flex-col"
    >
      <div className="relative h-48 bg-gray-200 dark:bg-gray-700 overflow-hidden">
        <Image
          src={news.coverImage}
          alt={news.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <span className="absolute top-3 left-3 bg-brand-900/90 text-white text-xs font-semibold px-2 py-1 rounded-md shadow">
          {news.category}
        </span>
        {news.urgent && (
          <span className="absolute top-3 right-3 flex items-center gap-1 bg-red-600 text-white text-xs font-semibold px-2 py-1 rounded-md shadow">
            <Flame className="w-3 h-3" /> {d.newsCard.urgent}
          </span>
        )}
      </div>
      <div className="p-4 flex flex-col flex-1">
        <h3 className="font-bold text-lg mb-2 line-clamp-2 text-gray-900 dark:text-gray-100 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
          {news.title}
        </h3>
        <p className="text-gray-600 dark:text-gray-400 text-sm line-clamp-2 mb-3">{news.excerpt}</p>
        <div className="mt-auto pt-2 flex items-center justify-between text-xs text-gray-500 dark:text-gray-400 border-t border-gray-100 dark:border-gray-700">
          <span className="flex items-center gap-1 pt-3 min-w-0">
            <Newspaper className="w-3.5 h-3.5 shrink-0" />
            <span className="line-clamp-1">{news.source}</span>
          </span>
          <span className="pt-3 shrink-0">{formatDate(news.createdAt, locale)}</span>
        </div>
      </div>
    </Link>
  );
}
