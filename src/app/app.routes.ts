import { Routes } from '@angular/router';
import { Dashboard } from './components/dashboard/dashboard';
import { User } from './components/user/user';
import { Staff } from './components/staff/staff';
import { Report } from './components/report/report';
import { Attendance } from './components/attendance/attendance';

export const routes: Routes = [
  {path: 'dashboard',component:Dashboard},
  {path:'user' ,component:User},
  {path:'staff' ,component:Staff},
  {path:'report' ,component:Report},
  {path:'attenance' ,component:Attendance}
];
