# Chiến lược phát triển — Phan Rang Quê Hương Tôi

## 0. Bối cảnh quan trọng cần định vị lại ngay

Từ 1/7/2025, tỉnh Ninh Thuận đã chính thức sáp nhập vào tỉnh Khánh Hòa (Nghị quyết 202/2025/QH15), lấy tên tỉnh Khánh Hòa, trung tâm hành chính đặt tại Nha Trang, diện tích 8.555,86 km², dân số hơn 2,24 triệu người, gồm 65 xã/phường/đặc khu (48 xã, 16 phường, 1 đặc khu).

Điều này nghĩa là mục tiêu "mở rộng ra toàn tỉnh Khánh Hòa" của bạn thực chất là phủ sóng đúng một tỉnh — không phải hai tỉnh riêng biệt nữa. Đây là lợi thế lớn: rất nhiều người dân, doanh nghiệp, du khách đang tìm kiếm thông tin thống nhất về "tỉnh Khánh Hòa mới" (sáp nhập Ninh Thuận – Khánh Hòa) nhưng chưa có kênh nào tổng hợp tốt cả hai vùng. Nên định vị website ngay từ đầu là "cổng thông tin dịch vụ – rao vặt toàn tỉnh Khánh Hòa (mới)" với Phan Rang – Tháp Chàm là điểm khởi đầu, thay vì chỉ định vị "Phan Rang" rồi tính mở rộng sau. Việc này ảnh hưởng trực tiếp đến tên miền, thông điệp thương hiệu, cấu trúc chuyên mục địa lý — nên quyết định càng sớm càng đỡ phải làm lại.

## 1. Mô hình kinh doanh — gọi đúng tên để làm đúng hướng

Đây là mô hình **content hub + classifieds marketplace hai mặt** (two-sided marketplace), tương tự Chợ Tốt/Rao Vặt nhưng thu hẹp theo địa bàn và có lớp nội dung địa phương (tin tức, cẩm nang, đặc sản) làm "mồi" kéo traffic tự nhiên. Cơ chế vận hành gồm hai vòng lặp:

- **Vòng traffic**: Nội dung địa phương (tin tức, cẩm nang du lịch, đặc sản) → SEO/mạng xã hội → người xem quay lại thường xuyên → trở thành nguồn khách hàng cho rao vặt/dịch vụ.
- **Vòng doanh thu**: Người bán/doanh nghiệp đăng tin (miễn phí hoặc trả phí gói nổi bật) → người xem tương tác/liên hệ → người bán thấy hiệu quả → sẵn sàng trả tiền cho gói quảng cáo cao hơn.

Chìa khóa của mô hình này là: **traffic phải đến trước doanh thu**. Nếu bật quảng cáo/thu phí quá sớm khi lượng truy cập còn thấp, người bán sẽ không thấy giá trị và rời đi ngay từ đầu, làm hỏng niềm tin vào nền tảng. Vì vậy lộ trình bên dưới ưu tiên xây traffic bền vững ở giai đoạn đầu trước khi thương mại hóa mạnh.

## 2. Chiến lược nội dung & SEO — động cơ tăng trưởng chính

Nội dung địa phương (Tin tức + Bài viết/Cẩm nang) là lợi thế cạnh tranh lớn nhất so với các sàn rao vặt toàn quốc (Chợ Tốt, Muaban.net) vì họ không đầu tư nội dung theo vùng sâu như vậy. Ưu tiên:

