import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, tap } from 'rxjs/operators';
import { Observable, throwError } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private baseUrl = 'http://localhost:8089/declitech/api/auth';

  constructor(private http: HttpClient, private router: Router) {}

  loginWithEmail(data: { email: string; password: string }) {
    return this.http.post<{ token: string; refreshToken?: string; role?: string }>(
      `${this.baseUrl}/login-email`,
      data
    ).pipe(
      tap(response => {
        this.storeToken(response.token, response.refreshToken, response.role);
      }),
      catchError(err => {
        console.error('Erreur de login:', err);
        return throwError(() => err);
      })
    );
  }

  private storeToken(token: string, refreshToken?: string, role?: string) {
    if (token) localStorage.setItem('token', token);
    if (refreshToken) localStorage.setItem('refreshToken', refreshToken);
    if (role) localStorage.setItem('role', role);
  }

  logout() {
    localStorage.clear();
    this.router.navigate(['/sign-in']);
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('token');
  }

  getUserRole(): string | null {
    const token = localStorage.getItem('token');
    if (!token) return localStorage.getItem('role');

    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      return payload.role || localStorage.getItem('role') || null;
    } catch {
      return localStorage.getItem('role');
    }
  }
}
