import Link from "next/link";
import Image from "next/image";
import { Clock, User } from "lucide-react";
import type { Article } from "@/lib/types";
import type { Locale } from "@/lib/i18n/types";
import { getDictionary } from "@/lib/i18n/dictionary";
import { formatDate } from "@/lib/format";

export default function ArticleCard({ article, locale }: { article: Article; locale: Locale }) {
  const d = getDictionary(locale);
  return (
    <Link
      href={`/bai-viet/${article.slug}`}
      className="group bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow border border-gray-100 dark:border-gray-700 flex flex-col"
    >
      <div className="relative h-48 bg-gray-200 dark:bg-gray-700 overflow-hidden">
        <Image
          src={article.coverImage}
          alt={article.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <span className="absolute top-3 left-3 bg-brand-700 text-white text-xs font-semibold px-2 py-1 rounded-md shadow">
          {article.category}
        </span>
      </div>
      <div className="p-4 flex flex-col flex-1">
        <h3 className="font-bold text-lg mb-2 line-clamp-2 text-gray-900 dark:text-gray-100 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
          {article.title}
        </h3>
        <p className="text-gray-600 dark:text-gray-400 text-sm line-clamp-2 mb-3">{article.excerpt}</p>
        <div className="mt-auto pt-2 flex items-center justify-between text-xs text-gray-500 dark:text-gray-400 border-t border-gray-100 dark:border-gray-700">
          <div className="flex items-center gap-1 pt-3 min-w-0">
            <User className="w-3.5 h-3.5 shrink-0" />
            <span className="line-clamp-1">{article.author}</span>
          </div>
          <div className="flex items-center gap-3 pt-3 shrink-0">
            <span>{formatDate(article.createdAt, locale)}</span>
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" /> {article.readTime} {d.articleCard.readTimeSuffix}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
