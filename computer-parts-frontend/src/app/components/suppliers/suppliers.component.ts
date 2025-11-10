import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common'; // <-- Import CommonModule
import { FormsModule } from '@angular/forms'; // <-- Import FormsModule


import { ApiService } from '../../Services/api.service';

import { Supplier } from '../../models/supplier.model';

@Component({
  selector: 'app-suppliers',
  standalone: true, // <-- needed for your new project
  imports: [
    CommonModule, // <-- needed for *ngIf, *ngFor
    FormsModule   // <-- needed for the modal form [(ngModel)]
  ],
  templateUrl: './suppliers.component.html',
  styleUrl: './suppliers.component.css' // <-- it's 'styleUrl' (singular)
})
export class SuppliersComponent implements OnInit {
  suppliers: Supplier[] = [];
  loading = true;
  showModal = false;
  isEditMode = false;
  
  currentSupplier: Partial<Supplier> = {
    name: '',
    contactPerson: '',
    phone: '',
    email: '',
    address: ''
  };

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.loadSuppliers();
  }

  loadSuppliers(): void {
    this.loading = true;
    this.apiService.getSuppliers().subscribe({
      next: (data) => {
        this.suppliers = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading suppliers:', err);
        this.loading = false;
      }
    });
  }

  openAddModal(): void {
    this.isEditMode = false;
    this.currentSupplier = {
      name: '',
      contactPerson: '',
      phone: '',
      email: '',
      address: ''
    };
    this.showModal = true;
  }

  openEditModal(supplier: Supplier): void {
    this.isEditMode = true;
    this.currentSupplier = { ...supplier };
    this.showModal = true;
  }

  closeModal(): void {
    this.showModal = false;
  }

  saveSupplier(): void {
    if (!this.currentSupplier.name) {
      alert('Supplier name is required');
      return;
    }

    if (this.isEditMode && this.currentSupplier.supplierId) {
      this.apiService.updateSupplier(this.currentSupplier.supplierId, this.currentSupplier as Supplier).subscribe({
        next: () => {
          alert('Supplier updated successfully!');
          this.closeModal();
          this.loadSuppliers();
        },
        error: (err) => {
          console.error('Error updating supplier:', err);
          alert('Failed to update supplier');
        }
      });
    } else {
      this.apiService.createSupplier(this.currentSupplier).subscribe({
        next: () => {
          alert('Supplier created successfully!');
          this.closeModal();
          this.loadSuppliers();
        },
        error: (err) => {
          console.error('Error creating supplier:', err);
          alert('Failed to create supplier');
        }
      });
    }
  }

  deleteSupplier(id: number, name: string): void {
    if (confirm(`Are you sure you want to delete supplier "${name}"?`)) {
      this.apiService.deleteSupplier(id).subscribe({
        next: () => {
          alert('Supplier deleted successfully!');
          this.loadSuppliers();
        },
        error: (err) => {
          console.error('Error deleting supplier:', err);
          alert('Failed to delete supplier');
        }
      });
    }
  }
}