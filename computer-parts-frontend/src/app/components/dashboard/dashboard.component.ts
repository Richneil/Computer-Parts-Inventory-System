import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common'; // <-- needed for *ngIf/*ngFor

// --- THIS IS THE FIX ---
// The path must have a capital 'S' on Services
import { ApiService } from '../../Services/api.service';

// these other models will have red lines until you create them
import { Product } from '../../models/product.model';
import { SalesStats } from '../../models/sale.model';
import { StockAlert } from '../../models/stock-alert.model';

@Component({
  selector: 'app-dashboard',
  standalone: true, // <-- needed for your new project
  imports: [CommonModule], // <-- needed for your new project
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css' // <-- it's 'styleUrl' (singular)
})
export class DashboardComponent implements OnInit {
  stats: SalesStats = {
    totalSales: 0,
    totalRevenue: 0,
    todaySales: 0,
    todayRevenue: 0
  };
  
  totalProducts = 0;
  lowStockCount = 0;
  outOfStockCount = 0;
  
  recentAlerts: StockAlert[] = [];
  lowStockProducts: Product[] = [];
  
  loading = true;

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.loadDashboardData();
    // Auto-refresh every minute
    setInterval(() => this.loadDashboardData(), 60000);
  }

  loadDashboardData(): void {
    this.loading = true;

    // Load sales stats
    this.apiService.getSalesStats().subscribe({
      next: (data) => {
        this.stats = data;
      },
      error: (err) => console.error('Error loading sales stats:', err)
    });

    // Load products summary
    this.apiService.getProducts().subscribe({
      next: (products) => {
        this.totalProducts = products.length;
        this.lowStockCount = products.filter(p => p.stockStatus === 'Low Stock').length;
        this.outOfStockCount = products.filter(p => p.stockStatus === 'Out of Stock').length;
      },
      error: (err) => console.error('Error loading products:', err)
    });

    // Load stock alerts
    this.apiService.getStockAlerts().subscribe({
      next: (alerts) => {
        this.recentAlerts = alerts.slice(0, 5);
      },
      error: (err) => console.error('Error loading alerts:', err)
    });

    // Load low stock products
    this.apiService.getLowStockProducts().subscribe({
      next: (products) => {
        this.lowStockProducts = products.slice(0, 5);
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading low stock products:', err);
        this.loading = false;
      }
    });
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
}