- **Từ khóa "long-tail" theo địa danh cụ thể**: thay vì chỉ viết "du lịch Ninh Thuận", nhắm vào các cụm từ khóa cụ thể mà đối thủ lớn bỏ qua — ví dụ "quán ăn ngon đường Yên Ninh Phan Rang", "thuê xe máy Ninh Chữ giá rẻ", "lịch cắt điện phường Đài Sơn", "giá nho Ba Mọi hôm nay". Đây chính là loại nội dung mock đã dựng sẵn trong `mock-data.ts` — cần thay bằng thông tin thật và cập nhật đều.
- **Tin tức cập nhật liên tục** là công cụ giữ chân người dùng quay lại hằng ngày (giống vai trò của Báo Khánh Hòa/Cổng TTĐT nhưng ở quy mô "tin sát sườn" hơn: giá cả chợ, lịch cúp điện/nước, sự kiện địa phương, thời tiết biển). Tần suất đăng tin tức là yếu tố quyết định traffic quay lại — nên đặt mục tiêu tối thiểu 1 tin/ngày ngay khi ra mắt thật.
- **SEO kỹ thuật cần bổ sung** (hiện site đã có Next.js App Router — nền tảng tốt cho SEO): sitemap.xml tự động, robots.txt, metadata/OpenGraph đầy đủ cho từng trang chi tiết (đã có generateMetadata cho /tin-tuc/[slug], cần làm tương tự cho toàn bộ dia-danh/dac-san/dich-vu/rao-vat), schema.org structured data (LocalBusiness cho dịch vụ, Product cho đặc sản, Article cho bài viết/tin tức) để lên rich snippet trên Google.
- **Nội dung do người dùng tạo (UGC)** — đánh giá (`Review`) đã có sẵn trong data model. Khuyến khích khách du lịch để lại review thật sẽ tạo nội dung mới liên tục mà không tốn công biên tập, đồng thời tăng độ tin cậy.

## 3. Chiến lược tăng trưởng traffic ban đầu (trước khi có SEO tự nhiên)

SEO cần 6–12 tháng mới có kết quả rõ, nên giai đoạn đầu phải chủ động kéo traffic qua các kênh nhanh hơn:

- **Nhóm Facebook/Zalo địa phương**: đây là kênh mạnh nhất với dân số 2,24 triệu người của tỉnh mới. Tham gia và chia sẻ nội dung (không spam) vào các hội nhóm "Phan Rang", "Ninh Thuận", "Nha Trang", "Cam Ranh", "Chợ Ninh Thuận – Khánh Hòa"... Mỗi bài tin tức/cẩm nang trên site nên có bản rút gọn để đăng lại lên các nhóm này, dẫn link về.
- **Hợp tác với người bán hàng địa phương làm "hạt giống" nội dung**: mời 20–30 hộ kinh doanh/dịch vụ đầu tiên (nhà hàng, khách sạn, vườn nho, thuê xe...) đăng tin miễn phí + được viết bài giới thiệu miễn phí đổi lại họ chia sẻ lên trang cá nhân/fanpage của họ. Đây là cách rẻ nhất để có nội dung thật thay mock data và có traffic chéo ban đầu.
- **KOL/food reviewer địa phương nhỏ**: hợp tác nội dung (không cần trả tiền lớn) để review đặc sản/địa điểm, dẫn về site.
- **Zalo OA hoặc kênh Telegram** cho thông báo khẩn (cúp điện, thời tiết, sự kiện) — tạo thói quen "cần tin thì vào đây" tương tự vai trò báo địa phương.

## 4. Mô hình kiếm tiền — từ dễ triển khai đến nâng cao

Nên đi theo thứ tự bên dưới, không làm dồn cùng lúc:

