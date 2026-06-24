import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  username: string = '';
  password: string = '';

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  login(form: NgForm) {

    if (form.invalid) {
      alert('Please enter username and password');
      return;
    }

if (this.password !== '1234'){
        alert('Invalid username or password');
      return;
    }

    const data = {
      username: this.username,
      password: this.password
    };

    this.authService.login(data).subscribe({
      next: (res: any) => {

  localStorage.setItem('token', res);

  if (this.username === 'admin') {

    localStorage.setItem('role', 'ADMIN');

    this.router.navigate(['/admin-dashboard']);

  } else if (this.username === 'finance') {

    localStorage.setItem('role', 'FINANCE');

    this.router.navigate(['/finance-dashboard']);

  } else if (this.username === 'orgrep') {

    localStorage.setItem('role', 'ORG_REP');

    this.router.navigate(['/orgrep-dashboard']);

  } else {

    localStorage.setItem('role', 'USER');

    this.router.navigate(['/user-dashboard']);
  }

  alert('Login success');
},
      
      error: (err) => {
        console.error(err);
        alert('Login failed');
      }
    });
  }
}