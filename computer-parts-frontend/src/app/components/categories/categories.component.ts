import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common'; // <-- Import CommonModule
import { FormsModule } from '@angular/forms'; // <-- Import FormsModule

// --- THIS IS THE FIX ---
// The path must have a capital 'S' on Services
import { ApiService } from '../../Services/api.service';

// this model will have a red line until we create it
import { Category } from '../../models/category.model';

@Component({
  selector: 'app-categories',
  standalone: true, // <-- needed for your new project
  imports: [
    CommonModule, // <-- needed for *ngIf, *ngFor
    FormsModule   // <-- needed for the modal form [(ngModel)]
  ],
  templateUrl: './categories.component.html',
  styleUrl: './categories.component.css' // <-- it's 'styleUrl' (singular)
})
export class CategoriesComponent implements OnInit {
  categories: Category[] = [];
  loading = true;
  showModal = false;
  isEditMode = false;
  
  currentCategory: Partial<Category> = {
    name: '',
    description: ''
  };

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.loadCategories();
  }

  loadCategories(): void {
    this.loading = true;
    this.apiService.getCategories().subscribe({
      next: (data) => {
        this.categories = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading categories:', err);
        this.loading = false;
      }
    });
  }

  openAddModal(): void {
    this.isEditMode = false;
    this.currentCategory = {
      name: '',
      description: ''
    };
    this.showModal = true;
  }

  openEditModal(category: Category): void {
    this.isEditMode = true;
    this.currentCategory = { ...category };
    this.showModal = true;
  }

  closeModal(): void {
    this.showModal = false;
  }

  saveCategory(): void {
    if (!this.currentCategory.name) {
      alert('Category name is required');
      return;
    }

    if (this.isEditMode && this.currentCategory.categoryId) {
      this.apiService.updateCategory(this.currentCategory.categoryId, this.currentCategory as Category).subscribe({
        next: () => {
          alert('Category updated successfully!');
          this.closeModal();
          this.loadCategories();
        },
        error: (err) => {
          console.error('Error updating category:', err);
          alert('Failed to update category');
        }
      });
    } else {
      this.apiService.createCategory(this.currentCategory).subscribe({
        next: () => {
          alert('Category created successfully!');
          this.closeModal();
          this.loadCategories();
        },
        error: (err) => {
          console.error('Error creating category:', err);
          alert('Failed to create category');
        }
      });
    }
  }

  deleteCategory(id: number, name: string): void {
    if (confirm(`Are you sure you want to delete category "${name}"?`)) {
      this.apiService.deleteCategory(id).subscribe({
        next: () => {
          alert('Category deleted successfully!');
          this.loadCategories();
        },
        error: (err) => {
          console.error('Error deleting category:', err);
          alert('Failed to delete category. It may have associated products.');
        }
      });
    }
  }
}