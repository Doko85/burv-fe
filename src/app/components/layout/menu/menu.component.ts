import { CommonModule } from '@angular/common';
import { Component, input } from '@angular/core';

import { MenuItemButtonTypes } from './models/menu-item-button.type';
import { MenuItem } from './models/menu-items.type';

@Component({
  selector: 'app-menu',
  templateUrl: './menu.component.html',
  styleUrl: './menu.component.scss',
  imports: [CommonModule],
})
export class MenuComponent {
  menu = input<MenuItem[]>();
  MenuItemButtonType = MenuItemButtonTypes;

  clearBreadcrumb(): void {
    sessionStorage.removeItem('lastBreadcrumbTrail');
    sessionStorage.removeItem('lastFullUrl');
  }
}
