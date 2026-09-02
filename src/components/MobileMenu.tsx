"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import type { Locale } from "@/lib/i18n/types";
import { dictionary } from "@/lib/i18n/dictionary";

export default function MobileMenu({
  locale,
  navLinks,
  postLabel,
}: {
  locale: Locale;
  navLinks: { href: string; label: string }[];
  postLabel: string;
}) {
  const [open, setOpen] = useState(false);
  const d = dictionary[locale];

  return (
    <div className="lg:hidden">
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? d.header.closeMenu : d.header.openMenu}
        aria-expanded={open}
        className="text-gray-700 dark:text-gray-300 p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
      >
        {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {open && (
        <div className="fixed inset-x-0 top-16 z-40 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 shadow-lg">
          <nav className="flex flex-col p-4 gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="px-3 py-3 rounded-lg text-gray-700 dark:text-gray-200 font-medium hover:bg-brand-50 dark:hover:bg-gray-800 hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/dang-tin"
              onClick={() => setOpen(false)}
              className="mt-2 bg-accent-500 hover:bg-accent-600 text-white px-3 py-3 rounded-lg font-medium text-center transition-colors shadow-sm"
            >
              {postLabel}
            </Link>
          </nav>
        </div>
      )}
    </div>
  );
}
