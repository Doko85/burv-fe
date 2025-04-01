import { Component, inject } from '@angular/core';

import { routingConfig } from 'app/configs/routingConfig';
import { RouterUtilsService } from 'app/providers/services/router-utils.service';
import { SessionService } from 'app/providers/services/session.service';

@Component({
  selector: 'app-unauthorized',
  templateUrl: './unauthorized.component.html',
  styleUrl: './unauthorized.component.scss',
})
export default class UnauthorizedComponent {
  readonly routerUtilsService = inject(RouterUtilsService);
  readonly sessionService = inject(SessionService);

  navigateTo(): void {
    if (this.sessionService.getUser()) {
      this.routerUtilsService.relativeNavigate(routingConfig.home.route);
    } else {
      this.routerUtilsService.relativeNavigate(routingConfig.public.login);
    }
  }
}
