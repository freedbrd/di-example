import { Component, inject } from '@angular/core';
import { Domain } from '../../services/domain';
import { CommonModule } from '@angular/common';
import { transportToken } from '../../services/transport';
import { SseTransport } from '../../services/sse-transport';

@Component({
  selector: 'app-second',
  imports: [CommonModule],
  templateUrl: './second.html',
  styleUrl: './second.scss',
  providers: [
    {
      provide: transportToken,
      useClass: SseTransport,
    },
    Domain,
  ],
})
export class Second {
  private readonly domain = inject(Domain);

  messages$ = this.domain.messages$;

  sendMessage(): void {
    this.domain.send('Hello from Second');
  }
}
