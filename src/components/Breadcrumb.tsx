import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";

export interface Crumb {
  label: string;
  href?: string;
}

export default function Breadcrumb({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-gray-500 dark:text-gray-400">
      <ol className="flex flex-wrap items-center gap-1.5">
        <li className="flex items-center gap-1.5">
          <Link href="/" className="flex items-center hover:text-brand-600 dark:hover:text-brand-400 transition-colors">
            <Home className="w-3.5 h-3.5" />
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
        </li>
        {items.map((item, idx) => (
          <li key={idx} className="flex items-center gap-1.5">
            {item.href ? (
              <Link href={item.href} className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">
                {item.label}
              </Link>
            ) : (
              <span className="text-gray-800 dark:text-gray-200 font-medium line-clamp-1">{item.label}</span>
            )}
            {idx < items.length - 1 && <ChevronRight className="w-3.5 h-3.5" />}
          </li>
        ))}
      </ol>
    </nav>
  );
}
