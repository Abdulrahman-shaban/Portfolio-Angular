import { Routes } from '@angular/router';
import { HomePageComponent } from './pages/home/home';
import { Dashboard } from './pages/dashboard/dashboard';
import { AboutDashboardComponent } from './dashboard/about-dashboard/about-dashboard';
import { ServicesDashboardComponent } from './dashboard/services-dashboard/services-dashboard';
import { ProjectsDashboardComponent } from './dashboard/projects-dashboard/projects-dashboard';
export const routes: Routes = [
  { path: '', component: HomePageComponent },

  {
    path: 'dashboard',
    component: Dashboard,
    children: [
      { path: '', redirectTo: 'about', pathMatch: 'full' },
      { path: 'about', component: AboutDashboardComponent },
      { path: 'services', component: ServicesDashboardComponent },
      { path: 'projects', component: ProjectsDashboardComponent },
    ],
  },  { path: '**', redirectTo: '' }
];
