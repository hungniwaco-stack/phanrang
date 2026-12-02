import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Search, ArrowLeft } from "lucide-react";
import Breadcrumb from "@/components/Breadcrumb";
import JsonLd from "@/components/JsonLd";
import { getLocale } from "@/lib/i18n/get-locale";
import { getDictionary } from "@/lib/i18n/dictionary";
import {
  getAllProvinces,
  getProvinceByCode,
  searchWardsInProvince,
  filterWardsByUnitType,
  localizedFullName,
  localizedUnitType,
  getWardTypeBreakdown,
} from "@/lib/administrative/data";
import { formatNumber } from "@/lib/format";
import { SITE_URL } from "@/lib/site";

export async function generateStaticParams() {
  return getAllProvinces().map((p) => ({ code: p.code }));
}

function breakdownText(province: NonNullable<ReturnType<typeof getProvinceByCode>>): string {
  return getWardTypeBreakdown(province)
    .map((b) => `${b.count} ${b.unitType}`)
    .join(", ");
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ code: string }>;
}): Promise<Metadata> {
  const { code } = await params;
  const province = getProvinceByCode(code);
  if (!province) return { title: "Không tìm thấy | hungniwaco.com" };
  const title = `${province.fullName} - Danh sách Phường Xã sau Sáp Nhập 2025 (Mã ${province.code}) | hungniwaco.com`;
  const description = `Tra cứu đầy đủ ${province.wardCount} phường, xã trực thuộc ${province.fullName} (mã ${province.code}) sau sáp nhập 2025: ${breakdownText(province)}. Tên gọi tiếng Việt, tiếng Anh và lịch sử sáp nhập từng phường xã.`;
  return {
    title,
    description,
    openGraph: { title, description, url: `${SITE_URL}/tra-cuu-hanh-chinh/${province.code}` },
  };
}

