import { Routes } from '@angular/router';
import { Login } from './components/login/login';
import { MainDashboard } from './components/main-dashboard/main-dashboard';
import { SubDashboard } from './components/sub-dashboard/sub-dashboard';
import { SiteDashboard } from './components/site-dashboard/site-dashboard';
import { NewOrder } from './components/new-order/new-order';

export const routes: Routes = [
    {path: '', component: Login},
    { path: 'main-dashboard', component: MainDashboard },
    { path: 'sub-manager-dashboard', component: SubDashboard },
    { path: 'sub-manager-dashboard/:siteId', component: SiteDashboard },
    { path: 'new-order', component: NewOrder },
];
