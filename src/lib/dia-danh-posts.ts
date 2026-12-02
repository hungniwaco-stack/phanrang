// Bài địa danh THẬT (đã tra nguồn, có ngày kiểm chứng). Tách khỏi mock-data.ts để
// dễ thêm bài theo lộ trình. Quy ước nội dung `content`: dòng bắt đầu "## " là
// tiêu đề phụ, dòng bắt đầu "- " là mục danh sách, còn lại là đoạn văn; đoạn đầu
// là phần trả lời nhanh (hiển thị đậm hơn). Không ghi giá vé, giờ mở cửa, số điện thoại.
import type { Post } from "./types";

const AUTHOR = "Nguyễn Hữu Hùng";
const VERIFIED = "2026-12-02";

export const diaDanhPosts: Post[] = [
  {
    id: "p-dd-nt-1",
    title: "Tháp Bà Ponagar Nha Trang: di tích quốc gia đặc biệt của người Chăm bên cửa sông Cái",
    slug: "thap-ba-ponagar",
    description:
      "Tháp Bà Ponagar ở phường Bắc Nha Trang, Khánh Hòa: lịch sử, các tháp còn lại, lễ hội tháng Ba âm lịch và những điều nên biết khi đến thăm.",
    content: [
      "Tháp Bà Ponagar là cụm đền tháp Chăm nằm trên đồi Cù Lao, bên cửa sông Cái, thuộc phường Bắc Nha Trang (trước là phường Vĩnh Phước), tỉnh Khánh Hòa. Nơi đây thờ nữ thần Ponagar, người Việt gọi là Thiên Y A Na Thánh Mẫu. Di tích được xếp hạng cấp quốc gia năm 1979 và nâng lên Di tích quốc gia đặc biệt theo Quyết định 152/QĐ-TTg ngày 17/01/2025.",
      "## Bạn sẽ thấy gì khi đến",
      "Từ sân dưới, bạn đi lên theo bậc thềm giữa hai hàng cột gạch tám cạnh của một nhà mái cổ (mandapa) có 10 cột lớn và 12 cột nhỏ. Phía trên là các tháp gạch nung màu cam sẫm, các viên gạch xếp khít đến mức nhìn không thấy vữa. Theo tài liệu của tỉnh Khánh Hòa, hiện còn bốn tháp cùng nhà mandapa; trước đây còn có hai tháp nữa nhưng nay chỉ còn nền móng. Tháp chính cao khoảng 23 m, thờ nữ thần Ponagar. Tháp tây bắc thờ thần Ganesha và được nhận xét là tháp còn nguyên vẹn nhất về kiến trúc và trang trí. Các tháp phụ còn lại gắn với thần Shiva và những nhân vật trong truyền thuyết về Thiên Y A Na, nhưng cách gọi tên từng tháp khác nhau giữa các tài liệu.",
      "## Vài mốc lịch sử",
      "Các nguồn đều cho rằng quần thể được xây và trùng tu qua nhiều thế kỷ, khoảng từ thế kỷ 8 đến thế kỷ 13; nhiều tài liệu ghi tháp chính được dựng lần đầu vào thế kỷ 8 và xây lại vào thế kỷ 11. Năm 1653, người Việt tiếp quản nơi này, nên tín ngưỡng ở đây pha trộn Chăm và Việt. Khu di tích còn lưu giữ 14 đạo sắc phong và 28 tấm bia ký. Tối 10/07/2025, tỉnh Khánh Hòa tổ chức lễ đón nhận bằng xếp hạng Di tích quốc gia đặc biệt ngay tại di tích; cùng buổi lễ, tỉnh đón bằng công nhận di sản văn hóa phi vật thể quốc gia \"Tri thức khai thác và chế biến trầm hương Khánh Hòa\", nghề được dân gian gắn với bà Ponagar.",
      "## Lễ hội Tháp Bà",
      "Lễ hội diễn ra vào tháng 3 âm lịch hằng năm. Các nguồn ghi ngày bắt đầu khác nhau (từ 19, 20 hay 21 âm lịch), nên bạn xem lịch do ban tổ chức công bố mỗi năm. Chương trình thường có lễ mộc dục (tắm tượng), lễ thả hoa đăng trên sông, lễ cầu quốc thái dân an, lễ tế cổ truyền, kèm hát văn và múa bóng.",
      "## Nên xem gì ngoài các tháp",
      "- Biểu diễn múa Chăm của đoàn nghệ thuật dân gian và phần trình diễn dệt thổ cẩm Chăm, thường bố trí ở khu phía sau tháp chính (hai nguồn cùng ghi).",
      "- Từ tháng 8/2024, Trung tâm Bảo tồn Di tích Khánh Hòa tổ chức chương trình tối \"Linh thiêng xứ Trầm\" (mùng 1 âm lịch) và \"Trăng soi dáng Tháp\" (ngày rằm), mỗi buổi khoảng 45 đến 60 phút. Chương trình có thể thay đổi, bạn hỏi lại lịch trước khi đi.",
      "- Bên cạnh đồi là xóm Bóng, nơi cộng đồng địa phương gắn bó lâu đời với các nghi lễ ở tháp.",
      "## Lưu ý khi đến",
      "Đây vẫn là nơi thờ cúng đang hoạt động. Thông tin vé, giờ mở cửa và quy định tham quan do đơn vị quản lý công bố, bạn nên xem thông báo chính thức trước khi đi.",
    ],
    address: "Đồi Cù Lao, phường Bắc Nha Trang (trước là phường Vĩnh Phước), tỉnh Khánh Hòa",
    ward: "Phường Bắc Nha Trang",
    categoryId: "cat-dd-vanhoa",
    images: [
      "/images/dia-danh/thap-ba-ponagar/01.jpg",
      "/images/dia-danh/thap-ba-ponagar/02.jpg",
    ],
    imageCredits: [
      {
        text: "Cụm tháp Po Nagar nhìn từ sân. Ảnh: Ms Sarah Welch, CC0, qua Wikimedia Commons.",
        href: "https://commons.wikimedia.org/wiki/File:04052023_Ponagar_Hindu_temples_complex,_Nha_Trang_Vietnam_-_240.jpg",
      },
      {
        text: "Hàng cột gạch và bậc thềm dẫn lên tháp chính. Ảnh: Arian Zwegers, CC BY 2.0, qua Wikimedia Commons.",
        href: "https://commons.wikimedia.org/wiki/File:Nha_Trang,_Po_Nagar_Cham,_North_Tower_(6223880651).jpg",
      },
    ],
    status: "approved",
    type: "dia_danh",
    createdAt: VERIFIED,
    publishedAt: "2026-12-02T00:00:00+07:00",
    featured: true,
    region: "nha-trang",
    highlights: ["Di tích quốc gia đặc biệt (2025)", "Kiến trúc tháp Chăm", "Lễ hội tháng 3 âm lịch"],
    author: AUTHOR,
    verifiedAt: VERIFIED,
    lat: 12.2653,
    lng: 109.1956,
    sources: [
      { title: "Báo Nhân Dân (21/01/2025): Tháp Bà Ponagar được xếp hạng Di tích quốc gia đặc biệt", url: "https://nhandan.vn/thap-ba-ponagar-di-san-ngan-nam-duoc-vinh-danh-di-tich-quoc-gia-dac-biet-post857184.html" },
      { title: "Cổng thông tin tỉnh Khánh Hòa (05/08/2025): lễ đón nhận bằng xếp hạng", url: "https://en.khanhhoa.gov.vn/vi/tourism-news/receiving-special-national-monument-ranking-certificate-of-ponagar-tower-in-nha-trang" },
      { title: "Báo SGGP (10/07/2025): Khánh Hòa đón nhận bằng xếp hạng Di tích quốc gia đặc biệt Tháp Bà Ponagar", url: "https://www.sggp.org.vn/khanh-hoa-don-nhan-bang-xep-hang-di-tich-quoc-gia-dac-biet-thap-ba-ponagar-post803292.html" },
      { title: "Báo Nhân Dân (11/07/2025): vinh danh Di tích Tháp Bà Pô Nagar và nghề khai thác trầm hương", url: "https://nhandan.vn/ocop/vinh-danh-di-tich-thap-ba-po-nagar-va-nghe-khai-thac-tram-huong-post893067.html" },
      { title: "Báo Thương hiệu & Công luận (15/04/2025): lễ hội Tháp Bà Ponagar 2025", url: "https://thuonghieucongluan.com.vn/khanh-hoa-le-hoi-thap-ba-ponagar-nha-trang-2025-diem-den-dac-biet-cho-nhan-dan-va-du-khach-a259534.html" },
      { title: "Báo Văn Hóa (01/08/2024): hai chương trình trải nghiệm tại Tháp Bà", url: "https://baovanhoa.vn/van-hoa/hai-chuong-trinh-trai-nghiem-dac-biet-linh-thieng-xu-tram-va-trang-soi-dang-thap-100459.html" },
      { title: "Wikipedia tiếng Việt: Tháp Po Nagar (tọa độ)", url: "https://vi.wikipedia.org/wiki/Th%C3%A1p_Po_Nagar" },
    ],
  },
  {
    id: "p-dd-nt-2",
    title: "Khu bảo tồn biển Vịnh Nha Trang (Hòn Mun): những điều nên biết trước khi ra đảo",
    slug: "khu-bao-ton-bien-vinh-nha-trang",
    description:
      "Khu bảo tồn biển Vịnh Nha Trang, còn gọi là khu bảo tồn Hòn Mun: các phân khu, quy định ứng xử, lệnh tạm dừng bơi lặn từ 2022 và kế hoạch phục hồi rạn san hô.",
    content: [
      "Khu bảo tồn biển Vịnh Nha Trang, còn được gọi là khu bảo tồn biển Hòn Mun, nằm trong vịnh Nha Trang, tỉnh Khánh Hòa. Đây là khu bảo tồn biển đầu tiên của Việt Nam, thành lập năm 2001, rộng khoảng 160 km² (khoảng 38 km² đất đảo và 122 km² mặt nước). Hòn Mun là hòn đảo nổi tiếng nhất của khu vực, nằm cách cảng Cầu Đá khoảng 10 km.",
      "## Khu bảo tồn gồm những gì",
      "Theo Wikipedia tiếng Việt, khu vực có chín đảo: Hòn Tre, Hòn Miễu, Hòn Tằm, Hòn Một, Hòn Mun, Hòn Cau, Hòn Vung, Hòn Rơm và Hòn Ngọc. Các tài liệu ghi nhận khoảng 340 đến hơn 350 loài san hô cứng và hơn 230 loài cá rạn san hô. Số loài khác nhau giữa các tài liệu vì thời điểm và cách khảo sát khác nhau.",
      "## Ba phân khu",
      "Quy chế quản lý vịnh Nha Trang (Quyết định 3363/QĐ-UBND, ban hành 09/12/2014, theo cơ sở dữ liệu pháp luật caselaw.vn vẫn đang có hiệu lực) chia khu vực thành ba phân khu: bảo vệ nghiêm ngặt (phía đông và đông nam Hòn Tre, ra đến Hòn Mun, Hòn Nọc, Hòn Cau, Hòn Vung), phục hồi sinh thái (Hòn Mun, Hòn Tằm, Hòn Một, Hòn Miễu và phần còn lại của Hòn Tre) và phát triển (phần còn lại của vịnh). Ở hai phân khu đầu, việc khai thác tài nguyên sinh vật bị cấm. Việc phân khu đang được khảo sát lại theo kế hoạch của tỉnh, và đề xuất mới vẫn đang lấy ý kiến vào tháng 10/2024.",
      "## Rạn san hô suy giảm và lệnh tạm dừng",
      "Theo báo Nhân Dân (15/02/2025), độ phủ san hô sống ở tây nam và đông nam Hòn Mun giảm từ khoảng 52% năm 2015 xuống dưới 11% năm 2022. Từ ngày 27/06/2022, bơi lặn, thuyền thúng đáy kính ở vùng nước quanh Hòn Mun bị tạm dừng. Tháng 11/2022, tỉnh ban hành Kế hoạch tổng thể phục hồi vịnh Nha Trang đến năm 2030 (Quyết định 3028/QĐ-UBND) với sáu mục tiêu, trong đó có phục hồi san hô, kiểm soát ô nhiễm, tăng cường lực lượng tuần tra và huy động người dân cùng bảo vệ rạn.",
      "## Hiện nay đi được đến đâu?",
      "Đến ngày kiểm chứng, chưa tìm thấy văn bản chính thức nào xác nhận lệnh tạm dừng năm 2022 đã được dỡ bỏ hay còn hiệu lực. Một bài báo ngày 23/06/2026 ghi lại cảnh dẫn đoàn khách lặn ống thở ngắm san hô ở khu vực dàn phao trong khu bảo tồn, nên hoạt động ngắm san hô có vẻ đã có trở lại ít nhất ở một khu vực. Vì vậy bạn hỏi Ban Quản lý vịnh Nha Trang hoặc đơn vị tour được cấp phép về hoạt động nào đang được phép và ở đâu trước khi đặt chuyến.",
      "## Ứng xử khi ra đảo (theo Quy chế 2014)",
      "- Chỉ tham quan các tuyến, điểm đã được công bố và làm theo hướng dẫn của nhân viên.",
      "- Vứt rác đúng nơi quy định; không xả rác, dầu, nước thải xuống vịnh.",
      "- Không làm hại san hô và các môi trường sống dưới đáy biển.",
      "- Không săn bắt, hái động thực vật trên đảo, núi, hang.",
      "- Không quấy nhiễu bãi đẻ hay bắt rùa biển và trứng rùa.",
      "- Tàu thuyền chỉ neo đậu và đón trả khách ở bến được chỉ định.",
      "## Cộng đồng cùng giữ rạn",
      "Ở tổ dân phố Bích Đầm (phường Nha Trang, trước là phường Vĩnh Nguyên), một dự án sinh kế do Hội Phụ nữ phường phối hợp triển khai giúp ngư dân chuyển sang giám sát và bảo vệ san hô thay vì khai thác. Khu bảo tồn do Ban Quản lý vịnh Nha Trang quản lý.",
    ],
    address: "Vịnh Nha Trang, tỉnh Khánh Hòa",
    categoryId: "cat-dd-bien",
    images: ["/images/dia-danh/khu-bao-ton-bien-vinh-nha-trang/01.jpg"],
    imageCredits: [
      {
        text: "Vùng nước nông ở Hòn Mun, ảnh chụp ngày 18/05/2014, trước lệnh tạm dừng bơi lặn tháng 6/2022. Ảnh: Nguyen Hung Vu, CC BY 2.0, qua Wikimedia Commons.",
        href: "https://commons.wikimedia.org/wiki/File:Hon_Mun_island_(H%C3%B2n_Mun),_Cam_Ranh,_Nha_Trang,_Vi%E1%BB%87t_Nam_20140518_105634_(taken_with_Samsung_Galaxy_Note_3).jpg",
      },
    ],
    status: "approved",
    type: "dia_danh",
    createdAt: VERIFIED,
    publishedAt: "2026-12-02T00:00:00+07:00",
    featured: true,
    region: "nha-trang",
    highlights: ["Khu bảo tồn biển đầu tiên của Việt Nam", "Rạn san hô", "Quy định riêng cho hoạt động dưới nước"],
    author: AUTHOR,
    verifiedAt: VERIFIED,
    sources: [
      { title: "Quyết định 3363/QĐ-UBND (09/12/2014) về Quy chế quản lý vịnh Nha Trang", url: "https://caselaw.vn/van-ban-phap-luat/159551-quyet-dinh-3363-qd-ubnd-nam-2014-ve-quy-che-quan-ly-vinh-nha-trang-do-tinh-khanh-hoa-ban-hanh" },
      { title: "Quyết định 3028/QĐ-UBND (07/11/2022) về Kế hoạch tổng thể phục hồi vịnh Nha Trang đến năm 2030", url: "https://caselaw.vn/van-ban-phap-luat/562721-quyet-dinh-so-3028-qd-ubnd-ngay-07-11-2022-ve-ke-hoach-tong-the-phuc-hoi-vinh-nha-trang-den-nam-2030-do" },
      { title: "VOV (09/11/2022): tạm dừng du lịch lặn biển tại một số khu vực trong vịnh Nha Trang", url: "https://vov.vn/du-lich/tam-dung-hoat-dong-du-lich-lan-bien-tai-mot-so-khu-vuc-trong-vinh-nha-trang-post982933.vov" },
      { title: "Báo Nhân Dân (15/02/2025): Hồi sinh rạn san hô Hòn Mun", url: "https://nhandan.vn/hoi-sinh-ran-san-ho-hon-mun-post860078.html" },
      { title: "Báo Tiền Phong (16/10/2024): dân đảo Nha Trang tạo nguồn thu từ bảo vệ đa dạng sinh học biển", url: "https://tienphong.vn/dan-dao-nha-trang-tao-nguon-thu-tu-bao-ve-da-dang-sinh-hoc-bien-post1682918.html" },
      { title: "Báo Nông nghiệp và Môi trường (23/06/2026): rùa biển xuất hiện tại khu bảo tồn Hòn Mun", url: "https://nongnghiepmoitruong.vn/xuat-hien-rua-bien-quy-hiem-tai-khu-bao-ton-bien-hon-mun-d817721.html" },
      { title: "Wikipedia tiếng Việt: Khu bảo tồn biển Vịnh Nha Trang", url: "https://vi.wikipedia.org/wiki/Khu_b%E1%BA%A3o_t%E1%BB%93n_bi%E1%BB%83n_H%C3%B2n_Mun" },
    ],
  },
];
