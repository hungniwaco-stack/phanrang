import type { ReactNode } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MapPin, Clock, ArrowLeft, Sparkle, ExternalLink } from "lucide-react";
import Breadcrumb from "@/components/Breadcrumb";
import JsonLd from "@/components/JsonLd";
import PostCard from "@/components/PostCard";
import StarRating from "@/components/StarRating";
import ReviewList from "@/components/ReviewList";
import { getPostBySlug, getPostsByType } from "@/lib/mock-data";
import { formatDate } from "@/lib/format";
import { SITE_NAME, SITE_URL } from "@/lib/site";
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
  return getPostsByType("dia_danh").map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: "Không tìm thấy địa danh" };
  const image = post.images[0].startsWith("/") ? `${SITE_URL}${post.images[0]}` : post.images[0];
  return {
    title: `${post.title} | Cẩm Nang Địa Danh Phan Rang`,
    description: post.description,
    // Chỉ bài thật (đã kiểm chứng) được index; bài mẫu vẫn noindex.
    robots: post.verifiedAt ? { index: true, follow: true } : { index: false, follow: false },
    // Bài thật: khai báo bài viết có người soạn + ngày để chia sẻ/AI hiểu đúng.
    ...(post.verifiedAt
      ? {
          openGraph: {
            type: "article" as const,
            title: post.title,
            description: post.description,
            url: `${SITE_URL}/dia-danh/${post.slug}`,
            images: [image],
            publishedTime: post.publishedAt,
            modifiedTime: post.verifiedAt,
            authors: post.author ? [post.author] : undefined,
          },
        }
      : {}),
  };
}

// Quy ước content: "## " = tiêu đề phụ, "- " = mục danh sách, còn lại = đoạn văn.
function renderContent(content: string[], leadFirst: boolean): ReactNode[] {
  const out: ReactNode[] = [];
  let items: string[] = [];
  const flush = (key: number) => {
    if (!items.length) return;
    out.push(
      <ul key={`ul-${key}`} className="list-disc pl-5 mb-4 space-y-1.5 text-gray-600 dark:text-gray-300">
        {items.map((t, i) => (
          <li key={i}>{t}</li>
        ))}
      </ul>
    );
    items = [];
  };
  content.forEach((line, idx) => {
    if (line.startsWith("- ")) {
      items.push(line.slice(2));
      return;
    }
    flush(idx);
    if (line.startsWith("## ")) {
      out.push(
        <h3 key={idx} className="text-base md:text-lg font-bold text-gray-900 dark:text-white mt-6 mb-2">
          {line.slice(3)}
        </h3>
      );
    } else {
      const lead = leadFirst && idx === 0 ? " font-medium text-gray-800 dark:text-gray-100" : "";
      out.push(
        <p key={idx} className={`text-gray-600 dark:text-gray-300 mb-3 leading-relaxed${lead}`}>
          {line}
        </p>
      );
    }
  });
  flush(content.length);
  return out;
}

function ImageCredit({ credit }: { credit: { text: string; href: string } }) {
  return (
    <figcaption className="mt-2 text-xs text-gray-500 dark:text-gray-400">
      <a href={credit.href} target="_blank" rel="noopener noreferrer" className="hover:text-brand-600 dark:hover:text-brand-400 underline underline-offset-2">
        {credit.text}
      </a>
    </figcaption>
  );
}

