import { InjectionToken } from '@angular/core';
import { Observable } from 'rxjs';
import { User } from '../models/user.model';

export interface AuthService {
  login(): void;
  logout(): void;
  getToken(): string | null;
  isAuthenticated(): boolean;
  getUserInfo(): Observable<User | null>;
  refreshToken(): Observable<boolean>;
}

export const AUTH_SERVICE = new InjectionToken<AuthService>('AUTH_SERVICE');
