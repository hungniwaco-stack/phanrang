import type { Metadata } from "next";
import Link from "next/link";
import { Newspaper } from "lucide-react";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleCard from "@/components/ArticleCard";
import { getLocale } from "@/lib/i18n/get-locale";
import { getDictionary } from "@/lib/i18n/dictionary";
import { getLocalizedArticles } from "@/lib/i18n/localize";

export const metadata: Metadata = {
  title: "Bài Viết | Cẩm nang, tin tức Phan Rang - Ninh Thuận",
  description: "Cẩm nang du lịch, ẩm thực, văn hóa và tin tức mới nhất về Phan Rang - Ninh Thuận.",
};

export default async function BaiVietPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const locale = await getLocale();
  const d = getDictionary(locale);
  const params = await searchParams;
  const activeCategory = typeof params["chu-de"] === "string" ? params["chu-de"] : undefined;

  const all = getLocalizedArticles(locale);
  const categoryList = Array.from(new Set(all.map((a) => a.category)));
  const items = activeCategory ? all.filter((a) => a.category === activeCategory) : all;

  return (
    <main className="flex-1">
      <section className="bg-brand-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-800 to-brand-600 opacity-90" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 py-14">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-11 h-11 rounded-full bg-white/15 flex items-center justify-center">
              <Newspaper className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-white">{d.listPages.baiViet.heroTitle}</h1>
          </div>
          <p className="text-brand-50 max-w-2xl">
            {d.listPages.baiViet.heroSubtitle}
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 py-10">
        <Breadcrumb items={[{ label: d.listPages.baiViet.breadcrumb }]} />

        <div className="flex flex-wrap gap-2 my-6">
          <Link
            href="/bai-viet"
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors border ${
              !activeCategory
                ? "bg-brand-600 border-brand-600 text-white"
                : "bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:border-brand-400"
            }`}
          >
            {d.listPages.baiViet.all}
          </Link>
          {categoryList.map((cat) => (
            <Link
              key={cat}
              href={`/bai-viet?chu-de=${encodeURIComponent(cat)}`}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors border ${
                activeCategory === cat
                  ? "bg-brand-600 border-brand-600 text-white"
                  : "bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:border-brand-400"
              }`}
            >
              {cat}
            </Link>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((article) => (
            <ArticleCard key={article.id} article={article} locale={locale} />
          ))}
        </div>
      </div>
    </main>
  );
}