export default async function DiaDanhDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const locale = await getLocale();
  const d = getDictionary(locale);
  const { slug } = await params;
  const post = getLocalizedPostBySlug(slug, locale);

  if (!post || post.type !== "dia_danh") notFound();

  const category = getLocalizedCategoryById(post.categoryId, locale);
  const related = getLocalizedRelatedPosts(post, undefined, locale);
  const reviews = getLocalizedReviewsForPost(post.id, locale);
  const avgRating = getAverageRating(post.id) ?? post.rating;
  const isReal = !!post.verifiedAt; // bài thật: có nguồn, người soạn, ngày kiểm chứng
  const hasCoords = post.lat !== undefined && post.lng !== undefined;
  const mapUrl = hasCoords ? `https://www.google.com/maps?q=${post.lat},${post.lng}` : undefined;
  const absoluteImage = post.images[0].startsWith("/") ? `${SITE_URL}${post.images[0]}` : post.images[0];

  return (
    <main className="flex-1">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "TouristAttraction",
          name: post.title,
          description: post.description,
          image: absoluteImage,
          url: `${SITE_URL}/dia-danh/${post.slug}`,
          ...(hasCoords ? { geo: { "@type": "GeoCoordinates", latitude: post.lat, longitude: post.lng } } : {}),
          address: {
            "@type": "PostalAddress",
            streetAddress: post.address,
            addressRegion: "Khánh Hòa",
            addressCountry: "VN",
          },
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
      {isReal && post.author && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Article",
            headline: post.title,
            description: post.description,
            image: absoluteImage,
            url: `${SITE_URL}/dia-danh/${post.slug}`,
            mainEntityOfPage: `${SITE_URL}/dia-danh/${post.slug}`,
            inLanguage: "vi",
            datePublished: post.publishedAt ?? post.verifiedAt,
            dateModified: post.verifiedAt,
            author: { "@type": "Person", name: post.author },
            publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
            about: { "@type": "TouristAttraction", name: post.title },
            ...(post.sources?.length ? { citation: post.sources.map((s) => s.url) } : {}),
          }}
        />
      )}
      <JsonLd
        data={breadcrumbListJsonLd(d.breadcrumbHome, [
          { name: d.listPages.diaDanh.breadcrumb, href: "/dia-danh" },
          ...(category ? [{ name: category.name, href: `/dia-danh?danh-muc=${category.slug}` }] : []),
          { name: post.title, href: `/dia-danh/${post.slug}` },
        ])}
      />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <Breadcrumb
          items={[
            { label: d.listPages.diaDanh.breadcrumb, href: "/dia-danh" },
            ...(category ? [{ label: category.name, href: `/dia-danh?danh-muc=${category.slug}` }] : []),
            { label: post.title },
          ]}
        />

        <Link
          href="/dia-danh"
          className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-brand-600 dark:hover:text-brand-400 mt-4 mb-2 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> {d.detailPages.backToDiaDanh}
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-4">
          <div className="lg:col-span-2">
            <figure className="mb-6">
              <div className="relative w-full h-72 md:h-96 rounded-2xl overflow-hidden bg-gray-200 dark:bg-gray-700">
                <Image src={post.images[0]} alt={post.title} fill className="object-cover" priority sizes="(max-width: 1024px) 100vw, 66vw" />
              </div>
              {post.imageCredits?.[0] && <ImageCredit credit={post.imageCredits[0]} />}
            </figure>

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
                <MapPin className="w-4 h-4" /> {post.address}
              </span>
              {post.openHours && (
                <span className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4" /> {post.openHours}
                </span>
              )}
            </div>

            {post.highlights && post.highlights.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-6">
                {post.highlights.map((h) => (
                  <span
                    key={h}
                    className="flex items-center gap-1.5 text-sm bg-brand-50 dark:bg-brand-900/30 text-brand-700 dark:text-brand-300 px-3 py-1.5 rounded-full"
                  >
                    <Sparkle className="w-3.5 h-3.5" /> {h}
                  </span>
                ))}
              </div>
            )}

            <div className="prose prose-sm md:prose-base dark:prose-invert max-w-none mb-10">
              <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-3">{d.detailPages.introduction}</h2>
              {renderContent(post.content, isReal)}
            </div>

            {post.images.length > 1 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                {post.images.slice(1).map((src, i) => (
                  <figure key={src}>
                    <div className="relative w-full h-56 rounded-xl overflow-hidden bg-gray-200 dark:bg-gray-700">
                      <Image src={src} alt={`${post.title} (${i + 2})`} fill className="object-cover" sizes="(max-width: 640px) 100vw, 33vw" />
                    </div>
                    {post.imageCredits?.[i + 1] && <ImageCredit credit={post.imageCredits[i + 1]} />}
                  </figure>
                ))}
              </div>
            )}

            {isReal && (
              <section className="mb-10 text-sm text-gray-600 dark:text-gray-300 border-t border-gray-100 dark:border-gray-700 pt-6">
                {post.sources && post.sources.length > 0 && (
                  <>
                    <h2 className="font-bold text-gray-900 dark:text-white mb-2">{d.detailPages.sourcesTitle}</h2>
                    <ul className="list-disc pl-5 space-y-1 mb-4">
                      {post.sources.map((s) => (
                        <li key={s.url}>
                          <a href={s.url} target="_blank" rel="noopener noreferrer" className="hover:text-brand-600 dark:hover:text-brand-400 underline underline-offset-2">
                            {s.title}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </>
                )}
                <p>
                  {d.detailPages.compiledBy}: {post.author} · {d.detailPages.verifiedOnLabel} {formatDate(post.verifiedAt!, locale)}
                </p>
              </section>
            )}

            {(!isReal || reviews.length > 0) && (
            <section>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">{d.detailPages.visitorExperience}</h2>
                {avgRating !== undefined && (
                  <span className="flex items-center gap-2 text-sm">
                    <StarRating rating={avgRating} size={16} locale={locale} />
                    <strong className="text-gray-800 dark:text-gray-200">{avgRating}/5</strong>
                  </span>
                )}
              </div>
              <ReviewList reviews={reviews} locale={locale} />
            </section>
            )}
          </div>

          <aside className="lg:col-span-1 space-y-6">
            <div className="bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-2xl p-6 shadow-sm sticky top-24">
              <h3 className="font-bold text-gray-900 dark:text-white mb-3">{d.detailPages.visitInfoTitle}</h3>
              <div className="text-sm space-y-3">
                <p className="flex items-start gap-2 text-gray-600 dark:text-gray-300">
                  <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-brand-500" /> {post.address}
                </p>
                {post.openHours && (
                  <p className="flex items-start gap-2 text-gray-600 dark:text-gray-300">
                    <Clock className="w-4 h-4 mt-0.5 shrink-0 text-brand-500" /> {post.openHours}
                  </p>
                )}
              </div>
              {mapUrl && (
                <a
                  href={mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 flex items-center justify-center gap-2 w-full bg-brand-600 hover:bg-brand-700 text-white px-4 py-3 rounded-lg font-medium transition-colors shadow-sm text-sm"
                >
                  <ExternalLink className="w-4 h-4" /> {d.detailPages.viewOnMap}
                </a>
              )}
              {/* Nút này dẫn tới dịch vụ mẫu, nên chỉ hiện ở bài mẫu. */}
              {!isReal && (
                <Link
                  href="/dich-vu?danh-muc=tour-trai-nghiem"
                  className="mt-5 flex items-center justify-center w-full bg-accent-500 hover:bg-accent-600 text-white px-4 py-3 rounded-lg font-medium transition-colors shadow-sm text-sm"
                >
                  {d.detailPages.seeNearbyTours}
                </Link>
              )}
            </div>
          </aside>
        </div>

        {related.length > 0 && (
          <section className="mt-16">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">{d.detailPages.relatedPlaces}</h2>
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
