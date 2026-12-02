import type { Article, Category, ContentType, NewsItem, Post, Region, RegionOption, Review, VisitorStats } from "./types";
import { DEFAULT_REGION, REGIONS } from "./types";
import { DEMO_CONTENT } from "./site";
import { diaDanhPosts } from "./dia-danh-posts";

// ---------------------------------------------------------------------------
// DỮ LIỆU MẪU (MOCK DATA)
// ---------------------------------------------------------------------------
// Toàn bộ dữ liệu bên dưới dùng để website chạy được ngay và có nội dung
// thật (không phải lorem ipsum) trong lúc chưa kết nối Supabase. Khi sẵn sàng
// dùng dữ liệu thật, chỉ cần thay các hàm truy vấn bên dưới bằng lời gọi
// `supabase.from(...)` tương ứng — phần giao diện (components/pages) không
// cần đổi vì đã tách lớp dữ liệu riêng.
// ---------------------------------------------------------------------------

export const categories: Category[] = [
  // Rao vặt
  { id: "cat-rv-bds", name: "Bất động sản", slug: "bat-dong-san", type: "rao_vat", icon: "Home" },
  { id: "cat-rv-xe", name: "Xe cộ", slug: "xe-co", type: "rao_vat", icon: "Car" },
  { id: "cat-rv-vieclam", name: "Việc làm", slug: "viec-lam", type: "rao_vat", icon: "Briefcase" },
  { id: "cat-rv-dodung", name: "Đồ dùng - Gia dụng", slug: "do-dung-gia-dung", type: "rao_vat", icon: "Sofa" },

  // Dịch vụ
  { id: "cat-dv-anuong", name: "Ăn uống - Nhà hàng", slug: "an-uong-nha-hang", type: "dich_vu", icon: "UtensilsCrossed" },
  { id: "cat-dv-luutru", name: "Lưu trú - Khách sạn", slug: "luu-tru-khach-san", type: "dich_vu", icon: "BedDouble" },
  { id: "cat-dv-dulich", name: "Tour & Trải nghiệm", slug: "tour-trai-nghiem", type: "dich_vu", icon: "Compass" },
  { id: "cat-dv-vanchuyen", name: "Vận chuyển - Thuê xe", slug: "van-chuyen-thue-xe", type: "dich_vu", icon: "Bike" },
  { id: "cat-dv-lamdep", name: "Làm đẹp - Spa", slug: "lam-dep-spa", type: "dich_vu", icon: "Sparkles" },

  // Đặc sản
  { id: "cat-ds-traicay", name: "Trái cây đặc sản", slug: "trai-cay-dac-san", type: "dac_san", icon: "Grape" },
  { id: "cat-ds-haisan", name: "Hải sản khô", slug: "hai-san-kho", type: "dac_san", icon: "Fish" },
  { id: "cat-ds-douong", name: "Rượu vang & Đồ uống", slug: "ruou-vang-do-uong", type: "dac_san", icon: "Wine" },
  { id: "cat-ds-amthuc", name: "Ẩm thực truyền thống", slug: "am-thuc-truyen-thong", type: "dac_san", icon: "Soup" },

  // Địa danh
  { id: "cat-dd-bien", name: "Biển & Vịnh", slug: "bien-vinh", type: "dia_danh", icon: "Waves" },
  { id: "cat-dd-vanhoa", name: "Di tích & Văn hóa Chăm", slug: "di-tich-van-hoa-cham", type: "dia_danh", icon: "Landmark" },
  { id: "cat-dd-thiennhien", name: "Thiên nhiên & Đồi cát", slug: "thien-nhien-doi-cat", type: "dia_danh", icon: "Mountain" },
  { id: "cat-dd-langnghe", name: "Làng nghề truyền thống", slug: "lang-nghe-truyen-thong", type: "dia_danh", icon: "Hammer" },
];

