import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router'; // <-- Import RouterModule
import { CommonModule } from '@angular/common'; // <-- Import CommonModule
import { FormsModule } from '@angular/forms'; // <-- Import FormsModule

// --- THIS IS THE FIX ---
// The path must have a capital 'S' on Services
import { ApiService } from '../../Services/api.service';

// these models will have red lines until we create them
import { CreateProduct, UpdateProduct, Product } from '../../models/product.model';
import { Category } from '../../models/category.model';
import { Supplier } from '../../models/supplier.model';

@Component({
  selector: 'app-product-form',
  standalone: true, // <-- needed for your new project
  imports: [
    CommonModule, // <-- needed for *ngIf
    FormsModule,  // <-- needed for the form
    RouterModule  // <-- needed for routing
  ],
  templateUrl: './product-form.component.html',
  styleUrl: './product-form.component.css' // <-- it's 'styleUrl' (singular)
})
export class ProductFormComponent implements OnInit {
  isEditMode = false;
  productId: number | null = null;
  
  product: UpdateProduct = {
    name: '',
    sku: '',
    description: '',
    categoryId: 0,
    supplierId: undefined,
    costPrice: 0,
    sellingPrice: 0,
    quantityInStock: 0,
    reorderLevel: 0
  };

  categories: Category[] = [];
  suppliers: Supplier[] = [];
  loading = true;
  submitting = false;

  constructor(
    private apiService: ApiService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadFormData();
    
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditMode = true;
      this.productId = +id;
      this.loadProduct(this.productId);
    } else {
      this.loading = false;
    }
  }

  loadFormData(): void {
    this.apiService.getCategories().subscribe({
      next: (data) => {
        this.categories = data;
      },
      error: (err) => console.error('Error loading categories:', err)
    });

    this.apiService.getSuppliers().subscribe({
      next: (data) => {
        this.suppliers = data;
      },
      error: (err) => console.error('Error loading suppliers:', err)
    });
  }

  loadProduct(id: number): void {
    this.apiService.getProduct(id).subscribe({
      next: (data) => {
        this.product = {
          name: data.name,
          sku: data.sku,
          description: data.description,
          categoryId: data.categoryId,
          supplierId: data.supplierId,
          costPrice: data.costPrice,
          sellingPrice: data.sellingPrice,
          quantityInStock: data.quantityInStock,
          reorderLevel: data.reorderLevel
        };
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading product:', err);
        alert('Failed to load product');
        this.router.navigate(['/products']);
      }
    });
  }

  onSubmit(): void {
    if (!this.validateForm()) {
      return;
    }

    this.submitting = true;

    if (this.isEditMode && this.productId) {
      this.apiService.updateProduct(this.productId, this.product).subscribe({
        next: () => {
          alert('Product updated successfully!');
          this.router.navigate(['/products']);
        },
        error: (err) => {
          console.error('Error updating product:', err);
          alert('Failed to update product');
          this.submitting = false;
        }
      });
    } else {
      const createProduct: CreateProduct = { ...this.product };
      this.apiService.createProduct(createProduct).subscribe({
        next: () => {
          alert('Product created successfully!');
          this.router.navigate(['/products']);
        },
        error: (err) => {
          console.error('Error creating product:', err);
          alert('Failed to create product');
          this.submitting = false;
        }
      });
    }
  }

  validateForm(): boolean {
    if (!this.product.name) {
      alert('Product name is required');
      return false;
    }
    if (this.product.categoryId === 0) {
      alert('Please select a category');
      return false;
    }
    if (this.product.costPrice < 0) {
      alert('Cost price cannot be negative');
      return false;
    }
    if (this.product.sellingPrice < 0) {
      alert('Selling price cannot be negative');
      return false;
    }
    if (this.product.quantityInStock < 0) {
      alert('Stock quantity cannot be negative');
      return false;
    }
    if (this.product.reorderLevel < 0) {
      alert('Reorder level cannot be negative');
      return false;
    }
    return true;
  }

  cancel(): void {
    this.router.navigate(['/products']);
  }

  calculateProfit(): number {
    return this.product.sellingPrice - this.product.costPrice;
  }

  calculateProfitMargin(): number {
    if (this.product.sellingPrice === 0) return 0;
    return ((this.product.sellingPrice - this.product.costPrice) / this.product.sellingPrice) * 100;
  }
}