1. **Tin đăng miễn phí có giới hạn** (giai đoạn đầu, để kéo người bán vào nền tảng, xây mật độ tin đăng).
2. **Gói tin nổi bật/ghim/gắn nhãn "Đối tác xác thực"** — thu phí nhỏ (50.000–200.000đ/tin/tuần tuỳ danh mục) để tin lên đầu danh sách/trang chủ. Đây là nguồn thu dễ bán nhất vì người bán thấy trực tiếp hiệu quả (nhiều người xem hơn).
3. **Gian hàng doanh nghiệp (Business Profile)** — gói thuê bao tháng/năm cho nhà hàng, khách sạn, dịch vụ tour có trang riêng đầy đủ (ảnh, giờ mở cửa, bản đồ, đánh giá), giống mô hình "Google Business" thu nhỏ.
4. **Banner quảng cáo hiển thị (display ads)** — chỉ nên bật khi đã có traffic ổn định (gợi ý mốc tối thiểu vài chục nghìn lượt xem/tháng) để không làm loãng trải nghiệm khi site còn ít người dùng.
5. **Nội dung tài trợ (sponsored content)** — bài viết/tin tức được gắn nhãn "Tài trợ bởi..." cho các đơn vị lớn hơn (resort, hãng lữ hành) muốn quảng bá điểm đến.
6. **Hoa hồng/phí giao dịch** (giai đoạn xa hơn, cần hạ tầng thanh toán) — chỉ cân nhắc khi nền tảng đã đủ lớn và có nhu cầu đặt chỗ/mua hàng trực tiếp qua site.

Điểm mấu chốt: định giá các gói tin nổi bật nên tham khảo mức chi tiêu quảng cáo Facebook địa phương hiện tại (thường vài chục đến vài trăm nghìn/tuần) để dễ thuyết phục người bán chuyển một phần ngân sách sang site của bạn.

## 5. Lộ trình mở rộng địa lý trong tỉnh Khánh Hòa (mới)

Thay vì mở rộng dàn trải ngay, nên đi theo từng cụm địa bàn có sẵn sức hút du lịch/kinh tế, theo thứ tự ưu tiên:

1. **Giai đoạn 1 — Phan Rang – Tháp Chàm và vùng ven** (Ninh Chữ, Vĩnh Hy, Cà Ná, Nam Cương): làm sâu, làm đầy nội dung thật trước khi mở rộng, vì đây là nơi bạn am hiểu nhất và dễ kiểm chứng thông tin.
2. **Giai đoạn 2 — Nha Trang – Cam Ranh** (trung tâm hành chính mới + sân bay quốc tế Cam Ranh): lượng tìm kiếm du lịch cực lớn, cạnh tranh cao hơn nhưng traffic tiềm năng lớn nhất tỉnh.
3. **Giai đoạn 3 — các khu vực còn lại** (Vạn Ninh, Ninh Hòa, Diên Khánh, Khánh Sơn, Khánh Vĩnh...): mở rộng sau khi đã có quy trình vận hành nội dung/rao vặt ổn định, tránh loãng nguồn lực khi còn ít nhân sự biên tập.

Về mặt kỹ thuật, cấu trúc dữ liệu hiện tại (`categories`, `posts`) nên bổ sung một trường "khu vực/địa bàn" (ví dụ: Phan Rang – Tháp Chàm / Nha Trang / Cam Ranh / Vạn Ninh...) ngay từ bây giờ để dễ lọc theo vùng khi mở rộng, tránh phải sửa lại toàn bộ dữ liệu sau này.

## 6. Những gì website cần bổ sung để sẵn sàng thương mại hóa

So với hiện trạng (đang chạy mock data, chưa nối Supabase, chưa deploy), để đi vào vận hành thật cần thêm:

- **Hệ thống tài khoản người dùng** (đăng ký/đăng nhập cho người đăng tin) để quản lý tin đăng, lịch sử, gói đã mua.
- **Trang quản trị (admin dashboard)** để duyệt tin đăng (chống spam/lừa đảo — rất quan trọng với mô hình rao vặt), quản lý tin tức/bài viết, xem thống kê.
- **Tích hợp thanh toán nội địa** (VietQR/Momo/ZaloPay) cho các gói tin nổi bật — đã có ví dụ mô hình tương tự trong hệ sinh thái skill hiện có (SePay VietQR) có thể tham khảo cách tích hợp.
- **Analytics** (Google Analytics/Search Console) để đo traffic theo nguồn, từ khóa, trang được xem nhiều — cần gắn ngay khi deploy bản đầu tiên, kể cả trước khi có doanh thu, để có dữ liệu ra quyết định.
- **Cơ chế báo cáo tin vi phạm** (report/flag) — cần thiết khi có tin đăng thật để giữ uy tín nền tảng.

