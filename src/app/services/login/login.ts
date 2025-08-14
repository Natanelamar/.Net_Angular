import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class LoginService {

  private http: HttpClient = inject(HttpClient);

  private apiurl: string = "http://localhost:5000/"

  login(username: string, email: string){
    return this.http.post(this.apiurl + "login", {username, email});
  }

}

