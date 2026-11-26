import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { FleetService } from '../../services/fleet.service';
import { Shipment } from '../../models/fleet.model';

@Component({
  selector: 'app-shipment-assignment',
  template: `
    <div class="bg-white p-6 rounded-xl shadow-md border border-slate-100">
      <div class="flex justify-between items-center mb-4">
        <h2 class="text-xl font-bold text-slate-800">Dispatch Assignment</h2>
        <span class="text-xs bg-amber-50 text-amber-700 font-semibold px-2.5 py-1 rounded-full">
          Pending: {{ fleetService.getPendingShipments().length }}
        </span>
      </div>

      <form [formGroup]="assignForm" (ngSubmit)="onAssign()" class="space-y-4">
        <div>
          <label class="block text-sm font-medium text-slate-600 mb-1">Pending Shipment</label>
          <select formControlName="shipmentId"
            class="w-full px-3 py-2 border rounded-lg bg-white focus:ring-2 focus:ring-blue-500 outline-none text-sm">
            <option value="" disabled>Select a pending shipment</option>
            <option *ngFor="let shipment of fleetService.getPendingShipments()" [value]="shipment.id">
              {{ shipment.trackingNumber }} — {{ shipment.destination }} ({{ shipment.weightKg }} kg{{ shipment.isHazmat ? ', HAZMAT' : '' }})
            </option>
          </select>
        </div>

        <div>
          <label class="block text-sm font-medium text-slate-600 mb-1">Available Driver</label>
          <select formControlName="driverId"
            class="w-full px-3 py-2 border rounded-lg bg-white focus:ring-2 focus:ring-blue-500 outline-none text-sm">
            <option value="" disabled>Select an online driver</option>
            <option *ngFor="let driver of fleetService.getActiveDrivers()" [value]="driver.id">
              {{ driver.name }} ({{ driver.status }} · 🔋 {{ driver.batteryLevel }}%)
            </option>
          </select>
        </div>

        <div *ngIf="selectedShipment?.isHazmat"
          class="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700 font-medium">
          Hazmat shipment selected: confirm driver clearance and vehicle load rating before dispatch.
        </div>

        <button type="submit"
          [disabled]="assignForm.invalid || fleetService.getPendingShipments().length === 0 || fleetService.getActiveDrivers().length === 0"
          class="w-full py-2 bg-slate-900 text-white text-sm font-semibold rounded-lg hover:bg-blue-600 disabled:bg-slate-300 transition-colors">
          Assign & Dispatch
        </button>
      </form>
    </div>
  `
})
export class ShipmentAssignmentComponent {
  assignForm: FormGroup;

  constructor(private fb: FormBuilder, public fleetService: FleetService) {
    this.assignForm = this.fb.group({
      shipmentId: ['', Validators.required],
      driverId: ['', Validators.required]
    });
  }

  get selectedShipment(): Shipment | undefined {
    const id = this.assignForm.get('shipmentId')?.value;
    return this.fleetService.getPendingShipments().find((s: Shipment) => s.id === id);
  }

  onAssign(): void {
    if (this.assignForm.valid) {
      const { shipmentId, driverId } = this.assignForm.value;
      this.fleetService.assignDriverToShipment(shipmentId, driverId);
      this.assignForm.reset({ shipmentId: '', driverId: '' });
    }
  }
}