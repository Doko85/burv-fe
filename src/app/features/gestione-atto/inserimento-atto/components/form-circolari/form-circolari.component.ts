import { GestioneAttoViewService } from '@features/gestione-atto/services/gestione-atto-view.service';
import { ResetFieldEvent } from '@features/gestione-atto/shared/reset-field/reset-field-event.type';
import { ResetFieldComponent } from '@features/gestione-atto/shared/reset-field/reset-field.component';
import { selectMateria } from '@features/gestione-atto/store';
import { GestioneAttoActions } from '@features/gestione-atto/store/gestione-atto.actions';
import { ListItem } from '@models/types/list-item.type';
import { Store } from '@ngrx/store';

import { AsyncPipe } from '@angular/common';
import { Component, inject, input, OnInit, output } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';

import { CKEditorModule } from 'ckeditor4-angular';
import { Observable } from 'rxjs';

/**
 * This component is for the unique form for the following types
 * CIRCOLARI
 **/

@Component({
 selector: 'app-form-circolari',
 imports: [ReactiveFormsModule, ResetFieldComponent, CKEditorModule, AsyncPipe],
 templateUrl: './form-circolari.component.html',
 styleUrl: './form-circolari.component.scss',
})
export class FormCircolariComponent implements OnInit {
 form = input.required<FormGroup>();
 fieldsToReset = input.required<string[]>();
 resetField = output<ResetFieldEvent>();

 readonly #store = inject(Store);
 readonly #viewService = inject(GestioneAttoViewService);

 config = this.#viewService.getConfig();

 materia$: Observable<ListItem[]>;

 constructor() {
  this.materia$ = this.#store.select(selectMateria);
 }

 ngOnInit(): void {
  this.#store.dispatch(GestioneAttoActions.getMateria());
 }
}
