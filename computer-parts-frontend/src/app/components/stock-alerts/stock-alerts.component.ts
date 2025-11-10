import { Component, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router'; // <-- Import RouterModule
import { CommonModule } from '@angular/common'; // <-- Import CommonModule



import { ApiService } from '../../Services/api.service';

// this model will have a red line until we create it
import { StockAlert } from '../../models/stock-alert.model';

@Component({
  selector: 'app-stock-alerts',
  standalone: true, 
  imports: [
    CommonModule, // <-- needed for *ngIf, *ngFor
    RouterModule  // <-- needed for routing
  ],
  templateUrl: './stock-alerts.component.html',
  styleUrl: './stock-alerts.component.css' // <-- it's 'styleUrl' (singular)
})
export class StockAlertsComponent implements OnInit {
  alerts: StockAlert[] = [];
  loading = true;

  constructor(
    private apiService: ApiService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadAlerts();
    // Auto-refresh every 30 seconds
    setInterval(() => this.loadAlerts(), 30000);
  }

  loadAlerts(): void {
    this.loading = true;
    this.apiService.getStockAlerts().subscribe({
      next: (data) => {
        this.alerts = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading alerts:', err);
        this.loading = false;
      }
    });
  }

  getAlertClass(status: string): string {
    switch (status) {
      case 'Out of Stock':
        return 'alert-danger';
      case 'Low Stock':
        return 'alert-warning';
      default:
        return 'alert-info';
    }
  }

  getIconClass(status: string): string {
    switch (status) {
      case 'Out of Stock':
        return 'fa-times-circle text-danger';
      case 'Low Stock':
        return 'fa-exclamation-triangle text-warning';
      default:
        return 'fa-info-circle text-info';
    }
  }

  viewProduct(productId: number): void {
    this.router.navigate(['/products/edit', productId]);
  }

  refreshAlerts(): void {
    this.loadAlerts();
  }
}