## 7. Lộ trình theo giai đoạn (đề xuất mốc thời gian)

- **Tháng 1–2**: Thay dữ liệu mẫu bằng dữ liệu thật của 20–30 đối tác hạt giống tại Phan Rang; nối Supabase; deploy bản chạy thật; gắn Analytics/Search Console; bắt đầu đăng tin tức đều đặn.
- **Tháng 3–4**: Đẩy mạnh kênh Facebook/Zalo nhóm địa phương; mở form cho người dùng tự đăng tin (có duyệt thủ công); ra mắt gói tin nổi bật đầu tiên.
- **Tháng 5–6**: Đánh giá số liệu traffic/nguồn khách; nếu ổn định, mở bán gói gian hàng doanh nghiệp; cân nhắc banner quảng cáo nếu traffic đủ lớn.
- **Tháng 7 trở đi**: Mở rộng nội dung sang Nha Trang – Cam Ranh; đánh giá lại mô hình giá dựa trên dữ liệu thực tế đã có.

## 8. Chỉ số cần theo dõi ngay từ đầu (KPI)

Traffic (lượt xem, người dùng quay lại), số tin đăng mới/tuần, tỷ lệ tin đăng có liên hệ (đo mức độ hữu ích thật sự), tỷ lệ chuyển đổi từ tin miễn phí sang tin trả phí, nguồn traffic (SEO/mạng xã hội/trực tiếp) để biết kênh nào đang hiệu quả nhất và tập trung nguồn lực đúng chỗ.

## 9. Bối cảnh cạnh tranh — biết mình khác gì để không bị đè bẹp

Ba nhóm đối thủ khác nhau, mỗi nhóm cần chiến thuật khác nhau:

- **Sàn rao vặt toàn quốc** (Chợ Tốt, Muaban.net, Nhật Tân...): mạnh về công nghệ, traffic, thương hiệu, nhưng yếu về độ "sát địa phương" — không có ai viết tin tức cúp điện phường Đài Sơn hay giá nho hôm nay. Không cạnh tranh trực diện, mà cạnh tranh bằng cách "nội địa hóa sâu" mà họ không làm.
- **Nhóm Facebook/Zalo địa phương**: là đối thủ thật sự nguy hiểm nhất vì đã có sẵn cộng đồng và thói quen người dùng. Chiến thuật không phải "thay thế" các nhóm này mà là dùng chính chúng làm kênh phân phối (mục 3), đồng thời cung cấp thứ Facebook không làm tốt: tìm kiếm/lọc theo danh mục, lưu trữ tin lâu dài (tin Facebook trôi mất sau vài giờ), trang chi tiết có SEO.
- **Cổng thông tin điện tử tỉnh chính thức** (Báo Khánh Hòa, Cổng TTĐT tỉnh): đáng tin cậy, cập nhật tin chính trị-xã hội, nhưng không có mảng rao vặt/dịch vụ thương mại và văn phong hành chính. Có thể trở thành nguồn tham khảo/trích dẫn tin tức (đã dùng trong mock data), không phải đối thủ.

## 10. Rủi ro pháp lý & vận hành cần xử lý trước khi thu phí thật

