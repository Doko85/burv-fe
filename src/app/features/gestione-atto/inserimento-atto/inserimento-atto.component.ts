import { FileItem } from '@components/form/attachments/models/file';
import { ModalComponent } from '@components/layout/modal/modal.component';
import { AttoDetail } from '@features/gestione-atto/models/atto-detail.type';
import { ValidaAssociaComponent } from '@features/ricerca-atti/components/valida-associa/valida-associa.component';
import { ListItem } from '@models/types/list-item.type';
import { Role } from '@models/types/role.type';
import { Store } from '@ngrx/store';
import { HasFunctionalityDirective } from '@providers/directives/has-functionality.directive';
import { UserSessionService } from '@providers/services/user-session.service';
import { selectUserRole } from '@store/selectors/account.selectors';

import { CommonModule } from '@angular/common';
import { Component, DestroyRef, inject, input, OnInit, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';

import { CKEditorModule } from 'ckeditor4-angular';
import { distinctUntilChanged, Observable } from 'rxjs';

import { ShowFieldDirective } from '../directives/show-field.directive';
import { AttoForm, AttoFormExtraFieldType } from '../models/atto-form.type';
import { BaseExtraFieldsType } from '../models/atto-form.type';
import { AttoRequest } from '../models/atto-request.type';
import { TarifarrioAttoType } from '../models/tariffario-atto.type';
import { TipoAtto } from '../models/tipo-atto';
import { GestioneAttoViewService } from '../services/gestione-atto-view.service';
import { ResetFieldEvent } from '../shared/reset-field/reset-field-event.type';
import { selectAtto_id } from '../store';
import { GestioneAttoActions } from '../store/gestione-atto.actions';
import { CalcolaImportiComponent } from './components/calcola-importi/calcola-importi.component';
import { FormAppaltiComponent } from './components/form-appalti/form-appalti.component';
import { FormAttiEntiVariComponent } from './components/form-atti-enti-vari/form-atti-enti-vari.component';
import { FormAvvisiComponent } from './components/form-avvisi/form-avvisi.component';
import { FormCircolariComponent } from './components/form-circolari/form-circolari.component';
import { FormConcorsiComponent } from './components/form-concorsi/form-concorsi.component';
import { FormDcrComponent } from './components/form-dcr/form-dcr.component';
import { FormDdrOdrComponent } from './components/form-ddr-odr/form-ddr-odr.component';
import { FormDgrComponent } from './components/form-dgr/form-dgr.component';
import { FormDpgrOpgrComponent } from './components/form-dpgr-opgr/form-dpgr-opgr.component';
import { FormDscrDdcrPcrComponent } from './components/form-dscr-ddcr-pcr/form-dscr-ddcr-pcr.component';
import { FormDupcrComponent } from './components/form-dupcr/form-dupcr.component';
import { FormEcarComponent } from './components/form-ecar/form-ecar.component';
import { FormEsitiGaraComponent } from './components/form-esiti-gara/form-esiti-gara.component';
import { FormLrLsRcrRgrComponent } from './components/form-lr-ls-rcr-rgr/form-lr-ls-rcr-rgr.component';
import { FormPasPviaComponent } from './components/form-pas-pvia/form-pas-pvia.component';
import { FormSorComponent } from './components/form-sor/form-sor.component';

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
    CommonModule,
    HasFunctionalityDirective,
    FormsModule,
    ValidaAssociaComponent,
    ModalComponent,
    FormDdrOdrComponent,
    FormDscrDdcrPcrComponent,
    FormDupcrComponent,
    FormDcrComponent,
    FormDgrComponent,
    FormSorComponent,
    FormPasPviaComponent,
    FormAppaltiComponent,
    FormEsitiGaraComponent,
    FormAvvisiComponent,
    FormEcarComponent,
  ],
  templateUrl: './inserimento-atto.component.html',
  styleUrl: './inserimento-atto.component.scss',
  providers: [GestioneAttoViewService, UserSessionService],
})
export default class InserimentoAttoComponent implements OnInit {
  types = input.required<ListItem[]>();
  attoDetail? = input<AttoDetail>();
  data = input<{ tipo_atto: ListItem } | undefined>();

  readonly #viewService = inject(GestioneAttoViewService);
  readonly #destroyRef = inject(DestroyRef);
  readonly store = inject(Store);

