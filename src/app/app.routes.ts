import { Routes } from '@angular/router';
import { UserPage } from './pages/user-page/user-page';
import { LicensePage } from './pages/license-page/license-page';
import { ZonePage } from './pages/zone-page/zone-page';
import { ForecastPage } from './pages/forecast-page/forecast-page';
import { SeaReportPage } from './pages/sea-report-page/sea-report-page';
import { SpotPage } from './pages/spot-page/spot-page';
import { MeetupPage } from './pages/meetup-page/meetup-page';
import { AdPage } from './pages/ad-page/ad-page';
import { TidePage } from './pages/tide-page/tide-page';
import { LoginPage } from './pages/login-page/login-page';
import { authGuard } from './guards/auth.guard';
import { DashboardPage } from './pages/dashboard-page/dashboard-page';
import { NotFoundPage } from './pages/not-found-page/not-found-page';

export const routes: Routes = [
    {path: 'login', component: LoginPage},
    {path: 'users', canActivate: [authGuard], component: UserPage},
    {path: 'licenses', canActivate: [authGuard], component: LicensePage},
    {path: 'zones', canActivate: [authGuard], component: ZonePage},
    {path: 'forecasts', canActivate: [authGuard], component: ForecastPage},
    {path: 'tides', canActivate: [authGuard], component: TidePage},
    {path: 'sea-reports', canActivate: [authGuard], component: SeaReportPage},
    {path: 'spots', canActivate: [authGuard], component: SpotPage},
    {path: 'meetups', canActivate: [authGuard], component: MeetupPage},
    {path: 'ads', canActivate: [authGuard], component: AdPage},
    {path: '', pathMatch: 'full', canActivate: [authGuard], component: DashboardPage},
    {path: '**', component: NotFoundPage},
];
