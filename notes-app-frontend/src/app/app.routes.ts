import { Routes } from '@angular/router';

import { Register } from './components/register/register';
import { Login } from './components/login/login';
import { Notes } from './components/notes/notes';
import { AdminDashboard } from './components/admin-dashboard/admin-dashboard';

import { authGuard } from './guards/auth-guard';

export const routes: Routes = [

  {
    path: "register",
    component: Register
  },

  {
    path: "login",
    component: Login
  },

  {
    path: "notes",
    component: Notes,
    canActivate: [authGuard]
  },

  {
    path: "admin",
    component: AdminDashboard,
    canActivate: [authGuard]
  },

  {
    path: "",
    redirectTo: "login",
    pathMatch: "full"
  },

  {
    path: "**",
    redirectTo: "login"
  }

];
