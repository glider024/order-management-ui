import { Component, signal } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../auth.service';
import { InputText } from 'primeng/inputtext';
import { FloatLabel } from 'primeng/floatlabel';
import { Password } from 'primeng/password';
import { Button } from 'primeng/button';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-register',
  imports: [InputText, FloatLabel, Password, Button, RouterModule,FormsModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {
  username = signal('');
  password = signal('');
  message = signal('');
  isError = signal(false);

  constructor(private authService: AuthService, private router: Router) {}

  onSubmit(): void {
    this.authService.register(this.username(), this.password()).subscribe({
      next: () => {
        this.message.set('Registration successful! Redirecting...');
        this.isError.set(false);
        setTimeout(() => this.router.navigate(['/login']), 1500);
      },
      error: (err) => {
        this.message.set(err.error?.message || 'Registration failed');
        this.isError.set(true);
      }
    });
  }
}