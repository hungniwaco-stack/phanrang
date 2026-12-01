import type { Locale } from "@/lib/i18n/types";
import { getDictionary } from "@/lib/i18n/dictionary";

// Chưa có nơi nhận tin nhắn, nên không hiện form (form cũ báo "đã gửi" nhưng không gửi gì).
// Khi có backend hoặc email thật, dựng lại form và chỉ báo thành công sau khi gửi được.
export default function ContactForm({ locale }: { locale: Locale }) {
  const d = getDictionary(locale);
  return (
    <div className="text-center py-10">
      <p className="font-semibold text-gray-900 dark:text-white">{d.contactForm.unavailableTitle}</p>
      <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{d.contactForm.unavailableBody}</p>
    </div>
  );
}
