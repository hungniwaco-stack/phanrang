// Bản dịch tiếng Anh cho tên danh mục (Category.name).
// Khớp id với `categories` trong src/lib/mock-data.ts — không đổi id/slug/type,
// chỉ cung cấp `name` tiếng Anh để localize.ts merge tại thời điểm đọc.
export const categoryTranslations: Record<string, string> = {
  // Rao vặt
  "cat-rv-bds": "Real Estate",
  "cat-rv-xe": "Vehicles",
  "cat-rv-vieclam": "Jobs",
  "cat-rv-dodung": "Household Items",

  // Dịch vụ
  "cat-dv-anuong": "Food & Restaurants",
  "cat-dv-luutru": "Hotels & Lodging",
  "cat-dv-dulich": "Tours & Experiences",
  "cat-dv-vanchuyen": "Transport & Vehicle Rental",
  "cat-dv-lamdep": "Beauty & Spa",

  // Đặc sản
  "cat-ds-traicay": "Local Fruit Specialties",
  "cat-ds-haisan": "Dried Seafood",
  "cat-ds-douong": "Wine & Beverages",
  "cat-ds-amthuc": "Traditional Cuisine",

  // Địa danh
  "cat-dd-bien": "Beaches & Bays",
  "cat-dd-vanhoa": "Cham Heritage & Culture",
  "cat-dd-thiennhien": "Nature & Sand Dunes",
  "cat-dd-langnghe": "Traditional Craft Villages",
  "cat-dd-congtrinh": "Landmarks, Buildings & Museums",
};
