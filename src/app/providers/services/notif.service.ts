import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Notif } from 'app/models/interfaces/notif';

@Injectable({
  providedIn: 'root'
})
export class NotifService {

  private notificationsSubject = new BehaviorSubject<Notif[]>([]);
  notifications$ = this.notificationsSubject.asObservable();

  addNotification(message: string, type: 'success' | 'info' | 'warning' | 'danger' = 'info', duration: number = 5000) {
    const newNotification: Notif = {
      id: Date.now(),
      message,
      type
    };
    this.notificationsSubject.next([...this.notificationsSubject.value, newNotification]);

    setTimeout(() => this.removeNotification(newNotification.id), duration);
  }

  removeNotification(id: number) {
    this.notificationsSubject.next(
      this.notificationsSubject.value.filter(notification => notification.id !== id)
    );
  }
}
