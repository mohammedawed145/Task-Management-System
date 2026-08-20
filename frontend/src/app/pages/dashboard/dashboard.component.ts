import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TaskService } from '../../services/task.service';
import { AuthService } from '../../services/auth.service';
import { Task } from '../../models/task.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="container animate-fade-in">
      <div class="dashboard-welcome">
        <div>
          <h2>Hello, {{ currentUser?.name || 'User' }} 👋</h2>
          <p>Here is an overview of your task progress today.</p>
        </div>
        <div class="quick-actions">
          <a routerLink="/tasks/new" class="btn btn-primary">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 8v8"/><path d="M8 12h8"/></svg>
            Create Task
          </a>
        </div>
      </div>

      <!-- Stats Grid -->
      <div class="stats-grid">
        <div class="stat-card glass-card">
          <div class="stat-icon total">
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
          </div>
          <div class="stat-details">
            <span class="stat-label">Total Tasks</span>
            <span class="stat-value">{{ tasks.length }}</span>
          </div>
        </div>

        <div class="stat-card glass-card">
          <div class="stat-icon pending">
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
          </div>
          <div class="stat-details">
            <span class="stat-label">Pending</span>
            <span class="stat-value">{{ countStatus('pending') }}</span>
          </div>
        </div>

        <div class="stat-card glass-card">
          <div class="stat-icon inprogress">
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67"/></svg>
          </div>
          <div class="stat-details">
            <span class="stat-label">In Progress</span>
            <span class="stat-value">{{ countStatus('in-progress') }}</span>
          </div>
        </div>

        <div class="stat-card glass-card">
          <div class="stat-icon completed">
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
          </div>
          <div class="stat-details">
            <span class="stat-label">Completed</span>
            <span class="stat-value">{{ countStatus('completed') }}</span>
          </div>
        </div>
      </div>

      <!-- Recent Tasks Preview -->
      <div class="recent-section glass-card">
        <div class="section-header">
          <h3>Recent Tasks</h3>
          <a routerLink="/tasks" class="btn btn-secondary btn-sm">View All Tasks</a>
        </div>

        <div *ngIf="loading" class="loading-state">
          <p>Loading your tasks...</p>
        </div>

        <div *ngIf="!loading && tasks.length === 0" class="empty-state">
          <div class="empty-icon">📝</div>
          <p class="empty-text">No tasks created yet</p>
          <a routerLink="/tasks/new" class="btn btn-primary btn-sm">Create your first task</a>
        </div>

        <div *ngIf="!loading && tasks.length > 0" class="task-grid">
          <div *ngFor="let task of tasks.slice(0, 4)" class="recent-task-card">
            <div class="task-card-header">
              <span [class]="'badge badge-' + task.status">{{ task.status }}</span>
              <span class="task-date" *ngIf="task.createdAt">{{ task.createdAt | date:'shortDate' }}</span>
            </div>
            <h4 class="task-title">{{ task.title }}</h4>
            <p class="task-desc" *ngIf="task.description">{{ task.description }}</p>
            <div class="task-card-footer">
              <a [routerLink]="['/tasks/edit', task._id || task.id]" class="btn btn-secondary btn-sm">Edit</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .dashboard-welcome {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 2rem;
    }
    .dashboard-welcome h2 {
      font-size: 2rem;
      margin-bottom: 0.25rem;
    }
    .dashboard-welcome p {
      color: var(--text-muted);
    }
    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 1.25rem;
      margin-bottom: 2rem;
    }
    .stat-card {
      display: flex;
      align-items: center;
      gap: 1.25rem;
      padding: 1.25rem;
    }
    .stat-icon {
      width: 48px;
      height: 48px;
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .stat-icon.total { background: rgba(99, 102, 241, 0.15); color: #818cf8; }
    .stat-icon.pending { background: rgba(245, 158, 11, 0.15); color: #fbbf24; }
    .stat-icon.inprogress { background: rgba(59, 130, 246, 0.15); color: #60a5fa; }
    .stat-icon.completed { background: rgba(16, 185, 129, 0.15); color: #34d399; }
    .stat-label {
      display: block;
      font-size: 0.85rem;
      color: var(--text-muted);
      font-weight: 500;
    }
    .stat-value {
      font-size: 1.75rem;
      font-weight: 700;
      font-family: 'Outfit', sans-serif;
    }
    .recent-section {
      padding: 1.75rem;
    }
    .section-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 1.5rem;
    }
    .task-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
      gap: 1.25rem;
    }
    .recent-task-card {
      background: rgba(15, 23, 42, 0.5);
      border: 1px solid var(--border-color);
      border-radius: var(--radius-md);
      padding: 1.25rem;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }
    .task-card-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 0.75rem;
    }
    .task-date {
      font-size: 0.75rem;
      color: var(--text-dim);
    }
    .task-title {
      font-size: 1.1rem;
      margin-bottom: 0.5rem;
    }
    .task-desc {
      font-size: 0.875rem;
      color: var(--text-muted);
      margin-bottom: 1rem;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }
    .loading-state, .empty-state {
      text-align: center;
      padding: 3rem 1rem;
      color: var(--text-muted);
    }
    .empty-icon {
      font-size: 3rem;
      margin-bottom: 0.5rem;
    }
    .empty-text {
      font-size: 1rem;
      margin-bottom: 1rem;
    }
  `]
})
export class DashboardComponent implements OnInit {
  tasks: Task[] = [];
  loading = true;

  constructor(private taskService: TaskService, public authService: AuthService) {}

  get currentUser() {
    return this.authService.currentUser();
  }

  ngOnInit(): void {
    this.fetchTasks();
  }

  fetchTasks(): void {
    this.loading = true;
    this.taskService.getTasks().subscribe({
      next: (res) => {
        this.tasks = res.tasks || [];
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }

  countStatus(status: string): number {
    return this.tasks.filter(t => t.status === status).length;
  }
}