export function getCategoriesByType(type: ContentType): Category[] {
  return categories.filter((c) => c.type === type);
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

export function getCategoryById(id: string): Category | undefined {
  return categories.find((c) => c.id === id);
}

// ---------------------------------------------------------------------------
// KHU VỰC / ĐỊA BÀN — hỗ trợ lộ trình mở rộng từ Phan Rang ra toàn tỉnh
// Khánh Hòa (mới). Nội dung chưa gắn `region` sẽ được xem như thuộc
// DEFAULT_REGION (Phan Rang - Tháp Chàm).
// ---------------------------------------------------------------------------

export function getRegionLabel(region?: Region): string {
  return REGIONS.find((r) => r.value === (region ?? DEFAULT_REGION))?.label ?? REGIONS[0].label;
}

/** Trả về danh sách khu vực THỰC SỰ xuất hiện trong tập dữ liệu truyền vào,
 * theo đúng thứ tự khai báo trong REGIONS. Dùng để chỉ hiển thị bộ lọc khu vực
 * khi nội dung đã thực sự trải rộng hơn một khu vực. */
export function getAvailableRegions(items: { region?: Region }[]): RegionOption[] {
  const present = new Set(items.map((item) => item.region ?? DEFAULT_REGION));
  return REGIONS.filter((r) => present.has(r.value));
}

export function filterByRegion<T extends { region?: Region }>(items: T[], region?: string): T[] {
  if (!region) return items;
  return items.filter((item) => (item.region ?? DEFAULT_REGION) === region);
}

// ---------------------------------------------------------------------------
// BÀI ĐĂNG (posts) — dùng chung cho rao_vat / dich_vu / dac_san
// ---------------------------------------------------------------------------

const samplePosts: Post[] = [
  // ================= RAO VẶT =================
  {
    id: "p-rv-1",
    title: "Bán đất nền thổ cư mặt tiền đường Yên Ninh, view sông Dinh",
    slug: "ban-dat-nen-tho-cu-mat-tien-yen-ninh",
    description: "Lô đất 100m² sổ đỏ chính chủ, mặt tiền đường Yên Ninh, gần cầu Đạo Long, tiện kinh doanh.",
    content: [
      "Chính chủ cần bán lô đất nền thổ cư diện tích 100m² (5m x 20m), mặt tiền đường Yên Ninh, phường Đài Sơn, TP. Phan Rang - Tháp Chàm.",
      "Đất đã có sổ đỏ, hiện trạng đất trống, pháp lý rõ ràng, hỗ trợ công chứng sang tên trong ngày.",
      "Vị trí cách chợ Phan Rang khoảng 2km, gần trường học, bệnh viện, rất thuận tiện để xây nhà ở hoặc kinh doanh mặt tiền.",
      "Giá thương lượng nhẹ cho khách thiện chí, liên hệ trực tiếp chính chủ để xem đất bất kỳ lúc nào trong tuần.",
    ],
    price: 1200000000,
    priceLabel: "1.2 Tỷ",
    address: "Đường Yên Ninh",
    ward: "Phường Đài Sơn",
    phone: "0912 345 678",
    categoryId: "cat-rv-bds",
    images: [
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1200&auto=format&fit=crop",
    ],
    status: "approved",
    type: "rao_vat",
    createdAt: "2026-06-28",
    featured: true,
  },
  {
    id: "p-rv-2",
    title: "Cần bán xe máy Honda Vision 2022, xe zin cực đẹp",
    slug: "ban-xe-honda-vision-2022",
    description: "Xe chính chủ đi 8.000km, bảo dưỡng định kỳ, đầy đủ giấy tờ, biển số Ninh Thuận.",
    content: [
      "Xe Honda Vision 2022 màu xanh rêu, chính chủ sử dụng từ mới, đi được khoảng 8.000km.",
      "Xe luôn được bảo dưỡng đúng định kỳ tại đại lý, không đâm đụng, không ngập nước, máy êm.",
      "Đầy đủ giấy tờ đăng ký, biển số Ninh Thuận, hỗ trợ sang tên cho người mua ở tỉnh khác.",
      "Có thể xem xe và chạy thử tại nhà, khu vực phường Phủ Hà.",
    ],
    price: 28000000,
    priceLabel: "28 triệu",
    address: "Đường Ngô Gia Tự",
    ward: "Phường Phủ Hà",
    phone: "0987 654 321",
    categoryId: "cat-rv-xe",
    images: [
      "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?q=80&w=1200&auto=format&fit=crop",
    ],
    status: "approved",
    type: "rao_vat",
    createdAt: "2026-06-27",
    featured: true,
  },
  {
    id: "p-rv-3",
    title: "Tuyển nhân viên phục vụ nhà hàng hải sản, lương 6-8 triệu/tháng",
    slug: "tuyen-nhan-vien-phuc-vu-nha-hang-hai-san",
    description: "Nhà hàng hải sản ven biển Ninh Chữ cần tuyển 5 nhân viên phục vụ, bao ăn ở.",
    content: [
      "Nhà hàng hải sản khu vực bãi biển Ninh Chữ cần tuyển gấp 5 nhân viên phục vụ bàn, độ tuổi 18-30.",
      "Yêu cầu: nhanh nhẹn, chịu được áp lực giờ cao điểm, ưu tiên có kinh nghiệm nhà hàng/khách sạn.",
      "Quyền lợi: lương 6-8 triệu/tháng tùy năng lực, bao ăn 2 bữa, hỗ trợ chỗ ở cho nhân viên xa nhà, thưởng lễ Tết.",
      "Làm việc theo ca, nghỉ luân phiên 1 ngày/tuần. Ứng viên liên hệ trực tiếp quản lý qua số điện thoại bên dưới.",
    ],
    priceLabel: "6 - 8 triệu/tháng",
    address: "Đường Yên Ninh, ven biển Ninh Chữ",
    ward: "Phường Đông Hải",
    phone: "0909 111 222",
    categoryId: "cat-rv-vieclam",
    images: [
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=1200&auto=format&fit=crop",
    ],
    status: "approved",
    type: "rao_vat",
    createdAt: "2026-06-26",
  },
  {
    id: "p-rv-4",
    title: "Cho thuê phòng trọ full nội thất gần Đại học, giá sinh viên",
    slug: "cho-thue-phong-tro-full-noi-that-gan-dai-hoc",
    description: "Phòng 20m², có gác lửng, máy lạnh, wifi, giờ giấc tự do, an ninh khu vực tốt.",
    content: [
      "Dãy trọ mới xây, phòng rộng 20m² có gác lửng, khép kín, máy lạnh, nóng lạnh, wifi tốc độ cao miễn phí.",
      "Khu vực an ninh, có bảo vệ, giờ giấc ra vào tự do, phù hợp cho sinh viên và người đi làm.",
      "Gần chợ, siêu thị mini, quán ăn, cách trung tâm thành phố khoảng 3km.",
      "Giá phòng đã bao gồm điện nước theo giá nhà nước, gửi xe miễn phí trong khuôn viên.",
    ],
    price: 2000000,
    priceLabel: "2 triệu/tháng",
    address: "Đường 21 Tháng 8",
    ward: "Phường Văn Hải",
    phone: "0932 456 789",
    categoryId: "cat-rv-bds",
    images: [
      "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=1200&auto=format&fit=crop",
    ],
    status: "approved",
    type: "rao_vat",
    createdAt: "2026-06-25",
  },
  {
    id: "p-rv-5",
    title: "Thanh lý bộ bàn ghế gỗ phòng khách còn mới 90%",
    slug: "thanh-ly-bo-ban-ghe-go-phong-khach",
    description: "Bộ bàn ghế gỗ tự nhiên 1 bàn 4 ghế, mới dùng 6 tháng, chuyển nhà cần bán gấp.",
    content: [
      "Gia đình chuyển ra Nha Trang sinh sống nên cần thanh lý bộ bàn ghế phòng khách gỗ tự nhiên.",
      "Bộ gồm 1 bàn trà và 4 ghế đơn, mới sử dụng khoảng 6 tháng, không mối mọt, không trầy xước.",
      "Hỗ trợ giao hàng miễn phí trong bán kính 5km quanh trung tâm thành phố Phan Rang.",
      "Có thể xem hàng trực tiếp trước khi quyết định mua.",
    ],
    price: 3500000,
    priceLabel: "3.5 triệu",
    address: "Đường Thống Nhất",
    ward: "Phường Mỹ Hương",
    phone: "0977 888 999",
    categoryId: "cat-rv-dodung",
    images: [
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=1200&auto=format&fit=crop",
    ],
    status: "approved",
    type: "rao_vat",
    createdAt: "2026-06-24",
  },
  {
    id: "p-rv-6",
    title: "Cần sang nhượng quán cà phê đang kinh doanh ổn định",
    slug: "sang-nhuong-quan-ca-phe-dang-kinh-doanh",
    description: "Quán cà phê 150m² mặt tiền đường lớn, khách quen ổn định, đầy đủ trang thiết bị.",
    content: [
      "Do chuyển công tác nên cần sang nhượng lại quán cà phê đang hoạt động ổn định hơn 2 năm nay.",
      "Diện tích 150m², mặt tiền đường lớn, khu vực đông dân cư, gần trường học và văn phòng công ty.",
      "Bàn giao toàn bộ trang thiết bị: máy pha cà phê, bàn ghế, quầy bar, bảng hiệu và tệp khách quen.",
      "Giá sang nhượng có thể thương lượng, ưu tiên người có kinh nghiệm kinh doanh F&B.",
    ],
    price: 150000000,
    priceLabel: "150 triệu",
    address: "Đường 16 Tháng 4",
    ward: "Phường Tấn Tài",
    phone: "0918 222 333",
    categoryId: "cat-rv-vieclam",
    images: [
      "https://images.unsplash.com/photo-1521017432531-fbd92d768814?q=80&w=1200&auto=format&fit=crop",
    ],
    status: "approved",
    type: "rao_vat",
    createdAt: "2026-06-20",
  },
  {
    id: "p-rv-7",
    title: "Bán ô tô Kia Morning 2019, xe gia đình ít sử dụng",
    slug: "ban-oto-kia-morning-2019",
    description: "Xe đi 45.000km, bảo dưỡng hãng đầy đủ, không lỗi vặt, hồ sơ rõ ràng.",
    content: [
      "Xe Kia Morning 2019 số tự động, màu trắng, chính chủ sử dụng, đi đúng 45.000km theo đồng hồ.",
      "Xe luôn bảo dưỡng đúng hãng, có đầy đủ hóa đơn bảo dưỡng, chưa từng va chạm hay ngập nước.",
      "Nội thất còn mới, điều hòa mát sâu, các tính năng hoạt động ổn định 100%.",
      "Hỗ trợ kiểm tra tại hãng trước khi mua, thương lượng giá hợp lý cho khách thiện chí.",
    ],
    price: 245000000,
    priceLabel: "245 triệu",
    address: "Đường Thống Nhất",
    ward: "Phường Kinh Dinh",
    phone: "0903 777 555",
    categoryId: "cat-rv-xe",
    images: [
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1200&auto=format&fit=crop",
    ],
    status: "approved",
    type: "rao_vat",
    createdAt: "2026-06-18",
  },
  {
    id: "p-rv-8",
    title: "Cho thuê mặt bằng kinh doanh mặt tiền chợ Phan Rang",
    slug: "cho-thue-mat-bang-kinh-doanh-mat-tien-cho",
    description: "Mặt bằng 40m² ngay mặt tiền chợ trung tâm, phù hợp buôn bán quần áo, tạp hóa.",
    content: [
      "Cho thuê mặt bằng diện tích 40m², mặt tiền rộng 4m, nằm ngay khu vực chợ trung tâm Phan Rang.",
      "Vị trí đông người qua lại, phù hợp kinh doanh quần áo, tạp hóa, phụ kiện hoặc văn phòng nhỏ.",
      "Mặt bằng đã hoàn thiện, có thể vào ở ngay, hỗ trợ hợp đồng dài hạn với giá ưu đãi.",
      "Miễn trung gian, liên hệ trực tiếp chủ nhà để được tư vấn và xem mặt bằng.",
    ],
    price: 8000000,
    priceLabel: "8 triệu/tháng",
    address: "Đường Lê Lợi, gần chợ Phan Rang",
    ward: "Phường Mỹ Hương",
    phone: "0944 333 111",
    categoryId: "cat-rv-bds",
    images: [
      "https://images.unsplash.com/photo-1528698827591-e19ccd7bc23d?q=80&w=1200&auto=format&fit=crop",
    ],
    status: "approved",
    type: "rao_vat",
    createdAt: "2026-06-15",
  },

  // ================= DỊCH VỤ =================
  {
    id: "p-dv-1",
    title: "Nhà hàng Biển Xanh - Hải sản tươi sống Ninh Chữ",
    slug: "nha-hang-bien-xanh-hai-san-tuoi-song",
    description: "Nhà hàng hải sản view biển Ninh Chữ, thực đơn phong phú, giá cả niêm yết rõ ràng.",
    content: [
      "Nhà hàng Biển Xanh nằm ngay mặt biển Ninh Chữ, không gian thoáng mát, sức chứa hơn 200 khách.",
      "Thực đơn đa dạng với các món hải sản tươi sống: tôm hùm, cua huỳnh đế, mực một nắng, cá mú hấp.",
      "Giá cả niêm yết công khai, phục vụ chuyên nghiệp, nhận đặt tiệc cưới, hội nghị, tiệc công ty.",
      "Có bãi đỗ xe rộng rãi, khu vực riêng cho gia đình có trẻ nhỏ.",
    ],
    priceLabel: "150.000đ - 500.000đ/món",
    address: "Đường ven biển Bình Sơn - Ninh Chữ",
    ward: "Phường Đông Hải",
    phone: "0259 3 838 888",
    categoryId: "cat-dv-anuong",
    images: [
      "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1200&auto=format&fit=crop",
    ],
    status: "approved",
    type: "dich_vu",
    createdAt: "2026-06-29",
    featured: true,
    rating: 4.7,
    reviewCount: 3,
    openHours: "10:00 - 22:00 (tất cả các ngày)",
    highlights: ["View biển đẹp", "Hải sản tươi sống", "Phù hợp tiệc đoàn"],
  },
  {
    id: "p-dv-2",
    title: "Khách sạn Ninh Chữ Sea View",
    slug: "khach-san-ninh-chu-sea-view",
    description: "Khách sạn 3 sao ngay bãi biển Ninh Chữ, phòng view biển, hồ bơi ngoài trời.",
    content: [
      "Khách sạn Ninh Chữ Sea View sở hữu vị trí đắc địa ngay mặt biển, cách trung tâm thành phố 6km.",
      "60 phòng nghỉ tiêu chuẩn 3 sao, đa số phòng đều có view hướng biển, trang bị đầy đủ tiện nghi.",
      "Có hồ bơi ngoài trời, nhà hàng phục vụ buffet sáng, sân vườn tổ chức sự kiện nhỏ.",
      "Hỗ trợ đưa đón sân bay Cam Ranh, đặt tour tham quan các địa danh nổi tiếng của Ninh Thuận.",
    ],
    priceLabel: "550.000đ - 1.200.000đ/đêm",
    address: "Đường Yên Ninh, bãi biển Ninh Chữ",
    ward: "Phường Đông Hải",
    phone: "0259 3 873 999",
    categoryId: "cat-dv-luutru",
    images: [
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1200&auto=format&fit=crop",
    ],
    status: "approved",
    type: "dich_vu",
    createdAt: "2026-06-28",
    featured: true,
    rating: 4.5,
    reviewCount: 2,
    openHours: "Nhận phòng 14:00 - Trả phòng 12:00",
    highlights: ["Ngay bãi biển", "Hồ bơi ngoài trời", "Đưa đón sân bay"],
  },
  {
    id: "p-dv-3",
    title: "Tour lặn ngắm san hô Vịnh Vĩnh Hy trọn gói",
    slug: "tour-lan-ngam-san-ho-vinh-vinh-hy",
    description: "Trải nghiệm lặn ngắm san hô, đi thuyền đáy kính, thưởng thức hải sản tại vịnh đẹp nhất Ninh Thuận.",
    content: [
      "Tour trọn gói khởi hành từ trung tâm Phan Rang, đưa đón tận nơi, tham quan Vịnh Vĩnh Hy trong 1 ngày.",
      "Du khách được trải nghiệm thuyền đáy kính ngắm san hô, hoặc lặn snorkeling cho ai thích khám phá.",
      "Bao gồm bữa trưa hải sản tại bè nổi trên vịnh, ghé thăm Hang Rái và Bãi Kinh trên đường về.",
      "Giá đã bao gồm xe đưa đón, vé thuyền, hướng dẫn viên, bảo hiểm du lịch và bữa ăn trưa.",
    ],
    priceLabel: "450.000đ/khách",
    address: "Điểm hẹn: Công viên 16 Tháng 4",
    ward: "Phường Kinh Dinh",
    phone: "0967 234 567",
    categoryId: "cat-dv-dulich",
    images: [
      "https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=1200&auto=format&fit=crop",
    ],
    status: "approved",
    type: "dich_vu",
    createdAt: "2026-06-26",
    rating: 4.8,
    reviewCount: 2,
    openHours: "Khởi hành 6:30 sáng hằng ngày",
    highlights: ["Thuyền đáy kính", "Ăn trưa hải sản", "Ghé Hang Rái"],
  },
  {
    id: "p-dv-4",
    title: "Thuê xe máy giá rẻ - Giao xe tận nơi Phan Rang",
    slug: "thue-xe-may-gia-re-giao-xe-tan-noi",
    description: "Dịch vụ cho thuê xe máy số, xe tay ga đời mới, giao nhận tận khách sạn.",
    content: [
      "Cửa hàng cho thuê đa dạng dòng xe: xe số, xe tay ga, xe côn tay phục vụ nhu cầu di chuyển và phượt.",
      "Xe được bảo dưỡng định kỳ, đầy đủ giấy tờ, có mũ bảo hiểm và áo mưa đi kèm.",
      "Miễn phí giao nhận xe tận khách sạn hoặc homestay trong nội thành Phan Rang.",
      "Hỗ trợ tư vấn lộ trình tham quan Vĩnh Hy, Mũi Dinh, đồi cát Nam Cương cho khách phượt.",
    ],
    priceLabel: "120.000đ - 250.000đ/ngày",
    address: "Đường Trần Hưng Đạo",
    ward: "Phường Mỹ Hương",
    phone: "0938 456 123",
    categoryId: "cat-dv-vanchuyen",
    images: [
      "https://images.unsplash.com/photo-1558981806-ec527fa84c39?q=80&w=1200&auto=format&fit=crop",
    ],
    status: "approved",
    type: "dich_vu",
    createdAt: "2026-06-22",
    rating: 4.6,
    reviewCount: 1,
    openHours: "7:00 - 20:00",
    highlights: ["Giao xe tận nơi", "Xe đời mới", "Tư vấn lộ trình miễn phí"],
  },
  {
    id: "p-dv-5",
    title: "Spa Hương Sen - Chăm sóc da & Massage thư giãn",
    slug: "spa-huong-sen-cham-soc-da-massage",
    description: "Không gian spa yên tĩnh, dịch vụ chăm sóc da mặt, massage body chuyên nghiệp.",
    content: [
      "Spa Hương Sen cung cấp các liệu trình chăm sóc da mặt, massage body, tắm trắng bằng sản phẩm thiên nhiên.",
      "Đội ngũ kỹ thuật viên tay nghề cao, được đào tạo bài bản, không gian riêng tư và thư giãn.",
      "Có các gói combo tiết kiệm cho khách hàng thân thiết và ưu đãi theo tháng.",
      "Nhận đặt lịch trước qua điện thoại để được phục vụ đúng giờ, tránh chờ đợi.",
    ],
    priceLabel: "200.000đ - 600.000đ/liệu trình",
    address: "Đường Ngô Gia Tự",
    ward: "Phường Phủ Hà",
    phone: "0912 987 654",
    categoryId: "cat-dv-lamdep",
    images: [
      "https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=1200&auto=format&fit=crop",
    ],
    status: "approved",
    type: "dich_vu",
    createdAt: "2026-06-19",
    rating: 4.4,
    reviewCount: 1,
    openHours: "9:00 - 21:00",
    highlights: ["Sản phẩm thiên nhiên", "Không gian riêng tư", "Có combo tiết kiệm"],
  },
  {
    id: "p-dv-6",
    title: "Quán bánh canh chả cá Bà Năm - 30 năm giữ vị truyền thống",
    slug: "quan-banh-canh-cha-ca-ba-nam",
    description: "Quán ăn gia truyền nổi tiếng với món bánh canh chả cá đậm đà, giá bình dân.",
    content: [
      "Quán bánh canh chả cá Bà Năm đã phục vụ người dân Phan Rang hơn 30 năm nay, được nhiều thế hệ yêu thích.",
      "Chả cá được làm thủ công mỗi ngày từ cá tươi, nước dùng ngọt thanh, sợi bánh canh dai mềm vừa miệng.",
      "Quán nhỏ nhưng luôn đông khách vào buổi sáng, giá cả rất bình dân, phù hợp túi tiền học sinh sinh viên.",
      "Nên đến trước 9 giờ sáng vì quán thường hết hàng sớm.",
    ],
    priceLabel: "20.000đ - 30.000đ/tô",
    address: "Đường Trần Quang Diệu",
    ward: "Phường Đạo Long",
    phone: "0918 111 234",
    categoryId: "cat-dv-anuong",
    images: [
      "https://images.unsplash.com/photo-1555126634-323283e090fa?q=80&w=1200&auto=format&fit=crop",
    ],
    status: "approved",
    type: "dich_vu",
    createdAt: "2026-06-12",
    rating: 4.9,
    reviewCount: 1,
    openHours: "5:30 - 10:00 sáng",
    highlights: ["Gia truyền 30 năm", "Giá bình dân", "Chả cá tự làm"],
  },

  // ================= ĐẶC SẢN =================
  {
    id: "p-ds-1",
    title: "Nho xanh NH01-48 Ba Mọi - Vườn nho hữu cơ chuẩn VietGAP",
    slug: "nho-xanh-nh01-48-ba-moi",
    description: "Nho tươi hái tại vườn mỗi sáng, giòn ngọt, đạt chuẩn VietGAP, giao hàng toàn quốc.",
    content: [
      "Vườn nho Ba Mọi là một trong những vườn nho đầu tiên tại Ninh Thuận canh tác theo hướng hữu cơ, đạt chuẩn VietGAP.",
      "Giống nho xanh NH01-48 cho vị giòn, ngọt thanh, hạt nhỏ, được thu hoạch và đóng gói ngay trong ngày.",
      "Ngoài nho tươi, vườn còn có các sản phẩm chế biến như mật nho, siro nho, rượu vang nho thủ công.",
      "Nhận đặt hàng online, giao tận nơi trong tỉnh và gửi xe khách đi các tỉnh thành khác.",
    ],
    priceLabel: "45.000đ - 60.000đ/kg",
    address: "Thôn Hiệp Hòa, xã Phước Thuận",
    ward: "Xã Phước Thuận",
    phone: "0913 456 789",
    categoryId: "cat-ds-traicay",
    images: [
      "https://images.unsplash.com/photo-1596363505729-4190a9506133?q=80&w=1200&auto=format&fit=crop",
    ],
    status: "approved",
    type: "dac_san",
    createdAt: "2026-06-27",
    featured: true,
    rating: 4.8,
    reviewCount: 2,
    highlights: ["Chuẩn VietGAP", "Hái tại vườn", "Giao hàng toàn quốc"],
  },
  {
    id: "p-ds-2",
    title: "Mực một nắng Cà Ná - Đóng gói hút chân không",
    slug: "muc-mot-nang-ca-na",
    description: "Mực một nắng tuyển chọn từ ngư dân Cà Ná, phơi tự nhiên, thịt dày, ngọt vị biển.",
    content: [
      "Mực một nắng được tuyển chọn từ những mẻ mực tươi ngon nhất của ngư dân vùng biển Cà Ná.",
      "Mực được phơi một nắng tự nhiên, giữ được độ ngọt và dai đặc trưng, không dùng chất bảo quản.",
      "Đóng gói hút chân không, bảo quản ngăn đá được 3 tháng, thích hợp làm quà biếu.",
      "Có thể chế biến nhiều món: nướng muối ớt, chiên nước mắm, xào chua ngọt đều rất ngon.",
    ],
    priceLabel: "380.000đ - 450.000đ/kg",
    address: "Thị trấn Cà Ná, huyện Thuận Nam",
    ward: "Thị trấn Cà Ná",
    phone: "0977 234 567",
    categoryId: "cat-ds-haisan",
    images: [
      "https://images.unsplash.com/photo-1615141982883-c7ad0e69fd62?q=80&w=1200&auto=format&fit=crop",
    ],
    status: "approved",
    type: "dac_san",
    createdAt: "2026-06-24",
    rating: 4.7,
    reviewCount: 1,
    highlights: ["Phơi tự nhiên", "Hút chân không", "Phù hợp làm quà"],
  },
  {
    id: "p-ds-3",
    title: "Rượu vang nho Ninh Thuận - Ba Mọi Winery",
    slug: "ruou-vang-nho-ninh-thuan-ba-moi",
    description: "Rượu vang lên men tự nhiên từ nho đỏ Cardinal, hương vị đặc trưng vùng đất nắng gió.",
    content: [
      "Rượu vang nho Ba Mọi được lên men hoàn toàn tự nhiên từ giống nho đỏ Cardinal trồng tại Ninh Thuận.",
      "Quy trình ủ rượu truyền thống kết hợp công nghệ hiện đại, cho ra hương vị chua nhẹ, hậu vị ngọt thanh.",
      "Sản phẩm phù hợp làm quà biếu Tết, quà tặng đối tác hoặc thưởng thức cùng gia đình dịp lễ.",
      "Có nhiều dung tích chai để lựa chọn: 500ml, 750ml và bình 2 lít.",
    ],
    priceLabel: "120.000đ - 350.000đ/chai",
    address: "Thôn Hiệp Hòa, xã Phước Thuận",
    ward: "Xã Phước Thuận",
    phone: "0913 456 789",
    categoryId: "cat-ds-douong",
    images: [
      "https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?q=80&w=1200&auto=format&fit=crop",
    ],
    status: "approved",
    type: "dac_san",
    createdAt: "2026-06-21",
    rating: 4.5,
    reviewCount: 1,
    highlights: ["Lên men tự nhiên", "Giống nho Cardinal", "Nhiều dung tích"],
  },
  {
    id: "p-ds-4",
    title: "Táo Ninh Thuận sấy dẻo - Đặc sản vùng nắng gió",
    slug: "tao-ninh-thuan-say-deo",
    description: "Táo sấy dẻo nguyên miếng, giữ vị chua ngọt tự nhiên, không chất bảo quản.",
    content: [
      "Táo Ninh Thuận được sấy dẻo bằng công nghệ sấy lạnh, giữ nguyên hương vị chua ngọt tự nhiên của trái táo tươi.",
      "Sản phẩm không sử dụng đường hóa học hay chất bảo quản, an toàn cho cả trẻ em và người lớn tuổi.",
      "Đóng gói túi zip tiện lợi 250g và 500g, dễ dàng mang theo khi đi làm, đi học hoặc du lịch.",
      "Là món quà đặc sản được nhiều du khách lựa chọn mang về sau chuyến đi Ninh Thuận.",
    ],
    priceLabel: "90.000đ - 160.000đ/gói",
    address: "Xã Nhơn Sơn, huyện Ninh Sơn",
    ward: "Xã Nhơn Sơn",
    phone: "0966 789 123",
    categoryId: "cat-ds-traicay",
    images: [
      "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?q=80&w=1200&auto=format&fit=crop",
    ],
    status: "approved",
    type: "dac_san",
    createdAt: "2026-06-17",
    rating: 4.3,
    reviewCount: 1,
    highlights: ["Sấy lạnh giữ vị", "Không chất bảo quản", "Đóng gói tiện lợi"],
  },
  {
    id: "p-ds-5",
    title: "Tỏi Phan Rang một tép - Cay nồng đặc trưng đất cát",
    slug: "toi-phan-rang-mot-tep",
    description: "Tỏi một tép trồng trên đất cát ven biển, tép nhỏ chắc, tinh dầu thơm nồng.",
    content: [
      "Tỏi Phan Rang nổi tiếng nhờ trồng trên nền đất cát pha, khí hậu nắng nóng đặc trưng giúp tỏi có vị cay nồng riêng biệt.",
      "Tỏi một tép (tỏi cô đơn) là loại quý hiếm, mỗi củ chỉ có một tép duy nhất, hàm lượng tinh dầu cao gấp nhiều lần tỏi thường.",
      "Thường được dùng để ngâm rượu tỏi hỗ trợ sức khỏe hoặc làm gia vị cho các món ăn đậm đà.",
      "Thu hoạch theo mùa, đóng gói túi lưới thoáng khí giúp bảo quản được lâu hơn.",
    ],
    priceLabel: "150.000đ - 300.000đ/kg",
    address: "Xã An Hải, huyện Ninh Phước",
    ward: "Xã An Hải",
    phone: "0945 678 234",
    categoryId: "cat-ds-amthuc",
    images: [
      "https://images.unsplash.com/photo-1471193945509-9ad0617afabf?q=80&w=1200&auto=format&fit=crop",
    ],
    status: "approved",
    type: "dac_san",
    createdAt: "2026-06-10",
    rating: 4.6,
    reviewCount: 1,
    highlights: ["Trồng trên đất cát", "Tỏi một tép quý hiếm", "Tinh dầu thơm nồng"],
  },
  {
    id: "p-ds-6",
    title: "Bánh tráng nướng mắm ruốc Phan Rang",
    slug: "banh-trang-nuong-mam-ruoc-phan-rang",
    description: "Bánh tráng nướng giòn rụm phết mắm ruốc, hành phi, đậm chất ăn vặt miền biển.",
    content: [
      "Bánh tráng nướng mắm ruốc là món ăn vặt quen thuộc của người dân Phan Rang mỗi buổi chiều.",
      "Bánh tráng được nướng trên than hoa, phết lớp mắm ruốc pha đặc biệt cùng hành phi, tóp mỡ giòn tan.",
      "Có thể đặt số lượng lớn để làm quà hoặc phục vụ tiệc, đóng gói kỹ càng giữ được độ giòn khi vận chuyển xa.",
      "Vị cay mặn ngọt hài hòa, ăn kèm tương ớt tự làm càng thêm đậm đà.",
    ],
    priceLabel: "10.000đ - 15.000đ/cái",
    address: "Đường Lê Duẩn",
    ward: "Phường Mỹ Bình",
    phone: "0933 222 456",
    categoryId: "cat-ds-amthuc",
    images: [
      "https://images.unsplash.com/photo-1626200419199-391ae4be7a41?q=80&w=1200&auto=format&fit=crop",
    ],
    status: "approved",
    type: "dac_san",
    createdAt: "2026-06-08",
    rating: 4.4,
    reviewCount: 1,
    highlights: ["Nướng than hoa", "Mắm ruốc đặc biệt", "Đóng gói giữ giòn"],
  },

  // ================= ĐỊA DANH =================
  {
    id: "p-dd-1",
    title: "Vịnh Vĩnh Hy - Một trong những vịnh đẹp nhất Việt Nam",
    slug: "vinh-vinh-hy",
    description:
      "Vịnh Vĩnh Hy - danh lam thắng cảnh cấp quốc gia tại xã Vĩnh Hải, Ninh Hải, cách Phan Rang 42km. Nước biển trong xanh, rạn san hô đa dạng, núi Chúa bao quanh.",
    content: [
      "Vịnh Vĩnh Hy là vịnh biển hoang sơ tại xã Vĩnh Hải, huyện Ninh Hải, cách trung tâm thành phố Phan Rang - Tháp Chàm khoảng 42km. Vịnh được Bộ Văn hóa, Thể thao và Du lịch xếp hạng danh lam thắng cảnh cấp quốc gia từ tháng 1/2020 và thường được nhắc đến là một trong những vịnh biển đẹp nhất Việt Nam.",
      "Ba mặt vịnh được bao bọc bởi dãy núi Chúa hùng vĩ, chỉ có phía đông nam thông ra biển, tạo nên làn nước xanh trong vắt và khung cảnh vừa hoang sơ vừa thơ mộng.",
      "Du khách có thể trải nghiệm đi thuyền đáy kính ngắm rạn san hô, lặn snorkeling, hoặc ngắm hoàng hôn từ đèo Vĩnh Hy - cung đường đèo ven biển nổi tiếng nối Vĩnh Hy với Bình Tiên.",
      "Xung quanh vịnh có nhiều nhà hàng bè nổi phục vụ hải sản tươi sống ngay tại chỗ đánh bắt, là điểm dừng chân quen thuộc trong hành trình khám phá Ninh Thuận.",
    ],
    address: "Xã Vĩnh Hải, huyện Ninh Hải",
    ward: "Xã Vĩnh Hải",
    categoryId: "cat-dd-bien",
    images: [
      "https://images.unsplash.com/photo-1771533680002-5210c217a16f?q=80&w=1200&auto=format&fit=crop",
    ],
    status: "approved",
    type: "dia_danh",
    createdAt: "2026-06-29",
    featured: true,
    rating: 4.9,
    reviewCount: 2,
    openHours: "Mở cửa cả ngày, đẹp nhất lúc sáng sớm và hoàng hôn",
    highlights: ["Danh lam thắng cảnh cấp quốc gia", "Thuyền đáy kính & lặn san hô", "Đèo Vĩnh Hy ngoạn mục"],
  },
  {
    id: "p-dd-2",
    title: "Tháp Po Klong Garai - Di tích Chăm cổ nhất Ninh Thuận",
    slug: "thap-po-klong-garai",
    description:
      "Tháp Po Klong Garai - cụm tháp Chăm cổ xây dựng cuối thế kỷ 13, Di tích Quốc gia đặc biệt, biểu tượng văn hóa Ninh Thuận, nơi diễn ra lễ hội Kate hằng năm.",
    content: [
      "Tháp Po Klong Garai là cụm di tích tháp Chăm cổ trên đồi Trầu, phường Đô Vinh, TP. Phan Rang - Tháp Chàm, được vua Chăm Jaya Simhavarman III (Chế Mân) xây dựng cuối thế kỷ 13 - đầu thế kỷ 14 để thờ vua Po Klong Garai, và đã được công nhận là Di tích Quốc gia đặc biệt.",
      "Cụm tháp gồm 3 công trình: tháp Chính cao 20,5m thờ vua Po Klong Garai, tháp Lửa cao 9,31m và tháp Cổng cao 8,56m, thể hiện đỉnh cao nghệ thuật kiến trúc và điêu khắc Chăm.",
      "Theo truyền thuyết Chăm, Po Klong Garai là vị vua có công lớn giúp người Chăm xây dựng hệ thống thủy lợi, đắp đập dẫn nước phát triển nông nghiệp, được xây tháp thờ phụng dù đã mất khoảng 100 năm trước khi công trình khởi công.",
      "Hằng năm, khu di tích là nơi tổ chức lễ hội Kate - lễ hội quan trọng nhất của người Chăm theo đạo Bà La Môn. Từ trên đồi tháp, du khách có thể phóng tầm mắt ngắm toàn cảnh thành phố Phan Rang - Tháp Chàm.",
    ],
    address: "Đồi Trầu, đường 16 Tháng 4",
    ward: "Phường Đô Vinh",
    categoryId: "cat-dd-vanhoa",
    images: [
      "https://images.unsplash.com/photo-1759770176679-159a90565c50?q=80&w=1200&auto=format&fit=crop",
    ],
    status: "approved",
    type: "dia_danh",
    createdAt: "2026-06-25",
    featured: true,
    rating: 4.7,
    reviewCount: 1,
    openHours: "7:00 - 17:30",
    highlights: ["Di tích Quốc gia đặc biệt", "Kiến trúc Chăm thế kỷ 13-14", "Lễ hội Kate hằng năm"],
  },
  {
    id: "p-dd-3",
    title: "Đồi cát Nam Cương - Tiểu sa mạc giữa lòng Ninh Thuận",
    slug: "doi-cat-nam-cuong",
    description:
      "Đồi cát Nam Cương rộng khoảng 700ha tại xã An Hải, Ninh Phước, cách Phan Rang 7km - tiểu sa mạc đổi màu theo nắng, đẹp nhất lúc bình minh.",
    content: [
      "Đồi cát Nam Cương là bãi cát rộng khoảng 700ha (7km²) tại thôn Tuấn Tú, xã An Hải, huyện Ninh Phước, cách trung tâm Phan Rang - Tháp Chàm khoảng 7km, được ví như tiểu sa mạc thu nhỏ của Ninh Thuận.",
      "Khác với cát đỏ ở Mũi Né, cát tại Nam Cương đổi màu theo ánh nắng: trắng nhạt vào sáng sớm, vàng óng giữa trưa và ánh đỏ vàng lúc hoàng hôn, cùng địa hình gợn sóng liên tục biến đổi theo hướng gió.",
      "Thời điểm lý tưởng để tham quan là khoảng 5:00 - 7:00 sáng, khi nắng sớm phủ vàng lên những đụn cát và không khí còn mát mẻ, rất thích hợp chụp ảnh.",
      "Du khách có thể trải nghiệm trượt cát, đi xe địa hình, hoặc bắt gặp hình ảnh phụ nữ Chăm đội thúng nước ngang qua đồi cát trong trang phục truyền thống.",
    ],
    address: "Thôn Tuấn Tú, xã An Hải, huyện Ninh Phước",
    ward: "Xã An Hải",
    categoryId: "cat-dd-thiennhien",
    images: [
      "https://images.unsplash.com/photo-1745437980540-b234c90a6557?q=80&w=1200&auto=format&fit=crop",
    ],
    status: "approved",
    type: "dia_danh",
    createdAt: "2026-06-20",
    rating: 4.6,
    reviewCount: 1,
    openHours: "Đẹp nhất 5:30 - 7:00 và 16:30 - 18:00",
    highlights: ["Rộng khoảng 700ha", "Cát đổi màu theo nắng", "Trượt cát & xe địa hình"],
  },
  {
    id: "p-dd-4",
    title: "Hang Rái - Kỳ quan đá rêu xanh bên bờ biển",
    slug: "hang-rai",
    description:
      "Hang Rái - bãi đá san hô hóa thạch trong Vườn quốc gia Núi Chúa (Khu dự trữ sinh quyển UNESCO), nổi tiếng với rêu xanh phủ đá mùa biển động.",
    content: [
      "Hang Rái là bãi đá cổ nằm trong Vườn quốc gia Núi Chúa, thuộc thôn Thái An, xã Vĩnh Hải, cách trung tâm Phan Rang - Tháp Chàm khoảng 30km, nổi bật với địa hình san hô hóa thạch hàng triệu năm còn được gọi là \"bãi đá Mặt Trăng\".",
      "Vườn quốc gia Núi Chúa được UNESCO công nhận là Khu dự trữ sinh quyển thế giới năm 2021, với hệ sinh thái rừng khô hạn đặc trưng hiếm gặp ở Đông Nam Á, tổng diện tích hơn 106.000ha.",
      "Điểm đặc biệt nhất là bãi đá rêu phong hóa qua hàng triệu năm; vào mùa biển động (khoảng tháng 9 đến tháng 3), rêu xanh phủ kín ghềnh đá tạo cảnh sắc lạ mắt. Khi thủy triều lên, nước biển tràn qua thềm đá tạo hiệu ứng như thác nước đổ ngược ra biển.",
      "Từ Hang Rái có thể ngắm toàn cảnh vịnh biển xanh ngọc bích; khu vực lân cận còn có bãi Kinh và đầm Vua nổi tiếng với ruộng muối và cảnh hoàng hôn.",
    ],
    address: "Thôn Thái An, xã Vĩnh Hải, Vườn quốc gia Núi Chúa",
    ward: "Xã Vĩnh Hải",
    categoryId: "cat-dd-bien",
    images: [
      "https://images.unsplash.com/photo-1780670156308-ced25eccd3a8?q=80&w=1200&auto=format&fit=crop",
    ],
    status: "approved",
    type: "dia_danh",
    createdAt: "2026-06-16",
    rating: 4.8,
    reviewCount: 1,
    openHours: "Mở cửa cả ngày",
    highlights: ["San hô hóa thạch hàng triệu năm", "Khu dự trữ sinh quyển UNESCO", "Rêu xanh mùa biển động"],
  },
  {
    id: "p-dd-5",
    title: "Làng gốm Bàu Trúc - Làng gốm cổ nhất Đông Nam Á",
    slug: "lang-gom-bau-truc",
    description: "Làng nghề gốm Chăm truyền thống với kỹ thuật nặn tay và nung lộ thiên độc đáo.",
    content: [
      "Làng gốm Bàu Trúc thuộc thị trấn Phước Dân, huyện Ninh Phước, được xem là một trong những làng gốm cổ nhất Đông Nam Á còn tồn tại.",
      "Điểm đặc biệt là nghệ nhân không dùng bàn xoay mà nặn gốm hoàn toàn bằng tay kết hợp di chuyển quanh sản phẩm.",
      "Gốm được nung lộ thiên ngoài trời thay vì trong lò, tạo ra những vệt màu loang tự nhiên độc nhất vô nhị trên từng sản phẩm.",
      "Nghệ thuật làm gốm Bàu Trúc đã được UNESCO ghi danh vào Danh sách Di sản văn hóa phi vật thể cần bảo vệ khẩn cấp.",
    ],
    address: "Thị trấn Phước Dân, huyện Ninh Phước",
    ward: "Thị trấn Phước Dân",
    categoryId: "cat-dd-langnghe",
    images: [
      "https://images.unsplash.com/photo-1610701596007-11502861dcfa?q=80&w=1200&auto=format&fit=crop",
    ],
    status: "approved",
    type: "dia_danh",
    createdAt: "2026-06-11",
    rating: 4.5,
    reviewCount: 1,
    openHours: "7:30 - 17:00",
    highlights: ["Di sản UNESCO", "Nặn gốm bằng tay", "Nung lộ thiên"],
  },
  {
    id: "p-dd-6",
    title: "Mũi Dinh - Điểm cực Đông Nam hoang sơ",
    slug: "mui-dinh",
    description: "Bán đảo hoang sơ với cồn cát, biển xanh và hải đăng trăm năm tuổi.",
    content: [
      "Mũi Dinh thuộc xã Phước Dinh, huyện Thuận Nam, sở hữu vẻ đẹp hoang sơ hiếm nơi nào có được với cồn cát, biển và núi đá xen kẽ.",
      "Ngọn hải đăng Mũi Dinh xây dựng từ thời Pháp thuộc là điểm check-in không thể bỏ lỡ, đứng trên đó có thể ngắm toàn cảnh bán đảo.",
      "Cồn cát vàng ươm nối liền ra biển tạo nên khung cảnh siêu thực, thích hợp cắm trại qua đêm ngắm sao.",
      "Đường vào Mũi Dinh khá gập ghềnh, nên thuê xe máy địa hình hoặc xe bán tải để di chuyển an toàn.",
    ],
    address: "Xã Phước Dinh, huyện Thuận Nam",
    ward: "Xã Phước Dinh",
    categoryId: "cat-dd-thiennhien",
    images: [
      "https://images.unsplash.com/photo-1519046904884-53103b34b206?q=80&w=1200&auto=format&fit=crop",
    ],
    status: "approved",
    type: "dia_danh",
    createdAt: "2026-06-05",
    rating: 4.7,
    reviewCount: 1,
    openHours: "Mở cửa cả ngày",
    highlights: ["Hải đăng trăm năm", "Cồn cát ra biển", "Cắm trại ngắm sao"],
  },
  {
    id: "p-dd-7",
    title: "Làng dệt thổ cẩm Mỹ Nghiệp",
    slug: "lang-det-tho-cam-my-nghiep",
    description: "Làng nghề dệt thổ cẩm Chăm truyền thống với hoa văn độc đáo hơn 700 năm tuổi.",
    content: [
      "Làng dệt Mỹ Nghiệp nằm cạnh làng gốm Bàu Trúc, là nơi lưu giữ nghề dệt thổ cẩm truyền thống của người Chăm hơn 700 năm.",
      "Sản phẩm thổ cẩm nơi đây nổi bật với hoa văn hình học tinh xảo, màu sắc rực rỡ, được dệt hoàn toàn thủ công trên khung cửi gỗ.",
      "Du khách có thể tham quan quy trình dệt, mua các sản phẩm như khăn, túi, váy thổ cẩm làm quà lưu niệm.",
      "Nhiều hộ gia đình trong làng vẫn duy trì nghề dệt qua nhiều thế hệ, góp phần bảo tồn văn hóa Chăm.",
    ],
    address: "Thị trấn Phước Dân, huyện Ninh Phước",
    ward: "Thị trấn Phước Dân",
    categoryId: "cat-dd-langnghe",
    images: [
      "https://images.unsplash.com/photo-1528127269322-539801943592?q=80&w=1200&auto=format&fit=crop",
    ],
    status: "approved",
    type: "dia_danh",
    createdAt: "2026-05-30",
    rating: 4.4,
    reviewCount: 1,
    openHours: "8:00 - 17:00",
    highlights: ["700 năm lịch sử", "Dệt thủ công", "Hoa văn Chăm độc đáo"],
  },
  {
    id: "p-dd-8",
    title: "Bãi biển Bình Tiên - Viên ngọc xanh phía Bắc Ninh Thuận",
    slug: "bai-bien-binh-tien",
    description: "Bãi biển hoang sơ nước trong xanh như ngọc, ít khách du lịch, yên tĩnh tuyệt đối.",
    content: [
      "Bãi biển Bình Tiên nằm ở ranh giới giữa Ninh Thuận và Khánh Hòa, được ví như viên ngọc xanh còn giữ nguyên nét hoang sơ.",
      "Nước biển trong vắt nhìn thấy đáy, bờ cát trắng mịn, xung quanh là núi non bao bọc tạo không gian yên tĩnh.",
      "Vì còn ít người biết đến nên nơi đây rất phù hợp cho ai muốn tìm một chốn nghỉ dưỡng tránh xa đám đông.",
      "Khu vực đang phát triển thêm resort và dịch vụ du lịch nhưng vẫn giữ được vẻ đẹp tự nhiên vốn có.",
    ],
    address: "Xã Công Hải, huyện Thuận Bắc",
    ward: "Xã Công Hải",
    categoryId: "cat-dd-bien",
    images: [
      "https://images.unsplash.com/photo-1519821172141-b5d8342b3905?q=80&w=1200&auto=format&fit=crop",
    ],
    status: "approved",
    type: "dia_danh",
    createdAt: "2026-05-22",
    rating: 4.6,
    reviewCount: 1,
    openHours: "Mở cửa cả ngày",
    highlights: ["Nước biển trong xanh", "Ít khách du lịch", "Không gian yên tĩnh"],
  },
];

// Bài địa danh thật đứng trước bài mẫu để luôn được ưu tiên khi cùng ngày/nổi bật.
export const posts: Post[] = [
  ...diaDanhPosts,
  ...(DEMO_CONTENT
    ? samplePosts.map((p) => ({ ...p, phone: undefined, rating: undefined, reviewCount: undefined }))
    : samplePosts),
];

// Bài có `publishedAt` chỉ hiện khi đã đến giờ (tính lúc gọi, không phải lúc build).
// Mọi hàm đọc bài đều đi qua đây; sitemap cũng dùng.
export function getLivePosts(): Post[] {
  const now = Date.now();
  return posts.filter((p) => !p.publishedAt || new Date(p.publishedAt).getTime() <= now);
}

export function getPostsByType(type: ContentType): Post[] {
  return getLivePosts()
    .filter((p) => p.type === type && p.status === "approved")
    .sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
}

export function getPostBySlug(slug: string): Post | undefined {
  return getLivePosts().find((p) => p.slug === slug);
}

export function getFeaturedPosts(type?: ContentType, limit = 4): Post[] {
  const live = getLivePosts();
  const pool = type ? live.filter((p) => p.type === type) : live;
  const featured = pool.filter((p) => p.featured && p.status === "approved");
  const rest = pool.filter((p) => !p.featured && p.status === "approved");
  return [...featured, ...rest].slice(0, limit);
}

export function getLatestPosts(type: ContentType, limit = 4): Post[] {
  return getPostsByType(type).slice(0, limit);
}

export function getRelatedPosts(post: Post, limit = 3): Post[] {
  // Bài thật chỉ gợi ý bài thật khác (mọi chuyên mục); bài mẫu giữ cách cũ (cùng chuyên mục).
  return getLivePosts()
    .filter((p) =>
      p.id !== post.id &&
      p.status === "approved" &&
      (post.verifiedAt ? !!p.verifiedAt : p.categoryId === post.categoryId)
    )
    .slice(0, limit);
}

// ---------------------------------------------------------------------------
// ĐÁNH GIÁ (reviews)
// ---------------------------------------------------------------------------

const sampleReviews: Review[] = [
  { id: "rv-1", postId: "p-dv-1", authorName: "Minh Thư", rating: 5, content: "Hải sản tươi ngon, view biển cực đẹp lúc hoàng hôn. Nhân viên phục vụ nhiệt tình!", createdAt: "2026-06-20" },
  { id: "rv-2", postId: "p-dv-1", authorName: "Anh Tuấn", rating: 4, content: "Đồ ăn ngon, giá hơi nhỉnh so với mặt bằng chung nhưng xứng đáng.", createdAt: "2026-06-15" },
  { id: "rv-3", postId: "p-dv-1", authorName: "Thanh Hằng", rating: 5, content: "Cua huỳnh đế ở đây ngon nhất mình từng ăn ở Ninh Thuận.", createdAt: "2026-06-10" },
  { id: "rv-4", postId: "p-dv-2", authorName: "Gia Bảo", rating: 4, content: "Phòng sạch sẽ, view biển tuyệt vời, hồ bơi mát mẻ cho cả gia đình.", createdAt: "2026-06-22" },
  { id: "rv-5", postId: "p-dv-2", authorName: "Kim Ngân", rating: 5, content: "Nhân viên thân thiện, buffet sáng ngon, sẽ quay lại lần sau.", createdAt: "2026-06-18" },
  { id: "rv-6", postId: "p-dv-3", authorName: "Quốc Bảo", rating: 5, content: "San hô đẹp không ngờ, hướng dẫn viên nhiệt tình, ăn trưa hải sản rất ngon.", createdAt: "2026-06-24" },
  { id: "rv-7", postId: "p-dv-3", authorName: "Ngọc Lan", rating: 5, content: "Trải nghiệm tuyệt vời cho cả gia đình, giá hợp lý.", createdAt: "2026-06-19" },
  { id: "rv-8", postId: "p-dv-4", authorName: "Hoàng Long", rating: 5, content: "Xe mới, giao tận khách sạn đúng giờ, giá rẻ hơn nhiều chỗ khác.", createdAt: "2026-06-20" },
  { id: "rv-9", postId: "p-dv-5", authorName: "Thùy Linh", rating: 4, content: "Không gian thư giãn, kỹ thuật viên tay nghề tốt.", createdAt: "2026-06-14" },
  { id: "rv-10", postId: "p-dv-6", authorName: "Văn Đức", rating: 5, content: "Vị chả cá đúng chuẩn ngày xưa, nước dùng ngọt tự nhiên không bột ngọt.", createdAt: "2026-06-08" },
  { id: "rv-11", postId: "p-ds-1", authorName: "Mỹ Duyên", rating: 5, content: "Nho giòn ngọt, đóng gói cẩn thận, giao hàng nhanh.", createdAt: "2026-06-25" },
  { id: "rv-12", postId: "p-ds-1", authorName: "Anh Kiệt", rating: 4, content: "Mua làm quà biếu, mọi người khen ngon, sẽ ủng hộ tiếp.", createdAt: "2026-06-20" },
  { id: "rv-13", postId: "p-ds-2", authorName: "Bích Trâm", rating: 5, content: "Mực dày thịt, ngọt tự nhiên, nướng lên thơm cả xóm.", createdAt: "2026-06-19" },
  { id: "rv-14", postId: "p-ds-3", authorName: "Đình Phong", rating: 4, content: "Vị chua nhẹ dễ uống, đóng chai đẹp phù hợp làm quà.", createdAt: "2026-06-15" },
  { id: "rv-15", postId: "p-ds-4", authorName: "Thu Trang", rating: 4, content: "Táo sấy dẻo vừa miệng, không quá ngọt, đóng gói tiện lợi mang đi làm.", createdAt: "2026-06-12" },
  { id: "rv-16", postId: "p-ds-5", authorName: "Trọng Nghĩa", rating: 5, content: "Tỏi thơm nồng đúng chất Phan Rang, ngâm rượu rất tốt.", createdAt: "2026-06-05" },
  { id: "rv-17", postId: "p-ds-6", authorName: "Hải Yến", rating: 4, content: "Bánh tráng nướng giòn, mắm ruốc đậm đà, ăn vặt buổi chiều tuyệt vời.", createdAt: "2026-06-01" },
  { id: "rv-18", postId: "p-dd-1", authorName: "Xuân Mai", rating: 5, content: "Cảnh đẹp như tranh vẽ, nước biển trong xanh nhìn thấy đáy. Nên đi vào sáng sớm.", createdAt: "2026-06-26" },
  { id: "rv-19", postId: "p-dd-1", authorName: "Công Danh", rating: 5, content: "Một trong những nơi đẹp nhất mình từng đến, chắc chắn quay lại.", createdAt: "2026-06-20" },
  { id: "rv-20", postId: "p-dd-2", authorName: "Bảo Trâm", rating: 5, content: "Kiến trúc Chăm cổ rất ấn tượng, có hướng dẫn viên giải thích lịch sử chi tiết.", createdAt: "2026-06-22" },
  { id: "rv-21", postId: "p-dd-3", authorName: "Việt Hoàng", rating: 4, content: "Đi lúc bình minh cực đẹp, nên mang theo nước vì trưa rất nắng.", createdAt: "2026-06-18" },
  { id: "rv-22", postId: "p-dd-4", authorName: "Ngọc Ánh", rating: 5, content: "Rêu xanh phủ đá nhìn lạ mắt, chụp ảnh sống ảo cực đẹp.", createdAt: "2026-06-14" },
  { id: "rv-23", postId: "p-dd-5", authorName: "Thiên Ân", rating: 4, content: "Được xem nghệ nhân làm gốm bằng tay, rất thú vị và ý nghĩa.", createdAt: "2026-06-10" },
  { id: "rv-24", postId: "p-dd-6", authorName: "Gia Huy", rating: 5, content: "Cắm trại qua đêm ở đây ngắm sao cực đã, đường đi hơi khó nhưng xứng đáng.", createdAt: "2026-06-06" },
  { id: "rv-25", postId: "p-dd-7", authorName: "Tuyết Nhi", rating: 4, content: "Mua được vài món thổ cẩm đẹp làm quà, giá hợp lý.", createdAt: "2026-05-28" },
  { id: "rv-26", postId: "p-dd-8", authorName: "Khánh Vy", rating: 5, content: "Bãi biển vắng người, nước trong xanh, rất yên bình.", createdAt: "2026-05-24" },
];

export const reviews: Review[] = DEMO_CONTENT ? [] : sampleReviews;

export function getReviewsForPost(postId: string): Review[] {
  return reviews
    .filter((r) => r.postId === postId)
    .sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
}

export function getAverageRating(postId: string): number | null {
  const list = getReviewsForPost(postId);
  if (list.length === 0) return null;
  return Math.round((list.reduce((s, r) => s + r.rating, 0) / list.length) * 10) / 10;
}

// ---------------------------------------------------------------------------
// BÀI VIẾT (articles / blog)
// ---------------------------------------------------------------------------

const sampleArticles: Article[] = [
  {
    id: "art-1",
    title: "Cẩm nang du lịch Phan Rang tự túc 3 ngày 2 đêm",
    slug: "cam-nang-du-lich-phan-rang-3-ngay-2-dem",
    excerpt: "Lịch trình chi tiết khám phá Vịnh Vĩnh Hy, đồi cát Nam Cương, tháp Chăm và thưởng thức đặc sản địa phương.",
    content: [
      "Phan Rang - Tháp Chàm (Ninh Thuận) đang trở thành điểm đến được yêu thích nhờ khí hậu nắng ấm quanh năm và cảnh quan đa dạng từ biển, sa mạc đến núi đồi.",
      "Ngày 1: Xuất phát buổi sáng tham quan tháp Po Klong Garai, sau đó ghé làng gốm Bàu Trúc và làng dệt Mỹ Nghiệp để tìm hiểu văn hóa Chăm. Buổi chiều nghỉ ngơi tại khách sạn ven biển Ninh Chữ.",
      "Ngày 2: Dành trọn ngày cho Vịnh Vĩnh Hy — trải nghiệm thuyền đáy kính ngắm san hô, ăn trưa hải sản trên bè nổi, chiều ghé Hang Rái và đầm Vua ngắm hoàng hôn.",
      "Ngày 3: Buổi sáng chinh phục đồi cát Nam Cương lúc bình minh, sau đó mua đặc sản nho, táo, mực một nắng làm quà trước khi rời Phan Rang.",
      "Mẹo nhỏ: nên thuê xe máy để chủ động di chuyển, mang theo kem chống nắng vì khí hậu Ninh Thuận khá gắt nắng quanh năm.",
    ],
    coverImage: "https://images.unsplash.com/photo-1528127269322-539801943592?q=80&w=1200&auto=format&fit=crop",
    author: "Ban biên tập hungniwaco.com",
    category: "Du lịch",
    createdAt: "2026-06-28",
    readTime: 6,
  },
  {
    id: "art-2",
    title: "5 món đặc sản Ninh Thuận nhất định phải thử khi ghé Phan Rang",
    slug: "5-mon-dac-san-ninh-thuan-phai-thu",
    excerpt: "Từ nho, táo, tỏi cho đến mực một nắng và rượu vang — điểm qua những đặc sản làm nên tên tuổi vùng đất nắng gió.",
    content: [
      "Ninh Thuận được thiên nhiên ưu ái ban tặng khí hậu nắng gió quanh năm, chính điều này lại tạo nên những đặc sản không nơi nào có được.",
      "1. Nho Ninh Thuận: giống nho xanh NH01-48 giòn ngọt, được trồng theo hướng VietGAP tại các vườn nổi tiếng như Ba Mọi.",
      "2. Táo Ninh Thuận: quả to, giòn, vị chua ngọt hài hòa, thường được chế biến thành táo sấy dẻo làm quà.",
      "3. Tỏi Phan Rang: trồng trên đất cát ven biển, đặc biệt có loại tỏi một tép quý hiếm, tinh dầu cay nồng.",
      "4. Mực một nắng Cà Ná: phơi tự nhiên một nắng, thịt dày ngọt, là món nhậu khoái khẩu của dân sành ăn.",
      "5. Rượu vang nho: lên men từ giống nho đỏ Cardinal, hương vị chua nhẹ hậu ngọt, thích hợp làm quà biếu.",
    ],
    coverImage: "https://images.unsplash.com/photo-1596363505729-4190a9506133?q=80&w=1200&auto=format&fit=crop",
    author: "Thảo Nguyên",
    category: "Ẩm thực",
    createdAt: "2026-06-24",
    readTime: 5,
  },
  {
    id: "art-3",
    title: "Kinh nghiệm săn mây, ngắm bình minh tại đồi cát Nam Cương",
    slug: "kinh-nghiem-san-may-ngam-binh-minh-doi-cat-nam-cuong",
    excerpt: "Nên đi giờ nào, mang gì theo và những góc chụp ảnh đẹp nhất tại đồi cát nổi tiếng gần trung tâm Phan Rang.",
    content: [
      "Đồi cát Nam Cương cách trung tâm Phan Rang chỉ khoảng 15 phút chạy xe, là điểm săn bình minh yêu thích của giới trẻ và nhiếp ảnh gia.",
      "Thời điểm lý tưởng nhất là có mặt tại đồi cát khoảng 5 giờ sáng để kịp đón những tia nắng đầu tiên chiếu qua các đụn cát.",
      "Nên mang theo giày dép dễ tháo (cát rất mịn nhưng nóng khi nắng lên), nước uống, và một chiếc khăn rằn tạo dáng chụp ảnh.",
      "Buổi chiều tà đồi cát cũng đẹp không kém với ánh hoàng hôn vàng cam phủ khắp các đụn cát, thích hợp cho ai không dậy sớm được.",
    ],
    coverImage: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?q=80&w=1200&auto=format&fit=crop",
    author: "Minh Khang",
    category: "Du lịch",
    createdAt: "2026-06-18",
    readTime: 4,
  },
  {
    id: "art-4",
    title: "Khám phá văn hóa Chăm qua tháp Po Klong Garai và làng nghề Bàu Trúc",
    slug: "kham-pha-van-hoa-cham-thap-po-klong-garai-bau-truc",
    excerpt: "Hành trình tìm hiểu di sản văn hóa Chăm độc đáo còn lưu giữ tại Ninh Thuận qua kiến trúc tháp cổ và nghề gốm truyền thống.",
    content: [
      "Ninh Thuận là nơi tập trung đông đảo cộng đồng người Chăm sinh sống, lưu giữ nhiều giá trị văn hóa truyền thống đặc sắc.",
      "Tháp Po Klong Garai là minh chứng rõ nét cho đỉnh cao nghệ thuật kiến trúc và điêu khắc Chăm từ thế kỷ 13-14, hiện được xếp hạng Di tích Quốc gia đặc biệt.",
      "Cách đó không xa, làng gốm Bàu Trúc vẫn giữ nguyên kỹ thuật làm gốm thủ công không bàn xoay, nung lộ thiên có tuổi đời hàng trăm năm.",
      "Kết hợp tham quan làng dệt thổ cẩm Mỹ Nghiệp ngay bên cạnh sẽ giúp du khách hiểu trọn vẹn hơn về đời sống văn hóa của người Chăm.",
    ],
    coverImage: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?q=80&w=1200&auto=format&fit=crop",
    author: "Ban biên tập hungniwaco.com",
    category: "Văn hóa",
    createdAt: "2026-06-14",
    readTime: 7,
  },
  {
    id: "art-5",
    title: "Vịnh Vĩnh Hy mùa nào đẹp nhất? Kinh nghiệm lặn ngắm san hô",
    slug: "vinh-vinh-hy-mua-nao-dep-nhat-kinh-nghiem-lan-ngam-san-ho",
    excerpt: "Thời điểm lý tưởng, giá tour tham khảo và những lưu ý khi trải nghiệm lặn ngắm san hô tại vịnh biển đẹp nhất Ninh Thuận.",
    content: [
      "Vịnh Vĩnh Hy đẹp quanh năm nhưng lý tưởng nhất là từ tháng 1 đến tháng 8 khi biển lặng, nước trong, thuận tiện cho việc lặn ngắm san hô.",
      "Mùa biển động từ tháng 9 đến tháng 12 sóng lớn hơn nhưng bù lại có thể chiêm ngưỡng rêu xanh phủ kín các ghềnh đá tại Hang Rái gần đó.",
      "Giá tour trọn gói tham khảo dao động 400.000đ - 500.000đ/khách bao gồm xe đưa đón, thuyền đáy kính và bữa trưa hải sản.",
      "Lưu ý mang theo áo phao, kính bơi cá nhân nếu muốn lặn snorkeling, và nên đặt tour trước ít nhất 1 ngày vào mùa cao điểm.",
    ],
    coverImage: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=1200&auto=format&fit=crop",
    author: "Thảo Nguyên",
    category: "Du lịch",
    createdAt: "2026-06-09",
    readTime: 5,
  },
  {
    id: "art-6",
    title: "Hướng dẫn đăng tin rao vặt hiệu quả trên hungniwaco.com",
    slug: "huong-dan-dang-tin-rao-vat-hieu-qua",
    excerpt: "Bí quyết viết tiêu đề, chọn ảnh và mô tả sản phẩm để tin đăng của bạn tiếp cận nhiều người mua hơn.",
    content: [
      "Một tin đăng hiệu quả bắt đầu từ tiêu đề rõ ràng: nêu bật tên sản phẩm/dịch vụ, đặc điểm nổi bật và khu vực (phường/xã) để người xem dễ tìm kiếm.",
      "Hình ảnh nên chụp ở nơi có ánh sáng tốt, chụp nhiều góc độ (đối với hàng hóa) hoặc không gian thực tế (đối với dịch vụ, bất động sản).",
      "Phần mô tả cần trung thực về tình trạng, giá cả rõ ràng (hoặc ghi 'liên hệ' nếu cần thương lượng), kèm thông tin liên hệ chính xác.",
      "Sau khi gửi tin, đội ngũ kiểm duyệt của hungniwaco.com sẽ xét duyệt trong vòng 24 giờ trước khi tin được hiển thị công khai.",
    ],
    coverImage: "https://images.unsplash.com/photo-1553877522-43269d4ea984?q=80&w=1200&auto=format&fit=crop",
    author: "Đội ngũ hỗ trợ",
    category: "Hướng dẫn",
    createdAt: "2026-06-02",
    readTime: 3,
  },
];

export const articles: Article[] = DEMO_CONTENT
  ? sampleArticles.map((a) => ({ ...a, author: "Nội dung mẫu" }))
  : sampleArticles;

export function getArticles(): Article[] {
  return [...articles].sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
}

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}

