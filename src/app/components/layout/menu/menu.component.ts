import { CommonModule } from '@angular/common';
import { Component, DestroyRef, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Router } from '@angular/router';
import { menuConfig } from '@configs/menuConfig';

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
  readonly #destroyRef: DestroyRef = inject(DestroyRef);

  ButtonMenuType = ButtonMenuType;
  menuItems : Array<MenuElement> = [];
  breadcrumbMenu : Array<BreadcrumbMenu> = [];

  ngOnInit(): void {
    
    // this.toggleProfile = this.sessionService.getUser() != undefined;

    // this.profileService.user$.pipe(takeUntilDestroyed(this.#destroyRef)).subscribe(() => {
    //   this.setMenuByUserRole();
    // });

    this.setMenuByUserRole();
    // this.routeChange();
  }

  setMenuByUserRole(){
    this.menuItems = [];
    if(menuConfig){
      menuConfig.forEach(elem => {
        if(!elem.funcCode || this.profileService.userHasFunctionality(elem.funcCode)){
          let menuElem = structuredClone(elem);
          menuElem.childrens = [];
          if(elem.childrens){
            elem.childrens.forEach(child => {
              if(!child.funcCode || this.profileService.userHasFunctionality(child.funcCode)){
                menuElem.childrens!.push(child);
              }
            });
          }
          this.menuItems.push(menuElem);
        }
      });
    }
  }
}
