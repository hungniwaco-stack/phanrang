import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Search } from "lucide-react";
import Breadcrumb from "@/components/Breadcrumb";
import { getLocale } from "@/lib/i18n/get-locale";
import { getDictionary } from "@/lib/i18n/dictionary";
import { getLocalizedSearchAll } from "@/lib/i18n/localize";

export const metadata: Metadata = {
  title: "Tìm kiếm | hungniwaco.com",
};

export default async function TimKiemPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const locale = await getLocale();
  const d = getDictionary(locale);
  const params = await searchParams;
  const query = typeof params.q === "string" ? params.q : "";
  const results = getLocalizedSearchAll(query, locale);

  return (
    <main className="flex-1">
      <div className="max-w-5xl mx-auto px-4 py-10">
        <Breadcrumb items={[{ label: d.searchPage.breadcrumb }]} />

        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mt-6 mb-6">
          {d.searchPage.resultsForPrefix} &quot;{query}&quot;
        </h1>

        <form action="/tim-kiem" method="get" className="flex w-full max-w-xl mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              name="q"
              defaultValue={query}
              placeholder={d.searchPage.searchPlaceholder}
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

        <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">
          {d.searchPage.foundPrefix} <strong className="text-gray-800 dark:text-gray-200">{results.length}</strong> {d.searchPage.foundResults}
        </p>

        {results.length > 0 ? (
          <div className="space-y-4">
            {results.map((r) => (
              <Link
                key={`${r.kind}-${r.id}`}
                href={r.href}
                className="flex gap-4 bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-xl p-4 hover:shadow-md transition-shadow"
              >
                <div className="relative w-24 h-20 sm:w-32 sm:h-24 rounded-lg overflow-hidden bg-gray-200 dark:bg-gray-700 shrink-0">
                  <Image src={r.image} alt={r.title} fill className="object-cover" sizes="128px" />
                </div>
                <div className="min-w-0">
                  <span className="text-xs font-semibold text-brand-600 dark:text-brand-400">{r.kind}</span>
                  <h2 className="font-bold text-gray-900 dark:text-white line-clamp-1 mt-0.5">{r.title}</h2>
                  <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2 mt-1">{r.description}</p>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 text-gray-500 dark:text-gray-400">
            <Search className="w-10 h-10 mx-auto mb-3 opacity-40" />
            <p>{d.searchPage.emptyText} &quot;{query}&quot;.</p>
          </div>
        )}
      </div>
    </main>
  );
}
