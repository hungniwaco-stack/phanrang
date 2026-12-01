// Hằng số dùng chung cho URL gốc của site (metadata, sitemap, robots, JSON-LD).
// Đặt biến môi trường NEXT_PUBLIC_SITE_URL khi deploy thật để trỏ đúng domain
// chính thức thay vì domain placeholder này.
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://phanrang.vercel.app";
// Bật khi website còn chạy dữ liệu mẫu: ẩn tin tức, đánh giá, số điện thoại, số liệu
// truy cập; hiện thông báo bản thử nghiệm; chặn lập chỉ mục các trang dữ liệu mẫu.
// CHỈ đặt false sau khi đã thay HẾT dữ liệu mẫu trong mock-data.ts bằng dữ liệu thật.
export const DEMO_CONTENT: boolean = true;
export const SITE_NAME = "Phan Rang Quê Hương Tôi";
