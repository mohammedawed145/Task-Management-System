import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="auth-wrapper animate-fade-in">
      <div class="auth-card glass-card">
        <div class="auth-header">
          <div class="logo-box">
            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="19" y1="8" x2="19" y2="14"/><line x1="22" y1="11" x2="16" y2="11"/>
            </svg>
          </div>
          <h2>Create an Account</h2>
          <p>Sign up to start organizing your tasks</p>
        </div>

        <div *ngIf="errorMessage" class="alert alert-danger">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
          {{ errorMessage }}
        </div>

        <form (ngSubmit)="onRegister()" #regForm="ngForm">
          <div class="form-group">
            <label class="form-label" for="name">Full Name</label>
            <input
              type="text"
              id="name"
              name="name"
              class="form-control"
              [(ngModel)]="name"
              required
              minlength="3"
              placeholder="Mohammed Ahmed"
            />
          </div>

          <div class="form-group">
            <label class="form-label" for="email">Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              class="form-control"
              [(ngModel)]="email"
              required
              email
              placeholder="mohammed@example.com"
            />
          </div>

          <div class="form-group">
            <label class="form-label" for="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              class="form-control"
              [(ngModel)]="password"
              required
              minlength="6"
              placeholder="At least 6 characters"
            />
          </div>

          <div class="form-group">
            <label class="form-label" for="age">Age (Optional)</label>
            <input
              type="number"
              id="age"
              name="age"
              class="form-control"
              [(ngModel)]="age"
              min="1"
              placeholder="e.g. 25"
            />
          </div>

          <button type="submit" class="btn btn-primary btn-block" [disabled]="!regForm.form.valid || loading">
            <span *ngIf="!loading">Register Now</span>
            <span *ngIf="loading">Creating account...</span>
          </button>
        </form>

        <div class="auth-footer">
          <p>Already have an account? <a routerLink="/login">Login here</a></p>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .auth-wrapper {
      min-height: 85vh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 2rem 1rem;
    }
    .auth-card {
      width: 100%;
      max-width: 460px;
    }
    .auth-header {
      text-align: center;
      margin-bottom: 1.75rem;
    }
    .logo-box {
      width: 52px;
      height: 52px;
      border-radius: 14px;
      background: var(--accent-gradient);
      color: #fff;
      display: flex;
      align-items: center;
      justify-content: center;
      margin: 0 auto 1rem;
      box-shadow: var(--shadow-glow);
    }
    .auth-header h2 {
      font-size: 1.75rem;
      margin-bottom: 0.35rem;
    }
    .auth-header p {
      color: var(--text-muted);
      font-size: 0.92rem;
    }
    .btn-block {
      width: 100%;
      margin-top: 1.5rem;
      padding: 0.85rem;
    }
    .auth-footer {
      text-align: center;
      margin-top: 1.75rem;
      padding-top: 1.25rem;
      border-top: 1px solid var(--border-color);
      font-size: 0.9rem;
      color: var(--text-muted);
    }
  `]
})
export class RegisterComponent {
  name = '';
  email = '';
  password = '';
  age?: number;
  loading = false;
  errorMessage = '';

  constructor(private authService: AuthService, private router: Router) {}

  onRegister(): void {
    if (!this.name || !this.email || !this.password) return;

    this.loading = true;
    this.errorMessage = '';

    const payload = {
      name: this.name,
      email: this.email,
      password: this.password,
      age: this.age ? Number(this.age) : undefined
    };

    this.authService.register(payload).subscribe({
      next: (res) => {
        this.loading = false;
        this.router.navigate(['/dashboard']);
      },
      error: (err) => {
        this.loading = false;
        this.errorMessage = err.status === 0
          ? 'Cannot connect to the server. Please try again later.'
          : err.error?.msg || 'Registration failed. Please check your details.';
      }
    });
  }
}
