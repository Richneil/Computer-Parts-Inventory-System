import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';     // <-- This is for *ngIf
import { RouterModule } from '@angular/router';     // <-- THIS IS THE FIX (for routerLink)
import { ApiService } from '../../Services/api.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [
    CommonModule,  // <-- We need this
    RouterModule   // <-- AND THIS
  ],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent implements OnInit {
  alertCount = 0;

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.loadAlerts();
    // Refresh alerts every 30 seconds
    setInterval(() => this.loadAlerts(), 30000);
  }

  loadAlerts(): void {
    this.apiService.getStockAlerts().subscribe({
      next: (alerts) => {
        this.alertCount = alerts.length;
      },
      error: (err) => console.error('Error loading alerts:', err)
    });
  }
}