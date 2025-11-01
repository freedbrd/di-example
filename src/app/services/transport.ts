import { InjectionToken } from "@angular/core";
import { Subject } from "rxjs";

export const transportToken = new InjectionToken<Transport>('Transport');

/**
 * Abstract class for transport layer.
 * All transport classes must implement this abstract class.
 * It should contain common properties and methods for all transport classes.
 */
export abstract class Transport {
  abstract messages$: Subject<string>;

  abstract send(msg: string): void;
}
