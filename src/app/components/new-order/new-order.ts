import { Component, OnInit, inject } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { SiteService } from '../../services/site-service/site-service';
import { Order } from '../../services/main-dashboard/main-dashboard-service';
import { NewOrderService } from '../../services/new-order/new-order-service';

@Component({
  selector: 'new-order',
  imports: [FormsModule, CommonModule],
  templateUrl: './new-order.html',
  styleUrl: './new-order.css'
})

export class NewOrder implements OnInit {
  private router = inject(Router);
  private siteService = inject(SiteService);
  private newOrderService = inject(NewOrderService);
  
  siteId: number = 0;
  material: string = '';
  quantity: number = 0;
  date: string = '';

  ngOnInit() {
    const today = new Date();
    this.date = today.toISOString().split('T')[0];
    
    const currentSite = this.siteService.getCurrentSite();
    if (currentSite?.Id) {
      this.siteId = currentSite.Id;
    }
  }

  onSubmit(form: NgForm) {
    if (form.valid) {
      console.log('Form is valid, creating order...');
      
      const newOrder: Order = {
        Id: 0,
        SiteId: this.siteId,
        Material: this.material,
        Quantity: this.quantity,
        Date: this.date
      };
      
      console.log('New Order:', newOrder);
      
      this.newOrderService.createOrder(newOrder).subscribe({
        next: (createdOrder) => {
          console.log('Order created successfully:', createdOrder);
          alert('Order created successfully!');
          this.router.navigate(['/sub-manager-dashboard', this.siteId]);
        },
        error: (error) => {
          console.error('Failed to create order:', error);
          alert('Failed to create order. Please try again.');
        }
      });
      
    } else {
      console.log('Form is invalid');
    }
  }
}
