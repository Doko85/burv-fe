import { UserSessionService } from '@providers/services/user-session.service';

import { Directive, Input, OnInit, TemplateRef, ViewContainerRef } from '@angular/core';

@Directive({
  selector: '[appHasFunctionality]',
  standalone: true,
})
export class HasFunctionalityDirective implements OnInit {
  @Input() appHasFunctionality!: string;

  constructor(
    private templateRef: TemplateRef<unknown>,
    private viewContainer: ViewContainerRef,
    private userSessionService: UserSessionService,
  ) {}

  ngOnInit(): void {
    const funcs = this.appHasFunctionality.split('|').map((f) => f.trim());
    const hasOne = funcs.some((f) => this.userSessionService.userHasFunctionality(f));

    if (hasOne) {
      this.viewContainer.createEmbeddedView(this.templateRef);
    } else {
      this.viewContainer.clear();
    }
  }
}
