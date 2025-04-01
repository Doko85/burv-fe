import { Component, inject } from '@angular/core';

import { routingConfig } from 'app/configs/routingConfig';
import { RouterUtilsService } from 'app/providers/services/router-utils.service';
import { SessionService } from 'app/providers/services/session.service';

@Component({
  selector: 'app-not-found',
  templateUrl: './not-found.component.html',
  styleUrl: './not-found.component.scss',
})
export default class NotFoundComponent {
  readonly sessionService = inject(SessionService);
  readonly routerUtilsService = inject(RouterUtilsService);

  navigateTo(): void {
    if (this.sessionService.getUser()) {
      this.routerUtilsService.relativeNavigate(routingConfig.home.route);
    } else {
      this.routerUtilsService.relativeNavigate(routingConfig.public.login);
    }
  }
}
