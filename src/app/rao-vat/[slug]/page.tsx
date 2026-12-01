import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MapPin, Phone, Calendar, ShieldCheck, ArrowLeft } from "lucide-react";
import Breadcrumb from "@/components/Breadcrumb";
import JsonLd from "@/components/JsonLd";
import PostCard from "@/components/PostCard";
import { getPostBySlug, getPostsByType } from "@/lib/mock-data";
import { formatCurrency, formatDate } from "@/lib/format";
import { SITE_URL } from "@/lib/site";
import { breadcrumbListJsonLd } from "@/lib/seo";
import { getLocale } from "@/lib/i18n/get-locale";
import { getDictionary } from "@/lib/i18n/dictionary";
import { getLocalizedCategoryById, getLocalizedPostBySlug, getLocalizedRelatedPosts } from "@/lib/i18n/localize";

export async function generateStaticParams() {
  return getPostsByType("rao_vat").map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: "Không tìm thấy tin đăng" };
  return {
    title: `${post.title} | Rao Vặt Phan Rang`,
    description: post.description,
  };
}

export default async function RaoVatDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const locale = await getLocale();
  const d = getDictionary(locale);
  const { slug } = await params;
  const post = getLocalizedPostBySlug(slug, locale);

  if (!post || post.type !== "rao_vat") notFound();

  const category = getLocalizedCategoryById(post.categoryId, locale);
  const related = getLocalizedRelatedPosts(post, undefined, locale);
  const price = formatCurrency(post.price ?? undefined, locale);

  return (
    <main className="flex-1">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Product",
          name: post.title,
          description: post.description,
          image: post.images[0],
          category: category?.name,
          ...(typeof post.price === "number"
            ? {
                offers: {
                  "@type": "Offer",
                  price: post.price,
                  priceCurrency: "VND",
                  availability: "https://schema.org/InStock",
                  url: `${SITE_URL}/rao-vat/${post.slug}`,
                  areaServed: post.ward,
                },
              }
            : {}),
        }}
      />
      <JsonLd
        data={breadcrumbListJsonLd(d.breadcrumbHome, [
          { name: d.listPages.raoVat.breadcrumb, href: "/rao-vat" },
          ...(category ? [{ name: category.name, href: `/rao-vat?danh-muc=${category.slug}` }] : []),
          { name: post.title, href: `/rao-vat/${post.slug}` },
        ])}
      />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <Breadcrumb
          items={[
            { label: d.listPages.raoVat.breadcrumb, href: "/rao-vat" },
            ...(category ? [{ label: category.name, href: `/rao-vat?danh-muc=${category.slug}` }] : []),
            { label: post.title },
          ]}
        />

        <Link
          href="/rao-vat"
          className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-brand-600 dark:hover:text-brand-400 mt-4 mb-2 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> {d.detailPages.backToRaoVat}
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-4">
          {/* Cột nội dung chính */}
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
                <MapPin className="w-4 h-4" /> {post.ward}, {post.address}
              </span>
              <span className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4" /> {d.detailPages.postedOnPrefix} {formatDate(post.createdAt, locale)}
              </span>
            </div>

            <div className="prose prose-sm md:prose-base dark:prose-invert max-w-none">
              <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-3">{d.detailPages.detailedDescription}</h2>
              {post.content.map((paragraph, idx) => (
                <p key={idx} className="text-gray-600 dark:text-gray-300 mb-3 leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-1 space-y-6">
            <div className="bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-2xl p-6 shadow-sm sticky top-24">
              {(price || post.priceLabel) && (
                <p className="text-3xl font-bold text-brand-600 dark:text-brand-400 mb-4">{price ?? post.priceLabel}</p>
              )}

              {post.phone && (
                <a
                  href={`tel:${post.phone.replace(/\s/g, "")}`}
                  className="flex items-center justify-center gap-2 w-full bg-accent-500 hover:bg-accent-600 text-white px-4 py-3 rounded-lg font-medium transition-colors shadow-sm mb-3"
                >
                  <Phone className="w-4 h-4" /> {post.phone}
                </a>
              )}

              <p className="text-xs text-gray-400 flex items-start gap-1.5 mt-4">
                <ShieldCheck className="w-4 h-4 shrink-0 text-brand-500" />
                {d.detailPages.disclaimerClassifieds}
              </p>
            </div>

            <div className="bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-2xl p-6 shadow-sm">
              <h3 className="font-bold text-gray-900 dark:text-white mb-3">{d.detailPages.listingInfoTitle}</h3>
              <dl className="text-sm space-y-2">
                <div className="flex justify-between">
                  <dt className="text-gray-500 dark:text-gray-400">{d.detailPages.codeLabel}</dt>
                  <dd className="font-medium text-gray-800 dark:text-gray-200">{post.id.toUpperCase()}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-gray-500 dark:text-gray-400">{d.detailPages.categoryLabel}</dt>
                  <dd className="font-medium text-gray-800 dark:text-gray-200">{category?.name}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-gray-500 dark:text-gray-400">{d.detailPages.areaLabel}</dt>
                  <dd className="font-medium text-gray-800 dark:text-gray-200">{post.ward}</dd>
                </div>
              </dl>
            </div>
          </aside>
        </div>

        {related.length > 0 && (
          <section className="mt-16">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">{d.detailPages.relatedListings}</h2>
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
