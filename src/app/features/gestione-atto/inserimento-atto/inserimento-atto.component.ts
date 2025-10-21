import { FileItem } from '@components/form/attachments/models/file';
import { WordCountConfig } from '@components/form/ckeditor4-wrapper/types/wordcount-config.type';
import { ConfirmDialogComponent } from '@components/layout/confirm-dialog/confirm-dialog.component';
import { ConfirmDialogConfig } from '@components/layout/confirm-dialog/types/confirm-dialog-config.type';
import { MessageDialogComponent } from '@components/layout/message-dialog/message-dialog.component';
import { AttoDetail } from '@features/gestione-atto/models/atto-detail.type';
import { RifiutaAttoComponent } from '@features/ricerca-atti/components/rifiuta-atto/rifiuta-atto.component';
import { SendActModalComponent } from '@features/ricerca-atti/components/send-act-modal/send-act-modal.component';
import { ValidaAssociaComponent } from '@features/ricerca-atti/components/valida-associa/valida-associa.component';
import { AttoResponse } from '@features/ricerca-atti/models/atto-response';
import { AttoUserActions, AttoUserActionsType } from '@features/ricerca-atti/models/atto-user-actions.type';
import { Roles } from '@models/roles';
import { ListItem } from '@models/types/list-item.type';
import { TariffarioAtto } from '@models/types/tariffario-atto.type';
import { Store } from '@ngrx/store';
import { HasFunctionalityDirective } from '@providers/directives/has-functionality.directive';
import { NotifService } from '@providers/services/notif.service';
import { UserSessionService } from '@providers/services/user-session.service';
import { AttoActions } from '@store/actions/atto.actions';
import { selectActAttachments, selectActionExecuted } from '@store/selectors/atto.selector';

