export interface Product {
  id: string;
  name: string;
  description: string;
  category: ProductCategory;
  brand?: string | undefined;
  author?: string | undefined;
  image_url: string;
  original_url?: string | undefined;
  purchase_url: string;
  price?: number | undefined;
  store?: string | undefined;
  status: ProductStatus;
  volume?: string | undefined;
  notes?: string | undefined;
  created_at: string;
  updated_at: string;
}

export type ProductCategory = 
  | 'livros' 
  | 'perfumes' 
  | 'higiene' 
  | 'mangas' 
  | 'ferramentas' 
  | 'diversos';

export type ProductStatus = 'available' | 'reserved' | 'gifted';

export interface Reservation {
  id: string;
  product_id: string;
  visitor_name: string;
  status: ReservationStatus;
  created_at: string;
  updated_at: string;
}

export type ReservationStatus = 'pending' | 'confirmed' | 'cancelled';

export interface Category {
  id: string;
  name: string;
  slug: ProductCategory;
  color: string;
  icon: string;
  description?: string | undefined;
  product_count: number;
}

export interface AdminUser {
  id: string;
  email: string;
  name: string;
  created_at: string;
}

export interface DashboardStats {
  total_products: number;
  available_products: number;
  reserved_products: number;
  gifted_products: number;
  by_category: Record<ProductCategory, number>;
}

export interface ProductFilters {
  search?: string | undefined;
  category?: ProductCategory | undefined;
  min_price?: number | undefined;
  max_price?: number | undefined;
  status?: ProductStatus | undefined;
  sort_by?: 'name' | 'price' | 'created_at' | undefined;
  sort_order?: 'asc' | 'desc' | undefined;
  available_only?: boolean | undefined;
}

export interface ProductFormData {
  name: string;
  description: string;
  category: ProductCategory;
  brand?: string | undefined;
  author?: string | undefined;
  image_url: string;
  original_url?: string | undefined;
  purchase_url: string;
  price?: number | undefined;
  store?: string | undefined;
  volume?: string | undefined;
  notes?: string | undefined;
}

export interface ReservationFormData {
  product_id: string;
  visitor_name: string;
}

export interface ApiResponse<T> {
  data: T | null;
  error: string | null;
  success: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  count: number;
  page: number;
  page_size: number;
  total_pages: number;
}

export interface SEOData {
  title: string;
  description: string;
  image?: string | undefined;
  url?: string | undefined;
  type?: 'website' | 'article' | undefined;
}

export interface SiteConfig {
  name: string;
  description: string;
  url: string;
  og_image: string;
  owner_name: string;
}