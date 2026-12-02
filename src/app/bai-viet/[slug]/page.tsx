import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Clock, User } from "lucide-react";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleCard from "@/components/ArticleCard";
import JsonLd from "@/components/JsonLd";
import { articles, getArticleBySlug } from "@/lib/mock-data";
import { formatDate } from "@/lib/format";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { breadcrumbListJsonLd } from "@/lib/seo";
import { getLocale } from "@/lib/i18n/get-locale";
import { getDictionary } from "@/lib/i18n/dictionary";
import { getLocalizedArticleBySlug, getLocalizedRelatedArticles } from "@/lib/i18n/localize";

export async function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return { title: "Không tìm thấy bài viết" };
  return { title: `${article.title} | hungniwaco.com`, description: article.excerpt };
}

export default async function BaiVietDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const locale = await getLocale();
  const d = getDictionary(locale);
  const { slug } = await params;
  const article = getLocalizedArticleBySlug(slug, locale);

  if (!article) notFound();

  const related = getLocalizedRelatedArticles(article, undefined, locale);

  return (
    <main className="flex-1">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: article.title,
          description: article.excerpt,
          image: article.coverImage,
          datePublished: article.createdAt,
          url: `${SITE_URL}/bai-viet/${article.slug}`,
          author: { "@type": "Person", name: article.author },
          publisher: { "@type": "Organization", name: SITE_NAME },
        }}
      />
      <JsonLd
        data={breadcrumbListJsonLd(d.breadcrumbHome, [
          { name: d.listPages.baiViet.breadcrumb, href: "/bai-viet" },
          { name: article.title, href: `/bai-viet/${article.slug}` },
        ])}
      />
      <div className="max-w-3xl mx-auto px-4 py-8">
        <Breadcrumb items={[{ label: d.listPages.baiViet.breadcrumb, href: "/bai-viet" }, { label: article.title }]} />

        <Link
          href="/bai-viet"
          className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-brand-600 dark:hover:text-brand-400 mt-4 mb-4 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> {d.detailPages.backToBaiViet}
        </Link>

        <span className="text-xs font-semibold text-accent-600 bg-accent-50 dark:bg-accent-900/30 dark:text-accent-400 px-2 py-1 rounded-md mb-3 inline-block w-fit">
          {article.category}
        </span>

        <h1 className="text-2xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4 leading-tight">
          {article.title}
        </h1>

        <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 dark:text-gray-400 mb-6 pb-6 border-b border-gray-100 dark:border-gray-800">
          <span className="flex items-center gap-1.5">
            <User className="w-4 h-4" /> {article.author}
          </span>
          <span className="flex items-center gap-1.5">
            <Calendar className="w-4 h-4" /> {formatDate(article.createdAt, locale)}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock className="w-4 h-4" /> {article.readTime} {d.detailPages.readTimeLabel}
          </span>
        </div>

        <div className="relative w-full h-64 md:h-96 rounded-2xl overflow-hidden bg-gray-200 dark:bg-gray-700 mb-8">
          <Image src={article.coverImage} alt={article.title} fill className="object-cover" priority sizes="(max-width: 768px) 100vw, 768px" />
        </div>

        <div className="prose prose-base dark:prose-invert max-w-none">
          {article.content.map((paragraph, idx) => (
            <p key={idx} className="text-gray-700 dark:text-gray-300 mb-4 leading-relaxed text-[15px] md:text-base">
              {paragraph}
            </p>
          ))}
        </div>

        {related.length > 0 && (
          <section className="mt-16">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">{d.detailPages.relatedArticles}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {related.map((a) => (
                <ArticleCard key={a.id} article={a} locale={locale} />
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
