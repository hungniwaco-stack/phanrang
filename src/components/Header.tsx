import Link from "next/link";
import { User } from "lucide-react";
import MobileMenu from "./MobileMenu";
import LanguageToggle from "./LanguageToggle";
import { getLocale } from "@/lib/i18n/get-locale";
import { getDictionary } from "@/lib/i18n/dictionary";

export default async function Header() {
  const locale = await getLocale();
  const d = getDictionary(locale);

  const navLinks = [
    { href: "/tin-tuc", label: d.nav.tinTuc },
    { href: "/bai-viet", label: d.nav.baiViet },
    { href: "/dia-danh", label: d.nav.diaDanh },
    { href: "/dac-san", label: d.nav.dacSan },
    { href: "/dich-vu", label: d.nav.dichVu },
    { href: "/rao-vat", label: d.nav.raoVat },
  ];

  return (
    <header className="sticky top-0 z-50 w-full glass border-b border-gray-200 dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-brand-600 rounded-lg flex items-center justify-center shrink-0">
            <span className="text-white font-bold text-lg">P</span>
          </div>
          <span className="text-lg md:text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-brand-600 to-accent-500 line-clamp-1">
            Phan Rang Quê Hương Tôi
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-5 font-medium">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-gray-700 hover:text-brand-600 dark:text-gray-300 dark:hover:text-brand-400 transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          <LanguageToggle locale={locale} />
          <Link href="/dang-tin" className="hidden lg:flex bg-accent-500 hover:bg-accent-600 text-white px-4 py-2 rounded-lg font-medium transition-colors shadow-sm">
            {d.nav.dangTin}
          </Link>
          <button
            aria-label={d.header.account}
            className="text-gray-700 dark:text-gray-300 hover:text-brand-600 p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            <User className="w-5 h-5" />
          </button>
          <MobileMenu locale={locale} navLinks={navLinks} postLabel={d.nav.dangTin} />
        </div>
      </div>
    </header>
  );
}
