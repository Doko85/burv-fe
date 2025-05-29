import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';

import { NotifService } from 'app/providers/services/notif.service';

@Component({
  selector: 'app-notif',
  templateUrl: './notif.component.html',
  styleUrl: './notif.component.scss',
  imports: [CommonModule],
})
export class NotifComponent {
  readonly notificationService = inject(NotifService);

  removeNotification(id: number) {
    this.notificationService.removeNotification(id);
  }

  getIconClass(type: string): string {
    switch (type) {
      case 'success':
        return 'pi pi-check-circle text-success';
      case 'info':
        return 'pi pi-info-circle text-info';
      case 'warning':
        return 'pi pi-exclamation-triangle text-warning';
      case 'danger':
        return 'pi pi-times-circle text-danger';
      default:
        return 'pi pi-bell';
    }
  }
}
