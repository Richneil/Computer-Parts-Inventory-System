import { Component, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router'; // <-- Import RouterModule
import { CommonModule } from '@angular/common'; // <-- Import CommonModule
import { FormsModule } from '@angular/forms'; // <-- Import FormsModule for [(ngModel)]

// --- THIS IS THE FIX ---
// The path must have a capital 'S' on Services
import { ApiService } from '../../Services/api.service'; 

// this model will have a red line until we create it
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-products',
  standalone: true, // <-- needed for your new project
  imports: [
    CommonModule, // <-- needed for *ngIf, *ngFor
    FormsModule,  // <-- needed for filtering/search forms
    RouterModule  // <-- needed for routing
  ],
  templateUrl: './products.component.html',
  styleUrl: './products.component.css' // <-- it's 'styleUrl' (singular)
})
export class ProductsComponent implements OnInit {
  products: Product[] = [];
  filteredProducts: Product[] = [];
  searchTerm = '';
  selectedCategory = '';
  selectedStatus = '';
  loading = true;

  constructor(
    private apiService: ApiService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.loading = true;
    this.apiService.getProducts().subscribe({
      next: (data) => {
        this.products = data;
        this.filteredProducts = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading products:', err);
        this.loading = false;
      }
    });
  }

  filterProducts(): void {
    this.filteredProducts = this.products.filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
                            (product.sku?.toLowerCase().includes(this.searchTerm.toLowerCase()) ?? false);
      const matchesCategory = !this.selectedCategory || product.categoryName === this.selectedCategory;
      const matchesStatus = !this.selectedStatus || product.stockStatus === this.selectedStatus;
      
      return matchesSearch && matchesCategory && matchesStatus;
    });
  }

  getUniqueCategories(): string[] {
    return [...new Set(this.products.map(p => p.categoryName).filter(c => c))].sort() as string[];
  }

  getStockBadgeClass(status: string): string {
    switch (status) {
      case 'In Stock':
        return 'bg-success';
      case 'Low Stock':
        return 'bg-warning';
      case 'Out of Stock':
        return 'bg-danger';
      default:
        return 'bg-secondary';
    }
  }

  editProduct(id: number): void {
    this.router.navigate(['/products/edit', id]);
  }

  deleteProduct(id: number, name: string): void {
    if (confirm(`Are you sure you want to delete "${name}"?`)) {
      this.apiService.deleteProduct(id).subscribe({
        next: () => {
          alert('Product deleted successfully!');
          this.loadProducts();
        },
        error: (err) => {
          console.error('Error deleting product:', err);
          alert('Failed to delete product.');
        }
      });
    }
  }

  addProduct(): void {
    this.router.navigate(['/products/new']);
  }
}