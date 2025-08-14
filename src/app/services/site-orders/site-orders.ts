import { Injectable ,inject} from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Order } from '../main-dashboard/main-dashboard-service';

@Injectable({
  providedIn: 'root'
})
export class SiteOrdersService {

  private http: HttpClient = inject(HttpClient);

  private apiurl: string = "http://localhost:5000/"

  getOrders(siteId: number): Observable<Order[]> {
    return this.http.get<Order[]>(`${this.apiurl}orders/site-order?siteId=${siteId}`);
  }

}