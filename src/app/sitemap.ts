import type { MetadataRoute } from "next";
import { articles, newsItems, getLivePosts } from "@/lib/mock-data";
import { getAllProvinces } from "@/lib/administrative/data";
import { DEMO_CONTENT, SITE_URL } from "@/lib/site";
import type { ContentType } from "@/lib/types";

const basePathByType: Record<ContentType, string> = {
  rao_vat: "/rao-vat",
  dich_vu: "/dich-vu",
  dac_san: "/dac-san",
  dia_danh: "/dia-danh",
};

const STATIC_ROUTES: { path: string; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"]; priority: number }[] = [
  { path: "", changeFrequency: "daily", priority: 1 },
  { path: "/tin-tuc", changeFrequency: "daily", priority: 0.9 },
  { path: "/bai-viet", changeFrequency: "weekly", priority: 0.8 },
  { path: "/dia-danh", changeFrequency: "weekly", priority: 0.8 },
  { path: "/dac-san", changeFrequency: "weekly", priority: 0.8 },
  { path: "/dich-vu", changeFrequency: "weekly", priority: 0.8 },
  { path: "/rao-vat", changeFrequency: "daily", priority: 0.8 },
  { path: "/dang-tin", changeFrequency: "monthly", priority: 0.5 },
  { path: "/tim-kiem", changeFrequency: "monthly", priority: 0.3 },
  { path: "/tra-cuu-hanh-chinh", changeFrequency: "monthly", priority: 0.7 },
  { path: "/huong-dan", changeFrequency: "yearly", priority: 0.3 },
  { path: "/quy-dinh", changeFrequency: "yearly", priority: 0.2 },
  { path: "/bao-mat", changeFrequency: "yearly", priority: 0.2 },
  { path: "/lien-he", changeFrequency: "yearly", priority: 0.4 },
];

// Bài địa danh có giờ đăng (publishedAt) chỉ vào sitemap khi đến giờ, nên phải tính lại mỗi lần gọi.
export const dynamic = "force-dynamic";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map((route) => ({
    url: `${SITE_URL}${route.path}`,
    lastModified: new Date(),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const livePosts = getLivePosts().filter((p) => p.status === "approved");
  // Bài thật (có verifiedAt) luôn được giữ trong sitemap kể cả khi DEMO_CONTENT bật.
  const realUrls = new Set(
    livePosts.filter((p) => p.verifiedAt).map((p) => `${SITE_URL}${basePathByType[p.type]}/${p.slug}`)
  );
  const postEntries: MetadataRoute.Sitemap = livePosts
    .map((p) => ({
      url: `${SITE_URL}${basePathByType[p.type]}/${p.slug}`,
      lastModified: new Date(p.createdAt),
      changeFrequency: "weekly",
      priority: 0.6,
    }));

  const articleEntries: MetadataRoute.Sitemap = articles.map((a) => ({
    url: `${SITE_URL}/bai-viet/${a.slug}`,
    lastModified: new Date(a.createdAt),
    changeFrequency: "monthly",
    priority: 0.5,
  }));

  const newsEntries: MetadataRoute.Sitemap = newsItems.map((n) => ({
    url: `${SITE_URL}/tin-tuc/${n.slug}`,
    lastModified: new Date(n.createdAt),
    changeFrequency: "daily",
    priority: 0.6,
  }));

  const adminLookupEntries: MetadataRoute.Sitemap = getAllProvinces().map((p) => ({
    url: `${SITE_URL}/tra-cuu-hanh-chinh/${p.code}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.5,
  }));

  const all = [...staticEntries, ...postEntries, ...articleEntries, ...newsEntries, ...adminLookupEntries];
  if (!DEMO_CONTENT) return all;
  // Khớp với danh sách noindex trong next.config.ts.
  const hidden = /^\/(tin-tuc|bai-viet|dia-danh|dac-san|dich-vu|rao-vat|tim-kiem|dang-tin)(\/|$)/;
  return all.filter(({ url }) => {
    if (realUrls.has(url)) return true;
    const path = url.slice(SITE_URL.length);
    return path !== "" && !hidden.test(path);
  });
}
