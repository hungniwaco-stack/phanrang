import { cookies } from "next/headers";
import { DEFAULT_LOCALE, LOCALE_COOKIE, type Locale } from "./types";

// cookies() là async kể từ Next 15 (xác nhận với Next 16.2.9 dùng trong dự án
// này) -> luôn phải await. Dùng trong mọi Server Component (page.tsx,
// layout.tsx, hoặc component server con) cần biết locale hiện tại.
export async function getLocale(): Promise<Locale> {
  const cookieStore = await cookies();
  const value = cookieStore.get(LOCALE_COOKIE)?.value;
  return value === "en" ? "en" : DEFAULT_LOCALE;
}
