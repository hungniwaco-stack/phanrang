import { MapPin, Search, Store, Megaphone, ShoppingBag, ArrowRight, PenLine, BarChart3 } from "lucide-react";
import Link from "next/link";
import PostCard from "@/components/PostCard";
import ArticleCard from "@/components/ArticleCard";
import NewsCard from "@/components/NewsCard";
import VisitorStats from "@/components/VisitorStats";
import JsonLd from "@/components/JsonLd";
import { getVisitorStats } from "@/lib/mock-data";
import { SITE_NAME, SITE_URL, DEMO_CONTENT } from "@/lib/site";
import { getLocale } from "@/lib/i18n/get-locale";
import { getDictionary } from "@/lib/i18n/dictionary";
import { getLocalizedFeaturedPosts, getLocalizedLatestArticles, getLocalizedLatestNews } from "@/lib/i18n/localize";

export default async function Home() {
  const locale = await getLocale();
  const d = getDictionary(locale);

  const news = getLocalizedLatestNews(4, locale);
  const articles = getLocalizedLatestArticles(3, locale);
  const diaDanh = getLocalizedFeaturedPosts("dia_danh", 4, locale);
  const dacSan = getLocalizedFeaturedPosts("dac_san", 4, locale);
  const dichVu = getLocalizedFeaturedPosts("dich_vu", 4, locale);
  const raoVat = getLocalizedFeaturedPosts("rao_vat", 4, locale);
  const visitorStats = getVisitorStats();

  return (
    <main className="flex-1 flex flex-col">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: SITE_NAME,
          url: SITE_URL,
          description: "Cổng thông tin, dịch vụ và cẩm nang du lịch uy tín nhất tại Phan Rang, Ninh Thuận.",
          potentialAction: {
            "@type": "SearchAction",
            target: `${SITE_URL}/tim-kiem?q={search_term_string}`,
            "query-input": "required name=search_term_string",
          },
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Organization",
          name: SITE_NAME,
          url: SITE_URL,
        }}
      />
      {/* Hero Section */}
      <section className="relative w-full h-[500px] flex items-center justify-center bg-brand-900 overflow-hidden">
        {/* Background gradient/pattern */}
        <div className="absolute inset-0 bg-gradient-to-br from-brand-800 to-brand-600 opacity-90"></div>
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1542361345-89e58247f2d5?q=80&w=2070')] bg-cover bg-center mix-blend-overlay opacity-30"></div>

        <div className="relative z-10 w-full max-w-5xl mx-auto px-4 flex flex-col items-center text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 drop-shadow-lg">
            {d.home.heroKham} <span className="text-accent-400">{d.home.heroPhanRang}</span>
          </h1>
          <p className="text-lg md:text-xl text-brand-50 mb-10 max-w-2xl drop-shadow-md">
            {d.home.heroSubtitle}
          </p>

          {/* Search Box - Glassmorphism */}
          <form action="/tim-kiem" method="get" className="glass p-2 rounded-full w-full max-w-3xl flex items-center shadow-xl">
            <div className="pl-4 pr-2 text-brand-700 dark:text-brand-300">
              <Search className="w-6 h-6" />
            </div>
            <input
              type="text"
              name="q"
              placeholder={d.home.searchPlaceholder}
              className="flex-1 bg-transparent border-none outline-none py-3 px-2 text-gray-800 dark:text-white placeholder-gray-500 dark:placeholder-gray-300"
            />
            <button type="submit" className="bg-accent-500 hover:bg-accent-600 transition-colors text-white px-6 py-3 rounded-full font-medium shadow-md">
              {d.home.searchButton}
            </button>
          </form>
        </div>
      </section>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto w-full px-4 py-16 space-y-24">

        {/* Quick Categories */}
        <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 -mt-24 relative z-20">
          <Link href="/rao-vat" className="glass bg-white/90 dark:bg-gray-800/90 p-8 rounded-2xl flex flex-col items-center text-center hover:-translate-y-2 transition-transform duration-300 shadow-lg group">
            <div className="w-16 h-16 bg-brand-100 dark:bg-brand-900/50 rounded-full flex items-center justify-center mb-4 text-brand-600 dark:text-brand-400 group-hover:scale-110 transition-transform">
              <Megaphone className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-brand-900 dark:text-white mb-2">{d.home.quickCategories.raoVatTitle}</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">{d.home.quickCategories.raoVatDesc}</p>
          </Link>

          <Link href="/dich-vu" className="glass bg-white/90 dark:bg-gray-800/90 p-8 rounded-2xl flex flex-col items-center text-center hover:-translate-y-2 transition-transform duration-300 shadow-lg group border-accent-500/30">
            <div className="w-16 h-16 bg-accent-100 dark:bg-accent-900/30 rounded-full flex items-center justify-center mb-4 text-accent-600 dark:text-accent-400 group-hover:scale-110 transition-transform">
              <Store className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-brand-900 dark:text-white mb-2">{d.home.quickCategories.dichVuTitle}</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">{d.home.quickCategories.dichVuDesc}</p>
          </Link>

          <Link href="/dac-san" className="glass bg-white/90 dark:bg-gray-800/90 p-8 rounded-2xl flex flex-col items-center text-center hover:-translate-y-2 transition-transform duration-300 shadow-lg group">
            <div className="w-16 h-16 bg-brand-100 dark:bg-brand-900/50 rounded-full flex items-center justify-center mb-4 text-brand-600 dark:text-brand-400 group-hover:scale-110 transition-transform">
              <ShoppingBag className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-brand-900 dark:text-white mb-2">{d.home.quickCategories.dacSanTitle}</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">{d.home.quickCategories.dacSanDesc}</p>
          </Link>

          <Link href="/dia-danh" className="glass bg-white/90 dark:bg-gray-800/90 p-8 rounded-2xl flex flex-col items-center text-center hover:-translate-y-2 transition-transform duration-300 shadow-lg group">
            <div className="w-16 h-16 bg-brand-100 dark:bg-brand-900/50 rounded-full flex items-center justify-center mb-4 text-brand-600 dark:text-brand-400 group-hover:scale-110 transition-transform">
              <MapPin className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-brand-900 dark:text-white mb-2">{d.home.quickCategories.diaDanhTitle}</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">{d.home.quickCategories.diaDanhDesc}</p>
          </Link>
        </section>

        {/* Tin tức mới nhất */}
        {news.length > 0 && (
          <section>
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl font-bold text-brand-900 dark:text-white">{d.home.sections.tinTuc}</h2>
              <Link href="/tin-tuc" className="text-brand-600 hover:text-brand-800 dark:text-brand-400 dark:hover:text-brand-300 flex items-center font-medium">
                {d.home.sections.xemTatCa} <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {news.map((item) => (
                <NewsCard key={item.id} news={item} locale={locale} />
              ))}
            </div>
          </section>
        )}

        {/* Bài viết mới nhất */}
        <section>
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-brand-900 dark:text-white">{d.home.sections.baiViet}</h2>
            <Link href="/bai-viet" className="text-brand-600 hover:text-brand-800 dark:text-brand-400 dark:hover:text-brand-300 flex items-center font-medium">
              {d.home.sections.xemTatCa} <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map((article) => (
              <ArticleCard key={article.id} article={article} locale={locale} />
            ))}
          </div>
        </section>

        {/* Cẩm nang địa danh */}
        <section>
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-brand-900 dark:text-white">{d.home.sections.diaDanh}</h2>
            <Link href="/dia-danh" className="text-brand-600 hover:text-brand-800 dark:text-brand-400 dark:hover:text-brand-300 flex items-center font-medium">
              {d.home.sections.xemTatCa} <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {diaDanh.map((post) => (
              <PostCard key={post.id} post={post} locale={locale} />
            ))}
          </div>
        </section>

        {/* Đặc sản Ninh Thuận */}
        <section>
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-brand-900 dark:text-white">{d.home.sections.dacSan}</h2>
            <Link href="/dac-san" className="text-brand-600 hover:text-brand-800 dark:text-brand-400 dark:hover:text-brand-300 flex items-center font-medium">
              {d.home.sections.xemTatCa} <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {dacSan.map((post) => (
              <PostCard key={post.id} post={post} locale={locale} />
            ))}
          </div>
        </section>

        {/* Dịch vụ nổi bật */}
        <section>
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-brand-900 dark:text-white">{d.home.sections.dichVu}</h2>
            <Link href="/dich-vu" className="text-brand-600 hover:text-brand-800 dark:text-brand-400 dark:hover:text-brand-300 flex items-center font-medium">
              {d.home.sections.xemTatCa} <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {dichVu.map((post) => (
              <PostCard key={post.id} post={post} locale={locale} />
            ))}
          </div>
        </section>

        {/* Rao vặt mới nhất */}
        <section>
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-brand-900 dark:text-white">{d.home.sections.raoVat}</h2>
            <Link href="/rao-vat" className="text-brand-600 hover:text-brand-800 dark:text-brand-400 dark:hover:text-brand-300 flex items-center font-medium">
              {d.home.sections.xemTatCa} <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {raoVat.map((post) => (
              <PostCard key={post.id} post={post} locale={locale} />
            ))}
          </div>
        </section>

        {/* Thống kê truy cập */}
        {!DEMO_CONTENT && (
        <section>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-11 h-11 rounded-full bg-brand-100 dark:bg-brand-900/50 flex items-center justify-center text-brand-600 dark:text-brand-400 shrink-0">
              <BarChart3 className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-brand-900 dark:text-white">{d.home.visitorStats.title}</h2>
              <p className="text-sm text-gray-500 dark:text-gray-400">{d.home.visitorStats.subtitle}</p>
            </div>
          </div>
          <VisitorStats stats={visitorStats} defaultMode="cards" locale={locale} />
        </section>
        )}

        {/* CTA Đăng tin */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-700 to-accent-600 px-8 py-16 text-center">
          <div className="relative z-10 max-w-2xl mx-auto flex flex-col items-center">
            <div className="w-14 h-14 rounded-full bg-white/15 flex items-center justify-center mb-5">
              <PenLine className="w-7 h-7 text-white" />
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">
              {d.home.cta.title}
            </h2>
            <p className="text-brand-50 mb-8">
              {d.home.cta.subtitle}
            </p>
            <Link
              href="/dang-tin"
              className="bg-white text-brand-700 hover:bg-brand-50 px-6 py-3 rounded-lg font-semibold transition-colors shadow-md"
            >
              {d.home.cta.button}
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
