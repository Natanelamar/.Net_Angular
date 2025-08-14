import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Sites {
    Id: number;
    Name: string;
    ManagerEmail: string;
}

@Injectable({
  providedIn: 'root'
})
export class SubManager {
  private http: HttpClient = inject(HttpClient);  
  private apiurl: string = "http://localhost:5000/"

  getSites(email: string): Observable<Sites[]> {
    return this.http.get<Sites[]>(`${this.apiurl}sites?email=${email}`);
  }
}
