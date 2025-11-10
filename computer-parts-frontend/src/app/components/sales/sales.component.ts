import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common'; 
import { FormsModule } from '@angular/forms'; 
import { ApiService } from '../../Services/api.service';
import { Sale, CreateSale } from '../../models/sale.model';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-sales',
  standalone: true, 
  imports: [
    CommonModule, 
    FormsModule   
  ],
  templateUrl: './sales.component.html',
  styleUrl: './sales.component.css' 
})
export class SalesComponent implements OnInit {
  sales: Sale[] = [];
  products: Product[] = [];
  loading = true;
  showModal = false;
  
  newSale: CreateSale = {
    productId: 0,
    quantity: 1,
    customerName: '',
    notes: ''
  };

  selectedProduct: Product | null = null;

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.loadSales();
    this.loadProducts();
  }

  loadSales(): void {
    this.loading = true;
    this.apiService.getSales().subscribe({
      next: (data) => {
        this.sales = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading sales:', err);
        this.loading = false;
      }
    });
  }

  loadProducts(): void {
    // load products that are actually in stock
    this.apiService.getProducts().subscribe({
      next: (data) => {
        this.products = data.filter(p => p.quantityInStock > 0);
      },
      error: (err) => console.error('Error loading products:', err)
    });
  }

  openAddModal(): void {
    // This reloads the product list and gets fresh stock numbers
    this.loadProducts(); 

    this.newSale = {
      productId: 0,
      quantity: 1,
      customerName: '',
      notes: ''
    };
    this.selectedProduct = null;
    this.showModal = true;
  }

  closeModal(): void {
    this.showModal = false;
  }

  onProductSelect(): void {
    this.selectedProduct = this.products.find(p => p.productId === this.newSale.productId) || null;
  }

  calculateTotal(): number {
    if (!this.selectedProduct) return 0;
    return this.selectedProduct.sellingPrice * this.newSale.quantity;
  }

  saveSale(): void {
    if (this.newSale.productId === 0) {
      alert('Please select a product');
      return;
    }

    if (this.newSale.quantity <= 0) {
      alert('Quantity must be greater than 0');
      return;
    }

    if (this.selectedProduct && this.newSale.quantity > this.selectedProduct.quantityInStock) {
      alert('Insufficient stock! Available: ' + this.selectedProduct.quantityInStock);
      return;
    }

    this.apiService.createSale(this.newSale).subscribe({
      next: () => {
        alert('Sale recorded successfully!');
        this.closeModal();
        this.loadSales(); // Reload the sales list
      },
      error: (err) => {
        console.error('Error creating sale:', err);
        
        let errorMessage = 'Failed to record sale.';
        if (err.error && typeof err.error === 'string') {
          errorMessage = err.error;
        } else if (err.message) {
          errorMessage = err.message;
        }
        
        alert(errorMessage);
      }
    });
  }

 
  deleteSale(id: number, productName: string): void {
    if (confirm(`Delete sale for "${productName}"? This will restore the stock.`)) {
      this.apiService.deleteSale(id).subscribe({
        next: () => {
          alert('Sale deleted and stock restored!');
          this.loadSales();
          this.loadProducts(); 
        },
        error: (err) => {
          console.error('Error deleting sale:', err);
          alert('Failed to delete sale');
        }
      });
    }
  }
}