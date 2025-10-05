import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { User } from '../../shared/models/auth.models';
import { DashboardStats } from '../../shared/models/dashboard.models';

@Injectable({
  providedIn: 'root',
})
export class AdminService {
  private readonly API_URL = 'http://localhost:8080/api';

  constructor(private http: HttpClient) {}

  /**
   * Get all users
   */
  getAllUsers(): Observable<User[]> {
    return this.http.get<User[]>(`${this.API_URL}/admin/users`);
  }

  /**
   * Get user by ID
   */
  getUserById(id: number): Observable<User> {
    return this.http.get<User>(`${this.API_URL}/admin/users/${id}`);
  }

  /**
   * Create new user
   */
  createUser(userData: any): Observable<User> {
    return this.http.post<User>(`${this.API_URL}/admin/users`, userData);
  }

  /**
   * Update user
   */
  updateUser(id: number, userData: any): Observable<User> {
    return this.http.put<User>(`${this.API_URL}/admin/users/${id}`, userData);
  }

  /**
   * Delete user
   */
  deleteUser(id: number): Observable<void> {
    return this.http.delete<void>(`${this.API_URL}/admin/users/${id}`);
  }

  /**
   * Get dashboard statistics
   */
  getDashboardStats(): Observable<DashboardStats> {
    return this.http.get<DashboardStats>(`${this.API_URL}/admin/dashboard/stats`);
  }
}
