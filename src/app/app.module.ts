import {MatTableModule} from '@angular/material/table';
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { MemberComponent } from './member/member.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { HttpClientModule} from '@angular/common/http'
import {MatIconModule} from '@angular/material/icon';
import { MemberFormComponent } from './member-form/member-form.component';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatInputModule} from '@angular/material/input';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ConfirmComponent } from './confirm/confirm.component';
import {MatDialogModule} from '@angular/material/dialog';
import {TemplateComponent} from './template/template.component';
import { MatPaginatorModule} from '@angular/material/paginator';
import { MatSortModule } from '@angular/material/sort';

import {MatSidenavModule} from '@angular/material/sidenav';
import {MatToolbarModule} from '@angular/material/toolbar';
import {MatListModule} from '@angular/material/list';
import {MatMenuModule} from '@angular/material/menu';
import { EventComponent } from './event/event.component';
import { EventCreateComponent } from './event-create/event-create.component';

// range date
import {MatDatepickerModule} from '@angular/material/datepicker';
import {MatNativeDateModule} from '@angular/material/core';

// firebase
import {AngularFireModule} from '@angular/fire/compat';
import {AngularFireAuthModule} from '@angular/fire/compat/auth';
import { firebaseConfig } from './environment';
import { LoginComponent } from './login/login.component';
import { DashboardComponent } from './dashboard/dashboard.component';

// dashboard
import {MatCardModule} from '@angular/material/card';
import { NgChartsModule } from 'ng2-charts';
import { ListMemberComponent } from './list-member/list-member.component';

@NgModule({
  declarations: [
    AppComponent,
    MemberComponent,
    MemberFormComponent,
    ConfirmComponent,
    TemplateComponent,
    EventComponent,
    EventCreateComponent,
    LoginComponent,
    DashboardComponent,
    ListMemberComponent
  ],
  imports: [
    // template
    MatSidenavModule,
    MatToolbarModule,
    MatListModule,
    MatMenuModule,
    HttpClientModule,
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    MatTableModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    // formulaire
    FormsModule,
    ReactiveFormsModule,
    // confirm
    MatDialogModule,
    // event
    MatSortModule,
    MatPaginatorModule,
    // range date
    MatDatepickerModule,
    MatNativeDateModule,
    // firebase
    AngularFireModule.initializeApp (firebaseConfig),
    AngularFireAuthModule,
    // dashboard
    MatCardModule,
    NgChartsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
