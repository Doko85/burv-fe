import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class SessionService {

  constructor() { }

  getUserToken() : string{
    return '';
  }

  getUser(): any{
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
