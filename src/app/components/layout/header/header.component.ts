import { Component } from '@angular/core';
import { environment } from 'environments/environment';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent {

  applicationImageUrl = environment.app.imageUrl;
  applicationTitle = environment.app.title;
  applicationSubtitile = environment.app.subtitle;

  
  // applicationImageUrl = applicationConfig.imageUrl;
  // applicationTitle = applicationConfig.title;
  // applicationSubtitile = applicationConfig.subtitle;

}

