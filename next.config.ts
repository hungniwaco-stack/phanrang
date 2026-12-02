import type { NextConfig } from "next";
import { DEMO_CONTENT } from "./src/lib/site";

const noindex = [{ key: "X-Robots-Tag", value: "noindex" }];

const nextConfig: NextConfig = {
  async headers() {
    if (!DEMO_CONTENT) return [];
    return [
      { source: "/", headers: noindex },
      // Trang danh sách địa danh còn bài mẫu nên noindex; trang chi tiết /dia-danh/[slug]
      // tự đặt robots theo từng bài (bài thật index, bài mẫu noindex) trong generateMetadata.
      { source: "/dia-danh", headers: noindex },
      {
        source: "/:section(tin-tuc|bai-viet|dac-san|dich-vu|rao-vat|tim-kiem|dang-tin)/:path*",
        headers: noindex,
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;
