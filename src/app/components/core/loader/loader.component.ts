import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';

import { LoaderService } from 'app/providers/services/loader.service';

@Component({
  selector: 'app-loader',
  templateUrl: './loader.component.html',
  styleUrl: './loader.component.scss',
  imports: [CommonModule],
})
export class LoaderComponent {
  loaderService: LoaderService = inject(LoaderService);
}
