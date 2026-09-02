import {
  Home,
  Car,
  Briefcase,
  Sofa,
  UtensilsCrossed,
  BedDouble,
  Compass,
  Bike,
  Sparkles,
  Grape,
  Fish,
  Wine,
  Soup,
  Waves,
  Landmark,
  Mountain,
  Hammer,
  Tag,
  type LucideIcon,
} from "lucide-react";

// Ánh xạ tên icon (lưu dạng string trong dữ liệu) sang component Lucide thực tế
export const iconMap: Record<string, LucideIcon> = {
  Home,
  Car,
  Briefcase,
  Sofa,
  UtensilsCrossed,
  BedDouble,
  Compass,
  Bike,
  Sparkles,
  Grape,
  Fish,
  Wine,
  Soup,
  Waves,
  Landmark,
  Mountain,
  Hammer,
};

export function getCategoryIcon(name?: string): LucideIcon {
  if (!name) return Tag;
  return iconMap[name] ?? Tag;
}
