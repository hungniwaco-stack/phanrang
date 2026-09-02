import type { Locale } from "./i18n/types";

function intlLocale(locale: Locale = "vi"): string {
  return locale === "en" ? "en-US" : "vi-VN";
}

export function formatNumber(value: number, locale: Locale = "vi"): string {
  return new Intl.NumberFormat(intlLocale(locale)).format(value);
}

export function formatCurrency(value?: number | null, locale: Locale = "vi"): string | null {
  if (value === undefined || value === null) return null;
  // Giữ nguyên đơn vị VND cho cả 2 ngôn ngữ (giá niêm yết thực tế là VND),
  // chỉ đổi cách định dạng số/dấu phân cách theo locale hiển thị.
  return new Intl.NumberFormat(intlLocale(locale), {
    style: "currency",
    currency: "VND",
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatDate(iso: string, locale: Locale = "vi"): string {
  const date = new Date(iso);
  return new Intl.DateTimeFormat(intlLocale(locale), {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(date);
}

export function timeAgo(iso: string, locale: Locale = "vi"): string {
  const now = new Date();
  const then = new Date(iso);
  const diffMs = now.getTime() - then.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (locale === "en") {
    if (diffDays <= 0) return "Today";
    if (diffDays === 1) return "Yesterday";
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
    if (diffDays < 365) return `${Math.floor(diffDays / 30)} months ago`;
    return `${Math.floor(diffDays / 365)} years ago`;
  }

  if (diffDays <= 0) return "Hôm nay";
  if (diffDays === 1) return "Hôm qua";
  if (diffDays < 7) return `${diffDays} ngày trước`;
  if (diffDays < 30) return `${Math.floor(diffDays / 7)} tuần trước`;
  if (diffDays < 365) return `${Math.floor(diffDays / 30)} tháng trước`;
  return `${Math.floor(diffDays / 365)} năm trước`;
}
