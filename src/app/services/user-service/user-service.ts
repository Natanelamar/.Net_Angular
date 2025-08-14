import { Injectable } from '@angular/core';

export interface User {
    Username: string;
    Email: string;
    Role: string;
}

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private currentUser: User | null = null;

  setCurrentUser(user: User) {
    this.currentUser = user;
  }

  getCurrentUser() {
    return this.currentUser;
  }
}
