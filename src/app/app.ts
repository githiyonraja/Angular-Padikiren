import { Component, inject, Input, signal } from '@angular/core';
import { SideBar } from './shared/components/side-bar/side-bar';
import { FormsModule } from '@angular/forms';
import { Heading } from './shared/components/heading/heading/heading';
import { User } from './shared/models/user.model';
import { LoginCredentials } from './shared/models/loginCredentials.model';
import { Counter } from './shared/components/counter/counter';
import { OutputEvent } from './shared/components/output-event/output-event';
import { OutputSignal } from './shared/components/output-signal/output-signal';
import { PaymentStatus, Status } from './shared/models/status.model';
import { NgClass } from '@angular/common';

  
@Component({
  imports: [SideBar, FormsModule, Heading, Counter, OutputEvent, OutputSignal, NgClass],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('app');

  readonly count = signal(0);

  // status: Status = {
  //   success: 'Succeeded!',
  //   failed: 'Failed!',
  //   inProgress: 'In Progress'
  // };

  readonly paymentStatus = signal<PaymentStatus>('inProgress');

  payNow(){
    this.paymentStatus.set('failed');
  }

  increment() {
    this.count.update((n) => n + 1);
  }

  decrement(){
    this.count.update((n) => n - 1);
  }

  heading = 'My App Heading';
  user:User={
    id: 0, 
    name: "", 
    role: "user"
  };

  OnLogin(credentials: LoginCredentials) {
    this.user.name = credentials.username;
  }

  OnLogout() {
    console.log('Logout event received in App component');
    this.user.name = "";
  }

  parentMessage: string = '';

  receiveMessage(message: string) {
    this.parentMessage = message;
    console.log('Message received from child component:', message);
  }

  messageFromOutputSignal: string = '';

  receiveMessageFromOutputSignal(message: string) {
    this.messageFromOutputSignal = message;
    console.log('Message received from OutputSignal component:', message);
  }

}
