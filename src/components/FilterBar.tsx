import Link from "next/link";
import { Search, MapPin } from "lucide-react";
import type { Category, RegionOption } from "@/lib/types";
import type { Locale } from "@/lib/i18n/types";
import { getDictionary } from "@/lib/i18n/dictionary";
import { getCategoryIcon } from "./icon-map";

function pillClass(isActive: boolean): string {
  return `flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-colors border ${
    isActive
      ? "bg-brand-600 border-brand-600 text-white"
      : "bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:border-brand-400"
  }`;
}

export default function FilterBar({
  basePath,
  categories,
  activeSlug,
  query,
  regions,
  activeRegion,
  locale,
}: {
  basePath: string;
  categories: Category[];
  activeSlug?: string;
  query?: string;
  /** Chỉ nên truyền vào khi nội dung đã trải rộng hơn 1 khu vực (xem getAvailableRegions). */
  regions?: RegionOption[];
  activeRegion?: string;
  locale: Locale;
}) {
  const d = getDictionary(locale);
  function buildHref(overrides: { danhMuc?: string | null; khuVuc?: string | null }) {
    const params = new URLSearchParams();
    const danhMuc = overrides.danhMuc !== undefined ? overrides.danhMuc : activeSlug;
    const khuVuc = overrides.khuVuc !== undefined ? overrides.khuVuc : activeRegion;
    if (danhMuc) params.set("danh-muc", danhMuc);
    if (khuVuc) params.set("khu-vuc", khuVuc);
    if (query) params.set("q", query);
    const qs = params.toString();
    return qs ? `${basePath}?${qs}` : basePath;
  }

  return (
    <div className="flex flex-col gap-4">
      <form action={basePath} method="get" className="flex w-full max-w-xl">
        {activeSlug && <input type="hidden" name="danh-muc" value={activeSlug} />}
        {activeRegion && <input type="hidden" name="khu-vuc" value={activeRegion} />}
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            name="q"
            defaultValue={query}
            placeholder={d.filterBar.searchPlaceholder}
            className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm outline-none focus:ring-2 focus:ring-brand-500"
          />
        </div>
        <button
          type="submit"
          className="ml-2 bg-brand-600 hover:bg-brand-700 text-white px-4 py-2.5 rounded-lg text-sm font-medium transition-colors"
        >
          {d.filterBar.searchButton}
        </button>
      </form>

      <div className="flex flex-wrap gap-2">
        <Link href={buildHref({ danhMuc: null })} className={pillClass(!activeSlug)}>
          {d.filterBar.all}
        </Link>
        {categories.map((cat) => {
          const Icon = getCategoryIcon(cat.icon);
          return (
            <Link key={cat.id} href={buildHref({ danhMuc: cat.slug })} className={pillClass(activeSlug === cat.slug)}>
              <Icon className="w-3.5 h-3.5" />
              {cat.name}
            </Link>
          );
        })}
      </div>

      {regions && regions.length > 1 && (
        <div className="flex flex-wrap gap-2">
          <Link href={buildHref({ khuVuc: null })} className={pillClass(!activeRegion)}>
            <MapPin className="w-3.5 h-3.5" /> {d.filterBar.allRegions}
          </Link>
          {regions.map((r) => (
            <Link key={r.value} href={buildHref({ khuVuc: r.value })} className={pillClass(activeRegion === r.value)}>
              <MapPin className="w-3.5 h-3.5" /> {r.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
