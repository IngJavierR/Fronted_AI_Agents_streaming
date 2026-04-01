import { Routes } from '@angular/router';
import { RequirementsComponent } from './features/requirements/requirements.component';
import { authGuard } from './core/auth/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'requirements', pathMatch: 'full' },
  { path: 'requirements', component: RequirementsComponent, canActivate: [authGuard] },
  { path: '**', redirectTo: 'requirements' }
];
