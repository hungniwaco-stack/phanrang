import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Flame, Newspaper } from "lucide-react";
import Breadcrumb from "@/components/Breadcrumb";
import JsonLd from "@/components/JsonLd";
import NewsCard from "@/components/NewsCard";
import { getNewsBySlug } from "@/lib/mock-data";
import { formatDate } from "@/lib/format";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { breadcrumbListJsonLd } from "@/lib/seo";
import { getLocale } from "@/lib/i18n/get-locale";
import { getDictionary } from "@/lib/i18n/dictionary";
import { getLocalizedNewsBySlug, getLocalizedRelatedNews } from "@/lib/i18n/localize";

// Không dùng generateStaticParams: trang đọc cookie ngôn ngữ nên luôn render động.
// Khi danh sách rỗng, hàm đó khiến Next build tĩnh rồi lỗi 500 lúc chạy.

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const news = getNewsBySlug(slug);
  if (!news) return { title: "Không tìm thấy tin tức" };
  return { title: `${news.title} | Tin Tức Phan Rang`, description: news.excerpt };
}

export default async function TinTucDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const locale = await getLocale();
  const d = getDictionary(locale);
  const { slug } = await params;
  const news = getLocalizedNewsBySlug(slug, locale);

  if (!news) notFound();

  const related = getLocalizedRelatedNews(news, undefined, locale);

  return (
    <main className="flex-1">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "NewsArticle",
          headline: news.title,
          description: news.excerpt,
          image: news.coverImage,
          datePublished: news.createdAt,
          url: `${SITE_URL}/tin-tuc/${news.slug}`,
          author: { "@type": "Organization", name: news.source },
          publisher: { "@type": "Organization", name: SITE_NAME },
        }}
      />
      <JsonLd
        data={breadcrumbListJsonLd(d.breadcrumbHome, [
          { name: d.listPages.tinTuc.breadcrumb, href: "/tin-tuc" },
          { name: news.title, href: `/tin-tuc/${news.slug}` },
        ])}
      />
      <div className="max-w-3xl mx-auto px-4 py-8">
        <Breadcrumb items={[{ label: d.listPages.tinTuc.breadcrumb, href: "/tin-tuc" }, { label: news.title }]} />

        <Link
          href="/tin-tuc"
          className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-brand-600 dark:hover:text-brand-400 mt-4 mb-4 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> {d.detailPages.backToTinTuc}
        </Link>

        <div className="flex items-center gap-2 mb-3">
          <span className="text-xs font-semibold text-white bg-brand-900 px-2 py-1 rounded-md w-fit">
            {news.category}
          </span>
          {news.urgent && (
            <span className="flex items-center gap-1 text-xs font-semibold text-white bg-red-600 px-2 py-1 rounded-md w-fit">
              <Flame className="w-3 h-3" /> {d.detailPages.breakingNewsLabel}
            </span>
          )}
        </div>

        <h1 className="text-2xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4 leading-tight">
          {news.title}
        </h1>

        <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 dark:text-gray-400 mb-6 pb-6 border-b border-gray-100 dark:border-gray-800">
          <span className="flex items-center gap-1.5">
            <Newspaper className="w-4 h-4" /> {news.source}
          </span>
          <span className="flex items-center gap-1.5">
            <Calendar className="w-4 h-4" /> {formatDate(news.createdAt, locale)}
          </span>
        </div>

        <div className="relative w-full h-64 md:h-96 rounded-2xl overflow-hidden bg-gray-200 dark:bg-gray-700 mb-8">
          <Image src={news.coverImage} alt={news.title} fill className="object-cover" priority sizes="(max-width: 768px) 100vw, 768px" />
        </div>

        <div className="prose prose-base dark:prose-invert max-w-none">
          {news.content.map((paragraph, idx) => (
            <p key={idx} className="text-gray-700 dark:text-gray-300 mb-4 leading-relaxed text-[15px] md:text-base">
              {paragraph}
            </p>
          ))}
        </div>

        <p className="text-xs text-gray-400 mt-6 italic">
          {d.detailPages.sourceLabel}: {news.source}. {d.detailPages.sourceNote}
        </p>

        {related.length > 0 && (
          <section className="mt-16">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">{d.detailPages.relatedNews}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {related.map((n) => (
                <NewsCard key={n.id} news={n} locale={locale} />
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
