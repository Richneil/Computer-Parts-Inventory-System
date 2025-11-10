import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Category } from '../models/category.model';
import { Supplier } from '../models/supplier.model';
import { Product, CreateProduct, UpdateProduct } from '../models/product.model';
import { Sale, CreateSale, SalesStats } from '../models/sale.model';
import { StockAlert } from '../models/stock-alert.model';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
 
  private apiUrl = 'https://localhost:7076/api';

  constructor(private http: HttpClient) { }


  // Categories
  getCategories(): Observable<Category[]> {
    return this.http.get<Category[]>(`${this.apiUrl}/Categories`);
  }
  getCategory(id: number): Observable<Category> {
    return this.http.get<Category>(`${this.apiUrl}/Categories/${id}`);
  }
  createCategory(category: Partial<Category>): Observable<Category> {
    return this.http.post<Category>(`${this.apiUrl}/Categories`, category);
  }
  updateCategory(id: number, category: Category): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/Categories/${id}`, category);
  }
  deleteCategory(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/Categories/${id}`);
  }

  // Suppliers
  getSuppliers(): Observable<Supplier[]> {
    return this.http.get<Supplier[]>(`${this.apiUrl}/Suppliers`);
  }
  getSupplier(id: number): Observable<Supplier> {
    return this.http.get<Supplier>(`${this.apiUrl}/Suppliers/${id}`);
  }
  createSupplier(supplier: Partial<Supplier>): Observable<Supplier> {
    return this.http.post<Supplier>(`${this.apiUrl}/Suppliers`, supplier);
  }
  updateSupplier(id: number, supplier: Supplier): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/Suppliers/${id}`, supplier);
  }
  deleteSupplier(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/Suppliers/${id}`);
  }

  // Products
  getProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(`${this.apiUrl}/Products`);
  }
  getProduct(id: number): Observable<Product> {
    return this.http.get<Product>(`${this.apiUrl}/Products/${id}`);
  }
  getLowStockProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(`${this.apiUrl}/Products/low-stock`);
  }
  getStockAlerts(): Observable<StockAlert[]> {
    return this.http.get<StockAlert[]>(`${this.apiUrl}/Products/stock-alerts`);
  }
  createProduct(product: CreateProduct): Observable<Product> {
    return this.http.post<Product>(`${this.apiUrl}/Products`, product);
  }
  updateProduct(id: number, product: UpdateProduct): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/Products/${id}`, product);
  }
  updateStock(id: number, quantity: number): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/Products/${id}/stock`, quantity);
  }
  deleteProduct(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/Products/${id}`);
  }

  // Sales
  getSales(): Observable<Sale[]> {
    return this.http.get<Sale[]>(`${this.apiUrl}/Sales`);
  }
  getSale(id: number): Observable<Sale> {
    return this.http.get<Sale>(`${this.apiUrl}/Sales/${id}`);
  }
  createSale(sale: CreateSale): Observable<Sale> {
    return this.http.post<Sale>(`${this.apiUrl}/Sales`, sale);
  }
  getSalesStats(): Observable<SalesStats> {
    return this.http.get<SalesStats>(`${this.apiUrl}/Sales/stats`);
  }
  deleteSale(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/Sales/${id}`);
  }
}