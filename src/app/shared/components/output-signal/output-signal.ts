import { Component, output } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-output-signal',
  styleUrl: './output-signal.css',
  templateUrl: './output-signal.html',
})
export class OutputSignal {
  messageEvent = output<string>();

  sendMessage(message: string) {
    this.messageEvent.emit(message);
  }
}
