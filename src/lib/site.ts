// Thông tin liên hệ thật do chủ website cung cấp (02/12/2026).
export const CONTACT = {
  name: "Nguyễn Hữu Hùng",
  phoneDisplay: "0944 851 719",
  phoneTel: "+84944851719",
  zaloUrl: "https://zalo.me/0944851719",
  website: "https://www.hungniwaco.com",
};

// Hằng số dùng chung cho URL gốc của site (metadata, sitemap, robots, JSON-LD).
// Biến môi trường NEXT_PUBLIC_SITE_URL (nếu đặt) ghi đè giá trị mặc định này.
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? CONTACT.website;
// Bật khi website còn chạy dữ liệu mẫu: ẩn tin tức, đánh giá, số điện thoại, số liệu
// truy cập; hiện thông báo bản thử nghiệm; chặn lập chỉ mục các trang dữ liệu mẫu.
// CHỈ đặt false sau khi đã thay HẾT dữ liệu mẫu trong mock-data.ts bằng dữ liệu thật.
export const DEMO_CONTENT: boolean = true;
export const SITE_NAME = "Phan Rang Quê Hương Tôi";
