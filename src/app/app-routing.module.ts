import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MemberComponent } from './member/member.component';
import { MemberFormComponent } from './member-form/member-form.component';
import { EventComponent } from './event/event.component';
import { EventCreateComponent } from './event-create/event-create.component';
import { LoginComponent } from './login/login.component';
import { AuthGuard } from 'src/Services/auth.guard';
import { DashboardComponent } from './dashboard/dashboard.component';
import { AppComponent } from './app.component';

// faire la correspondance entre le path et le comp
const routes: Routes = [
  {
    path:'member',  // si vide => home
    pathMatch:'full', // matching complet entre le path et le routeLink
    component:MemberComponent,
    canActivate: [AuthGuard]
  },
  {
    path:'create',  // si create => affiche formulaire de create
    pathMatch:'full', // matching complet entre le path et le routeLink sensiblee à la casse (CREATE ne mathce pas)
    component:MemberFormComponent
  },
  {
    path: 'edit/:id',
    pathMatch: 'full',
    component:MemberFormComponent
  },
  {
    path: 'events',
    pathMatch: 'full',
    component:EventComponent
  },
  {
    path: 'createEvent',
    pathMatch: 'full',
    component:EventCreateComponent
  },
  {
    path:'',
    pathMatch: 'full',
    redirectTo: 'login'
  },
  {
    path:'login',
    pathMatch: 'full',
    component:LoginComponent
  },
  {
    path:'dashboard',
    pathMatch: 'full',
    component:DashboardComponent
  },
  {
    path:'**',  // sinon ** default
    component:MemberComponent
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
