"use client";

import { useState } from "react";
import { BarChart3, CalendarDays, Eye, TrendingUp, Users } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { VisitorStats as VisitorStatsData } from "@/lib/types";
import type { Locale } from "@/lib/i18n/types";
import { getDictionary, type Dictionary } from "@/lib/i18n/dictionary";
import { formatNumber } from "@/lib/format";

type Mode = "compact" | "cards" | "live" | "trend";

function getModes(d: Dictionary): { value: Mode; label: string }[] {
  return [
    { value: "compact", label: d.visitorStatsWidget.modes.compact },
    { value: "cards", label: d.visitorStatsWidget.modes.cards },
    { value: "live", label: d.visitorStatsWidget.modes.live },
    { value: "trend", label: d.visitorStatsWidget.modes.trend },
  ];
}

function getTrendDayLabel(daysAgo: number, locale: Locale, d: Dictionary): string {
  if (daysAgo === 0) return d.visitorStatsWidget.todayLabel;
  if (daysAgo === 1) return d.visitorStatsWidget.yesterdayLabel;
  const date = new Date();
  date.setDate(date.getDate() - daysAgo);
  const intlLocale = locale === "en" ? "en-US" : "vi-VN";
  const label = new Intl.DateTimeFormat(intlLocale, { weekday: "short" }).format(date);
  return label.charAt(0).toUpperCase() + label.slice(1);
}

function pillClass(isActive: boolean): string {
  return `px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors border ${
    isActive
      ? "bg-brand-600 border-brand-600 text-white"
      : "bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:border-brand-400"
  }`;
}

function StatCard({
  icon: Icon,
  label,
  value,
  locale,
}: {
  icon: LucideIcon;
  label: string;
  value: number;
  locale: Locale;
}) {
  return (
    <div className="bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-2xl p-4 shadow-sm">
      <Icon className="w-5 h-5 text-brand-500 mb-2" />
      <p className="text-xl font-bold text-gray-900 dark:text-white">{formatNumber(value, locale)}</p>
      <p className="text-xs text-gray-500 dark:text-gray-400">{label}</p>
    </div>
  );
}

/**
 * Hiển thị thống kê lượt truy cập, hỗ trợ 4 chế độ xem: gọn (compact), thẻ chi
 * tiết (cards), đang online (live) và xu hướng 7 ngày (trend).
 *
 * - `interactive=true` (mặc định): hiện thanh chuyển chế độ, dùng cho widget nổi bật.
 * - `interactive=false`: chỉ hiển thị đúng `defaultMode`, ẩn thanh chuyển chế độ —
 *   dùng cho vị trí gọn như footer.
 *
 * Dữ liệu (`stats`) hiện lấy từ `getVisitorStats()` (mock). Khi nối phân tích
 * thật (Google Analytics/Vercel Analytics/Supabase), chỉ cần thay nguồn dữ
 * liệu, component này không cần đổi.
 */
export default function VisitorStats({
  stats,
  defaultMode = "cards",
  interactive = true,
  className = "",
  locale,
}: {
  stats: VisitorStatsData;
  defaultMode?: Mode;
  interactive?: boolean;
  className?: string;
  locale: Locale;
}) {
  const d = getDictionary(locale);
  const MODES = getModes(d);
  const [mode, setMode] = useState<Mode>(defaultMode);
  const maxTrend = Math.max(...stats.trend, 1);

  return (
    <div className={className}>
      {interactive && (
        <div className="flex flex-wrap gap-2 mb-5">
          {MODES.map((m) => (
            <button
              key={m.value}
              type="button"
              onClick={() => setMode(m.value)}
              className={pillClass(mode === m.value)}
            >
              {m.label}
            </button>
          ))}
        </div>
      )}

      {mode === "compact" && (
        <div className="flex items-center gap-2.5 text-gray-700 dark:text-gray-300">
          <Eye className="w-5 h-5 text-brand-500 shrink-0" />
          <span className="text-sm">
            <strong className="text-base font-bold text-gray-900 dark:text-white">
              {formatNumber(stats.totalViews, locale)}
            </strong>{" "}
            {d.visitorStatsWidget.viewsUnit} &middot; {stats.onlineNow} {d.visitorStatsWidget.onlineNowSuffix}
          </span>
        </div>
      )}

      {mode === "cards" && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <StatCard icon={Eye} label={d.visitorStatsWidget.today} value={stats.todayViews} locale={locale} />
          <StatCard icon={CalendarDays} label={d.visitorStatsWidget.thisWeek} value={stats.weekViews} locale={locale} />
          <StatCard icon={BarChart3} label={d.visitorStatsWidget.thisMonth} value={stats.monthViews} locale={locale} />
          <StatCard icon={TrendingUp} label={d.visitorStatsWidget.total} value={stats.totalViews} locale={locale} />
        </div>
      )}

      {mode === "live" && (
        <div className="flex items-center gap-3 bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-2xl px-5 py-4 w-fit shadow-sm">
          <span className="relative flex h-3 w-3 shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500" />
          </span>
          <span className="text-sm text-gray-600 dark:text-gray-300">
            <strong className="text-lg font-bold text-gray-900 dark:text-white">{stats.onlineNow}</strong>{" "}
            {d.visitorStatsWidget.watchingLive}
          </span>
          <Users className="w-5 h-5 text-brand-500 ml-1 shrink-0" />
        </div>
      )}

      {mode === "trend" && (
        <div className="bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-2xl p-5 shadow-sm">
          <div className="flex items-end gap-2 h-28 mb-2">
            {stats.trend.map((value, idx) => {
              const daysAgo = stats.trend.length - 1 - idx;
              const heightPct = Math.max(8, Math.round((value / maxTrend) * 100));
              const isToday = daysAgo === 0;
              return (
                <div key={idx} className="flex-1 flex flex-col items-center justify-end h-full gap-1.5">
                  <span className="text-[11px] text-gray-500 dark:text-gray-400">{formatNumber(value, locale)}</span>
                  <div
                    className={`w-full rounded-t-md transition-all ${
                      isToday ? "bg-accent-500" : "bg-brand-200 dark:bg-brand-900/50"
                    }`}
                    style={{ height: `${heightPct}%` }}
                  />
                  <span className="text-[10px] text-gray-400">{getTrendDayLabel(daysAgo, locale, d)}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
