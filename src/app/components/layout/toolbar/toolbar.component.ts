import { Component, inject } from '@angular/core'; 
import { LayoutService } from 'app/providers/services/layout.service';
import { MenuComponent } from '../menu/menu.component';
import { ProfileComponent } from '../profile/profile.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-toolbar',
  templateUrl: './toolbar.component.html',
  styleUrl: './toolbar.component.scss',
  imports: [CommonModule, MenuComponent, ProfileComponent]
})
export class ToolbarComponent {
  readonly layoutService: LayoutService = inject(LayoutService);
}