export default async function TraCuuHanhChinhDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ code: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const locale = await getLocale();
  const d = getDictionary(locale);
  const { code } = await params;
  const province = getProvinceByCode(code);

  if (!province) notFound();

  const sp = await searchParams;
  const query = typeof sp.q === "string" ? sp.q : "";
  const typeFilter = typeof sp.loai === "string" ? sp.loai : "";
  const wards = filterWardsByUnitType(query ? searchWardsInProvince(province, query) : province.wards, typeFilter || undefined);
  const breakdown = getWardTypeBreakdown(province);

  function buildTypeHref(type?: string) {
    const p = new URLSearchParams();
    if (query) p.set("q", query);
    if (type) p.set("loai", type);
    const qs = p.toString();
    return `/tra-cuu-hanh-chinh/${province!.code}${qs ? `?${qs}` : ""}`;
  }

  const introText =
    locale === "en"
      ? `${localizedFullName(province, locale)} (code ${province.code}) has ${province.wardCount} commune-level administrative units under Vietnam's current structure after the 2025 merger, including ${breakdown
          .map((b) => `${b.count} ${locale === "en" ? b.unitTypeEn : b.unitType}`)
          .join(", ")}. Look up the code and official Vietnamese/English name of each ward or commune below.`
      : `${localizedFullName(province, locale)} (mã ${province.code}) có ${province.wardCount} đơn vị hành chính cấp xã theo cơ cấu hiện hành của Việt Nam sau đợt sáp nhập 2025, gồm ${breakdown
          .map((b) => `${b.count} ${b.unitType}`)
          .join(", ")}. Tra cứu mã và tên gọi chính thức tiếng Việt/tiếng Anh của từng phường, xã bên dưới.`;

  return (
    <main className="flex-1">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: d.breadcrumbHome, item: SITE_URL },
            { "@type": "ListItem", position: 2, name: d.adminLookup.breadcrumb, item: `${SITE_URL}/tra-cuu-hanh-chinh` },
            {
              "@type": "ListItem",
              position: 3,
              name: localizedFullName(province, locale),
              item: `${SITE_URL}/tra-cuu-hanh-chinh/${province.code}`,
            },
          ],
        }}
      />
      <div className="max-w-6xl mx-auto px-4 py-10">
        <Breadcrumb
          items={[
            { label: d.adminLookup.breadcrumb, href: "/tra-cuu-hanh-chinh" },
            { label: localizedFullName(province, locale) },
          ]}
        />

        <Link
          href="/tra-cuu-hanh-chinh"
          className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-brand-600 dark:hover:text-brand-400 mt-4 mb-2 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> {d.adminLookup.backToList}
        </Link>

        <div className="mt-4 mb-8">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-2">
            {localizedFullName(province, locale)}
          </h1>
          <p className="text-sm text-gray-600 dark:text-gray-300 mb-3 max-w-3xl leading-relaxed">{introText}</p>
          <p className="text-xs text-gray-500 dark:text-gray-400 mb-3">
            {d.adminLookup.codeLabel} {province.code} &middot; {localizedUnitType(province, locale)} &middot; {formatNumber(province.wardCount, locale)}{" "}
            {d.adminLookup.wardCountSuffix}
          </p>
          <div className="flex flex-wrap gap-2">
            <Link
              href={buildTypeHref()}
              className={`text-xs font-medium px-2.5 py-1 rounded-full transition-colors ${
                !typeFilter
                  ? "bg-brand-600 text-white"
                  : "bg-brand-50 dark:bg-brand-900/30 text-brand-700 dark:text-brand-300 hover:bg-brand-100 dark:hover:bg-brand-900/50"
              }`}
            >
              {d.adminLookup.allTypesFilter} &middot; {formatNumber(province.wardCount, locale)}
            </Link>
            {breakdown.map((b) => (
              <Link
                key={b.unitType}
                href={buildTypeHref(b.unitType)}
                className={`text-xs font-medium px-2.5 py-1 rounded-full transition-colors ${
                  typeFilter === b.unitType
                    ? "bg-brand-600 text-white"
                    : "bg-brand-50 dark:bg-brand-900/30 text-brand-700 dark:text-brand-300 hover:bg-brand-100 dark:hover:bg-brand-900/50"
                }`}
              >
                {formatNumber(b.count, locale)} {locale === "en" ? b.unitTypeEn : b.unitType}
              </Link>
            ))}
          </div>
        </div>

        <form action={`/tra-cuu-hanh-chinh/${province.code}`} method="get" className="flex w-full max-w-xl mb-8">
          {typeFilter && <input type="hidden" name="loai" value={typeFilter} />}
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              name="q"
              defaultValue={query}
              placeholder={d.adminLookup.wardSearchPlaceholder}
              className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm outline-none focus:ring-2 focus:ring-brand-500"
            />
          </div>
          <button
            type="submit"
            className="ml-2 bg-brand-600 hover:bg-brand-700 text-white px-4 py-2.5 rounded-lg text-sm font-medium transition-colors"
          >
            {d.searchPage.searchButton}
          </button>
        </form>

        {wards.length > 0 ? (
          <div className="space-y-3">
            {wards.map((w) => (
              <div
                key={w.code}
                className="bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-lg px-4 py-3"
              >
                <div className="flex items-start justify-between gap-3 flex-wrap">
                  <p className="font-medium text-gray-900 dark:text-white text-sm">
                    {locale === "en" ? w.fullNameEn : w.fullName}
                  </p>
                  <span className="text-xs text-gray-400 dark:text-gray-500 shrink-0">
                    {d.adminLookup.codeLabel} {w.code}
                  </span>
                </div>
                {w.beforeMerger && (
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1.5 pt-1.5 border-t border-gray-100 dark:border-gray-700">
                    <span className="font-medium text-gray-600 dark:text-gray-300">{d.adminLookup.beforeMergerLabel}:</span> {w.beforeMerger}
                  </p>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 text-gray-500 dark:text-gray-400">
            <Search className="w-10 h-10 mx-auto mb-3 opacity-40" />
            <p>{d.adminLookup.wardEmptyText}</p>
          </div>
        )}

        <p className="text-xs text-gray-400 dark:text-gray-500 mt-10 max-w-3xl">
          {d.adminLookup.sourceNote} {d.adminLookup.noPopulationNote}
        </p>
      </div>
    </main>
  );
}
