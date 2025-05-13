import { ListItem } from '@models/types/list-item.type';

import { Component, DestroyRef, inject, input, OnInit, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';

import { CKEditorModule } from 'ckeditor4-angular';
import { debounceTime, distinctUntilChanged } from 'rxjs';

import { ShowFieldDirective } from '../directives/show-field.directive';
import { AttoForm, AttoFormExtraFieldType } from '../models/atto-form.type';
import { TarifarrioAttoType } from '../models/tariffario-atto.type';
import { TipoAtto } from '../models/tipo-atto';
import { GestioneAttoViewService } from '../services/gestione-atto-view.service';
import { ResetFieldEvent } from '../shared/reset-field/reset-field-event.type';
import { CalcolaImportiComponent } from './components/calcola-importi/calcola-importi.component';
import { FormAttiEntiVariComponent } from './components/form-atti-enti-vari/form-atti-enti-vari.component';
import { FormCircolariComponent } from './components/form-circolari/form-circolari.component';
import { FormConcorsiComponent } from './components/form-concorsi/form-concorsi.component';
import { FormDpgrOpgrComponent } from './components/form-dpgr-opgr/form-dpgr-opgr.component';
import { FormLrLsRcrRgrComponent } from './components/form-lr-ls-rcr-rgr/form-lr-ls-rcr-rgr.component';

@Component({
  selector: 'app-inserimento-atto',
  imports: [
    ReactiveFormsModule,
    CKEditorModule,
    FormLrLsRcrRgrComponent,
    FormCircolariComponent,
    FormDpgrOpgrComponent,
    ShowFieldDirective,
    FormConcorsiComponent,
    CalcolaImportiComponent,
    FormAttiEntiVariComponent,
  ],
  templateUrl: './inserimento-atto.component.html',
  styleUrl: './inserimento-atto.component.scss',
  providers: [GestioneAttoViewService],
})
export default class InserimentoAttoComponent implements OnInit {
  types = input.required<ListItem[]>();
  data = input<{ tipo_atto: ListItem } | undefined>();

  readonly #viewService = inject(GestioneAttoViewService);
  readonly #destroyRef = inject(DestroyRef);

  form: FormGroup<AttoForm> | undefined = undefined;
  fieldsToReset = signal<string[]>([]);

  tariffario: TarifarrioAttoType = {
    tariffa_caratteri: 0.05,
    aliquota_caratteri: 22,
    num_caratteri: 1000,
    tariffa_file: 0.05,
    aliquota_file: 22,
    peso_file: 0,
    importo: 0,
  };

  tipi_atto = TipoAtto;
  get tipo_atto() {
    return this.form?.get('tipo_atto')?.value;
  }

  ngOnInit(): void {
    this.form = this.#viewService.initForm(this.data());

    this.form
      .get('tipo_atto')
      ?.valueChanges.pipe(debounceTime(1000), distinctUntilChanged(), takeUntilDestroyed(this.#destroyRef))
      .subscribe({
        next: (tipo_atto: ListItem): void => {
          if (tipo_atto) {
            this.form?.setControl('extra_fields', this.#viewService.getForm(tipo_atto) as FormGroup<AttoFormExtraFieldType>);
            this.form?.get('tipo_atto')?.disable();
          } else {
            confirm('Se cambi il tipo di atto perderai tutti i dati inseriti');
          }
        },
      });
    // this.form.get('tipo_atto')?.setValue(TipoAtto.CONCORSI);
  }
  // ngAfterViewInit(): void {
  //   const script = this.renderer2.createElement('script');
  //   script.src = 'https://cdn.ckeditor.com/4.22.1/full/ckeditor.js';
  //   script.onload = () => {
  //     const title = CKEDITOR.replace('ckeditor_title', this.config);
  //     title.setData(this.data);
  //     title.on('change', this.onEditorChange('title', title.getData()));
  //     const subject = CKEDITOR.replace('ckeditor_subject', this.config);
  //     subject.setData(this.data);
  //     subject.on('change', this.onEditorChange('subject', subject.getData()));
  //     const body = CKEDITOR.replace('ckeditor_body', this.config);
  //     body.setData(this.data);
  //     body.on('change', this.onEditorChange('body', body.getData()));
  //     const footer = CKEDITOR.replace('ckeditor_footer', this.config);
  //     footer.setData(this.data);
  //     footer.on('change', this.onEditorChange('footer', footer.getData()));
  //   };
  //   this.renderer2.appendChild(document.body, script);
  // }

  test() {
    console.log(this.form?.getRawValue());
  }

  // onEditorChange(controlName: string, data: string): void {
  //   this.form.get(controlName)?.setValue(data);
  // }

  toggleFieldToReset({ event, fieldName }: ResetFieldEvent): void {
    const { checked } = event.target as HTMLInputElement;
    if (checked) {
      this.fieldsToReset.set([...this.fieldsToReset(), fieldName]);
    } else {
      this.fieldsToReset.set([...this.fieldsToReset().filter((f) => f === fieldName)]);
    }
  }

  resetFields(): void {
    const extra_fields = this.form?.get('extra_fields');
    this.fieldsToReset().forEach((field) => extra_fields?.get(field)?.reset());

    this.fieldsToReset.set([]);
  }

  abort(): void {
    console.log('abort');
  }

  validate(): void {
    console.log('validate');
  }
}
