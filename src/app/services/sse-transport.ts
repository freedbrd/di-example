import { Injectable } from '@angular/core';
import { Transport } from './transport';
import { Subject } from 'rxjs';

/**
 * Implementation of SSE transport layer.
 * It implements the abstract class Transport and provides a concrete implementation of the abstract methods and properties.
 * It should push the server response to the messages$ subject
 */
@Injectable({
  providedIn: 'root',
})
export class SseTransport extends Transport{
  messages$ = new Subject<string>();

  send(msg: string): void {
    console.log('Sending message:', msg);
    
    this.someLogicSse(msg);
  }

  private someLogicSse(payload: string): void {

    const answer = 'Answer to ' + payload + ' from ' + this.constructor.name;

    this.messages$.next(answer);
  }
}
