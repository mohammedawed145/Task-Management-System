import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Task, TasksResponse, TaskResponse } from '../models/task.model';

@Injectable({
  providedIn: 'root'
})
export class TaskService {
  private apiUrl = 'https://task-management-system-seven-alpha.vercel.app/tasks';

  constructor(private http: HttpClient) {}

  getTasks(title?: string, status?: string): Observable<TasksResponse> {
    let params = new HttpParams();
    if (title && title.trim() !== '') {
      params = params.set('title', title.trim());
    }
    if (status && status !== 'all') {
      params = params.set('status', status);
    }
    return this.http.get<TasksResponse>(this.apiUrl, { params });
  }

  getTaskById(id: string): Observable<TaskResponse> {
    return this.http.get<TaskResponse>(`${this.apiUrl}/${id}`);
  }

  createTask(task: Partial<Task>): Observable<TaskResponse> {
    return this.http.post<TaskResponse>(this.apiUrl, task);
  }

  updateTask(id: string, task: Partial<Task>): Observable<TaskResponse> {
    return this.http.put<TaskResponse>(`${this.apiUrl}/${id}`, task);
  }

  deleteTask(id: string): Observable<{ success: boolean; msg: string }> {
    return this.http.delete<{ success: boolean; msg: string }>(`${this.apiUrl}/${id}`);
  }

  uploadAttachment(id: string, file: File): Observable<TaskResponse> {
    const formData = new FormData();
    formData.append('attachment', file);
    return this.http.post<TaskResponse>(`${this.apiUrl}/${id}/attachment`, formData);
  }
}
