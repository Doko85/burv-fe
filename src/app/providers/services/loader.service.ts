import { Injectable } from '@angular/core';

import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class LoaderService {
  private count = 0;
  public loader$ = new BehaviorSubject<boolean>(false);

  showLoader() {
    if (!this.count) {
      this.loader$.next(true);
    }
    this.count++;
  }

  hideLoader() {
    this.count--;
    if (!this.count) {
      this.loader$.next(false);
    }
  }
}
