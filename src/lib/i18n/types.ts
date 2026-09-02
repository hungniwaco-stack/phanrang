// Kiến trúc song ngữ VI/EN — chuyển đổi phía client qua nút bấm trên Header,
// KHÔNG dùng route /en/... riêng. Locale được lưu trong cookie và đọc lại ở
// mọi Server Component qua getLocale() (xem ./get-locale.ts).
export type Locale = "vi" | "en";

export const LOCALE_COOKIE = "locale";
export const DEFAULT_LOCALE: Locale = "vi";
