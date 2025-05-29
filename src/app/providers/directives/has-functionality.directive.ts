import { UserSessionService } from '@providers/services/user-session.service';

import { Directive, ElementRef, Input, OnInit } from '@angular/core';

@Directive({
  selector: '[appHasFunctionality]',
  standalone: true,
})
export class HasFunctionalityDirective implements OnInit {
  @Input() appHasFunctionality!: string;

  constructor(
    private el: ElementRef,
    private userSessionService: UserSessionService,
  ) {}

  ngOnInit(): void {
    const funcs = this.appHasFunctionality.split('|').map((f) => f.trim());
    const hasOne = funcs.some((f) => this.userSessionService.userHasFunctionality(f));
    if (!hasOne) {
      this.el.nativeElement.style.display = 'none';
    }
  }
}
