import { Injectable, inject } from '@angular/core';
import { KeycloakService } from 'keycloak-angular';
import { from, Observable, map, of } from 'rxjs';
import { User } from '../models/user.model';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class KeycloakAuthService implements AuthService {
  private keycloak = inject(KeycloakService);

  login(): void {
    this.keycloak.login();
  }

  logout(): void {
    this.keycloak.logout(window.location.origin);
  }

  getToken(): string | null {
    // Note: In real scenarios, use this.keycloak.getToken() Promise
    return 'keycloak-real-token-placeholder';
  }

  isAuthenticated(): boolean {
    return this.keycloak.isLoggedIn();
  }

  getUserInfo(): Observable<User | null> {
    return from(this.keycloak.loadUserProfile()).pipe(
      map(profile => ({
        id: profile.id || 'uknown',
        name: `${profile.firstName} ${profile.lastName}`,
        email: profile.email || '',
        roles: this.keycloak.getUserRoles()
      }))
    );
  }

  refreshToken(): Observable<boolean> {
    return from(this.keycloak.updateToken());
  }
}
