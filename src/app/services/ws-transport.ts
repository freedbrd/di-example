import { Injectable } from '@angular/core';
import { Transport } from './transport';
import { Subject } from 'rxjs';

/**
 * Implementation of WebSocket transport layer.
 * It implements the abstract class Transport and provides a concrete implementation of the abstract methods and properties.
 * It should push the server response to the messages$ subject
 */
@Injectable({
  providedIn: 'root',
})
export class WsTransport extends Transport {
  messages$ = new Subject<string>();

  send(msg: string): void {
    console.log('Sending message:', msg);

    this.someLogicWs(msg);
  }

  private someLogicWs(payload: string): void {

    const answer = 'Answer to ' + payload + ' from ' + this.constructor.name;

    this.messages$.next(answer);
  }
}
