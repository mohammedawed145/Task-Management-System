import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { User } from '../models/user.model';

export interface ProfileResponse {
  success: boolean;
  msg?: string;
  user: User;
}

@Injectable({
  providedIn: 'root'
})
export class ProfileService {
  private apiUrl = 'https://task-management-system-seven-alpha.vercel.app/profile';

  constructor(private http: HttpClient) {}

  getProfile(): Observable<ProfileResponse> {
    return this.http.get<ProfileResponse>(this.apiUrl);
  }

  updateProfile(data: { name?: string; email?: string; age?: number }): Observable<ProfileResponse> {
    return this.http.put<ProfileResponse>(this.apiUrl, data);
  }
}