import { CommonModule } from '@angular/common';
import { Component, computed, DestroyRef, inject, input, OnInit, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';

import { CKEditorModule } from 'ckeditor4-angular';
import { DialogService, DynamicDialogRef } from 'primeng/dynamicdialog';
import { distinctUntilChanged, filter, firstValueFrom, Observable } from 'rxjs';

import { ShowFieldDirective } from '../directives/show-field.directive';
import { AttoForm, AttoFormExtraFieldType } from '../models/atto-form.type';
import { BaseExtraFieldsType } from '../models/atto-form.type';
import { AttoRequest } from '../models/atto-request.type';
import { TipoAtto } from '../models/tipo-atto';
import { CKEditorUtilsService } from '../services/ckeditor-utils.service';
import { GestioneAttoViewService } from '../services/gestione-atto-view.service';
import { ResetFieldEvent } from '../shared/reset-field/reset-field-event.type';
import { selectAct_number_valid, selectAtto_id, selectTariffario_atto } from '../store';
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
import { FormDpcrComponent } from './components/form-dpcr/form-dpcr.component';
import { FormDpgrOpgrComponent } from './components/form-dpgr-opgr/form-dpgr-opgr.component';
import { FormDscrDdcrComponent } from './components/form-dscr-ddcr/form-dscr-ddcr.component';
import { FormDupcrComponent } from './components/form-dupcr/form-dupcr.component';
import { FormEcarComponent } from './components/form-ecar/form-ecar.component';
import { FormEsitiGaraComponent } from './components/form-esiti-gara/form-esiti-gara.component';
import { FormLeggiComponent } from './components/form-leggi/form-leggi.component';
import { FormPasPviaComponent } from './components/form-pas-pvia/form-pas-pvia.component';
import { FormRegolamentiComponent } from './components/form-regolamenti/form-regolamenti.component';
import { FormSorComponent } from './components/form-sor/form-sor.component';

@Component({
  selector: 'app-inserimento-atto',
  imports: [
    ReactiveFormsModule,
    CKEditorModule,
    FormLeggiComponent,
    FormRegolamentiComponent,
    FormCircolariComponent,
    FormDpgrOpgrComponent,
    ShowFieldDirective,
    FormConcorsiComponent,
    CalcolaImportiComponent,
    FormAttiEntiVariComponent,
    CommonModule,
    HasFunctionalityDirective,
    FormsModule,
    FormDdrOdrComponent,
    FormDscrDdcrComponent,
    FormDupcrComponent,
    FormDcrComponent,
    FormDgrComponent,
    FormSorComponent,
    FormPasPviaComponent,
    FormAppaltiComponent,
    FormEsitiGaraComponent,
    FormAvvisiComponent,
    FormEcarComponent,
    FormDpcrComponent,
  ],
  templateUrl: './inserimento-atto.component.html',
  styleUrl: './inserimento-atto.component.scss',
  providers: [GestioneAttoViewService, UserSessionService, DialogService, CKEditorUtilsService],
})
export default class InserimentoAttoComponent implements OnInit {
  types = input.required<ListItem[]>();
  attoDetail? = input<AttoDetail>();
  data = input<{ tipo_atto: ListItem } | undefined>();
  popupMode = input<boolean>(false);

  readonly #viewService = inject(GestioneAttoViewService);
  readonly #destroyRef = inject(DestroyRef);
  readonly #store = inject(Store);
  readonly #userSessionService = inject(UserSessionService);
  readonly #dialogService = inject(DialogService);
  readonly #ckEditorUtilsService = inject(CKEditorUtilsService);
  readonly #notifService = inject(NotifService);

  actions: AttoUserActionsType[] = [];

  act_id?: number;
  current_status?: number;

  dialogRef: DynamicDialogRef | null = null;
  valida_associa_label = 'Valida/Associa';

  form: FormGroup<AttoForm> | undefined = undefined;
  fieldsToReset = signal<string[]>([
    'oggetto',
    'testo',
    'formula_iniziale',
    'formula_finale',
    'ndr',
    'dati_informativi',
    'note_trasparenza',
    'dicitura_fissa',
    'articoli',
    'premessa',
    'dispositivo',
  ]);
  fileItems: FileItem[] = [];

  tariffario_atto$?: Observable<TariffarioAtto | undefined>;

  hideTariffario = false;

  tipi_atto = TipoAtto;

  canViewPromulgaButton = computed(() => {
    const tipo_atto = this.tipo_atto?.text;
    const actId = this.act_id;
    return (
      (tipo_atto === TipoAtto.LEGGI_REGIONALI || tipo_atto === TipoAtto.LEGGI_REGIONALI_STATUTARIE || tipo_atto === TipoAtto.REGOLAMENTI) &&
      !!actId &&
      // id 5 => Validato
      this.current_status === 5
    );
  });

  get canViewPromulga() {
    const tipo_atto = this.tipo_atto?.text;
    const actId = this.act_id;
    return (
      (tipo_atto === TipoAtto.LEGGI_REGIONALI || tipo_atto === TipoAtto.LEGGI_REGIONALI_STATUTARIE || tipo_atto === TipoAtto.REGOLAMENTI) &&
      !!actId &&
      // id 5 => Validato
      this.current_status === 5
    );
  }

  promulgaEmanazioneText = computed(() => {
    const tipo_atto = this.tipo_atto?.text;
    return tipo_atto === TipoAtto.LEGGI_REGIONALI || tipo_atto === TipoAtto.LEGGI_REGIONALI_STATUTARIE
      ? 'Promulga'
      : tipo_atto === TipoAtto.REGOLAMENTI
        ? 'Emanazione'
        : '';
  });

  isRejectedOrDeleted = computed(() => (this.attoDetail?.()?.fK_STATO === 12 && this.isAdmin) || this.attoDetail?.()?.fK_STATO === 13);

  get isAdmin(): boolean {
    return (
      this.#userSessionService.selectedRole()?.code.toLocaleLowerCase() === Roles.NEW_AMMINISTRATORE.toLocaleLowerCase() ||
      this.#userSessionService.selectedRole()?.code.toLocaleLowerCase() === Roles.NEW_AMM_FIRMA.toLocaleLowerCase() ||
      this.#userSessionService.selectedRole()?.code.toLocaleLowerCase() === Roles.NEW_SUPERUSER.toLocaleLowerCase()
    );
  }

  get isInserzionista(): boolean {
    return this.#userSessionService.selectedRole()?.code.toLocaleLowerCase() === Roles.NEW_INSERZIONISTA.toLocaleLowerCase();
  }

  get tipo_atto() {
    return this.form?.get('tipo_atto')?.value;
  }

  get extra_fields_form(): FormGroup<BaseExtraFieldsType> | undefined {
    return this.form?.get('extra_fields') as unknown as FormGroup<BaseExtraFieldsType>;
  }

  get data_atto(): Date | undefined {
    const date = this.extra_fields_form?.getRawValue()?.data_atto;
    if (date) {
      return new Date(date);
    }
    return undefined;
  }

  get numero_atto() {
    const numero_atto = this.extra_fields_form?.getRawValue()?.numero_atto;
    if (numero_atto) {
      return parseInt(numero_atto);
    }
    return;
  }

  get oggetto() {
    return this.extra_fields_form?.getRawValue()?.oggetto;
  }

  wordcountConfigOggetto: Partial<WordCountConfig> = this.#viewService.wordcountOggettoConfig();

  ngOnInit(): void {
    this.act_id = this.attoDetail?.()?.iD_ATTO;
    this.current_status = this.attoDetail?.()?.fK_STATO;
    this.form = this.#viewService.initForm(this.data());
    this.tariffario_atto$ = this.#store.select(selectTariffario_atto);
    this.actions = [...(this.#userSessionService.selectedRole()?.functionalities as AttoUserActionsType[])];
    const atto = this.attoDetail?.() ?? null;

    if (this.current_status === 5) {
      this.valida_associa_label = 'Associa';
    } else {
      this.valida_associa_label = 'Valida/Associa';
    }

    console.log('ATTO');
    console.log(JSON.stringify(atto));

    if (this.current_status == 4 && this.isInserzionista) {
      const data: ConfirmDialogConfig = {
        message: "L'atto selezionato non è visualizzabile in quanto da Validare.",
        confirmLabel: 'Chiudi',
        showReject: false,
        confirm: () => {
          window.location.href = '/';
        },
      };
      this.#dialogService.open(ConfirmDialogComponent, {
        data: data,
        header: 'Attenzione',
        width: '30%',
        modal: true,
      });
    }

    this.form
      .get('tipo_atto')
      ?.valueChanges.pipe(distinctUntilChanged(), takeUntilDestroyed(this.#destroyRef))
      .subscribe({
        next: (tipo_atto: ListItem): void => {
          if (tipo_atto) {
            console.log('TIPO ATTO = ' + JSON.stringify(tipo_atto));
            const form = this.#viewService.getForm(tipo_atto, atto) as FormGroup<AttoFormExtraFieldType>;
            this.form?.setControl('extra_fields', form);
            this.form?.get('tipo_atto')?.disable();
          } else {
            confirm('Se cambi il tipo di atto perderai tutti i dati inseriti');
          }
        },
      });

    if (atto) {
      if (atto.fK_TIPO_ATTO) {
        this.form.get('tipo_atto')?.setValue(this.types().find((x) => x.value == atto!.fK_TIPO_ATTO)!);
      }
      if (atto.lst_elencoAllegati && atto.lst_elencoAllegati.length > 0) {
        this.fileItems = atto.lst_elencoAllegati;
      }
    }

    if (this.act_id && this.hasTariffario()) {
      this.calcolaTariffario();
    }

    this.#store
      .select(selectActionExecuted)
      .pipe(
        filter((actionExecuted) => !!actionExecuted?.succeded),
        takeUntilDestroyed(this.#destroyRef),
      )
      .subscribe({
        next: (actionExecuted) => {
          if (actionExecuted?.succeded) {
            this.dialogRef?.close();
            this.dialogRef = null;

            window.scrollTo({ top: 0, behavior: 'smooth' });
            this.#store.dispatch(AttoActions.setActionExecuted({ actionExecuted: { succeded: false } }));

            if (actionExecuted.action == AttoUserActions.Rifiuta) {
              window.history.back();
            } else {
              this.current_status = this.isInserzionista ? 4 : 5;
              if (this.current_status === 5) {
                this.valida_associa_label = 'Associa';
              } else {
                this.valida_associa_label = 'Valida/Associa';
              }
            }
          }
        },
      });

    this.#store
      .select(selectAtto_id)
      .pipe(takeUntilDestroyed(this.#destroyRef))
      .subscribe({
        next: (act_id) => {
          if (!this.act_id && act_id) {
            this.act_id = act_id;
            this.current_status = 1;
          }
        },
      });

    this.#store
      .select(selectActAttachments)
      .pipe(takeUntilDestroyed(this.#destroyRef))
      .subscribe({
        next: (act_attachments) => {
          if (act_attachments && act_attachments.length > 0) this.fileItems = act_attachments;
        },
      });

    this.#store
      .select(selectAct_number_valid)
      .pipe(
        distinctUntilChanged(() => false),
        takeUntilDestroyed(this.#destroyRef),
      )
      .subscribe({
        next: (act_number_valid) => {
          if (act_number_valid) {
            const attoRequest = this.getAttoRequest(this.isInserzionista ? 4 : 5) as AttoRequest;
            const { numAtto, dtDataAtto } = attoRequest;
            const atto = {
              numAtto,
              dtDataAtto,
              dsOggetto: attoRequest?.dsOggetto,
              dsTipoAtto: this.tipo_atto?.text,
              enteInserzionistaName: attoRequest.descEnteInserzionista,
            } as AttoResponse;
            this.dialogRef = this.isInserzionista ? this.getPopupInvia(atto, attoRequest) : this.getPopupValida(atto, attoRequest);
            this.#store.dispatch(GestioneAttoActions.checkActNumberIsValid({ act_number_valid: false }));
          }
        },
      });

    this.logFormErrors(this.form);
  }

  hasTariffario() {
    return (
      this.tipo_atto?.text &&
      [
        this.tipi_atto.PROCEDURA_ABILITATIVA_SEMPLIFICATA,
        this.tipi_atto.PROCEDIMENTI_VIA,
        this.tipi_atto.CONCORSI,
        this.tipi_atto.APPALTI,
        this.tipi_atto.ESITI_DI_GARA,
        this.tipi_atto.AVVISI,
        this.tipi_atto.ATTI_DI_ENTI_VARI,
      ].indexOf(this.tipo_atto?.text) > -1
    );
  }

  getPopupValida(atto: AttoResponse, attoRequest: AttoRequest) {
    return this.#dialogService.open(ValidaAssociaComponent, {
      data: {
        atti: [atto],
        onConfirm: (numBollettino: number) => {
          // TO DO => passare bollettino al servizio per la validazione
          // atto.fk = numBollettino;
          console.log('Valida e Associa atto al bollettino', numBollettino);

          //Salvo prima per seguire la logica corrretta
          /*const atto = this.getAttoRequest() as AttoRequest;
          this.#store.dispatch(GestioneAttoActions.saveAtto({ atto_request: atto as AttoRequest, attachments: this.fileItems, action: 'save' }));*/

          //Salvo prima per seguire la logica corrretta
          this.#store.dispatch(GestioneAttoActions.saveAtto({ atto_request: attoRequest, attachments: this.fileItems, action: 'validate' }));
          this.dialogRef?.close();
        },
      },
      header: this.valida_associa_label + ' Atto',
      width: '70%',
    });
  }

  getPopupInvia(atto: AttoResponse, attoRequest: AttoRequest) {
    return this.#dialogService.open(SendActModalComponent, {
      data: {
        atto,
        confirm: () => {
          this.#store.dispatch(GestioneAttoActions.saveAtto({ atto_request: { ...attoRequest, sendAct: true }, attachments: this.fileItems, action: 'send' }));
          this.dialogRef?.close();
        },
      },
      header: 'Invia Atto',
      width: '70%',
    });
  }

  logFormErrors(form: FormGroup, parentKey = ''): void {
    Object.keys(form.controls).forEach((key) => {
      const control = form.get(key);
      console.log('ENTRATO IN LOGFORMERROR');
      if (control instanceof FormGroup) {
        // ricorsione per i sotto-gruppi
        console.log('ricorsione');

        this.logFormErrors(control, parentKey ? `${parentKey}.${key}` : key);
      } else {
        if (control && control.invalid) {
          console.log(`Invalid control: ${parentKey ? parentKey + '.' : ''}${key}`, control.errors);
          console.warn(`Invalid control: ${parentKey ? parentKey + '.' : ''}${key}`, control.errors);
        }
      }
    });
  }

  toggleFieldToReset({ event, fieldName }: ResetFieldEvent): void {
    if (event) {
      this.fieldsToReset.set([...this.fieldsToReset(), fieldName]);
    } else {
      this.fieldsToReset.set([...this.fieldsToReset().filter((f) => f !== fieldName)]);
    }
  }

  manageTariffario(hide: boolean) {
    this.hideTariffario = hide;
  }

  updateAttachments(attachments: FileItem[]) {
    this.fileItems = structuredClone(attachments);
  }

  resetFields(): void {
    const extra_fields = this.form?.get('extra_fields');
    this.fieldsToReset().forEach((field) => {
      const fieldCtrl = extra_fields?.get(field);
      if (fieldCtrl?.value) {
        fieldCtrl?.setValue(this.#ckEditorUtilsService.cleanText(fieldCtrl?.value));
      }
    });
    this.#notifService.addNotification('I campi selezionati sono stati ripuliti da eventuali spazi e invii multipli', 'success', 5000);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  downloadPromulga() {
    const atto = this.getAttoRequest() as AttoRequest;
    const data: ConfirmDialogConfig = {
      message: "Scaricare la promulga dell'atto selezionato?",
      selectable: true,
      selectionLabel: 'Scarica anche gli allegati',
      confirmLabel: 'Conferma',
      rejectLabel: 'Annulla',
      confirm: (selected: boolean | undefined) => {
        this.#store.dispatch(
          AttoActions.downloadPromulga({ atto_request: { ...atto, includeAttachments: selected ?? false } as AttoRequest, attachments: this.fileItems }),
        );
      },
    };

    this.dialogRef = this.#dialogService.open(ConfirmDialogComponent, {
      data,
      header: `Download promulga atto ${atto.numAtto ? 'n°' + atto.numAtto : ''}`,
      width: '30%',
      modal: true,
    });
  }

  abort(): void {
    const data: ConfirmDialogConfig = {
      message: "Sei sicuro di voler abbandonare la compilazione dell'atto? Tutti i dati inseriti andranno persi.",
      confirmLabel: 'Conferma',
      rejectLabel: 'Annulla',
      confirm: () => {
        window.history.back();
        //this.router.navigate(['/inserimento-atto']);
      },
    };

    this.#dialogService.open(ConfirmDialogComponent, { data, modal: true });
  }

  async save(): Promise<void> {
    const atto = this.getAttoRequest() as AttoRequest;
    const isPartI_II = this.#viewService.isPartI_IIType(this.tipo_atto?.text);
    const isPartIII_IV = this.#viewService.isPartIII_IVType(this.tipo_atto?.text);
    const showError = (isPartI_II && (!atto.numAtto || !atto.dtDataAtto)) || (isPartIII_IV && !atto.dsOggetto);

    if (showError) {
      let message = '';
      if (isPartI_II && (!atto.numAtto || !atto.dtDataAtto)) {
        message = 'Impossibile salvare, inserire numero e data';
      } else if (isPartIII_IV && !atto.dsOggetto) {
        message = 'Impossibile salvare, inserire oggetto';
      }

      this.#dialogService.open(MessageDialogComponent, {
        data: message,
        header: 'Errore salvataggio atto',
        modal: true,
      });

      return;
    }

    this.#store.dispatch(GestioneAttoActions.saveAtto({ atto_request: atto as AttoRequest, attachments: this.fileItems, action: 'save' }));
  }

  async openSendValidate(nextStatus: number) {
    console.log('OpenSendValidate');
    this.#store.dispatch(GestioneAttoActions.checkActNumberIsValid({ act_number_valid: false }));
    if (!(await this.handlePartIII_IVDialogMessages())) {
      return;
    }

    const attoRequest = this.getAttoRequest(nextStatus) as AttoRequest;
    this.#store.dispatch(GestioneAttoActions.checkActNumber({ atto_request: attoRequest, attachments: this.fileItems }));
    console.log('Fine OpenSendValidate');
  }

  async validate() {
    console.log('Validate');
    this.#store.dispatch(GestioneAttoActions.checkActNumberIsValid({ act_number_valid: false }));
    if (!(await this.handlePartIII_IVDialogMessages())) {
      return;
    }
    const attoRequest = this.getAttoRequest(5) as AttoRequest;
    this.#store.dispatch(GestioneAttoActions.checkActNumber({ atto_request: attoRequest, attachments: this.fileItems }));
    console.log('Fine Validate');
  }

  send(): void {
    this.#store.dispatch(AttoActions.sendAct({ atto: this.getAttoRequest() as AttoRequest, attachments: this.fileItems }));
  }

  pdfPreview() {
    const atto = this.getAttoRequest() as AttoRequest;
    this.#store.dispatch(AttoActions.pDFPreview({ atto_request: atto as AttoRequest, attachments: this.fileItems }));
  }

  pdfPreviewBCK(): void {
    const atto = this.getAttoRequest() as AttoRequest;
    const data: ConfirmDialogConfig = {
      message: "Scaricare l'anteprima in PDF dell'atto selezionato?",
      confirmLabel: 'Conferma',
      rejectLabel: 'Annulla',
      confirm: () => {
        const atto = this.getAttoRequest() as AttoRequest;
        this.#store.dispatch(AttoActions.pDFPreview({ atto_request: atto as AttoRequest, attachments: this.fileItems }));
      },
    };

    this.dialogRef = this.#dialogService.open(ConfirmDialogComponent, {
      data,
      header: `Download anteprima PDF atto ${atto.numAtto ? 'n°' + atto.numAtto : ''}`,
      width: '30%',
      modal: true,
    });
  }

  htmlPreview(): void {
    const atto = this.getAttoRequest() as AttoRequest;
    const data: ConfirmDialogConfig = {
      message: "Scaricare l'anteprima WEB dell'atto selezionato?",
      confirmLabel: 'Conferma',
      rejectLabel: 'Annulla',
      confirm: () => {
        this.#store.dispatch(AttoActions.hTMLPreview({ atto_request: atto as AttoRequest, attachments: this.fileItems }));
      },
    };

    this.dialogRef = this.#dialogService.open(ConfirmDialogComponent, {
      data,
      header: `Download anteprima WEB atto ${atto.numAtto ? 'n°' + atto.numAtto : ''}`,
      width: '30%',
      modal: true,
    });
  }

  calcolaTariffario() {
    const atto = this.getAttoRequest() as AttoRequest;
    this.#store.dispatch(GestioneAttoActions.getTariffarioAtto({ atto_request: atto as AttoRequest, attachments: this.fileItems }));
  }

  private getAttoRequest(fkStato: number | null = null): AttoRequest | null {
    return this.#viewService.buildRequest(
      this.tipo_atto as ListItem,
      this.form as FormGroup<AttoForm>,
      this.fileItems,
      fkStato ?? this.current_status ?? this.attoDetail?.()?.fK_STATO,
      this.act_id,
    );
  }

  private async handlePartIII_IVDialogMessages(): Promise<boolean> {
    const isPartIII_IV = this.#viewService.isPartIII_IVType(this.tipo_atto?.text);
    if (isPartIII_IV) {
      let field = '';
      let count = 0;

      if (this.formHasFieldAndIsEmpty('numero_determina')) {
        count++;
        field = 'Numero Determina';
      }

      if (this.formHasFieldAndIsEmpty('data_determina')) {
        count++;
        if (field.length > 0) {
          field = field + ', ';
        }
        field = field + 'Data Determina';
      }

      if (this.formHasFieldAndIsEmpty('cig')) {
        count++;
        if (field.length > 0) {
          field = field + ', ';
        }
        field = field + 'CIG';
      }

      if (this.formHasFieldAndIsEmpty('cup')) {
        count++;
        if (field.length > 0) {
          field = field + ', ';
        }
        field = field + 'CUP';
      }

      if (count > 0) {
        let message = '';
        if (count == 1) {
          message = `Il campo ${field} non è obbligatorio ai fini della validazione.<br />Se è necesario inserirlo, clicca su <strong>Annulla</strong> per tornare alla compilazione, <br />altrimenti clicca sul tasto <strong>Conferma</strong>.`;
        } else {
          message = `I campi ${field} non sono obbligatori ai fini della validazione.<br />Se è necesario inserirli, clicca su <strong>Annulla</strong> per tornare alla compilazione, <br />altrimenti clicca sul tasto <strong>Conferma</strong>.`;
        }
        this.dialogRef = this.#dialogService.open(ConfirmDialogComponent, {
          data: {
            message: message,
            confirmLabel: 'Conferma',
            rejectLabel: 'Annulla',
          },
          header: `${field} non inserito`,
          modal: true,
        });
        const confirmed = await firstValueFrom(this.dialogRef!.onClose.pipe());

        return confirmed;
      }
    }

    return true;
  }

  private formHasFieldAndIsEmpty(fieldName: string): boolean {
    return (this.extra_fields_form?.contains(fieldName) && !this.extra_fields_form?.get(fieldName)?.value) || false;
  }

  rejectItem() {
    if (this.actions.includes(AttoUserActions.Rifiuta)) {
      this.dialogRef = this.#dialogService.open(RifiutaAttoComponent, {
        inputValues: { id_atto: this.act_id },
        header: `Rifiuta Atto`,
        width: '80%',
        modal: true,
      });
    }
  }
}
