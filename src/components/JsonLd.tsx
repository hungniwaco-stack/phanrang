// Component dùng chung để nhúng dữ liệu có cấu trúc schema.org (JSON-LD) vào
// trang chi tiết, giúp Google hiển thị rich snippet (đánh giá, giá, breadcrumb...).
// Cách làm này là cách chính thức Next.js khuyến nghị cho App Router.
export default function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      // Nội dung do chính server tạo ra từ dữ liệu nội bộ (mock-data/Supabase),
      // không phải input người dùng chưa qua xử lý, nên an toàn để nhúng trực tiếp.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
