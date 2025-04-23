import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class SessionService {
  getUserToken(): string {
    return 'FRNLRA63S69L736Q';
  }

  getUser(): null {
    return null;
  }

  clear() {
    // this.clearUserCockies();
    // this.session.storage = {};
    // localStorage.clear();
    //  this.sessionServiceSubject.next({
    //   change: SessionChangeType.CLEAR,
    //   sessionState: this.session
    // });
  }
}
