import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';

import { ButtonMenuType } from 'app/models/enums/buttonMenuTypeEnum';
import { BreadcrumbMenu } from 'app/models/interfaces/breadcrumbMenu';
import { MenuElement } from 'app/models/interfaces/menuElement';
import { LayoutService } from 'app/providers/services/layout.service';
import { ProfileService } from 'app/providers/services/profile.service';
import { RouterUtilsService } from 'app/providers/services/router-utils.service';
import { SessionService } from 'app/providers/services/session.service';

@Component({
  selector: 'app-menu',
  templateUrl: './menu.component.html',
  styleUrl: './menu.component.scss',
  imports: [CommonModule]
})
export class MenuComponent {
  readonly router: Router = inject(Router);
  readonly sessionService: SessionService = inject(SessionService);
  readonly routerUtilsService: RouterUtilsService = inject(RouterUtilsService);
  readonly layoutService: LayoutService = inject(LayoutService);
  readonly profileService: ProfileService = inject(ProfileService);

  ButtonMenuType = ButtonMenuType;
  menuItems : MenuElement[] = [];
  breadcrumbMenu : BreadcrumbMenu[] = [];
}
