import type { Metadata } from "next";
import { Store } from "lucide-react";
import Breadcrumb from "@/components/Breadcrumb";
import FilterBar from "@/components/FilterBar";
import PostCard from "@/components/PostCard";
import { getAvailableRegions, filterByRegion } from "@/lib/mock-data";
import { getLocale } from "@/lib/i18n/get-locale";
import { getDictionary } from "@/lib/i18n/dictionary";
import { getLocalizedCategoriesByType, getLocalizedCategoryBySlug, getLocalizedPostsByType } from "@/lib/i18n/localize";

export const metadata: Metadata = {
  title: "Dịch Vụ Phan Rang | Nhà hàng, khách sạn, tour du lịch",
  description: "Danh bạ dịch vụ uy tín tại Phan Rang - Ninh Thuận: ăn uống, lưu trú, tour trải nghiệm, vận chuyển, làm đẹp.",
};

export default async function DichVuPage({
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

  const categories = getLocalizedCategoriesByType("dich_vu", locale);
  const activeCategory = activeSlug ? getLocalizedCategoryBySlug(activeSlug, locale) : undefined;
  const allItems = getLocalizedPostsByType("dich_vu", locale);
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
        <div className="relative z-10 max-w-7xl mx-auto px-4 py-14">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-11 h-11 rounded-full bg-white/15 flex items-center justify-center">
              <Store className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-white">{d.listPages.dichVu.heroTitle}</h1>
          </div>
          <p className="text-brand-50 max-w-2xl">
            {d.listPages.dichVu.heroSubtitle}
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 py-10">
        <Breadcrumb items={[{ label: d.listPages.dichVu.breadcrumb }]} />

        <div className="mt-6">
          <FilterBar
            basePath="/dich-vu"
            categories={categories}
            activeSlug={activeSlug}
            query={typeof params.q === "string" ? params.q : undefined}
            regions={regions}
            activeRegion={activeRegion}
            locale={locale}
          />
        </div>

        <p className="text-sm text-gray-500 dark:text-gray-400 my-6">
          {d.listPages.dichVu.foundPrefix} <strong className="text-gray-800 dark:text-gray-200">{items.length}</strong> {d.listPages.dichVu.foundResults}
          {activeCategory ? <> {d.listPages.dichVu.inCategory} &quot;{activeCategory.name}&quot;</> : null}
        </p>

        {items.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {items.map((post) => (
              <PostCard key={post.id} post={post} locale={locale} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 text-gray-500 dark:text-gray-400">
            <Store className="w-10 h-10 mx-auto mb-3 opacity-40" />
            <p>{d.listPages.dichVu.emptyText}</p>
          </div>
        )}
      </div>
    </main>
  );
}
