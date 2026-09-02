// Tiện ích dùng chung cho JSON-LD (schema.org) — phần "AEO/GEO" của SEO, giúp
// công cụ tìm kiếm/trợ lý AI (Googlebot, GPTBot, PerplexityBot...) trích xuất
// và trích dẫn đúng nội dung site khi tổng hợp câu trả lời. Xem AGENTS.md mục
// "Khung SEO-AEO-GEO" để biết bối cảnh đầy đủ và các quyết định đã chốt.
import { SITE_URL } from "./site";

export type BreadcrumbCrumb = { name: string; href: string };

/** Sinh JSON-LD BreadcrumbList từ danh sách breadcrumb hiển thị trên trang —
 * LUÔN thêm "Trang chủ" ở vị trí đầu. `href` truyền vào là đường dẫn tương đối
 * (vd "/dia-danh"), hàm tự nối với SITE_URL. */
export function breadcrumbListJsonLd(homeLabel: string, items: BreadcrumbCrumb[]) {
  const all: BreadcrumbCrumb[] = [{ name: homeLabel, href: "" }, ...items];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: all.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${SITE_URL}${item.href}`,
    })),
  };
}
