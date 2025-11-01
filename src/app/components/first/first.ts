import { AsyncPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Domain } from '../../services/domain';
import { transportToken } from '../../services/transport';
import { WsTransport } from '../../services/ws-transport';

@Component({
  selector: 'app-first',
  imports: [AsyncPipe],
  templateUrl: './first.html',
  styleUrl: './first.scss',
  providers: [
    {
      provide: transportToken,
      useClass: WsTransport,
    },
    Domain,
  ],
})
export class First {
  private readonly domain = inject(Domain);

  messages$ = this.domain.messages$;

  sendMessage(): void {
    this.domain.send('Hello from First');
  }
}
