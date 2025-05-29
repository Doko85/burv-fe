import { Directive, ElementRef, inject, Input, OnInit, Renderer2 } from '@angular/core';
import { FormGroupDirective } from '@angular/forms';

@Directive({
  selector: '[appRequiredAsterisk]',
})
export class RequiredAsteriskDirective implements OnInit {
  @Input('appRequiredAsterisk') controlName!: string;

  readonly #el = inject(ElementRef);
  readonly #renderer = inject(Renderer2);
  readonly #formGroupDir = inject(FormGroupDirective);

  ngOnInit(): void {
    const control = this.#formGroupDir.form.get(this.controlName);

    if (!control) return;

    const isRequired = control.validator?.({} as never)?.['required'] ?? false;
    if (!isRequired) return;

    // Crea elemento <span>*</span>
    const span = this.#renderer.createElement('span');
    this.#renderer.setProperty(span, 'textContent', ' *');

    const updateClass = () => {
      if (control.invalid && (control.touched || control.dirty)) {
        this.#renderer.addClass(span, 'text-danger');
      } else {
        this.#renderer.removeClass(span, 'text-danger');
      }
    };

    // Prima valutazione
    updateClass();

    // Inserisci lo span nel DOM
    this.#renderer.appendChild(this.#el.nativeElement, span);

    // Riascolta ogni cambiamento
    control.statusChanges?.subscribe(() => updateClass());
    control.valueChanges?.subscribe(() => updateClass());
  }
}
