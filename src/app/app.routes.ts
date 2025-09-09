import { Routes } from '@angular/router';
import { AgendaComponent } from './agenda/agenda.component';
import { LoginFormComponent } from './login-form/login-form.component';
import { BookingComponent } from './booking/booking.component';
import { LandingComponent } from './landing/landing.component';
import { authGuard } from './auth.guard';

export const routes: Routes = [
    {path:'landing',component:LandingComponent},
    {path:'agenda', component: AgendaComponent, canActivate:[authGuard]},
    {path:'login', component:LoginFormComponent},
    {path:'book', component: BookingComponent, canActivate:[authGuard]},
    { path: '', redirectTo: 'landing', pathMatch: 'full' }
];