export function getLatestArticles(limit = 3): Article[] {
  return getArticles().slice(0, limit);
}

export function getRelatedArticles(article: Article, limit = 3): Article[] {
  return articles
    .filter((a) => a.id !== article.id && a.category === article.category)
    .slice(0, limit);
}

// ---------------------------------------------------------------------------
// TIN TỨC (news) — tin thời sự, sự kiện, thông báo địa phương, khác với
// "Bài viết" (nội dung cẩm nang/đánh giá mang tính lâu dài, ít thay đổi).
// ---------------------------------------------------------------------------

const sampleNews: NewsItem[] = [
  {
    id: "news-1",
    title: "Ninh Thuận khởi công nâng cấp tuyến đường ven biển Bình Tiên - Vĩnh Hy",
    slug: "khoi-cong-nang-cap-duong-ven-bien-binh-tien-vinh-hy",
    excerpt: "Dự án mở rộng mặt đường và gia cố taluy nhằm đảm bảo an toàn giao thông và thúc đẩy du lịch ven biển phía Bắc tỉnh.",
    content: [
      "Sáng 01/07/2026, UBND tỉnh Ninh Thuận đã tổ chức lễ khởi công dự án nâng cấp, mở rộng tuyến đường ven biển nối Bình Tiên - Vĩnh Hy, một trong những cung đường ven biển đẹp nhất khu vực Nam Trung Bộ.",
      "Dự án có tổng chiều dài hơn 22km, sẽ mở rộng mặt đường lên 9m, gia cố các đoạn taluy sạt lở và bổ sung hệ thống chiếu sáng, biển báo an toàn tại các khúc cua nguy hiểm ven núi.",
      "Theo kế hoạch, công trình dự kiến hoàn thành trong 18 tháng, góp phần rút ngắn thời gian di chuyển giữa các điểm du lịch Vĩnh Hy, Hang Rái và Bình Tiên, đồng thời tạo thuận lợi cho việc vận chuyển hàng hóa của ngư dân trong vùng.",
      "Trong thời gian thi công, các phương tiện lưu thông qua khu vực cần chú ý biển báo phân luồng, đặc biệt vào khung giờ cao điểm cuối tuần khi lượng khách du lịch tăng cao.",
    ],
    coverImage: "https://images.unsplash.com/photo-1508515053963-93ef3a8a6fbd?q=80&w=1200&auto=format&fit=crop",
    source: "Cổng TTĐT Ninh Thuận",
    category: "Đô thị",
    createdAt: "2026-07-01",
  },
  {
    id: "news-2",
    title: "Lễ hội Nho và Vang Ninh Thuận 2026 sẽ diễn ra vào đầu tháng 8",
    slug: "le-hoi-nho-va-vang-ninh-thuan-2026",
    excerpt: "Sự kiện thường niên quy tụ hàng chục gian hàng đặc sản, hứa hẹn thu hút đông đảo du khách trong và ngoài tỉnh.",
    content: [
      "Sở Văn hóa, Thể thao và Du lịch Ninh Thuận vừa công bố kế hoạch tổ chức Lễ hội Nho và Vang Ninh Thuận 2026, dự kiến diễn ra từ ngày 8 đến 10/8/2026 tại quảng trường 16 Tháng 4, TP. Phan Rang - Tháp Chàm.",
      "Lễ hội năm nay quy tụ hơn 60 gian hàng giới thiệu nho tươi, rượu vang, táo sấy và các đặc sản địa phương, cùng chuỗi hoạt động trải nghiệm hái nho tại các vườn nho hữu cơ lân cận.",
      "Bên cạnh hoạt động triển lãm, ban tổ chức cũng sắp xếp các đêm nhạc dân gian Chăm và trình diễn nghề gốm Bàu Trúc, dệt thổ cẩm Mỹ Nghiệp phục vụ du khách.",
      "Đây là dịp để các hộ nông dân, hợp tác xã trồng nho quảng bá sản phẩm, đồng thời kích cầu du lịch hè cho tỉnh Ninh Thuận.",
    ],
    coverImage: "https://images.unsplash.com/photo-1592861956120-e524fc739696?q=80&w=1200&auto=format&fit=crop",
    source: "Sở VH-TT&DL Ninh Thuận",
    category: "Sự kiện",
    createdAt: "2026-06-30",
  },
  {
    id: "news-3",
    title: "Thông báo lịch cắt điện luân phiên tại một số phường TP. Phan Rang - Tháp Chàm",
    slug: "thong-bao-lich-cat-dien-luan-phien-phan-rang-thap-cham",
    excerpt: "Điện lực Ninh Thuận thông báo tạm ngừng cấp điện để bảo trì lưới điện tại các phường Đài Sơn, Phủ Hà, Mỹ Hương trong tuần này.",
    content: [
      "Công ty Điện lực Ninh Thuận cho biết sẽ thực hiện bảo trì, sửa chữa lưới điện trung thế tại một số khu vực thuộc phường Đài Sơn, Phủ Hà và Mỹ Hương từ 8:00 đến 16:30 các ngày 03-04/07/2026.",
      "Trong thời gian này, các hộ dân và cơ sở kinh doanh trong khu vực ảnh hưởng sẽ tạm thời mất điện để đảm bảo an toàn cho đội ngũ thi công.",
      "Điện lực khuyến cáo người dân chủ động sắp xếp công việc, bảo quản thực phẩm đông lạnh và tắt các thiết bị điện trước giờ cắt điện để tránh hư hỏng khi có điện trở lại.",
      "Lịch cắt điện chi tiết theo từng tuyến, từng khu phố được cập nhật trên trang thông tin chính thức của Điện lực Ninh Thuận và có thể thay đổi tùy tình hình thời tiết.",
    ],
    coverImage: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=1200&auto=format&fit=crop",
    source: "Điện lực Ninh Thuận",
    category: "Thông báo",
    createdAt: "2026-06-29",
    urgent: true,
  },
  {
    id: "news-4",
    title: "Ninh Thuận đón lượng khách du lịch tăng mạnh dịp hè 2026",
    slug: "ninh-thuan-don-luong-khach-du-lich-tang-manh-he-2026",
    excerpt: "Các điểm đến như Vĩnh Hy, Hang Rái, đồi cát Nam Cương ghi nhận lượng khách tăng hơn 30% so với cùng kỳ năm ngoái.",
    content: [
      "Theo báo cáo sơ bộ của Sở Văn hóa, Thể thao và Du lịch, trong tháng 6/2026 Ninh Thuận đón khoảng 320.000 lượt khách, tăng hơn 30% so với cùng kỳ năm 2025.",
      "Các điểm đến nổi bật như Vịnh Vĩnh Hy, Hang Rái, đồi cát Nam Cương và bãi biển Bình Tiên tiếp tục là lựa chọn hàng đầu của du khách nhờ cảnh quan hoang sơ và chi phí hợp lý.",
      "Nhiều cơ sở lưu trú ven biển Ninh Chữ đã kín phòng vào cuối tuần, một số khách sạn đang có kế hoạch mở rộng quy mô để đáp ứng nhu cầu tăng cao trong mùa cao điểm.",
      "Ngành du lịch tỉnh cũng khuyến cáo du khách nên đặt phòng và tour trước ít nhất 3-5 ngày trong giai đoạn cao điểm hè để tránh tình trạng hết chỗ.",
    ],
    coverImage: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=1200&auto=format&fit=crop",
    source: "hungniwaco.com tổng hợp",
    category: "Kinh tế",
    createdAt: "2026-06-27",
  },
  {
    id: "news-5",
    title: "Cảnh báo nắng nóng gay gắt kéo dài tại Ninh Thuận trong tuần tới",
    slug: "canh-bao-nang-nong-gay-gat-ninh-thuan",
    excerpt: "Đài Khí tượng Thủy văn khu vực dự báo nhiệt độ có thể vượt 38°C, khuyến cáo người dân hạn chế ra ngoài giữa trưa.",
    content: [
      "Đài Khí tượng Thủy văn khu vực Nam Trung Bộ dự báo từ ngày 03 đến 08/07/2026, Ninh Thuận sẽ trải qua đợt nắng nóng gay gắt trên diện rộng, nhiệt độ cao nhất phổ biến 36-38°C, có nơi trên 38°C.",
      "Độ ẩm không khí giảm thấp kết hợp gió Tây Nam khô nóng khiến nguy cơ cháy rừng, cháy nổ ở khu dân cư tăng cao, đặc biệt tại các khu vực Ninh Sơn, Bác Ái.",
      "Cơ quan y tế khuyến cáo người dân, đặc biệt là người già và trẻ nhỏ, hạn chế ra ngoài trời trong khung giờ 11:00-15:00, uống đủ nước và tránh làm việc gắng sức ngoài trời.",
      "Người dân trồng nho, táo cũng được khuyến cáo tăng cường tưới nước, che phủ gốc cây để hạn chế thiệt hại do nắng hạn kéo dài.",
    ],
    coverImage: "https://images.unsplash.com/photo-1595435742656-5272d0b3fa82?q=80&w=1200&auto=format&fit=crop",
    source: "Đài KTTV khu vực Nam Trung Bộ",
    category: "Thời tiết",
    createdAt: "2026-06-26",
    urgent: true,
  },
  {
    id: "news-6",
    title: "Khánh thành cầu An Đông nối trung tâm thành phố với khu đô thị mới",
    slug: "khanh-thanh-cau-an-dong-noi-trung-tam-thanh-pho",
    excerpt: "Công trình giúp giảm tải cho cầu Đạo Long, rút ngắn thời gian di chuyển giữa hai bờ sông Dinh.",
    content: [
      "Ngày 24/06/2026, TP. Phan Rang - Tháp Chàm đã tổ chức lễ khánh thành và đưa vào sử dụng cầu An Đông bắc qua sông Dinh, nối khu vực trung tâm với khu đô thị mới phía Đông thành phố.",
      "Cầu có chiều dài 210m, rộng 4 làn xe, được kỳ vọng giảm tải đáng kể cho cầu Đạo Long vốn thường xuyên ùn ứ vào giờ cao điểm.",
      "Công trình khởi công từ đầu năm 2025, là một phần trong quy hoạch phát triển hạ tầng giao thông đô thị của thành phố đến năm 2030.",
      "Lãnh đạo thành phố cho biết việc đưa cầu An Đông vào hoạt động sẽ tạo động lực phát triển cho khu đô thị mới, thu hút thêm các dự án nhà ở và thương mại dịch vụ trong khu vực.",
    ],
    coverImage: "https://images.unsplash.com/photo-1541417904950-b855846fe1e1?q=80&w=1200&auto=format&fit=crop",
    source: "Cổng TTĐT TP. Phan Rang - Tháp Chàm",
    category: "Giao thông",
    createdAt: "2026-06-24",
  },
];

