import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MainDashboardService } from '../../services/main-dashboard/main-dashboard-service';
import { Order } from '../../services/main-dashboard/main-dashboard-service';
import { UserService } from '../../services/user-service/user-service'; 


@Component({
  selector: 'app-main-dashboard',
  imports: [CommonModule],
  templateUrl: './main-dashboard.html',
  styleUrl: './main-dashboard.css'
})
export class MainDashboard implements OnInit {

  private mainDashboardService = inject(MainDashboardService);
  private userService = inject(UserService);

  orders: Order[] = [];

  ngOnInit() {
    const currentUser = this.userService.getCurrentUser();
    if (currentUser?.Email) {
      this.mainDashboardService.getOrders(currentUser.Email).subscribe({
        next: (data) => {
          this.orders = data;
          console.log("Orders loaded:", this.orders);
        },
        error: (err) => {
          console.error("Failed to load orders", err);
        }
      });
    } else {
      console.error("No user logged in or user has no email");
    }
  }
}


