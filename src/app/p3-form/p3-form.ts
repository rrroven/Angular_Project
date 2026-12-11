import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Customer } from '../models/customer';
import { CustomerService } from '../services/customer';

@Component({
  selector: 'app-p3-form',
  // Teaching Moment: FormsModule unlocks [(ngModel)] two-way data binding!
  imports: [FormsModule],
  templateUrl: './p3-form.html',
  styleUrl: './p3-form.css',
})
export class P3Form {
  private customerService = inject(CustomerService);
  customers = this.customerService.customers;

  // Strictly-typed form state object (replaces 10 document.getElementById calls)
  newCustomer: Customer = this.createEmptyCustomer();

  addCustomer(): void {
    // Push a copy of the form state into the shared CustomerService Signal
    this.customerService.addCustomer({ ...this.newCustomer });

    // Reset all form inputs in one line
    this.newCustomer = this.createEmptyCustomer();
  }

  private createEmptyCustomer(): Customer {
    return {
      customerId: '',
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      address: '',
      city: '',
      state: '',
      zipCode: '',
      status: 'Active',
    };
  }
}