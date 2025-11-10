// inside: src/app/app.routes.ts

import { Routes } from '@angular/router';

// Import all your new components
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { ProductsComponent } from './components/products/products.component';
import { ProductFormComponent } from './components/product-form/product-form.component';
import { CategoriesComponent } from './components/categories/categories.component';
import { SuppliersComponent } from './components/suppliers/suppliers.component';
import { SalesComponent } from './components/sales/sales.component';
import { StockAlertsComponent } from './components/stock-alerts/stock-alerts.component';

export const routes: Routes = [
  // Default route: go to dashboard
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  
 
  { path: 'dashboard', component: DashboardComponent },
  { path: 'products', component: ProductsComponent },
  { path: 'products/new', component: ProductFormComponent }, 
  { path: 'products/edit/:id', component: ProductFormComponent },
  { path: 'categories', component: CategoriesComponent },
  { path: 'suppliers', component: SuppliersComponent },
  { path: 'sales', component: SalesComponent },
  { path: 'stock-alerts', component: StockAlertsComponent },
  
  { path: '**', redirectTo: 'dashboard' } 
];