- **Website hoạt động như "sàn giao dịch TMĐT"** (nhiều người bán đăng tin, có thể có gói trả phí) thuộc diện phải **thông báo/đăng ký với Bộ Công Thương** qua cổng online.gov.vn theo Nghị định về Thương mại điện tử và Thông tư 47/2014/TT-BCT — nên thực hiện thủ tục này trước khi chính thức thu phí gói tin nổi bật, tránh rủi ro pháp lý khi đã có doanh thu.
- **Chính sách chống lừa đảo/tin giả**: cần Điều khoản sử dụng, quy trình xác minh người đăng (số điện thoại/CCCD với gói trả phí), cơ chế báo cáo tin vi phạm — đặc biệt quan trọng với danh mục bất động sản/việc làm vốn dễ bị lợi dụng lừa đảo trên các sàn rao vặt.
- **Bảo vệ dữ liệu cá nhân người đăng tin** (số điện thoại, địa chỉ) theo Nghị định 13/2023/NĐ-CP về bảo vệ dữ liệu cá nhân — cần có chính sách bảo mật rõ ràng (trang `/bao-mat` đã có khung sẵn, cần bổ sung nội dung tuân thủ thật khi vận hành chính thức).
- **Kiểm duyệt nội dung tin tức**: vì đăng tin tức địa phương, cần thận trọng khi đưa tin liên quan chính quyền/quy hoạch — nên ghi rõ nguồn trích dẫn (đã có field `source` trong `NewsItem`) và tránh tự suy diễn thông tin chưa xác thực.

## 11. Nhân sự & chi phí vận hành tối thiểu (trước khi tính đến quảng cáo)

Mô hình này không thể chỉ chạy bằng công nghệ — cần con người vận hành liên tục:

- **Biên tập nội dung** (tối thiểu 1 người, có thể là bạn ở giai đoạn đầu): viết/tổng hợp tin tức hằng ngày, bài cẩm nang hằng tuần. Đây là công việc tốn thời gian nhất và quyết định traffic — nên ước lượng đúng khối lượng trước khi cam kết tần suất đăng.
- **Kiểm duyệt tin đăng** (có thể kiêm nhiệm ban đầu): duyệt tin rao vặt/dịch vụ trước khi hiển thị công khai để chặn spam/lừa đảo — càng về sau khối lượng càng tăng, cần tính điểm chuyển sang thuê ngoài hoặc bán thời gian.
- **Chi phí hạ tầng tối thiểu**: domain, hosting/deploy (Vercel hoặc tương đương), gói Supabase (free tier đủ dùng giai đoạn đầu, cần nâng cấp khi traffic/dữ liệu tăng), lưu trữ ảnh (nếu không dùng Unsplash mẫu nữa mà là ảnh thật do người bán/biên tập viên tải lên).
- **Kiểm chứng nhu cầu trước khi đầu tư tính năng phức tạp**: trước khi xây dashboard admin/thanh toán hoàn chỉnh, có thể thử nghiệm thu phí gói tin nổi bật thủ công (chuyển khoản trực tiếp + admin ghim tin bằng tay) với 20-30 đối tác hạt giông đầu tiên để kiểm tra người bán có thực sự sẵn sàng trả tiền hay không, trước khi tốn công build hệ thống tự động hoá.

## 12. Thương hiệu & tên miền khi phạm vi mở rộng

Tên gọi "Phan Rang Quê Hương Tôi" rất phù hợp và có cảm xúc ở giai đoạn khởi đầu (dễ tạo thiện cảm, đúng đối tượng ban đầu), nhưng khi nội dung mở rộng sang Nha Trang/Cam Ranh sẽ có nguy cơ gây hiểu lầm phạm vi. Hai hướng xử lý, cân nhắc chọn sớm vì ảnh hưởng đến domain/SEO đã tích lũy:

- **Giữ tên, thêm dòng mô tả phụ** kiểu "Phan Rang Quê Hương Tôi — Cổng thông tin & Rao vặt tỉnh Khánh Hòa", giữ được cảm xúc thương hiệu gốc và toàn bộ SEO đã xây, chỉ mở rộng thông điệp.
- **Chuyển dần sang thương hiệu "mẹ" bao trùm cả tỉnh** (ví dụ đổi tên khi đã có traffic ổn định), rủi ro mất một phần SEO/nhận diện đã xây dựng ở Phan Rang nếu đổi domain, nên chỉ làm khi thực sự cần và có kế hoạch redirect 301 đầy đủ.

