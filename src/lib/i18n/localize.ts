// Lớp "localize" — điểm truy cập DUY NHẤT mà UI nên dùng để lấy dữ liệu theo
// locale hiện tại. Import các hàm get* gốc từ mock-data.ts (nguồn dữ liệu
// tiếng Việt) rồi merge bản dịch tiếng Anh (nếu locale === "en") tại thời điểm
// đọc — KHÔNG đụng vào mock-data.ts hay nhân đôi logic lọc/sắp xếp của nó.
import type { Locale } from "./types";
import type { Article, Category, ContentType, NewsItem, Post, Review } from "@/lib/types";
import {
  getArticleBySlug,
  getArticles,
  getAverageRating,
  getCategoriesByType,
  getCategoryById,
  getCategoryBySlug,
  getFeaturedPosts,
  getLatestArticles,
  getLatestNews,
  getLatestPosts,
  getNews,
  getNewsBySlug,
  getPostBySlug,
  getPostsByType,
  getRelatedArticles,
  getRelatedNews,
  getRelatedPosts,
  getReviewsForPost,
  searchAll,
  type SearchResult,
} from "@/lib/mock-data";
import { categoryTranslations } from "./content/categories";
import { postTranslations } from "./content/posts";
import { articleTranslations } from "./content/articles";
import { newsTranslations } from "./content/news";
import { reviewTranslations } from "./content/reviews";

// ---------------------------------------------------------------------------
// localize* — áp bản dịch lên MỘT item, giữ nguyên mọi field khác (giá, ảnh,
// địa chỉ, số điện thoại, ngày tháng...). Nếu locale là "vi" hoặc không có bản
// dịch tương ứng, trả về item gốc không đổi.
// ---------------------------------------------------------------------------

export function localizeCategory<T extends Category>(item: T, locale: Locale): T {
  if (locale !== "en") return item;
  const name = categoryTranslations[item.id];
  return name ? { ...item, name } : item;
}

export function localizePost<T extends Post>(item: T, locale: Locale): T {
  if (locale !== "en") return item;
  const tr = postTranslations[item.id];
  if (!tr) return item;
  return {
    ...item,
    title: tr.title,
    description: tr.description,
    content: tr.content,
    priceLabel: tr.priceLabel ?? item.priceLabel,
    highlights: tr.highlights ?? item.highlights,
  };
}

export function localizeReview<T extends Review>(item: T, locale: Locale): T {
  if (locale !== "en") return item;
  const content = reviewTranslations[item.id];
  return content ? { ...item, content } : item;
}

export function localizeArticle<T extends Article>(item: T, locale: Locale): T {
  if (locale !== "en") return item;
  const tr = articleTranslations[item.id];
  if (!tr) return item;
  return { ...item, title: tr.title, excerpt: tr.excerpt, content: tr.content, category: tr.category };
}

export function localizeNewsItem<T extends NewsItem>(item: T, locale: Locale): T {
  if (locale !== "en") return item;
  const tr = newsTranslations[item.id];
  if (!tr) return item;
  return { ...item, title: tr.title, excerpt: tr.excerpt, content: tr.content, category: tr.category };
}

// ---------------------------------------------------------------------------
// Wrapper query functions — mirror 1:1 các hàm export trong mock-data.ts,
// cùng tên với tiền tố "getLocalized", cùng tham số + giá trị mặc định, chỉ
// thêm tham số `locale` ở cuối và map qua localize* tương ứng trước khi trả về.
// ---------------------------------------------------------------------------

// ----- Categories -----

export function getLocalizedCategoriesByType(type: ContentType, locale: Locale): Category[] {
  return getCategoriesByType(type).map((c) => localizeCategory(c, locale));
}

export function getLocalizedCategoryBySlug(slug: string, locale: Locale): Category | undefined {
  const c = getCategoryBySlug(slug);
  return c ? localizeCategory(c, locale) : undefined;
}

export function getLocalizedCategoryById(id: string, locale: Locale): Category | undefined {
  const c = getCategoryById(id);
  return c ? localizeCategory(c, locale) : undefined;
}

// ----- Posts -----

export function getLocalizedPostsByType(type: ContentType, locale: Locale): Post[] {
  return getPostsByType(type).map((p) => localizePost(p, locale));
}

