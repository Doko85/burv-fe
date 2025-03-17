import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { routingConfig } from 'app/configs/routingConfig';
import { RouterUtilsService } from 'app/providers/services/router-utils.service';
import { SessionService } from 'app/providers/services/session.service';

@Component({
  selector: 'app-unauthorized',
  templateUrl: './unauthorized.component.html',
  styleUrl: './unauthorized.component.scss'
})
export default class UnauthorizedComponent {
  readonly routerUtilsService = inject(RouterUtilsService);
  readonly sessionService = inject(SessionService);
  
  navigateTo() {
    this.sessionService.getUser() !== undefined 
      ? this.routerUtilsService.relativeNavigate(routingConfig.home.route)
        : this.routerUtilsService.relativeNavigate(routingConfig.public.login);
  }
}
