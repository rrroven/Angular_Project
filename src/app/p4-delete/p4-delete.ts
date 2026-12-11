import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Customer } from '../models/customer';
import { CustomerService } from '../services/customer';

@Component({
  selector: 'app-p4-delete',
  imports: [FormsModule],
  templateUrl: './p4-delete.html',
  styleUrl: './p4-delete.css',
})
export class P4Delete {
  private customerService = inject(CustomerService);
  customers = this.customerService.customers;

  newCustomer: Customer = this.createEmptyCustomer();

  addCustomer(): void {
    this.customerService.addCustomer({ ...this.newCustomer });
    this.newCustomer = this.createEmptyCustomer();
  }

  // Delegates deletion to the shared CustomerService
  deleteCustomer(indexToRemove: number): void {
    this.customerService.deleteCustomer(indexToRemove);
    console.log(
      'Customer deleted at index ' +
        indexToRemove +
        '! Total array length is now: ' +
        this.customers().length
    );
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