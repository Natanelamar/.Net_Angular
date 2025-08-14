import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SiteOrdersService } from '../../services/site-orders/site-orders'; 
import { Order } from '../../services/main-dashboard/main-dashboard-service';
import { SiteService } from '../../services/site-service/site-service';     
import { Router } from '@angular/router';
@Component({
  selector: 'app-site-dashboard',
  imports: [CommonModule],
  templateUrl: './site-dashboard.html',
  styleUrl: './site-dashboard.css'
})


export class SiteDashboard implements OnInit {
  private siteOrdersService = inject(SiteOrdersService);
  private siteService = inject(SiteService);  
  private router = inject(Router);
  orders: Order[] = [];
  ngOnInit(): void {
    const currentSite = this.siteService.getCurrentSite();
    if (currentSite?.Id) {
      this.siteOrdersService.getOrders(currentSite.Id).subscribe({
      next: (data) => {
        this.orders = data;
        console.log("Orders loaded:", this.orders);
      },
      error: (err) => {
        console.error("Failed to load orders", err);
      }
    }); 
  } else {
    console.error("No site ID available to load orders");     
  }
    
}

onNewOrder() {
  //new router to new order
  this.router.navigate(['/new-order']);
}
}