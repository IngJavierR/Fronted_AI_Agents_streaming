import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { User } from '../models/user.model';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class MockAuthService implements AuthService {
  private mockUser: User = {
    id: 'mock-123',
    name: 'John Dev',
    email: 'john.dev@polux.ai',
    roles: ['ADMIN', 'SRE'],
    avatarUrl: 'https://github.com/shadcn.png'
  };

  login(): void {
    console.log('Mock Login Triggered');
  }

  logout(): void {
    console.log('Mock Logout Triggered');
  }

  getToken(): string | null {
    return 'mock-jwt-token-abcd-1234';
  }

  isAuthenticated(): boolean {
    return true; // Always authenticated for dev
  }

  getUserInfo(): Observable<User | null> {
    return of(this.mockUser);
  }

  refreshToken(): Observable<boolean> {
    return of(true);
  }
}
