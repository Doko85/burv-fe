import { Injectable } from '@angular/core';

import { Notif } from 'app/models/interfaces/notif';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class NotifService {
  private notificationsSubject = new BehaviorSubject<Notif[]>([]);
  notifications$ = this.notificationsSubject.asObservable();

  addNotification(message: string, type: 'success' | 'info' | 'warning' | 'danger' = 'success', duration = 60000) {
    const newNotification: Notif = {
      id: Date.now(),
      message,
      type,
    };
    this.notificationsSubject.next([...this.notificationsSubject.value, newNotification]);

    if (duration > 0) {
      setTimeout(() => this.removeNotification(newNotification.id), duration);
    }
  }

  removeNotification(id: number) {
    this.notificationsSubject.next(this.notificationsSubject.value.filter((notification) => notification.id !== id));
  }
}
