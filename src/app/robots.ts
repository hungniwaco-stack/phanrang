import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// Chính sách bot AI (chốt 04/07/2026 — xem AGENTS.md mục "Khung SEO-AEO-GEO"):
// cho phép TẤT CẢ bot AI thu thập dữ liệu, cả nhóm "retrieval" (tra cứu trực
// tiếp để trả lời người dùng, vd OAI-SearchBot, PerplexityBot, ClaudeBot,
// Claude-SearchBot, ChatGPT-User) lẫn nhóm "training" (thu thập để huấn luyện
// mô hình, vd GPTBot, Google-Extended, CCBot, anthropic-ai, Bytespider). Liệt
// kê tường minh từng bot (dù "*" đã allow "/") để dễ điều chỉnh sau này nếu chỉ
// muốn chặn riêng nhóm training mà không ảnh hưởng nhóm retrieval.
const AI_BOTS_RETRIEVAL = ["OAI-SearchBot", "ChatGPT-User", "PerplexityBot", "Claude-SearchBot"];
const AI_BOTS_TRAINING = ["GPTBot", "Google-Extended", "ClaudeBot", "CCBot", "anthropic-ai", "Bytespider"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
      {
        userAgent: [...AI_BOTS_RETRIEVAL, ...AI_BOTS_TRAINING],
        allow: "/",
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