Khuyến nghị: chọn hướng đầu (giữ tên, mở rộng thông điệp) cho giai đoạn 1–2 năm tới, tránh đổi thương hiệu/domain khi chưa có dữ liệu đủ lớn để đánh giá được — đổi sớm quá dễ làm mất công sức SEO đã tích lũy mà chưa chắc thu lại lợi ích tương xứng.

## 13. Lịch nội dung theo mùa vụ — chủ động thay vì đăng ngẫu nhiên

Ninh Thuận – Khánh Hòa có tính mùa vụ rõ rệt, nên lên trước lịch nội dung theo năm thay vì viết ngẫu hứng sẽ giúp đón đúng thời điểm traffic tìm kiếm tăng cao:

- **Tháng 6–8**: cao điểm du lịch hè + mùa Lễ hội Nho và Vang — đẩy mạnh bài cẩm nang du lịch, ưu đãi dịch vụ lưu trú/tour.
- **Mùa thu hoạch nho/táo** (thường 2 vụ/năm): nội dung về vườn nho, giá cả, trải nghiệm tham quan vườn — vừa hút khách du lịch vừa hỗ trợ nông dân bán hàng qua mục đặc sản.
- **Dịp lễ/Tết**: nhu cầu tìm dịch vụ (thuê xe, đặt tiệc, quà biếu đặc sản) tăng vọt — chuẩn bị nội dung và ưu đãi gói tin nổi bật sớm 2–3 tuần trước.
- **Mùa thấp điểm** (thường cuối năm/đầu năm mưa bão miền Trung): chuyển trọng tâm nội dung sang tin tức thời sự/thông báo địa phương (đã có sẵn field `urgent` cho tin khẩn) vì đây là lúc nhu cầu thông tin thiết thực (thời tiết, cúp điện) cao hơn nhu cầu du lịch.

## 14. Giữ chân người dùng quay lại — đừng chỉ trông chờ vào tìm kiếm mới

Có traffic mới chưa đủ, cần cơ chế kéo người dùng cũ quay lại thường xuyên để tăng giá trị mỗi lượt SEO đã tốn công xây:

- **Zalo OA/kênh Telegram thông báo tin khẩn** (đã đề cập ở mục 3) là kênh giữ chân rẻ và hiệu quả nhất với người dùng Việt Nam, hiệu quả hơn email marketing ở thị trường địa phương.
- **Theo dõi theo danh mục quan tâm**: về sau khi có tài khoản người dùng, cho phép người dùng "theo dõi" một danh mục (vd: chỉ nhận thông báo tin rao vặt bất động sản mới) sẽ tăng đáng kể tần suất quay lại so với trang chủ chung chung.
- **Hướng xa hơn có thể cân nhắc**: chuyên mục hỏi-đáp/cộng đồng nhỏ (vd "hỏi kinh nghiệm đi Vĩnh Hy") sẽ giữ người dùng ở lại lâu hơn và tạo thêm nội dung UGC miễn phí, nhưng nên làm sau khi các mục chính đã ổn định, tránh dàn trải nguồn lực biên tập/kiểm duyệt ngay từ đầu.

## 15. Nguồn thu dài hạn — sau khi mô hình cốt lõi đã chạy ổn

Khi nền tảng đã có traffic và uy tín đủ lớn, có thể mở thêm các nguồn thu nằm ngoài mô hình rao vặt/tin nổi bật cơ bản:

- **Hoa hồng đặt phòng/tour** qua liên kết affiliate với các đơn vị lữ hành hoặc nền tảng OTA (Booking.com, Traveloka...) gắn trong bài cẩm nang địa danh — tận dụng chính nội dung du lịch đã có sẵn để sinh thêm doanh thu thụ động.
- **Gói dữ liệu thị trường cho doanh nghiệp lớn**: khi đã tích lũy đủ dữ liệu về xu hướng tìm kiếm/giá cả địa phương, có thể bán báo cáo insight cho các chuỗi/doanh nghiệp muốn mở rộng vào khu vực — đây là hướng đi rất xa, chỉ khả thi khi quy mô đủ lớn.

