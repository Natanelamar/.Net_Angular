import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Order } from '../main-dashboard/main-dashboard-service';

@Injectable({
  providedIn: 'root'
})
export class NewOrderService {

  private http: HttpClient = inject(HttpClient);
  private apiurl: string = "http://localhost:5000/"

  createOrder(order: Order): Observable<Order> {
    return this.http.post<Order>(`${this.apiurl}orders/site-order/new-order`, order);
  }
}
