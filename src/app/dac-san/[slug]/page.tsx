import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MapPin, ArrowLeft, CheckCircle } from "lucide-react";
import Breadcrumb from "@/components/Breadcrumb";
import JsonLd from "@/components/JsonLd";
import PostCard from "@/components/PostCard";
import { getPostBySlug, getPostsByType } from "@/lib/mock-data";
import { breadcrumbListJsonLd } from "@/lib/seo";
import { getLocale } from "@/lib/i18n/get-locale";
import { getDictionary } from "@/lib/i18n/dictionary";
import {
  getLocalizedCategoryById,
  getLocalizedPostBySlug,
  getLocalizedRelatedPosts,
} from "@/lib/i18n/localize";

export async function generateStaticParams() {
  return getPostsByType("dac_san").map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: "Không tìm thấy đặc sản" };
  return { title: `${post.title} | Đặc Sản Ninh Thuận`, description: post.description };
}

export default async function DacSanDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const locale = await getLocale();
  const d = getDictionary(locale);
  const { slug } = await params;
  const post = getLocalizedPostBySlug(slug, locale);

  if (!post || post.type !== "dac_san") notFound();

  const category = getLocalizedCategoryById(post.categoryId, locale);
  const related = getLocalizedRelatedPosts(post, undefined, locale);

  return (
    <main className="flex-1">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: post.title,
          description: post.description,
          image: post.images[0],
          about: { "@type": "Thing", name: post.title },
        }}
      />
      <JsonLd
        data={breadcrumbListJsonLd(d.breadcrumbHome, [
          { name: d.listPages.dacSan.breadcrumb, href: "/dac-san" },
          ...(category ? [{ name: category.name, href: `/dac-san?danh-muc=${category.slug}` }] : []),
          { name: post.title, href: `/dac-san/${post.slug}` },
        ])}
      />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <Breadcrumb
          items={[
            { label: d.listPages.dacSan.breadcrumb, href: "/dac-san" },
            ...(category ? [{ label: category.name, href: `/dac-san?danh-muc=${category.slug}` }] : []),
            { label: post.title },
          ]}
        />

        <Link
          href="/dac-san"
          className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-brand-600 dark:hover:text-brand-400 mt-4 mb-2 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> {d.detailPages.backToDacSan}
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-4">
          <div className="lg:col-span-2">
            <div className="relative w-full h-72 md:h-96 rounded-2xl overflow-hidden bg-gray-200 dark:bg-gray-700 mb-6">
              <Image src={post.images[0]} alt={post.title} fill className="object-cover" priority sizes="(max-width: 1024px) 100vw, 66vw" />
            </div>

            {category && (
              <span className="text-xs font-semibold text-accent-600 bg-accent-50 dark:bg-accent-900/30 dark:text-accent-400 px-2 py-1 rounded-md mb-3 inline-block w-fit">
                {category.name}
              </span>
            )}

            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-3">{post.title}</h1>

            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 dark:text-gray-400 mb-6">
              <span className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4" /> {post.ward}
              </span>
            </div>

            {post.highlights && post.highlights.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-6">
                {post.highlights.map((h) => (
                  <span
                    key={h}
                    className="flex items-center gap-1.5 text-sm bg-brand-50 dark:bg-brand-900/30 text-brand-700 dark:text-brand-300 px-3 py-1.5 rounded-full"
                  >
                    <CheckCircle className="w-3.5 h-3.5" /> {h}
                  </span>
                ))}
              </div>
            )}

            <div className="prose prose-sm md:prose-base dark:prose-invert max-w-none mb-10">
              <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-3">{d.detailPages.introductionSpecialty}</h2>
              {post.content.map((paragraph, idx) => (
                <p key={idx} className="text-gray-600 dark:text-gray-300 mb-3 leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <aside className="lg:col-span-1 space-y-6">
            <div className="bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-2xl p-6 shadow-sm sticky top-24">
              <h2 className="font-bold text-gray-900 dark:text-white mb-3">{d.detailPages.visitInfoTitle}</h2>
              <p className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-300 ">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-brand-500" /> {post.address}
              </p>
            </div>
          </aside>
        </div>

        {related.length > 0 && (
          <section className="mt-16">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">{d.detailPages.relatedSpecialties}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {related.map((p) => (
                <PostCard key={p.id} post={p} locale={locale} />
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
