import { Directive, input, OnChanges, TemplateRef, ViewContainerRef } from '@angular/core';

@Directive({
  // eslint-disable-next-line @angular-eslint/directive-selector
  selector: '[showField]',
})
export class ShowFieldDirective implements OnChanges {
  showField = input.required<string[]>();
  showFieldTipoAtto = input.required<string | undefined>();

  hasView = false;

  constructor(
    private templateRef: TemplateRef<unknown>,
    private viewContainerRef: ViewContainerRef,
  ) {}

  ngOnChanges(): void {
    const renderField = this.showField().includes(this.showFieldTipoAtto() ?? '');
    console.log('renderField: ', renderField);
    if (renderField && !this.hasView) {
      this.viewContainerRef.createEmbeddedView(this.templateRef);
      this.hasView = true;
    } else if (!renderField && this.hasView) {
      this.viewContainerRef.clear();
      this.hasView = false;
    }
  }
}
