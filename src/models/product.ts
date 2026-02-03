export interface Product {
  id: number;
  name: string;
  sku: string;
  description?: string;
  category_id: number;
  price: number;
  cost?: number;
  stock: number;
  min_stock: number;
  status: "active" | "inactive";
  created_at: string;
  updated_at: string;
}
