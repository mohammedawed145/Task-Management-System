import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProfileService } from '../../services/profile.service';
import { AuthService } from '../../services/auth.service';
import { User } from '../../models/user.model';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="container animate-fade-in">
      <div class="profile-wrapper">
        <div class="glass-card">
          <div class="profile-header">
            <div class="avatar-large">{{ name.charAt(0).toUpperCase() }}</div>
            <div>
              <h2>User Profile</h2>
              <p>Manage your account personal details</p>
            </div>
          </div>

          <div *ngIf="successMessage" class="alert alert-success">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>
            {{ successMessage }}
          </div>

          <div *ngIf="errorMessage" class="alert alert-danger">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
            {{ errorMessage }}
          </div>

          <form (ngSubmit)="onUpdateProfile()" #profileForm="ngForm">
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
                maxlength="50"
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
              />
            </div>

            <div class="form-group">
              <label class="form-label" for="age">Age</label>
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

            <div class="form-actions">
              <button type="submit" class="btn btn-primary" [disabled]="!profileForm.form.valid || loading">
                <span *ngIf="!loading">Update Profile</span>
                <span *ngIf="loading">Saving changes...</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .profile-wrapper {
      max-width: 580px;
      margin: 0 auto;
    }
    .profile-header {
      display: flex;
      align-items: center;
      gap: 1.5rem;
      margin-bottom: 2rem;
      padding-bottom: 1.5rem;
      border-bottom: 1px solid var(--border-color);
    }
    .avatar-large {
      width: 64px;
      height: 64px;
      border-radius: 50%;
      background: var(--accent-gradient);
      color: #fff;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.8rem;
      font-weight: 700;
      box-shadow: var(--shadow-glow);
    }
    .profile-header h2 { font-size: 1.8rem; margin-bottom: 0.25rem; }
    .profile-header p { color: var(--text-muted); }
    .form-actions {
      display: flex;
      justify-content: flex-end;
      margin-top: 2rem;
      padding-top: 1.25rem;
      border-top: 1px solid var(--border-color);
    }
  `]
})
export class ProfileComponent implements OnInit {
  name = '';
  email = '';
  age?: number;
  loading = false;
  successMessage = '';
  errorMessage = '';

  constructor(private profileService: ProfileService, private authService: AuthService) {}

  ngOnInit(): void {
    this.fetchProfile();
  }

  fetchProfile(): void {
    this.profileService.getProfile().subscribe({
      next: (res) => {
        if (res.user) {
          this.name = res.user.name;
          this.email = res.user.email;
          this.age = res.user.age;
        }
      },
      error: (err) => {
        this.errorMessage = 'Failed to load profile details.';
      }
    });
  }

  onUpdateProfile(): void {
    if (!this.name || !this.email) return;

    this.loading = true;
    this.successMessage = '';
    this.errorMessage = '';

    const payload = {
      name: this.name,
      email: this.email,
      age: this.age ? Number(this.age) : undefined
    };

    this.profileService.updateProfile(payload).subscribe({
      next: (res) => {
        this.loading = false;
        this.successMessage = 'Profile updated successfully!';
        if (res.user) {
          this.authService.updateCurrentUser(res.user);
        }
        setTimeout(() => this.successMessage = '', 4000);
      },
      error: (err) => {
        this.loading = false;
        this.errorMessage = err.error?.msg || 'Failed to update profile.';
      }
    });
  }
}
