import { Routes } from '@angular/router';

import { LoginComponent } from './login/login.component';

import { AdminDashboardComponent } from './admin-dashboard/admin-dashboard.component';

import { FinanceDashboardComponent } from './finance-dashboard/finance-dashboard.component';

import { OrgrepDashboardComponent } from './orgrep-dashboard/orgrep-dashboard.component';

import { UserDashboardComponent } from './user-dashboard/user-dashboard.component';

export const routes: Routes = [

  {
    path: '',
    component: LoginComponent
  },

  {
    path: 'admin-dashboard',
    component: AdminDashboardComponent
  },

  {
    path: 'finance-dashboard',
    component: FinanceDashboardComponent
  },

  {
    path: 'orgrep-dashboard',
    component: OrgrepDashboardComponent
  },

  {
    path: 'user-dashboard',
    component: UserDashboardComponent
  }

];