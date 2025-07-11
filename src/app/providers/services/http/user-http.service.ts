import { MenuItem } from '@components/layout/menu/models/menu-items.type';
import { User } from '@models/types/user.type';

import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

import { environment } from 'environments/environment';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class UserHttpService {
  readonly #http: HttpClient = inject(HttpClient);

  getUser(): Observable<User> {
    return this.#http.get<User>(`${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Profile/GetProfile`);
  }

  getMenu(): Observable<MenuItem[]> {
    return this.#http.post<MenuItem[]>(`${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Home/GetMenuItemsByProfile`, null);
  }

  logout(): Observable<User> {
    return this.#http.delete<User>(`${environment.api.api_url}6f28b4ad-7a25-4113-b5a2-4b9335d7a585/Profile/logout`);
  }
}