export const newsItems: NewsItem[] = DEMO_CONTENT ? [] : sampleNews;

export function getNews(): NewsItem[] {
  return [...newsItems].sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
}

export function getNewsBySlug(slug: string): NewsItem | undefined {
  return newsItems.find((n) => n.slug === slug);
}

export function getLatestNews(limit = 4): NewsItem[] {
  return getNews().slice(0, limit);
}

export function getRelatedNews(item: NewsItem, limit = 3): NewsItem[] {
  return newsItems
    .filter((n) => n.id !== item.id && n.category === item.category)
    .slice(0, limit);
}

// ---------------------------------------------------------------------------
// TÌM KIẾM TỔNG HỢP
// ---------------------------------------------------------------------------

export interface SearchResult {
  id: string;
  title: string;
  description: string;
  href: string;
  image: string;
  kind: "Rao vặt" | "Dịch vụ" | "Đặc sản" | "Địa danh" | "Bài viết" | "Tin tức";
}

const typeToPath: Record<ContentType, string> = {
  rao_vat: "/rao-vat",
  dich_vu: "/dich-vu",
  dac_san: "/dac-san",
  dia_danh: "/dia-danh",
};

const typeToLabel: Record<ContentType, SearchResult["kind"]> = {
  rao_vat: "Rao vặt",
  dich_vu: "Dịch vụ",
  dac_san: "Đặc sản",
  dia_danh: "Địa danh",
};

