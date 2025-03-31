import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LoaderComponent } from '@components/core/loader/loader.component';
import { HeaderComponent } from '@components/layout/header/header.component';
import { ToolbarComponent } from '@components/layout/toolbar/toolbar.component';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  imports: [RouterOutlet, HeaderComponent, ToolbarComponent, LoaderComponent],
})
export class AppComponent {
  title = 'EOS_880Burv_FE';
}