export function getLocalizedPostBySlug(slug: string, locale: Locale): Post | undefined {
  const p = getPostBySlug(slug);
  return p ? localizePost(p, locale) : undefined;
}

export function getLocalizedFeaturedPosts(type: ContentType | undefined, limit: number | undefined, locale: Locale): Post[] {
  return getFeaturedPosts(type, limit).map((p) => localizePost(p, locale));
}

export function getLocalizedLatestPosts(type: ContentType, limit: number | undefined, locale: Locale): Post[] {
  return getLatestPosts(type, limit).map((p) => localizePost(p, locale));
}

export function getLocalizedRelatedPosts(post: Post, limit: number | undefined, locale: Locale): Post[] {
  return getRelatedPosts(post, limit).map((p) => localizePost(p, locale));
}

// ----- Reviews -----

export function getLocalizedReviewsForPost(postId: string, locale: Locale): Review[] {
  return getReviewsForPost(postId).map((r) => localizeReview(r, locale));
}

// getAverageRating trả về number | null thuần tuý, không có text nào để dịch
// -> re-export nguyên bản, không cần wrapper "getLocalized...".
export { getAverageRating };

// ----- Articles -----

export function getLocalizedArticles(locale: Locale): Article[] {
  return getArticles().map((a) => localizeArticle(a, locale));
}

export function getLocalizedArticleBySlug(slug: string, locale: Locale): Article | undefined {
  const a = getArticleBySlug(slug);
  return a ? localizeArticle(a, locale) : undefined;
}

export function getLocalizedLatestArticles(limit: number | undefined, locale: Locale): Article[] {
  return getLatestArticles(limit).map((a) => localizeArticle(a, locale));
}

export function getLocalizedRelatedArticles(article: Article, limit: number | undefined, locale: Locale): Article[] {
  return getRelatedArticles(article, limit).map((a) => localizeArticle(a, locale));
}

// ----- News -----

export function getLocalizedNews(locale: Locale): NewsItem[] {
  return getNews().map((n) => localizeNewsItem(n, locale));
}

export function getLocalizedNewsBySlug(slug: string, locale: Locale): NewsItem | undefined {
  const n = getNewsBySlug(slug);
  return n ? localizeNewsItem(n, locale) : undefined;
}

export function getLocalizedLatestNews(limit: number | undefined, locale: Locale): NewsItem[] {
  return getLatestNews(limit).map((n) => localizeNewsItem(n, locale));
}

export function getLocalizedRelatedNews(item: NewsItem, limit: number | undefined, locale: Locale): NewsItem[] {
  return getRelatedNews(item, limit).map((n) => localizeNewsItem(n, locale));
}

// ----- Search -----
//
// searchAll() trả về SearchResult[] — title/description được lấy trực tiếp
// từ posts/articles/newsItems VI gốc (xem mock-data.ts: postResults dùng
// p.title/p.description, articleResults dùng a.title/a.excerpt, newsResults
// dùng n.title/n.excerpt). Vì các trường này trùng khớp id với post/article/
// news tương ứng, ta có thể tra lại bản dịch bằng `id` + `kind` của từng
// SearchResult và áp dụng tại chỗ, KHÔNG cần gọi lại getPostBySlug/... (search
// đã tự lọc theo query trên bản VI trước — hành vi tìm kiếm vẫn chạy trên nội
// dung tiếng Việt gốc, chỉ phần HIỂN THỊ kết quả được dịch sang tiếng Anh).
export function getLocalizedSearchAll(query: string, locale: Locale): SearchResult[] {
  const results = searchAll(query);
  if (locale !== "en") return results;

  return results.map((r) => {
    switch (r.kind) {
      case "Rao vặt":
      case "Dịch vụ":
      case "Đặc sản":
      case "Địa danh": {
        const tr = postTranslations[r.id];
        return tr ? { ...r, title: tr.title, description: tr.description } : r;
      }
      case "Bài viết": {
        const tr = articleTranslations[r.id];
        return tr ? { ...r, title: tr.title, description: tr.excerpt } : r;
      }
      case "Tin tức": {
        const tr = newsTranslations[r.id];
        return tr ? { ...r, title: tr.title, description: tr.excerpt } : r;
      }
      default:
        return r;
    }
  });
}