export function searchAll(query: string): SearchResult[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];

  const postResults: SearchResult[] = getLivePosts()
    .filter((p) => p.status === "approved")
    .filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        (p.address ?? "").toLowerCase().includes(q)
    )
    .map((p) => ({
      id: p.id,
      title: p.title,
      description: p.description,
      href: `${typeToPath[p.type]}/${p.slug}`,
      image: p.images[0],
      kind: typeToLabel[p.type],
    }));

  const articleResults: SearchResult[] = articles
    .filter(
      (a) =>
        a.title.toLowerCase().includes(q) ||
        a.excerpt.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q)
    )
    .map((a) => ({
      id: a.id,
      title: a.title,
      description: a.excerpt,
      href: `/bai-viet/${a.slug}`,
      image: a.coverImage,
      kind: "Bài viết",
    }));

  const newsResults: SearchResult[] = newsItems
    .filter(
      (n) =>
        n.title.toLowerCase().includes(q) ||
        n.excerpt.toLowerCase().includes(q) ||
        n.category.toLowerCase().includes(q)
    )
    .map((n) => ({
      id: n.id,
      title: n.title,
      description: n.excerpt,
      href: `/tin-tuc/${n.slug}`,
      image: n.coverImage,
      kind: "Tin tức",
    }));

  return [...newsResults, ...postResults, ...articleResults];
}

// ---------------------------------------------------------------------------
// THỐNG KÊ LƯỢT TRUY CẬP (mock)
// ---------------------------------------------------------------------------
// Số liệu mẫu cố định để dựng giao diện. Khi vận hành thật, thay hàm này bằng
// truy vấn thật (Google Analytics Data API / Vercel Analytics / bảng
// `page_views` tự tạo trong Supabase) — giữ nguyên shape `VisitorStats` để
// không phải sửa lại component hiển thị.
export function getVisitorStats(): VisitorStats {
  return {
    totalViews: 128_450,
    todayViews: 842,
    weekViews: 5_360,
    monthViews: 21_900,
    onlineNow: 23,
    trend: [610, 705, 588, 792, 860, 915, 842],
  };
}