  form: FormGroup<AttoForm> | undefined = undefined;
  fieldsToReset = signal<string[]>([]);

  fileItems: FileItem[] = [];

  attoId$?: Observable<number | undefined>;
  selectedRole$?: Observable<Role | undefined>;
  idAtto?: number;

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

  get data_atto(): Date | undefined {
    const date = (this.form?.get('extra_fields') as unknown as FormGroup<BaseExtraFieldsType>).getRawValue()?.data_atto;
    if (date) {
      return new Date(date);
    }
    return undefined;
  }

  get numero_atto() {
    const numero_atto = (this.form?.get('extra_fields') as unknown as FormGroup<BaseExtraFieldsType>).getRawValue()?.numero_atto;
    if (numero_atto) {
      return parseInt(numero_atto);
    }
    return;
  }

  get oggetto() {
    return (this.form?.get('extra_fields') as unknown as FormGroup<BaseExtraFieldsType>).getRawValue()?.oggetto;
  }

  ngOnInit(): void {
    this.form = this.#viewService.initForm(this.data());
    this.selectedRole$ = this.store.select(selectUserRole);

    this.store
      .select(selectAtto_id)
      .pipe(distinctUntilChanged(), takeUntilDestroyed(this.#destroyRef))
      .subscribe({
        next: (attoId): void => {
          if (attoId) {
            this.idAtto = attoId;
          }
        },
      });
    const atto = this.attoDetail?.() ?? null;
    this.form
      .get('tipo_atto')
      ?.valueChanges.pipe(distinctUntilChanged(), takeUntilDestroyed(this.#destroyRef))
      .subscribe({
        next: (tipo_atto: ListItem): void => {
          if (tipo_atto) {
            this.form?.setControl('extra_fields', this.#viewService.getForm(tipo_atto, atto) as FormGroup<AttoFormExtraFieldType>);
            this.form?.get('tipo_atto')?.disable();
          } else {
            confirm('Se cambi il tipo di atto perderai tutti i dati inseriti');
          }
        },
      });
    if (atto) {
      if (atto.iD_ATTO) {
        this.idAtto = atto.iD_ATTO;
      }
      if (atto.fK_TIPO_ATTO) {
        this.form.get('tipo_atto')?.setValue(this.types().find((x) => x.value == atto!.fK_TIPO_ATTO)!);
      }
      if (atto.lst_elencoAllegati && atto.lst_elencoAllegati.length > 0) {
        this.fileItems = atto.lst_elencoAllegati;
      }
    }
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

  toggleFieldToReset({ event, fieldName }: ResetFieldEvent): void {
    const { checked } = event.target as HTMLInputElement;
    if (checked) {
      this.fieldsToReset.set([...this.fieldsToReset(), fieldName]);
    } else {
      this.fieldsToReset.set([...this.fieldsToReset().filter((f) => f === fieldName)]);
    }
  }

  updateAttachments(attachments: FileItem[]) {
    this.fileItems = attachments;
  }

  resetFields(): void {
    const extra_fields = this.form?.get('extra_fields');
    this.fieldsToReset().forEach((field) => extra_fields?.get(field)?.reset());

    this.fieldsToReset.set([]);
  }

  downloadPromulga() {
    console.log('downloadPromulga');
  }

  abort(): void {
    console.log('abort');
  }

  save(): void {
    const atto = this.#viewService.buildRequest(
      this.tipo_atto as ListItem,
      this.form as FormGroup<AttoForm>,
      this.fileItems,
      this.attoDetail?.()?.fK_STATO,
      this.attoDetail?.()?.iD_ATTO ?? this.idAtto,
    );
    this.store.dispatch(GestioneAttoActions.saveAtto({ atto_request: atto as AttoRequest, attachments: this.fileItems }));
  }

  validaOpen = false;
  openValida(): void {
    this.validaOpen = true;
  }

  confermaValidazione(idBollettino: number | undefined) {
    if (idBollettino) {
      console.log('Valida e Associa atto al bollettino', idBollettino);
    } else {
      console.log('Valida atto');
    }
    // logica di eliminazione dell'atto
    this.closeModal();
  }

  closeModal() {
    this.validaOpen = false;
  }

  calcolaTariffario() {
    console.log('calcola');
  }
}
