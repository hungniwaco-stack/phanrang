import type { Metadata } from "next";
import { MapPin } from "lucide-react";
import Breadcrumb from "@/components/Breadcrumb";
import FilterBar from "@/components/FilterBar";
import PostCard from "@/components/PostCard";
import { getAvailableRegions, filterByRegion } from "@/lib/mock-data";
import { getLocale } from "@/lib/i18n/get-locale";
import { getDictionary } from "@/lib/i18n/dictionary";
import { getLocalizedCategoriesByType, getLocalizedCategoryBySlug, getLocalizedPostsByType } from "@/lib/i18n/localize";

export const metadata: Metadata = {
  title: "Cẩm Nang Địa Danh Phan Rang | Vịnh Vĩnh Hy, Tháp Chăm, Đồi Cát",
  description: "Khám phá các địa danh nổi tiếng tại Phan Rang - Ninh Thuận: biển vịnh, di tích Chăm, thiên nhiên, làng nghề.",
};

export default async function DiaDanhPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const locale = await getLocale();
  const d = getDictionary(locale);
  const params = await searchParams;
  const activeSlug = typeof params["danh-muc"] === "string" ? params["danh-muc"] : undefined;
  const activeRegion = typeof params["khu-vuc"] === "string" ? params["khu-vuc"] : undefined;
  const query = typeof params.q === "string" ? params.q.toLowerCase().trim() : "";

  const categories = getLocalizedCategoriesByType("dia_danh", locale);
  const activeCategory = activeSlug ? getLocalizedCategoryBySlug(activeSlug, locale) : undefined;
  const allItems = getLocalizedPostsByType("dia_danh", locale);
  const regions = getAvailableRegions(allItems);

  let items = allItems;
  if (activeCategory) items = items.filter((p) => p.categoryId === activeCategory.id);
  items = filterByRegion(items, activeRegion);
  if (query) {
    items = items.filter(
      (p) =>
        p.title.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query) ||
        (p.address ?? "").toLowerCase().includes(query)
    );
  }

  return (
    <main className="flex-1">
      <section className="bg-brand-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-800 to-brand-600 opacity-90" />
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=2070')] bg-cover bg-center mix-blend-overlay opacity-30" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 py-14">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-11 h-11 rounded-full bg-white/15 flex items-center justify-center">
              <MapPin className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-white">{d.listPages.diaDanh.heroTitle}</h1>
          </div>
          <p className="text-brand-50 max-w-2xl">
            {d.listPages.diaDanh.heroSubtitle}
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 py-10">
        <Breadcrumb items={[{ label: d.listPages.diaDanh.breadcrumb }]} />

        <div className="mt-6">
          <FilterBar
            basePath="/dia-danh"
            categories={categories}
            activeSlug={activeSlug}
            query={typeof params.q === "string" ? params.q : undefined}
            regions={regions}
            activeRegion={activeRegion}
            locale={locale}
          />
        </div>

        <p className="text-sm text-gray-500 dark:text-gray-400 my-6">
          {d.listPages.diaDanh.foundPrefix} <strong className="text-gray-800 dark:text-gray-200">{items.length}</strong> {d.listPages.diaDanh.foundResults}
          {activeCategory ? <> {d.listPages.diaDanh.inCategory} &quot;{activeCategory.name}&quot;</> : null}
        </p>

        {items.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {items.map((post) => (
              <PostCard key={post.id} post={post} locale={locale} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 text-gray-500 dark:text-gray-400">
            <MapPin className="w-10 h-10 mx-auto mb-3 opacity-40" />
            <p>{d.listPages.diaDanh.emptyText}</p>
          </div>
        )}
      </div>
    </main>
  );
}
