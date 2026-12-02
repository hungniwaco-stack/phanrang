import type { Metadata } from "next";
import Breadcrumb from "@/components/Breadcrumb";
import { getLocale } from "@/lib/i18n/get-locale";
import { getDictionary } from "@/lib/i18n/dictionary";

export const metadata: Metadata = {
  title: "Quy Định Sử Dụng | hungniwaco.com",
  description: "Quy định sử dụng dịch vụ đăng tin và tương tác trên hungniwaco.com.",
};

export default async function QuyDinhPage() {
  const locale = await getLocale();
  const d = getDictionary(locale);
  const sections = d.staticPages.quyDinh.sections;

  return (
    <main className="flex-1">
      <div className="max-w-3xl mx-auto px-4 py-10">
        <Breadcrumb items={[{ label: d.staticPages.quyDinh.breadcrumb }]} />

        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mt-6 mb-3">
          {d.staticPages.quyDinh.heroTitle}
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mb-8">
          {d.staticPages.quyDinh.heroSubtitle}
        </p>

        <div className="space-y-8">
          {sections.map((section) => (
            <div key={section.title}>
              <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-3">{section.title}</h2>
              <ul className="space-y-2">
                {section.items.map((item, idx) => (
                  <li key={idx} className="flex gap-2 text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                    <span className="text-brand-500 mt-1">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="text-xs text-gray-400 mt-10">
          {d.staticPages.quyDinh.lastUpdated}
        </p>
      </div>
    </main>
  );
}
