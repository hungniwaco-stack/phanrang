// Kiểu dữ liệu cho trang "Tra cứu hành chính" — danh mục 34 tỉnh/thành và
// 3.321 phường/xã của Việt Nam sau sáp nhập, dùng để khách tra cứu mã, tên
// (VI/EN) của các đơn vị hành chính. Đây là TIỆN ÍCH THAM KHẢO, tách biệt với
// nội dung Cẩm nang du lịch (dia-danh) vốn chỉ tập trung Phan Rang - Ninh
// Thuận / Khánh Hòa theo đúng định hướng "đào sâu trước, mở rộng sau".
//
// Nguồn dữ liệu: https://github.com/thanglequoc/vietnamese-provinces-database
// (giấy phép MIT), snapshot tĩnh tại ./vn-administrative-units.json.

export type AdministrativeUnit = {
  code: string;
  name: string;
  nameEn: string;
  fullName: string;
  fullNameEn: string;
  unitType: string;
  unitTypeEn: string;
};

export type Ward = AdministrativeUnit & {
  /** Danh sách phường/xã cũ đã sáp nhập để tạo thành đơn vị này (đợt sáp nhập
   * 2025), lấy từ trường "truocsn" trong dữ liệu GIS gốc của repo dataset —
   * đối chiếu tên và khớp đủ 3.321/3.321 phường/xã. Giữ nguyên tiếng Việt ở
   * cả 2 ngôn ngữ vì đây là tên riêng hành chính, không dịch. */
  beforeMerger?: string;
};

export type Province = AdministrativeUnit & {
  wardCount: number;
  wards: Ward[];
};

/** Số lượng theo từng loại đơn vị (Phường/Xã/Đặc khu...), dùng để hiển thị
 * số liệu chi tiết bên cạnh tổng số phường/xã thô. */
export type UnitTypeCount = {
  unitType: string;
  unitTypeEn: string;
  count: number;
};
