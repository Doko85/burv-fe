import { AuthService } from '@providers/services/auth.service';

import { Component, inject } from '@angular/core';

@Component({
  selector: 'app-login',
  imports: [],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
})
export default class LoginComponent {
  readonly #authService = inject(AuthService);
  login() {
    this.#authService.login();
  }
}
