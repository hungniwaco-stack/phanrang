"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import type { Locale } from "@/lib/i18n/types";
import { LOCALE_COOKIE } from "@/lib/i18n/types";

// Chuyển ngôn ngữ tức thì, không đổi URL: ghi cookie phía client rồi gọi
// router.refresh() để mọi Server Component đọc lại cookie mới và render lại
// với locale mới. Đây là cách đơn giản nhất cho một nút bấm trên Header;
// Next khuyến nghị dùng Server Action để set cookie, nhưng với một giá trị
// không nhạy cảm như locale hiển thị, set trực tiếp qua document.cookie là
// đủ an toàn và phản hồi nhanh hơn (không round-trip server).
export default function LanguageToggle({ locale }: { locale: Locale }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  function switchTo(next: Locale) {
    if (next === locale) return;
    document.cookie = `${LOCALE_COOKIE}=${next}; path=/; max-age=31536000`;
    startTransition(() => {
      router.refresh();
    });
  }

  return (
    <div
      className="flex items-center rounded-full border border-gray-200 dark:border-gray-700 text-xs font-semibold overflow-hidden shrink-0"
      aria-label="Chuyển ngôn ngữ / Switch language"
    >
      <button
        type="button"
        onClick={() => switchTo("vi")}
        disabled={isPending}
        aria-pressed={locale === "vi"}
        className={`px-2.5 py-1.5 transition-colors ${
          locale === "vi"
            ? "bg-brand-600 text-white"
            : "bg-transparent text-gray-500 dark:text-gray-400 hover:text-brand-600 dark:hover:text-brand-400"
        }`}
      >
        VI
      </button>
      <button
        type="button"
        onClick={() => switchTo("en")}
        disabled={isPending}
        aria-pressed={locale === "en"}
        className={`px-2.5 py-1.5 transition-colors ${
          locale === "en"
            ? "bg-brand-600 text-white"
            : "bg-transparent text-gray-500 dark:text-gray-400 hover:text-brand-600 dark:hover:text-brand-400"
        }`}
      >
        EN
      </button>
    </div>
  );
}
