-- Schema cho Website Phan Rang Quê Hương Tôi

-- Bảng Danh mục (Categories)
CREATE TABLE categories (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  name text NOT NULL,
  slug text UNIQUE NOT NULL,
  type text NOT NULL CHECK (type IN ('rao_vat', 'dich_vu', 'dia_danh', 'dac_san')),
  icon text,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now())
);

-- Bảng Bài đăng (Posts - Dùng chung cho cả 3 mục)
CREATE TABLE posts (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  title text NOT NULL,
  slug text UNIQUE NOT NULL,
  description text,
  content text,
  price numeric, -- Giá (dành cho rao vặt/đặc sản)
  address text,
  phone text,
  category_id uuid REFERENCES categories(id) ON DELETE CASCADE,
  user_id uuid REFERENCES auth.users(id), -- Người đăng
  images text[], -- Mảng URL hình ảnh
  status text DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  type text NOT NULL CHECK (type IN ('rao_vat', 'dich_vu', 'dia_danh', 'dac_san')),
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()),
  updated_at timestamp with time zone DEFAULT timezone('utc'::text, now())
);

-- Bảng Đánh giá/Bình luận (Reviews)
CREATE TABLE reviews (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  post_id uuid REFERENCES posts(id) ON DELETE CASCADE,
  user_id uuid REFERENCES auth.users(id),
  rating integer CHECK (rating >= 1 AND rating <= 5),
  content text,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now())
);
