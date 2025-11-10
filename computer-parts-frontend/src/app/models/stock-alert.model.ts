export interface StockAlert {
  productId: number;
  productName: string;
  currentStock: number;
  sku: string | null;
  reorderLevel: number;
  status: string;
  alertMessage: string;
}