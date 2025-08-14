
import { Component, inject } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { LoginService } from '../../services/login/login';
import { Router } from '@angular/router';


@Component({
  selector: 'app-login',
  imports: [FormsModule, CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  // Inject the LoginService
  private loginService = inject(LoginService);
  private router = inject(Router);  
  username = '';
  email = '';

  onSubmit(form: NgForm) {
    if (form.valid) {
      console.log('Form is valid, sending request...');
      console.log('Sending data:', { username: this.username, email: this.email });
      
      this.loginService.login(this.username, this.email).subscribe({
        next: (user: any) => {
          console.log('Server Response:', user);
          
          if (user.Role === 'main-manager') {
            this.router.navigate(['/main-dashboard']);
          } else {
            this.router.navigate(['/sub-manager-dashboard']);
          }
        },
        error: (error: any) => {
          console.log('Server Error:', error);
        }
      });
    } else {
      console.log('Form is invalid');
    }
  }
}
