import { AfterViewInit, Component, inject } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';

import { FiltriAttiViewService } from './services/filtri-atti.view.service';

@Component({
  selector: 'app-filtri-atti',
  imports: [ReactiveFormsModule],
  templateUrl: './filtri-atti.component.html',
  styleUrl: './filtri-atti.component.scss',
  providers: [FiltriAttiViewService],
})
export class FiltriAttiComponent implements AfterViewInit {
  readonly #viewService = inject(FiltriAttiViewService);
  form!: FormGroup;

  ngAfterViewInit(): void {
    this.form = this.#viewService.getEmptyForm();
  }

  cerca() {
    console.log(this.form);
  }

  resetta() {
    this.form = this.#viewService.getEmptyForm();
  }
}
