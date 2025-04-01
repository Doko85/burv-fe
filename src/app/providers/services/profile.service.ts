import { Injectable } from '@angular/core';

import { UserProfile } from 'app/models/interfaces/user-profile';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ProfileService {
  user$ = new BehaviorSubject<UserProfile | null>(null);

  untoggleProfile() {
    this.user$.next(null);
  }

  toogleProfile(profile: UserProfile) {
    this.user$.next(profile);
  }
}
