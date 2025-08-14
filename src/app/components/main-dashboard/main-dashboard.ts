import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MainDashboardService } from '../../services/main-dashboard/main-dashboard-service';
import { Order } from '../../services/main-dashboard/main-dashboard-service';



@Component({
  selector: 'app-main-dashboard',
  imports: [CommonModule],
  templateUrl: './main-dashboard.html',
  styleUrl: './main-dashboard.css'
})
export class MainDashboard implements OnInit {

  private mainDashboardService = inject(MainDashboardService);
  

  orders: Order[] = [];

  ngOnInit() {
    this.mainDashboardService.getOrders("yossi@builder.com").subscribe({
      next: (data) => {
        this.orders = data;
        console.log("Orders loaded:", this.orders);
      },
      error: (err) => {
        console.error("Failed to load orders", err);
      }
    });
}

}


