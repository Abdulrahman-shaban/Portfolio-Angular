import { Routes } from '@angular/router';
import { HomePageComponent } from './pages/home/home';
import { Dashboard } from './pages/dashboard/dashboard';

export const routes: Routes = [
  { path: '', component: HomePageComponent },
  { path: 'dashboard', component: Dashboard },
  { path: '**', redirectTo: '' }
];
