import Link from "next/link";
import { Compass, Home } from "lucide-react";
import { getLocale } from "@/lib/i18n/get-locale";
import { getDictionary } from "@/lib/i18n/dictionary";

export default async function NotFound() {
  const locale = await getLocale();
  const d = getDictionary(locale);

  return (
    <main className="flex-1 flex items-center justify-center px-4 py-24">
      <div className="text-center max-w-md">
        <div className="w-20 h-20 rounded-full bg-brand-100 dark:bg-brand-900/40 flex items-center justify-center mx-auto mb-6 text-brand-600 dark:text-brand-400">
          <Compass className="w-10 h-10" />
        </div>
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">{d.notFound.title}</h1>
        <p className="text-gray-600 dark:text-gray-400 mb-8">
          {d.notFound.description}
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 bg-brand-600 hover:bg-brand-700 text-white px-6 py-3 rounded-lg font-medium transition-colors shadow-sm"
        >
          <Home className="w-4 h-4" /> {d.notFound.button}
        </Link>
      </div>
    </main>
  );
}
