import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { TaskService } from '../../services/task.service';
import { Task } from '../../models/task.model';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="container animate-fade-in">
      <div class="page-header">
        <div>
          <h2>Task Management</h2>
          <p>Search, filter, and organize all your assigned tasks.</p>
        </div>
        <a routerLink="/tasks/new" class="btn btn-primary">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 8v8"/><path d="M8 12h8"/></svg>
          Add New Task
        </a>
      </div>

      <!-- Filters & Search Bar -->
      <div class="filters-card glass-card">
        <div class="filters-grid">
          <div class="search-box">
            <svg class="search-icon" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            <input
              type="text"
              class="form-control search-input"
              placeholder="Search tasks by title..."
              [(ngModel)]="searchTitle"
              (input)="onSearchChange()"
            />
          </div>

          <div class="filter-select">
            <select class="form-control" [(ngModel)]="selectedStatus" (change)="onSearchChange()">
              <option value="all">All Statuses</option>
              <option value="pending">Pending</option>
              <option value="in-progress">In Progress</option>
              <option value="completed">Completed</option>
            </select>
          </div>
        </div>
      </div>

      <!-- Feedback Alert -->
      <div *ngIf="successMessage" class="alert alert-success">
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>
        {{ successMessage }}
      </div>

      <!-- Tasks List -->
      <div *ngIf="loading" class="loading-state glass-card">
        <p>Fetching tasks...</p>
      </div>

      <div *ngIf="!loading && tasks.length === 0" class="empty-state glass-card">
        <div class="empty-icon">🔍</div>
        <h3>No Tasks Found</h3>
        <p>No tasks matched your title search or status filter.</p>
        <button class="btn btn-secondary btn-sm" (click)="resetFilters()">Reset Filters</button>
      </div>

      <div *ngIf="!loading && tasks.length > 0" class="tasks-grid">
        <div *ngFor="let task of tasks" class="task-card glass-card">
          <div class="task-top">
            <span [class]="'badge badge-' + task.status">{{ task.status }}</span>
            <span class="task-time" *ngIf="task.createdAt">{{ task.createdAt | date:'mediumDate' }}</span>
          </div>

          <h3 class="task-title">{{ task.title }}</h3>
          <p class="task-description">{{ task.description || 'No description provided.' }}</p>

          <div *ngIf="task.attachment?.filename" class="task-attachment">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"/></svg>
            <a [href]="getAttachmentUrl(task.attachment?.filename)" target="_blank" class="attachment-link">
              {{ task.attachment?.originalName || 'View Attachment' }}
            </a>
          </div>

          <div class="task-actions">
            <a [routerLink]="['/tasks/edit', task._id || task.id]" class="btn btn-secondary btn-sm">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
              Edit
            </a>
            <button (click)="onDelete(task._id || task.id)" class="btn btn-danger btn-sm">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .page-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 1.75rem;
    }
    .page-header h2 { font-size: 2rem; }
    .page-header p { color: var(--text-muted); }

    .filters-card {
      padding: 1.25rem;
      margin-bottom: 2rem;
    }
    .filters-grid {
      display: grid;
      grid-template-columns: 2fr 1fr;
      gap: 1.25rem;
    }
    .search-box {
      position: relative;
    }
    .search-icon {
      position: absolute;
      left: 1rem;
      top: 50%;
      transform: translateY(-50%);
      color: var(--text-dim);
    }
    .search-input {
      padding-left: 2.75rem;
    }

    .tasks-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
      gap: 1.5rem;
    }
    .task-card {
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      min-height: 220px;
    }
    .task-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 1rem;
    }
    .task-time {
      font-size: 0.8rem;
      color: var(--text-dim);
    }
    .task-title {
      font-size: 1.2rem;
      margin-bottom: 0.5rem;
      color: var(--text-main);
    }
    .task-description {
      font-size: 0.9rem;
      color: var(--text-muted);
      margin-bottom: 1.25rem;
      line-height: 1.5;
    }
    .task-attachment {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.4rem 0.75rem;
      background: rgba(99, 102, 241, 0.1);
      border: 1px solid rgba(99, 102, 241, 0.2);
      border-radius: var(--radius-sm);
      margin-bottom: 1.25rem;
      font-size: 0.85rem;
    }
    .attachment-link {
      color: #818cf8;
      word-break: break-all;
    }
    .task-actions {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      padding-top: 1rem;
      border-top: 1px solid var(--border-color);
    }
    .loading-state, .empty-state {
      text-align: center;
      padding: 4rem 1.5rem;
    }
    .empty-icon { font-size: 3.5rem; margin-bottom: 0.75rem; }
    .empty-state h3 { font-size: 1.4rem; margin-bottom: 0.5rem; }
    .empty-state p { color: var(--text-muted); margin-bottom: 1.25rem; }

    @media (max-width: 768px) {
      .filters-grid { grid-template-columns: 1fr; }
      .page-header { flex-direction: column; align-items: flex-start; gap: 1rem; }
    }
  `]
})
export class TaskListComponent implements OnInit {
  tasks: Task[] = [];
  searchTitle = '';
  selectedStatus = 'all';
  loading = true;
  successMessage = '';

  constructor(private taskService: TaskService) {}

  ngOnInit(): void {
    this.loadTasks();
  }

  loadTasks(): void {
    this.loading = true;
    this.taskService.getTasks(this.searchTitle, this.selectedStatus).subscribe({
      next: (res) => {
        this.tasks = res.tasks || [];
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }

  onSearchChange(): void {
    this.loadTasks();
  }

  resetFilters(): void {
    this.searchTitle = '';
    this.selectedStatus = 'all';
    this.loadTasks();
  }

  onDelete(id?: string): void {
    if (!id) return;
    if (confirm('Are you sure you want to delete this task?')) {
      this.taskService.deleteTask(id).subscribe({
        next: () => {
          this.successMessage = 'Task deleted successfully.';
          this.loadTasks();
          setTimeout(() => this.successMessage = '', 3000);
        }
      });
    }
  }

  getAttachmentUrl(filename?: string): string {
    if (!filename) return '#';
    return `http://localhost:3000/uploads/${filename}`;
  }
}
