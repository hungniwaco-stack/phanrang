import type { Metadata } from "next";
import { Be_Vietnam_Pro } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { DEMO_CONTENT, SITE_NAME, SITE_URL } from "@/lib/site";
import { getDictionary } from "@/lib/i18n/dictionary";
import { getLocale } from "@/lib/i18n/get-locale";

// Outfit không có bộ ký tự "vietnamese" nên không hiển thị đúng dấu tiếng Việt.
// Be Vietnam Pro là font được thiết kế riêng cho tiếng Việt, vẫn giữ phong cách
// hình học hiện đại tương tự Outfit.
const beVietnamPro = Be_Vietnam_Pro({
  variable: "--font-sans-vn",
  subsets: ["latin", "vietnamese"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

// Lưu ý: KHÔNG dùng title.template ở đây — các trang con đã tự đặt title đầy đủ
// dạng chuỗi (vd "Rao Vặt Phan Rang | Mua bán..."), nếu thêm template cha sẽ bị
// Next.js nối chồng thêm hậu tố vào mọi title con gây trùng lặp tên thương hiệu.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Phan Rang Quê Hương Tôi | Khám phá & Dịch vụ",
  description: "Cổng thông tin, dịch vụ và cẩm nang du lịch Phan Rang, Ninh Thuận.",
  // Mỗi trang tự trỏ canonical về chính nó (bỏ query như ?q=, ?danh-muc=).
  alternates: { canonical: "./" },
  openGraph: {
    type: "website",
    locale: "vi_VN",
    siteName: SITE_NAME,
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await getLocale();
  return (
    <html
      lang={locale}
      className={`${beVietnamPro.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans bg-background text-foreground">
        <Header />
        {DEMO_CONTENT && (
          <p role="note" className="bg-accent-100 text-gray-900 text-sm text-center px-4 py-2">
            {getDictionary(locale).demo.banner}
          </p>
        )}
        {children}
        <Footer />
      </body>
    </html>
  );
}
