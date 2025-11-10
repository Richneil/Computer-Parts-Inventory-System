export interface Sale {
  saleId: number;
  productId: number;
  productName: string;
  quantity: number;
  unitPrice: number;
  totalAmount: number;
  customerName?: string;
  saleDate: Date;
  notes?: string;
}

export interface CreateSale {
  productId: number;
  quantity: number;
  customerName?: string;
  notes?: string;
}

export interface SalesStats {
  totalSales: number;
  totalRevenue: number;
  todaySales: number;
  todayRevenue: number;
}