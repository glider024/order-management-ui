import { Injectable, signal, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { environment } from '../environment/environment';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private platformId = inject(PLATFORM_ID);
  private isBrowser = isPlatformBrowser(this.platformId);

  isLoggedIn = signal(false);
  username = signal('');

  constructor(private http: HttpClient) {
    if (this.isBrowser) {
      this.isLoggedIn.set(!!localStorage.getItem('token'));
      this.username.set(localStorage.getItem('username') || '');
    }
  }

  register(username: string, password: string): Observable<any> {
    return this.http.post(`${environment.apiBaseUrl}/auth/register`, { username, password });
  }

  login(username: string, password: string): Observable<any> {
    return this.http.post<any>(`${environment.apiBaseUrl}/auth/login`, { username, password })
      .pipe(
        tap(res => {
          if (this.isBrowser) {
            localStorage.setItem('token', res.token);
            localStorage.setItem('username', res.username);
          }
          this.isLoggedIn.set(true);
          this.username.set(res.username);
        })
      );
  }

  logout(): void {
    if (this.isBrowser) {
      localStorage.removeItem('token');
      localStorage.removeItem('username');
    }
    this.isLoggedIn.set(false);
    this.username.set('');
  }

  getToken(): string | null {
    return this.isBrowser ? localStorage.getItem('token') : null;
  }
}