// Hằng số dùng chung cho URL gốc của site (metadata, sitemap, robots, JSON-LD).
// Đặt biến môi trường NEXT_PUBLIC_SITE_URL khi deploy thật để trỏ đúng domain
// chính thức thay vì domain placeholder này.
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://phanrang.vn";
export const SITE_NAME = "Phan Rang Quê Hương Tôi";
