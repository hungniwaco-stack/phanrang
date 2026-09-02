import type { Locale } from "@/lib/i18n/types";
import raw from "./vn-administrative-units.json";
import type { Province, UnitTypeCount, Ward } from "./types";

const provinces = raw as Province[];

export function getAllProvinces(): Province[] {
  return provinces;
}

export function getProvinceByCode(code: string): Province | undefined {
  return provinces.find((p) => p.code === code);
}

function countByUnitType(units: Ward[]): UnitTypeCount[] {
  const map = new Map<string, UnitTypeCount>();
  for (const u of units) {
    const existing = map.get(u.unitType);
    if (existing) existing.count += 1;
    else map.set(u.unitType, { unitType: u.unitType, unitTypeEn: u.unitTypeEn, count: 1 });
  }
  return Array.from(map.values()).sort((a, b) => b.count - a.count);
}

/** Số liệu chi tiết phường/xã của MỘT tỉnh, phân theo loại đơn vị (Phường/Xã/Đặc khu...). */
export function getWardTypeBreakdown(province: Province): UnitTypeCount[] {
  return countByUnitType(province.wards);
}

/** Số liệu chi tiết phường/xã trên TOÀN QUỐC (gộp cả 34 tỉnh/thành), phân theo loại đơn vị. */
export function getNationwideWardBreakdown(): UnitTypeCount[] {
  return countByUnitType(provinces.flatMap((p) => p.wards));
}

export function getNationwideWardCount(): number {
  return provinces.reduce((sum, p) => sum + p.wardCount, 0);
}

/** So khớp không phân biệt hoa/thường và dấu tiếng Việt, tìm trên cả tên VI/EN. */
function normalize(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .trim();
}

export function searchProvinces(query: string): Province[] {
  const q = normalize(query);
  if (!q) return provinces;
  return provinces.filter(
    (p) =>
      normalize(p.name).includes(q) ||
      normalize(p.nameEn).includes(q) ||
      normalize(p.fullName).includes(q) ||
      normalize(p.fullNameEn).includes(q) ||
      p.code.includes(q)
  );
}

export function searchWardsInProvince(province: Province, query: string): Ward[] {
  const q = normalize(query);
  if (!q) return province.wards;
  return province.wards.filter(
    (w) =>
      normalize(w.name).includes(q) ||
      normalize(w.nameEn).includes(q) ||
      normalize(w.fullName).includes(q) ||
      normalize(w.fullNameEn).includes(q) ||
      w.code.includes(q)
  );
}

/** Lọc còn lại đúng 1 loại đơn vị (Phường/Xã/Đặc khu...) — dùng khi khách bấm
 * vào 1 badge trong khối "Chi tiết theo loại đơn vị". Không truyền `unitType`
 * (hoặc rỗng) thì trả về nguyên danh sách. */
export function filterWardsByUnitType(wards: Ward[], unitType?: string): Ward[] {
  if (!unitType) return wards;
  return wards.filter((w) => w.unitType === unitType);
}

export function localizedName(unit: { name: string; nameEn: string }, locale: Locale): string {
  return locale === "en" ? unit.nameEn : unit.name;
}

export function localizedFullName(unit: { fullName: string; fullNameEn: string }, locale: Locale): string {
  return locale === "en" ? unit.fullNameEn : unit.fullName;
}

export function localizedUnitType(unit: { unitType: string; unitTypeEn: string }, locale: Locale): string {
  return locale === "en" ? unit.unitTypeEn : unit.unitType;
}
