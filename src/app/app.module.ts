import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

import { AppComponent } from './app.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { ShipmentWizardComponent } from './components/shipment-wizard/shipment-wizard.component';
import { ShipmentListComponent } from './components/shipment-list/shipment-list.component';
import { DriverManagementComponent } from './components/driver-management/driver-management.component';
import { ShipmentAssignmentComponent } from './components/shipment-assignment/shipment-assignment.component';

@NgModule({
  declarations: [
    AppComponent,
    DashboardComponent,
    ShipmentWizardComponent,
    ShipmentListComponent,
    DriverManagementComponent,
    ShipmentAssignmentComponent
  ],
  imports: [
    BrowserModule,
    ReactiveFormsModule,
    RouterModule.forRoot([])
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }