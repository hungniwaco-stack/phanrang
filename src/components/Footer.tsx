import Link from "next/link";
import { Globe, MapPin, Mail, Phone, Eye } from "lucide-react";
import { getVisitorStats } from "@/lib/mock-data";
import { formatNumber } from "@/lib/format";
import { getLocale } from "@/lib/i18n/get-locale";
import { getDictionary } from "@/lib/i18n/dictionary";

export default async function Footer() {
  const visitorStats = getVisitorStats();
  const locale = await getLocale();
  const d = getDictionary(locale);

  return (
    <footer className="bg-brand-950 text-brand-100 py-12 mt-24">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">

        {/* Brand */}
        <div className="col-span-1 md:col-span-1">
          <Link href="/" className="flex items-center gap-2 mb-4">
            <span className="text-2xl font-bold text-white">
              Phan Rang Quê Hương Tôi
            </span>
          </Link>
          <p className="text-brand-300 text-sm mb-6">{d.footer.tagline}</p>
          <div className="flex items-center gap-4">
            <a href="#" className="w-10 h-10 rounded-full bg-brand-800 flex items-center justify-center hover:bg-brand-700 transition-colors">
              <Globe className="w-5 h-5 text-white" />
            </a>
          </div>
        </div>

        {/* Links */}
        <div>
          <h4 className="text-white font-bold mb-4">{d.footer.exploreTitle}</h4>
          <ul className="space-y-2 text-sm text-brand-300">
            <li><Link href="/tin-tuc" className="hover:text-white transition-colors">{d.footer.exploreLinks.tinTuc}</Link></li>
            <li><Link href="/bai-viet" className="hover:text-white transition-colors">{d.footer.exploreLinks.baiViet}</Link></li>
            <li><Link href="/dia-danh" className="hover:text-white transition-colors">{d.footer.exploreLinks.diaDanh}</Link></li>
            <li><Link href="/dac-san" className="hover:text-white transition-colors">{d.footer.exploreLinks.dacSan}</Link></li>
            <li><Link href="/dich-vu" className="hover:text-white transition-colors">{d.footer.exploreLinks.dichVu}</Link></li>
            <li><Link href="/rao-vat" className="hover:text-white transition-colors">{d.footer.exploreLinks.raoVat}</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-4">{d.footer.supportTitle}</h4>
          <ul className="space-y-2 text-sm text-brand-300">
            <li><Link href="/huong-dan" className="hover:text-white transition-colors">{d.footer.supportLinks.huongDan}</Link></li>
            <li><Link href="/quy-dinh" className="hover:text-white transition-colors">{d.footer.supportLinks.quyDinh}</Link></li>
            <li><Link href="/bao-mat" className="hover:text-white transition-colors">{d.footer.supportLinks.baoMat}</Link></li>
            <li><Link href="/lien-he" className="hover:text-white transition-colors">{d.footer.supportLinks.lienHe}</Link></li>
            <li><Link href="/tra-cuu-hanh-chinh" className="hover:text-white transition-colors">{d.footer.supportLinks.traCuuHanhChinh}</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-white font-bold mb-4">{d.footer.contactTitle}</h4>
          <ul className="space-y-4 text-sm text-brand-300">
            <li className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-accent-500 shrink-0" />
              <span>{d.footer.address}</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-accent-500 shrink-0" />
              <span>0123 456 789</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-accent-500 shrink-0" />
              <span>contact@phanrang.vn</span>
            </li>
          </ul>
        </div>

      </div>

      <div className="max-w-7xl mx-auto px-4 mt-12 pt-8 border-t border-brand-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-brand-400">
        <p>{d.footer.copyright}</p>
        <p className="flex items-center gap-2">
          <Eye className="w-4 h-4 text-accent-500 shrink-0" />
          <span>
            <strong className="text-brand-100">{formatNumber(visitorStats.totalViews, locale)}</strong> {d.footer.visits} &middot;{" "}
            <strong className="text-brand-100">{visitorStats.onlineNow}</strong> {d.footer.online}
          </span>
        </p>
      </div>
    </footer>
  );
}
