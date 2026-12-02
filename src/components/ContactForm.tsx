import type { Locale } from "@/lib/i18n/types";
import { getDictionary } from "@/lib/i18n/dictionary";
import { CONTACT } from "@/lib/site";

// Chưa có nơi nhận tin nhắn, nên không hiện form (form cũ báo "đã gửi" nhưng không gửi gì).
// Khi có backend hoặc email thật, dựng lại form và chỉ báo thành công sau khi gửi được.
export default function ContactForm({ locale }: { locale: Locale }) {
  const d = getDictionary(locale);
  return (
    <div className="text-center py-10">
      <p className="font-semibold text-gray-900 dark:text-white">{d.contactForm.unavailableTitle}</p>
      <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{d.contactForm.unavailableBody}</p>
      <p className="mt-3 flex items-center justify-center gap-4 text-sm font-medium">
        <a href={`tel:${CONTACT.phoneTel}`} className="text-brand-600 dark:text-brand-400 hover:underline">
          {CONTACT.phoneDisplay}
        </a>
        <a href={CONTACT.zaloUrl} target="_blank" rel="noopener noreferrer" className="text-brand-600 dark:text-brand-400 hover:underline">
          Zalo
        </a>
      </p>
    </div>
  );
}
