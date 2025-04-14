import * as signalr from '@microsoft/signalr';

import { Injectable } from '@angular/core';

import { environment } from 'environments/environment';

@Injectable()
export class AutosaveAttiService {
  private connection: signalr.HubConnection;

  constructor() {
    this.connection = new signalr.HubConnectionBuilder()
      .withUrl(`${environment.hubs.hubs_url}autosave-atti`, { skipNegotiation: true, transport: signalr.HttpTransportType.WebSockets })
      .withAutomaticReconnect()
      .build();
  }

  async startConnection(): Promise<void> {
    return this.connection.start();
  }

  stopConnection(): void {
    this.connection
      .stop()
      .then(() => console.log('[SignalR] Disconnected from AutosaveAtti Hub'))
      .catch((err) => console.error('[SignalR] Error disconnecting from AutosaveAtti Hub', err));
  }

  autosave(atto: unknown): void {
    this.connection.invoke('SaveData', atto);
    // .then((result: unknown) => console.log(result)).catch(error => console.error("[SignalR] error invoking autosave method", error));
  }

  sendMessage(message: string): void {
    this.connection
      .invoke('ReceiveMessage', message)
      .then((result: unknown) => console.log(result))
      .catch((error) => console.error('[SignalR] error invoking autosave method', error));
  }
}
