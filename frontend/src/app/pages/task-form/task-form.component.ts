import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { TaskService } from '../../services/task.service';
import { Task } from '../../models/task.model';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="container animate-fade-in">
      <div class="form-wrapper">
        <div class="glass-card">
          <div class="card-header">
            <h2>{{ isEditMode ? 'Edit Task' : 'Create New Task' }}</h2>
            <p>{{ isEditMode ? 'Update details of your existing task.' : 'Fill in the information below to add a task.' }}</p>
          </div>

          <div *ngIf="errorMessage" class="alert alert-danger">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
            {{ errorMessage }}
          </div>

          <form (ngSubmit)="onSubmit()" #taskForm="ngForm">
            <div class="form-group">
              <label class="form-label" for="title">Task Title</label>
              <input
                type="text"
                id="title"
                name="title"
                class="form-control"
                [(ngModel)]="task.title"
                required
                minlength="3"
                maxlength="100"
                placeholder="e.g. Complete quarterly report"
              />
            </div>

            <div class="form-group">
              <label class="form-label" for="description">Description (Optional)</label>
              <textarea
                id="description"
                name="description"
                rows="4"
                class="form-control"
                [(ngModel)]="task.description"
                maxlength="500"
                placeholder="Enter detailed instructions or context..."
              ></textarea>
            </div>

            <div class="form-group">
              <label class="form-label" for="status">Task Status</label>
              <select id="status" name="status" class="form-control" [(ngModel)]="task.status" required>
                <option value="pending">Pending</option>
                <option value="in-progress">In Progress</option>
                <option value="completed">Completed</option>
              </select>
            </div>

            <div class="form-group">
              <label class="form-label">Attachment File (Optional)</label>
              <div class="file-upload-box">
                <input
                  type="file"
                  id="attachment"
                  class="file-input"
                  (change)="onFileSelected($event)"
                />
                <label for="attachment" class="file-label">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
                  <span>{{ selectedFile ? selectedFile.name : 'Choose a file (PDF, Image, Doc)' }}</span>
                </label>
              </div>
              <span class="file-hint" *ngIf="task.attachment?.originalName">
                Current attachment: {{ task.attachment?.originalName }}
              </span>
            </div>

            <div class="form-actions">
              <a routerLink="/tasks" class="btn btn-secondary">Cancel</a>
              <button type="submit" class="btn btn-primary" [disabled]="!taskForm.form.valid || submitting">
                <span *ngIf="!submitting">{{ isEditMode ? 'Update Task' : 'Save Task' }}</span>
                <span *ngIf="submitting">Saving...</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .form-wrapper {
      max-width: 620px;
      margin: 0 auto;
    }
    .card-header {
      margin-bottom: 2rem;
    }
    .card-header h2 { font-size: 1.8rem; margin-bottom: 0.35rem; }
    .card-header p { color: var(--text-muted); }
    .file-upload-box {
      position: relative;
    }
    .file-input {
      display: none;
    }
    .file-label {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.75rem;
      padding: 1.25rem;
      border: 2px dashed var(--border-color);
      border-radius: var(--radius-md);
      background: rgba(15, 23, 42, 0.4);
      color: var(--text-muted);
      cursor: pointer;
      transition: all 0.2s ease;
    }
    .file-label:hover {
      border-color: var(--primary);
      color: var(--text-main);
      background: rgba(99, 102, 241, 0.05);
    }
    .file-hint {
      display: block;
      margin-top: 0.5rem;
      font-size: 0.85rem;
      color: var(--primary);
    }
    .form-actions {
      display: flex;
      align-items: center;
      justify-content: flex-end;
      gap: 1rem;
      margin-top: 2rem;
      padding-top: 1.5rem;
      border-top: 1px solid var(--border-color);
    }
  `]
})
export class TaskFormComponent implements OnInit {
  isEditMode = false;
  taskId: string | null = null;
  task: Partial<Task> = {
    title: '',
    description: '',
    status: 'pending'
  };
  selectedFile: File | null = null;
  submitting = false;
  errorMessage = '';

  constructor(
    private taskService: TaskService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.taskId = this.route.snapshot.paramMap.get('id');
    if (this.taskId) {
      this.isEditMode = true;
      this.loadTask(this.taskId);
    }
  }

  loadTask(id: string): void {
    this.taskService.getTasks().subscribe({
      next: (res) => {
        const found = res.tasks.find(t => (t._id === id || t.id === id));
        if (found) {
          this.task = { ...found };
        } else {
          this.errorMessage = 'Task not found.';
        }
      }
    });
  }

  onFileSelected(event: any): void {
    const file = event.target.files[0];
    if (file) {
      this.selectedFile = file;
    }
  }

  onSubmit(): void {
    if (!this.task.title) return;

    this.submitting = true;
    this.errorMessage = '';

    if (this.isEditMode && this.taskId) {
      this.taskService.updateTask(this.taskId, this.task).subscribe({
        next: (res) => {
          if (this.selectedFile) {
            this.uploadFile(this.taskId!);
          } else {
            this.submitting = false;
            this.router.navigate(['/tasks']);
          }
        },
        error: (err) => {
          this.submitting = false;
          this.errorMessage = err.error?.msg || 'Failed to update task.';
        }
      });
    } else {
      this.taskService.createTask(this.task).subscribe({
        next: (res) => {
          const newTaskId = res.task._id || res.task.id;
          if (this.selectedFile && newTaskId) {
            this.uploadFile(newTaskId);
          } else {
            this.submitting = false;
            this.router.navigate(['/tasks']);
          }
        },
        error: (err) => {
          this.submitting = false;
          this.errorMessage = err.error?.msg || 'Failed to create task.';
        }
      });
    }
  }

  private uploadFile(taskId: string): void {
    if (!this.selectedFile) return;
    this.taskService.uploadAttachment(taskId, this.selectedFile).subscribe({
      next: () => {
        this.submitting = false;
        this.router.navigate(['/tasks']);
      },
      error: () => {
        // Even if file fails, redirect to tasks
        this.submitting = false;
        this.router.navigate(['/tasks']);
      }
    });
  }
}
