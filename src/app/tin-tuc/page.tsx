import type { Metadata } from "next";
import Link from "next/link";
import { Newspaper } from "lucide-react";
import Breadcrumb from "@/components/Breadcrumb";
import NewsCard from "@/components/NewsCard";
import { getLocale } from "@/lib/i18n/get-locale";
import { getDictionary } from "@/lib/i18n/dictionary";
import { getLocalizedNews } from "@/lib/i18n/localize";

export const metadata: Metadata = {
  title: "Tin Tức Phan Rang - Ninh Thuận | Thời sự, sự kiện, thông báo",
  description: "Cập nhật tin tức thời sự, sự kiện, giao thông, thời tiết và thông báo mới nhất tại Phan Rang - Ninh Thuận.",
};

export default async function TinTucPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const locale = await getLocale();
  const d = getDictionary(locale);
  const params = await searchParams;
  const activeCategory = typeof params["chu-de"] === "string" ? params["chu-de"] : undefined;

  const all = getLocalizedNews(locale);
  const categoryList = Array.from(new Set(all.map((n) => n.category)));
  const items = activeCategory ? all.filter((n) => n.category === activeCategory) : all;

  return (
    <main className="flex-1">
      <section className="bg-brand-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-800 to-brand-600 opacity-90" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 py-14">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-11 h-11 rounded-full bg-white/15 flex items-center justify-center">
              <Newspaper className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-white">{d.listPages.tinTuc.heroTitle}</h1>
          </div>
          <p className="text-brand-50 max-w-2xl">
            {d.listPages.tinTuc.heroSubtitle}
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 py-10">
        <Breadcrumb items={[{ label: d.listPages.tinTuc.breadcrumb }]} />

        <div className="flex flex-wrap gap-2 my-6">
          <Link
            href="/tin-tuc"
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors border ${
              !activeCategory
                ? "bg-brand-600 border-brand-600 text-white"
                : "bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:border-brand-400"
            }`}
          >
            {d.listPages.tinTuc.all}
          </Link>
          {categoryList.map((cat) => (
            <Link
              key={cat}
              href={`/tin-tuc?chu-de=${encodeURIComponent(cat)}`}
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

        {items.length === 0 && <p className="text-gray-500 dark:text-gray-400">{d.demo.noNews}</p>}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((news) => (
            <NewsCard key={news.id} news={news} locale={locale} />
          ))}
        </div>
      </div>
    </main>
  );
}
