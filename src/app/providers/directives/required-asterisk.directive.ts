import { Directive, ElementRef, inject, Input, OnDestroy, OnInit, Renderer2 } from '@angular/core';
import { AbstractControl, FormGroupDirective } from '@angular/forms';

import { Subscription } from 'rxjs';

@Directive({
  selector: '[appRequiredAsterisk]',
})
export class RequiredAsteriskDirective implements OnInit, OnDestroy {
  @Input('appRequiredAsterisk') controlName!: string;

  readonly #el = inject(ElementRef);
  readonly #renderer = inject(Renderer2);
  readonly #formGroupDir = inject(FormGroupDirective);

  #subscriptions: Subscription[] = [];
  #span: HTMLElement | null = null;

  ngOnInit(): void {
    const control = this.#formGroupDir.form.get(this.controlName);
    if (!control) return;

    const updateAsterisk = () => {
      const isRequired = this.#hasRequiredValidator(control);

      if (isRequired && !this.#span) {
        this.#span = this.#renderer.createElement('span');
        this.#renderer.setProperty(this.#span, 'textContent', ' *');
        this.#renderer.appendChild(this.#el.nativeElement, this.#span);
      } else if (!isRequired && this.#span) {
        this.#renderer.removeChild(this.#el.nativeElement, this.#span);
        this.#span = null;
      }

      if (this.#span) {
        if (control.invalid && (control.touched || control.dirty)) {
          this.#renderer.addClass(this.#span, 'text-danger');
        } else {
          this.#renderer.removeClass(this.#span, 'text-danger');
        }
      }
    };

    // Sub agli eventi
    this.#subscriptions.push(
      control.statusChanges?.subscribe(() => updateAsterisk()) || new Subscription(),
      control.valueChanges?.subscribe(() => updateAsterisk()) || new Subscription(),
    );

    // Primo run
    updateAsterisk();
  }

  #hasRequiredValidator(control: AbstractControl): boolean {
    const validator = control.validator?.({} as AbstractControl);
    return !!validator?.['required'];
  }

  ngOnDestroy(): void {
    this.#subscriptions.forEach((s) => s.unsubscribe());
  }
}
