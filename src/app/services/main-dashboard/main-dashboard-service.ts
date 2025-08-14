import { Injectable ,inject} from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';


export interface Order {
  Id: number;
  SiteId: number;
  Material: string;
  Quantity: number;
  Date: string;
}

@Injectable({
  providedIn: 'root'
})
export class MainDashboardService {

  private http: HttpClient = inject(HttpClient);

  private apiurl: string = "http://localhost:5000/"

  getOrders(email: string): Observable<Order[]> {
    return this.http.get<Order[]>(`${this.apiurl}orders?email=${email}`);
  }

}