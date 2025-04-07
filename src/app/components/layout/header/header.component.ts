import { Component } from '@angular/core';

import { environment } from 'environments/environment';

import { ProfileComponent } from '../profile/profile.component';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
  imports: [ProfileComponent],
})
export class HeaderComponent {
  oldUrl = environment.app.oldUrl;
  applicationImageUrl = environment.app.imageUrl;
  applicationTitle = environment.app.title;
  applicationSubtitile = environment.app.subtitle;
}
