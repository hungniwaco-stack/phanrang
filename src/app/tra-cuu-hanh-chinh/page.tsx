import type { Metadata } from "next";
import Link from "next/link";
import { Search, MapPinned, ChevronRight } from "lucide-react";
import Breadcrumb from "@/components/Breadcrumb";
import JsonLd from "@/components/JsonLd";
import { getLocale } from "@/lib/i18n/get-locale";
import { getDictionary } from "@/lib/i18n/dictionary";
import {
  getAllProvinces,
  searchProvinces,
  localizedFullName,
  localizedUnitType,
  getNationwideWardBreakdown,
  getNationwideWardCount,
} from "@/lib/administrative/data";
import { formatNumber } from "@/lib/format";
import { SITE_URL } from "@/lib/site";

const TITLE = "Danh sách 34 Tỉnh Thành Việt Nam sau Sáp Nhập 2025 - Tra cứu Mã, Phường Xã | hungniwaco.com";
const DESCRIPTION =
  "Tra cứu đầy đủ danh sách 34 tỉnh, thành phố Việt Nam sau sáp nhập 2025: mã hành chính, tên gọi tiếng Việt/tiếng Anh, và toàn bộ 3.321 phường, xã trực thuộc từng tỉnh.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "34 tỉnh thành",
    "danh sách tỉnh thành Việt Nam",
    "sáp nhập tỉnh 2025",
    "mã tỉnh thành",
    "tra cứu phường xã",
    "đơn vị hành chính Việt Nam",
  ],
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `${SITE_URL}/tra-cuu-hanh-chinh`,
  },
};

export default async function TraCuuHanhChinhPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const locale = await getLocale();
  const d = getDictionary(locale);
  const params = await searchParams;
  const query = typeof params.q === "string" ? params.q : "";
  const results = query ? searchProvinces(query) : getAllProvinces();
  const provinceCount = getAllProvinces().length;
  const wardCount = getNationwideWardCount();
  const wardBreakdown = getNationwideWardBreakdown();
  const faq = d.adminLookup.faq;
  const faqAnswers = [
    faq.a1.replace("{provinceCount}", String(provinceCount)),
    faq.a2.replace("{wardCount}", String(wardCount)),
    faq.a3,
  ];

  return (
    <main className="flex-1">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Dataset",
          name: "Danh mục 34 tỉnh, thành phố và phường, xã Việt Nam sau sáp nhập 2025",
          description: DESCRIPTION,
          url: `${SITE_URL}/tra-cuu-hanh-chinh`,
          license: "https://opensource.org/licenses/MIT",
          keywords: ["34 tỉnh thành", "sáp nhập tỉnh 2025", "đơn vị hành chính Việt Nam", "phường xã"],
          spatialCoverage: { "@type": "Place", name: "Việt Nam" },
          isAccessibleForFree: true,
          variableMeasured: ["Mã tỉnh/thành", "Tên tỉnh/thành", "Mã phường/xã", "Tên phường/xã", "Loại đơn vị hành chính"],
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: d.breadcrumbHome, item: SITE_URL },
            { "@type": "ListItem", position: 2, name: d.adminLookup.breadcrumb, item: `${SITE_URL}/tra-cuu-hanh-chinh` },
          ],
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            { "@type": "Question", name: faq.q1, acceptedAnswer: { "@type": "Answer", text: faqAnswers[0] } },
            { "@type": "Question", name: faq.q2, acceptedAnswer: { "@type": "Answer", text: faqAnswers[1] } },
            { "@type": "Question", name: faq.q3, acceptedAnswer: { "@type": "Answer", text: faqAnswers[2] } },
          ],
        }}
      />
      <div className="max-w-6xl mx-auto px-4 py-10">
        <Breadcrumb items={[{ label: d.adminLookup.breadcrumb }]} />

        <div className="mt-6 mb-8">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-2">
            {d.adminLookup.heroTitle}
          </h1>
          <p className="text-gray-500 dark:text-gray-400 max-w-3xl">{d.adminLookup.heroSubtitle}</p>
        </div>

        <div className="bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-xl p-5 mb-8">
          <h2 className="text-xs font-semibold uppercase tracking-wide text-gray-400 dark:text-gray-500 mb-3">
            {d.adminLookup.nationwideStatsTitle}
          </h2>
          <div className="flex flex-wrap items-baseline gap-x-8 gap-y-3 mb-4">
            <p>
              <span className="text-2xl font-bold text-brand-600 dark:text-brand-400">{formatNumber(provinceCount, locale)}</span>{" "}
              <span className="text-sm text-gray-500 dark:text-gray-400">{d.adminLookup.totalProvinces}</span>
            </p>
            <p>
              <span className="text-2xl font-bold text-brand-600 dark:text-brand-400">{formatNumber(wardCount, locale)}</span>{" "}
              <span className="text-sm text-gray-500 dark:text-gray-400">{d.adminLookup.totalWards}</span>
            </p>
          </div>
          <p className="text-xs text-gray-400 dark:text-gray-500 mb-1.5">{d.adminLookup.breakdownByType}</p>
          <div className="flex flex-wrap gap-2">
            {wardBreakdown.map((b) => (
              <span
                key={b.unitType}
                className="text-xs font-medium bg-brand-50 dark:bg-brand-900/30 text-brand-700 dark:text-brand-300 px-2.5 py-1 rounded-full"
              >
                {formatNumber(b.count, locale)} {locale === "en" ? b.unitTypeEn : b.unitType}
              </span>
            ))}
          </div>
        </div>

        <form action="/tra-cuu-hanh-chinh" method="get" className="flex w-full max-w-xl mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              name="q"
              defaultValue={query}
              placeholder={d.adminLookup.searchPlaceholder}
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

        {results.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {results.map((p) => (
              <Link
                key={p.code}
                href={`/tra-cuu-hanh-chinh/${p.code}`}
                className="flex items-start gap-3 bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-xl p-4 hover:shadow-md hover:border-brand-200 dark:hover:border-brand-700 transition-all"
              >
                <div className="w-10 h-10 rounded-lg bg-brand-50 dark:bg-brand-900/30 flex items-center justify-center shrink-0">
                  <MapPinned className="w-5 h-5 text-brand-600 dark:text-brand-400" />
                </div>
                <div className="min-w-0 flex-1">
                  <h2 className="font-bold text-gray-900 dark:text-white line-clamp-1">
                    {localizedFullName(p, locale)}
                  </h2>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    {d.adminLookup.codeLabel} {p.code} &middot; {localizedUnitType(p, locale)} &middot; {p.wardCount} {d.adminLookup.wardCountSuffix}
                  </p>
                </div>
                <ChevronRight className="w-4 h-4 text-gray-300 dark:text-gray-600 shrink-0 mt-3" />
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 text-gray-500 dark:text-gray-400">
            <Search className="w-10 h-10 mx-auto mb-3 opacity-40" />
            <p>{d.adminLookup.emptyText}</p>
          </div>
        )}

        <section className="mt-14 max-w-3xl">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-5">
            {locale === "en" ? "Frequently asked questions" : "Câu hỏi thường gặp"}
          </h2>
          <div className="space-y-4">
            {[faq.q1, faq.q2, faq.q3].map((q, idx) => (
              <div key={q} className="bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-xl p-5">
                <p className="font-semibold text-gray-900 dark:text-white mb-1.5">{q}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{faqAnswers[idx]}</p>
              </div>
            ))}
          </div>
        </section>

        <p className="text-xs text-gray-400 dark:text-gray-500 mt-10 max-w-3xl">{d.adminLookup.sourceNote}</p>
      </div>
    </main>
  );
}