Cả hai hướng này chỉ nên tính đến sau khi nguồn thu cốt lõi (mục 4) đã ổn định, để tránh phân tán nguồn lực khi nền tảng còn nhỏ.

## 16. Kế hoạch cập nhật nội dung định kỳ (thêm 12/07/2026)

Mục 13 đã định hướng NỘI DUNG GÌ đăng vào mùa nào; mục này bổ sung QUY TRÌNH cập nhật cụ thể, phù hợp với thực trạng hiện tại: chưa có Supabase/backend thật, dữ liệu vẫn nằm trong `src/lib/mock-data.ts` + `src/lib/i18n/content/posts.ts`, chưa có kênh Facebook tự động (đã bàn và tạm hoãn — xem lịch sử trong AGENTS.md).

**Nhịp cập nhật đề xuất:**

- **Hằng ngày**: tin tức thời sự/thông báo địa phương (`NewsItem`, field `urgent` khi cần) — do biên tập viên tổng hợp thủ công từ nguồn công khai (trang Facebook xã/phường, báo địa phương), ghi rõ `source` như mục 10 đã yêu cầu. Ưu tiên cao hơn vào mùa thấp điểm (mục 13, mưa bão) khi nhu cầu tin thời sự vượt nhu cầu du lịch.
- **Hằng tuần**: 1 bài cẩm nang mới hoặc làm mới 1 bài cũ (địa danh/đặc sản/dịch vụ) theo cấu trúc Answer-First đã áp dụng cho 4 bài địa danh vừa rồi. Chọn chủ đề theo lịch mùa vụ mục 13 thay vì ngẫu hứng.
- **Hằng tháng**: rà soát toàn bộ tin rao vặt/dịch vụ để gỡ tin hết hạn, kiểm tra ảnh hỏng link (bài học từ sự cố ảnh Wikimedia — luôn xác minh URL ảnh còn phục vụ được trước khi gắn vào code), và đối chiếu 2–3 tuần trước các dịp lễ/mùa cao điểm sắp tới để chuẩn bị nội dung đón đầu.
- **Theo mùa/quý**: đối chiếu lại mục 13 để lên trước chủ đề (mùa nho/táo, hè, lễ Tết) — nên lên danh sách chủ đề trước ít nhất 2–3 tuần so với thời điểm cần đăng.

**Quy trình kỹ thuật cho mỗi lần cập nhật (checklist):**

1. Sửa nội dung gốc tại `src/lib/mock-data.ts` (và thêm/sửa bản dịch tương ứng tại `src/lib/i18n/content/posts.ts` nếu bài có tiếng Anh).
2. Nếu có ảnh mới: xác minh URL thật sự phục vụ được (vd. fetch trang ảnh Unsplash và đọc `meta-og:image`) trước khi gắn vào code — không đoán URL.
3. Đồng bộ `preview-trang-chu.html` (và `preview-tra-cuu-hanh-chinh.html` nếu liên quan) nếu có thay đổi ảnh/tiêu đề/link hiển thị ở trang chủ.
4. Kiểm tra `tsc --noEmit` không lỗi trước khi coi là xong.
5. Ghi lại thay đổi đáng kể vào `AGENTS.md` như các lần cập nhật trước, để phiên làm việc sau không lặp lại/mâu thuẫn.

**Hạn chế cần lưu ý**: vì chưa có backend thật, "định kỳ" ở giai đoạn này nghĩa là có người (bạn hoặc biên tập viên) chủ động sửa file theo lịch — không có cơ chế tự động lấy tin từ Facebook hay tự xuất bản. Khi nào có Supabase + kênh nội dung tự động (đã bàn và tạm hoãn), có thể thay bước 1–2 bằng quy trình duyệt tin từ hàng chờ thay vì sửa trực tiếp code.

---

_Tài liệu này nên được xem lại và cập nhật mỗi quý, đối chiếu với số liệu thực tế thu thập được thay vì chỉ dựa trên giả định ban đầu._
