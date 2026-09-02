import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MapPin, Phone, ArrowLeft, CheckCircle } from "lucide-react";
import Breadcrumb from "@/components/Breadcrumb";
import JsonLd from "@/components/JsonLd";
import PostCard from "@/components/PostCard";
import StarRating from "@/components/StarRating";
import ReviewList from "@/components/ReviewList";
import { getPostBySlug, getPostsByType } from "@/lib/mock-data";
import { formatCurrency } from "@/lib/format";
import { SITE_URL } from "@/lib/site";
import { breadcrumbListJsonLd } from "@/lib/seo";
import { getLocale } from "@/lib/i18n/get-locale";
import { getDictionary } from "@/lib/i18n/dictionary";
import {
  getAverageRating,
  getLocalizedCategoryById,
  getLocalizedPostBySlug,
  getLocalizedRelatedPosts,
  getLocalizedReviewsForPost,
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
  const reviews = getLocalizedReviewsForPost(post.id, locale);
  const avgRating = getAverageRating(post.id) ?? post.rating;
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
          brand: { "@type": "Brand", name: "Phan Rang Quê Hương Tôi" },
          ...(typeof post.price === "number"
            ? {
                offers: {
                  "@type": "Offer",
                  price: post.price,
                  priceCurrency: "VND",
                  availability: "https://schema.org/InStock",
                  url: `${SITE_URL}/dac-san/${post.slug}`,
                },
              }
            : {}),
          ...(avgRating !== undefined && reviews.length > 0
            ? {
                aggregateRating: {
                  "@type": "AggregateRating",
                  ratingValue: avgRating,
                  reviewCount: reviews.length,
                },
              }
            : {}),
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
              {avgRating !== undefined && (
                <span className="flex items-center gap-1.5">
                  <StarRating rating={avgRating} size={16} locale={locale} />
                  <span className="font-semibold text-gray-800 dark:text-gray-200">{avgRating}</span>({reviews.length} {d.postCard.reviewsSuffix})
                </span>
              )}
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
              <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-3">{d.detailPages.introductionProduct}</h2>
              {post.content.map((paragraph, idx) => (
                <p key={idx} className="text-gray-600 dark:text-gray-300 mb-3 leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>

            <section>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">{d.detailPages.customerReviews}</h2>
                {avgRating !== undefined && (
                  <span className="flex items-center gap-2 text-sm">
                    <StarRating rating={avgRating} size={16} locale={locale} />
                    <strong className="text-gray-800 dark:text-gray-200">{avgRating}/5</strong>
                  </span>
                )}
              </div>
              <ReviewList reviews={reviews} locale={locale} />
            </section>
          </div>

          <aside className="lg:col-span-1 space-y-6">
            <div className="bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-2xl p-6 shadow-sm sticky top-24">
              {(price || post.priceLabel) && (
                <div className="mb-4">
                  <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">{d.detailPages.productPriceLabel}</p>
                  <p className="text-2xl font-bold text-brand-600 dark:text-brand-400">{price ?? post.priceLabel}</p>
                </div>
              )}

              {post.phone && (
                <a
                  href={`tel:${post.phone.replace(/\s/g, "")}`}
                  className="flex items-center justify-center gap-2 w-full bg-accent-500 hover:bg-accent-600 text-white px-4 py-3 rounded-lg font-medium transition-colors shadow-sm mb-3"
                >
                  <Phone className="w-4 h-4" /> {d.detailPages.callToOrder}: {post.phone}
                </a>
              )}

              <p className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-300 mt-4 pt-4 border-t border-gray-100 dark:border-gray-700">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-brand-500" /> {post.address}
              </p>
            </div>
          </aside>
        </div>

        {related.length > 0 && (
          <section className="mt-16">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">{d.detailPages.relatedProducts}</h2>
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
