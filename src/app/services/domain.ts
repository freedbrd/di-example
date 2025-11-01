import { inject, Injectable } from '@angular/core';
import { transportToken } from './transport';

/**
 * Domain service.
 * It is a service that contains the business logic for the application.
 * It uses the transport layer to send and receive messages. 
 * This service should not care about the transport layer implementation.
 * It just uses the transport layer to set the message payload and receive the response.
 */
@Injectable()
export class Domain {
  private readonly transport = inject(transportToken);

  messages$ = this.transport.messages$;

  send(msg: string): void {
    this.transport.send(msg);
  }

  // Other business logic...
}
