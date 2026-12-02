import type { Metadata } from "next";
import { ListChecks, Image as ImageIcon, FileText, ShieldCheck } from "lucide-react";
import Breadcrumb from "@/components/Breadcrumb";
import JsonLd from "@/components/JsonLd";
import { breadcrumbListJsonLd } from "@/lib/seo";
import { getLocale } from "@/lib/i18n/get-locale";
import { getDictionary } from "@/lib/i18n/dictionary";

export const metadata: Metadata = {
  title: "Hướng Dẫn Đăng Tin | hungniwaco.com",
  description: "Hướng dẫn cách đăng tin rao vặt, dịch vụ, đặc sản hiệu quả trên hungniwaco.com.",
};

const stepIcons = [ListChecks, FileText, ImageIcon, ShieldCheck];

export default async function HuongDanPage() {
  const locale = await getLocale();
  const d = getDictionary(locale);
  const steps = d.staticPages.huongDan.steps.map((s, idx) => ({ ...s, icon: stepIcons[idx] }));

  return (
    <main className="flex-1">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "HowTo",
          name: d.staticPages.huongDan.heroTitle,
          description: d.staticPages.huongDan.heroSubtitle,
          step: steps.map((s, idx) => ({
            "@type": "HowToStep",
            position: idx + 1,
            name: s.title,
            text: s.description,
          })),
        }}
      />
      <JsonLd
        data={breadcrumbListJsonLd(d.breadcrumbHome, [
          { name: d.staticPages.huongDan.breadcrumb, href: "/huong-dan" },
        ])}
      />
      <div className="max-w-3xl mx-auto px-4 py-10">
        <Breadcrumb items={[{ label: d.staticPages.huongDan.breadcrumb }]} />

        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mt-6 mb-3">
          {d.staticPages.huongDan.heroTitle}
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mb-10">
          {d.staticPages.huongDan.heroSubtitle}
        </p>

        <div className="space-y-6">
          {steps.map((step) => (
            <div key={step.title} className="flex gap-4 bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-xl p-5">
              <div className="w-11 h-11 rounded-full bg-brand-100 dark:bg-brand-900/40 flex items-center justify-center text-brand-600 dark:text-brand-400 shrink-0">
                <step.icon className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-bold text-gray-900 dark:text-white mb-1">{step.title}</h2>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 bg-brand-50 dark:bg-brand-900/20 rounded-xl p-6 text-center">
          <p className="text-gray-700 dark:text-gray-300 mb-4">{d.staticPages.huongDan.ctaText}</p>
          <a
            href="/dang-tin"
            className="inline-flex bg-accent-500 hover:bg-accent-600 text-white px-6 py-3 rounded-lg font-medium transition-colors shadow-sm"
          >
            {d.staticPages.huongDan.ctaButton}
          </a>
        </div>
      </div>
    </main>
  );
}
