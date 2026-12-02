import type { Metadata } from "next";
import { PenLine, ShieldCheck, Clock3, ThumbsUp } from "lucide-react";
import Breadcrumb from "@/components/Breadcrumb";
import PostForm from "@/components/PostForm";
import { getLocale } from "@/lib/i18n/get-locale";
import { getDictionary } from "@/lib/i18n/dictionary";

export const metadata: Metadata = {
  title: "Đăng Tin Miễn Phí | hungniwaco.com",
  description: "Đăng tin rao vặt, dịch vụ, đặc sản miễn phí tại Phan Rang - Ninh Thuận.",
};

export default async function DangTinPage() {
  const locale = await getLocale();
  const d = getDictionary(locale);
  const benefitIcons = [ThumbsUp, Clock3, ShieldCheck];
  const benefits = d.dangTinPage.benefits.map((b, idx) => ({ ...b, icon: benefitIcons[idx] }));

  return (
    <main className="flex-1">
      <div className="max-w-4xl mx-auto px-4 py-10">
        <Breadcrumb items={[{ label: d.dangTinPage.breadcrumb }]} />

        <div className="flex items-center gap-3 mt-6 mb-2">
          <div className="w-11 h-11 rounded-full bg-brand-100 dark:bg-brand-900/40 flex items-center justify-center text-brand-600 dark:text-brand-400">
            <PenLine className="w-6 h-6" />
          </div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">{d.dangTinPage.heroTitle}</h1>
        </div>
        <p className="text-gray-600 dark:text-gray-400 mb-8">
          {d.dangTinPage.heroSubtitle}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
          {benefits.map((b) => (
            <div key={b.title} className="bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-xl p-4">
              <b.icon className="w-5 h-5 text-brand-600 dark:text-brand-400 mb-2" />
              <p className="font-semibold text-sm text-gray-900 dark:text-white">{b.title}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{b.description}</p>
            </div>
          ))}
        </div>

        <div className="bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-2xl p-6 md:p-8 shadow-sm">
          <PostForm locale={locale} />
        </div>
      </div>
    </main>
  );
}
