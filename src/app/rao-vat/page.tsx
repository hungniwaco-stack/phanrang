import type { Metadata } from "next";
import Link from "next/link";
import { Megaphone, PlusCircle } from "lucide-react";
import Breadcrumb from "@/components/Breadcrumb";
import FilterBar from "@/components/FilterBar";
import PostCard from "@/components/PostCard";
import { getAvailableRegions, filterByRegion } from "@/lib/mock-data";
import { getLocale } from "@/lib/i18n/get-locale";
import { getDictionary } from "@/lib/i18n/dictionary";
import { getLocalizedCategoriesByType, getLocalizedCategoryBySlug, getLocalizedPostsByType } from "@/lib/i18n/localize";

export const metadata: Metadata = {
  title: "Rao Vặt Phan Rang | Mua bán, bất động sản, việc làm",
  description: "Rao vặt uy tín tại Phan Rang - Ninh Thuận: bất động sản, xe cộ, việc làm, đồ dùng gia dụng.",
};

export default async function RaoVatPage({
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

  const categories = getLocalizedCategoriesByType("rao_vat", locale);
  const activeCategory = activeSlug ? getLocalizedCategoryBySlug(activeSlug, locale) : undefined;
  const allItems = getLocalizedPostsByType("rao_vat", locale);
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
              <Megaphone className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-white">{d.listPages.raoVat.heroTitle}</h1>
          </div>
          <p className="text-brand-50 max-w-2xl mb-4">
            {d.listPages.raoVat.heroSubtitle}
          </p>
          <Link
            href="/dang-tin"
            className="inline-flex items-center gap-2 bg-accent-500 hover:bg-accent-600 text-white px-5 py-2.5 rounded-lg font-medium transition-colors shadow-md w-fit"
          >
            <PlusCircle className="w-4 h-4" /> {d.listPages.raoVat.postFree}
          </Link>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 py-10">
        <Breadcrumb items={[{ label: d.listPages.raoVat.breadcrumb }]} />

        <div className="mt-6">
          <FilterBar
            basePath="/rao-vat"
            categories={categories}
            activeSlug={activeSlug}
            query={typeof params.q === "string" ? params.q : undefined}
            regions={regions}
            activeRegion={activeRegion}
            locale={locale}
          />
        </div>

        <p className="text-sm text-gray-500 dark:text-gray-400 my-6">
          {d.listPages.raoVat.foundPrefix} <strong className="text-gray-800 dark:text-gray-200">{items.length}</strong> {d.listPages.raoVat.foundResults}
          {activeCategory ? <> {d.listPages.raoVat.inCategory} &quot;{activeCategory.name}&quot;</> : null}
        </p>

        {items.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {items.map((post) => (
              <PostCard key={post.id} post={post} locale={locale} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 text-gray-500 dark:text-gray-400">
            <Megaphone className="w-10 h-10 mx-auto mb-3 opacity-40" />
            <p>{d.listPages.raoVat.emptyText}</p>
          </div>
        )}
      </div>
    </main>
  );
}
