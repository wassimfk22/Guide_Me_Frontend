// src/app/app.routes.ts
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './auth/login/login';
import { RegisterComponent } from './auth/register/register';
import { HomeComponent } from './tourist/home/home';
import { GuidesListComponent } from './tourist/guides-list/guides-list';
import { GuideProfileComponent } from './tourist/guide-profile/guide-profile';
import { NotificationsComponent } from './tourist/notifications/notifications';
import { NgModule } from '@angular/core';
import { MyReservationsComponent } from './tourist/my-reservations/my-reservations';
import { GuideDashboardComponent } from './guides/guide-dashboard-component/guide-dashboard-component';
import { EditProfileComponent } from './guides/guide-dashboard-component/edit-profile-component/edit-profile-component';


export const routes: Routes = [
  // Redirection par défaut
  { path: '', redirectTo: '/auth/login', pathMatch: 'full' },
  
  // Auth
  // COMPOSANTS SÉPARÉS
  { path: 'auth/login', component: LoginComponent },
  { path: 'auth/register', component: RegisterComponent },
  
  // Tourist
  { path: 'tourist/home', component: HomeComponent },
  { path: 'tourist/guides/:paysId', component: GuidesListComponent },
  { path: 'tourist/guide/:id', component: GuideProfileComponent },
  { path: 'tourist/my-reservations', component: MyReservationsComponent },
  { path: 'tourist/notifications', component: NotificationsComponent },
  // Guide
  { path: 'guide/dashboard', component: GuideDashboardComponent },
  { path: 'guide/edit-profile', component: EditProfileComponent },
  

  
  // Wildcard
  { path: '**', redirectTo: '/auth/login' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }