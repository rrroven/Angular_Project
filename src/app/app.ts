import { Component, signal } from '@angular/core';
import { TestCustomer } from './test-customer/test-customer';
import { P1Console } from './p1-console/p1-console';
import { P2Dom } from './p2-dom/p2-dom';
import { P3Form } from './p3-form/p3-form';
import { P4Delete } from './p4-delete/p4-delete';

@Component({
  imports: [P1Console, TestCustomer, P2Dom, P3Form, P4Delete],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('customer-app');
}
