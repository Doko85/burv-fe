import { Component, inject } from '@angular/core';
import { OidcSecurityService } from 'angular-auth-oidc-client';

import { LayoutService } from 'app/providers/services/layout.service';
import { RouterUtilsService } from 'app/providers/services/router-utils.service';
import { SessionService } from 'app/providers/services/session.service';
import { routingConfig } from 'app/configs/routingConfig';
import { ProfileService } from 'app/providers/services/profile.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.scss',
  imports: [CommonModule]
})
export class ProfileComponent{
  readonly sessionService: SessionService = inject(SessionService);
  readonly layoutService: LayoutService = inject(LayoutService);
  readonly routerUtilsService: RouterUtilsService = inject(RouterUtilsService);
  // readonly oidcSecurityService: OidcSecurityService = inject(OidcSecurityService);
  readonly profileService: ProfileService = inject(ProfileService);

  logout(){
    // this.oidcSecurityService.logoffAndRevokeTokens();
    this.sessionService.clear();
    this.profileService.untoggleProfile();
    this.routerUtilsService.navigate([routingConfig.public.login]);
  }
}
