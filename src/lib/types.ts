// Các kiểu dữ liệu dùng chung cho toàn bộ website
// Khớp với schema Supabase tại src/lib/schema.sql (posts.type / categories.type)

export type ContentType = "rao_vat" | "dich_vu" | "dia_danh" | "dac_san";

// ---------------------------------------------------------------------------
// KHU VỰC / ĐỊA BÀN
// ---------------------------------------------------------------------------
// Chuẩn bị sẵn cho lộ trình mở rộng từ Phan Rang - Tháp Chàm ra toàn tỉnh
// Khánh Hòa (mới, sáp nhập Ninh Thuận từ 1/7/2025). Mọi nội dung (Post,
// NewsItem, Article) đều có thể gắn `region`; nếu để trống sẽ mặc định về
// Phan Rang - Tháp Chàm (khu vực khởi điểm của dự án).
export type Region =
  | "phan-rang-thap-cham"
  | "ninh-chu-vinh-hy-ca-na"
  | "nha-trang"
  | "cam-ranh"
  | "van-ninh-ninh-hoa"
  | "khanh-son-khanh-vinh";

export interface RegionOption {
  value: Region;
  label: string;
}

export const REGIONS: RegionOption[] = [
  { value: "phan-rang-thap-cham", label: "Phan Rang - Tháp Chàm" },
  { value: "ninh-chu-vinh-hy-ca-na", label: "Ninh Chữ - Vĩnh Hy - Cà Ná" },
  { value: "nha-trang", label: "Nha Trang" },
  { value: "cam-ranh", label: "Cam Ranh" },
  { value: "van-ninh-ninh-hoa", label: "Vạn Ninh - Ninh Hòa" },
  { value: "khanh-son-khanh-vinh", label: "Khánh Sơn - Khánh Vĩnh" },
];

export const DEFAULT_REGION: Region = "phan-rang-thap-cham";

// ---------------------------------------------------------------------------
// THỐNG KÊ LƯỢT TRUY CẬP
// ---------------------------------------------------------------------------
// Dữ liệu mẫu để dựng giao diện trước. Khi vận hành thật, nên thay bằng số
// liệu thật từ Google Analytics Data API, Vercel Analytics, hoặc một bảng
// `page_views` tự tạo trong Supabase (ghi nhận qua middleware/API route).
export interface VisitorStats {
  totalViews: number;
  todayViews: number;
  weekViews: number;
  monthViews: number;
  onlineNow: number;
  /** Lượt xem 7 ngày gần nhất, từ cũ đến mới, dùng để vẽ biểu đồ xu hướng. */
  trend: number[];
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  type: ContentType;
  icon?: string;
}

export interface Post {
  id: string;
  title: string;
  slug: string;
  description: string;
  content: string[]; // các đoạn văn nội dung chi tiết
  price?: number | null;
  priceLabel?: string; // vd: "Liên hệ", "Từ 150.000đ/kg"
  address?: string;
  ward?: string; // phường/xã
  phone?: string;
  categoryId: string;
  images: string[];
  status: "pending" | "approved" | "rejected";
  type: ContentType;
  createdAt: string; // ISO date
  featured?: boolean;
  rating?: number;
  reviewCount?: number;
  openHours?: string;
  highlights?: string[];
  region?: Region; // để trống = mặc định Phan Rang - Tháp Chàm (DEFAULT_REGION)
  // --- Bài địa danh thật (đã kiểm chứng nguồn); bài mẫu không có các trường này ---
  /** Chỉ hiện bài khi thời điểm này đã qua (ISO có múi giờ). Để trống = hiện ngay. */
  publishedAt?: string;
  author?: string; // người soạn
  verifiedAt?: string; // YYYY-MM-DD; có trường này = bài thật (được index, có khối nguồn)
  sources?: { title: string; url: string }[];
  lat?: number; // chỉ điền khi tọa độ đã xác minh
  lng?: number;
  /** Chú thích ảnh (tác giả + giấy phép), cùng thứ tự với `images`. */
  imageCredits?: { text: string; href: string }[];
}

export interface Review {
  id: string;
  postId: string;
  authorName: string;
  rating: number; // 1-5
  content: string;
  createdAt: string;
}

export interface Article {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string[];
  coverImage: string;
  author: string;
  category: string;
  createdAt: string;
  readTime: number; // phút đọc
  region?: Region; // để trống = mặc định Phan Rang - Tháp Chàm (DEFAULT_REGION)
}

export interface NewsItem {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string[];
  coverImage: string;
  source: string; // nguồn tin, vd: "Cổng TTĐT Ninh Thuận"
  category: string; // vd: "Đô thị", "Sự kiện", "Giao thông", "Thời tiết", "Kinh tế", "Thông báo"
  createdAt: string;
  urgent?: boolean; // tin khẩn/quan trọng, hiển thị nhãn nổi bật
  region?: Region; // để trống = mặc định Phan Rang - Tháp Chàm (DEFAULT_REGION)
}
