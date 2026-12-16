import { Component, Output, EventEmitter } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-output-event',
  styleUrl: './output-event.css',
  templateUrl: './output-event.html',
})
export class OutputEvent {
  @Output() messageEvent = new EventEmitter<string>();

sendMessage() {
  this.messageEvent.emit('Hello from OutputEvent component!');
}
}
