
export interface Product {
  productId: number;
  name: string;
  sku?: string;
  description?: string;
  categoryId: number;
  categoryName: string;    
  supplierId?: number;
  supplierName?: string;
  costPrice: number;
  sellingPrice: number;
  quantityInStock: number;
  reorderLevel: number;
  stockStatus: string;
  createdAt: Date;
  updatedAt: Date | null;   
}

export interface CreateProduct {
  name: string;
  sku?: string;
  description?: string;
  categoryId: number;
  supplierId?: number;
  costPrice: number;
  sellingPrice: number;
  quantityInStock: number;
  reorderLevel: number;
}

export interface UpdateProduct {
  name: string;
  sku?: string;
  description?: string;
  categoryId: number;
  supplierId?: number;
  costPrice: number;
  sellingPrice: number;
  quantityInStock: number;
  reorderLevel: number;
}