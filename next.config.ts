import type { NextConfig } from "next";
import { DEMO_CONTENT } from "./src/lib/site";

const noindex = [{ key: "X-Robots-Tag", value: "noindex" }];

const nextConfig: NextConfig = {
  async headers() {
    if (!DEMO_CONTENT) return [];
    return [
      { source: "/", headers: noindex },
      {
        source: "/:section(tin-tuc|bai-viet|dia-danh|dac-san|dich-vu|rao-vat|tim-kiem|dang-tin)/:path*",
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
