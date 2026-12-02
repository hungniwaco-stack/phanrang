import type { Metadata } from "next";
import { MapPin, Phone, Globe, UserRound } from "lucide-react";
import Breadcrumb from "@/components/Breadcrumb";
import ContactForm from "@/components/ContactForm";
import JsonLd from "@/components/JsonLd";
import { breadcrumbListJsonLd } from "@/lib/seo";
import { CONTACT, SITE_NAME, SITE_URL } from "@/lib/site";
import { getLocale } from "@/lib/i18n/get-locale";
import { getDictionary } from "@/lib/i18n/dictionary";

export const metadata: Metadata = {
  title: "Liên Hệ Quảng Cáo | hungniwaco.com",
  description: "Liên hệ hợp tác quảng cáo, góp ý hoặc hỗ trợ trên hungniwaco.com.",
};

export default async function LienHePage() {
  const locale = await getLocale();
  const d = getDictionary(locale);

  return (
    <main className="flex-1">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Organization",
          name: SITE_NAME,
          url: SITE_URL,
          address: {
            "@type": "PostalAddress",
            addressLocality: "Phan Rang",
            addressRegion: "Khánh Hòa",
            addressCountry: "VN",
          },
          telephone: CONTACT.phoneTel,
          contactPoint: {
            "@type": "ContactPoint",
            telephone: CONTACT.phoneTel,
            contactType: "customer service",
            availableLanguage: ["vi", "en"],
          },
        }}
      />
      <JsonLd
        data={breadcrumbListJsonLd(d.breadcrumbHome, [
          { name: d.staticPages.lienHe.breadcrumb, href: "/lien-he" },
        ])}
      />
      <div className="max-w-5xl mx-auto px-4 py-10">
        <Breadcrumb items={[{ label: d.staticPages.lienHe.breadcrumb }]} />

        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mt-6 mb-3">
          {d.staticPages.lienHe.heroTitle}
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mb-10 max-w-2xl">
          {d.staticPages.lienHe.heroSubtitle}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
          <div className="md:col-span-2 space-y-4">
            <div className="bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-xl p-5 flex items-start gap-3">
              <MapPin className="w-5 h-5 text-brand-600 dark:text-brand-400 mt-0.5 shrink-0" />
              <div>
                <p className="font-semibold text-gray-900 dark:text-white text-sm">{d.staticPages.lienHe.addressLabel}</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {d.staticPages.lienHe.addressValue}
                </p>
              </div>
            </div>
            <div className="bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-xl p-5 flex items-start gap-3">
              <Phone className="w-5 h-5 text-brand-600 dark:text-brand-400 mt-0.5 shrink-0" />
              <div>
                <p className="font-semibold text-gray-900 dark:text-white text-sm">{d.staticPages.lienHe.phoneLabel}</p>
                <p className="text-sm">
                  <a href={`tel:${CONTACT.phoneTel}`} className="text-sm text-gray-500 dark:text-gray-400 hover:text-brand-600">{CONTACT.phoneDisplay}</a>
                  {" · "}
                  <a href={CONTACT.zaloUrl} target="_blank" rel="noopener noreferrer" className="text-sm text-gray-500 dark:text-gray-400 hover:text-brand-600">Zalo</a>
                </p>
              </div>
            </div>
            <div className="bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-xl p-5 flex items-start gap-3">
              <Globe className="w-5 h-5 text-brand-600 dark:text-brand-400 mt-0.5 shrink-0" />
              <div>
                <p className="font-semibold text-gray-900 dark:text-white text-sm">{d.staticPages.lienHe.websiteLabel}</p>
                <a href={CONTACT.website} className="text-sm text-gray-500 dark:text-gray-400 hover:text-brand-600">{CONTACT.website.replace("https://", "")}</a>
              </div>
            </div>
            <div className="bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-xl p-5 flex items-start gap-3">
              <UserRound className="w-5 h-5 text-brand-600 dark:text-brand-400 mt-0.5 shrink-0" />
              <div>
                <p className="font-semibold text-gray-900 dark:text-white text-sm">{d.staticPages.lienHe.authorLabel}</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">{CONTACT.name}</p>
              </div>
            </div>
          </div>

          <div className="md:col-span-3 bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-2xl p-6 shadow-sm">
            <ContactForm locale={locale} />
          </div>
        </div>
      </div>
    </main>
  );
}
