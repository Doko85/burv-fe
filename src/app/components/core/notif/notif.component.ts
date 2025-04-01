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
}
