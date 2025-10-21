import { ConfirmDialogComponent } from '@components/layout/confirm-dialog/confirm-dialog.component';
import { ConfirmDialogConfig } from '@components/layout/confirm-dialog/types/confirm-dialog-config.type';
import { TableColumn } from '@components/layout/table/models/table-column.type';
import InserimentoAttoComponent from '@features/gestione-atto/inserimento-atto/inserimento-atto.component';
import { selectTypes } from '@features/gestione-atto/store';
import { GestioneAttoActions } from '@features/gestione-atto/store/gestione-atto.actions';
import { BollettinoAction } from '@features/ricerca-bollettini/types/bollettino-actions.enum';
import { BollettinoDetailResponse } from '@features/ricerca-bollettini/types/bollettino-response.type';
import { SottoTipologiaBollettino } from '@models/types/sotto-tipologia-bollettino';
import { TipologiaBollettino } from '@models/types/tipologia-bollettino';
import { Store } from '@ngrx/store';
import { BollettinoHttpService } from '@providers/services/http/bollettino-http.service';
// import { NotifService } from '@providers/services/notif.service';
import { AttoActions } from '@store/actions/atto.actions';
import { BollettinoActions } from '@store/actions/bollettino.actions';
import { selectAttoDetails } from '@store/selectors/atto.selector';
import {
  SaveBollettino,
  selectAttiAssociatiBollettino,
  selectBollettiniAssociabili,
  selectCopertinaBollettino,
  selectsottoTipoBollettino,
  selectTipologiaBollettino,
} from '@store/selectors/bollettino.selector';

import { CdkDragDrop, DragDropModule } from '@angular/cdk/drag-drop';
import { CommonModule, DatePipe } from '@angular/common';
import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  effect,
  inject,
  input,
  model,
  OnInit,
  signal,
  TemplateRef,
  viewChild,
} from '@angular/core';
import { rxResource, takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators, ValueChangeEvent } from '@angular/forms';
import { Router } from '@angular/router';

import { DialogService, DynamicDialogRef } from 'primeng/dynamicdialog';
import { combineLatest, debounceTime, filter, map } from 'rxjs';

import { AttiAssociabiliRequest } from '../models/atti-associabili-request.type';
import { AttiAssociabiliSearch } from '../models/atti-associabili-search.enum';
import { GalleriaBollettinoComponent } from './components/galleria-bollettino/galleria-bollettino.component';
import { GalleriaBollettinoConfig } from './components/galleria-bollettino/types/galleria-bollettino-config.type';
import { RicercaAttiBollettinoComponent } from './components/ricerca-atti-bollettino/ricerca-atti-bollettino.component';
import { AttoAssociabile, RemoveAttoAssociabileRequest } from './models/atto-associabile.type';
import { BollettinoFormGroup } from './models/bollettino-form.type';
import { GetBollettiniAssociabiliResponse } from './models/get-bollettini-associabili-models';
import { GetNewNumeroBollettinoRequest } from './models/get-bollettino-new-numero-models';
import { GetCopertinaRequest, GetCopertinaResponse } from './models/get-copertina-models';
import { AttiAssociati, SaveBollettinoRequest } from './models/save-bollettino-models';
import { CreazioneBollettinoGestioneAttiService } from './services/creazione-bollettino-gestione-atti.service';
import { CreazioneBollettinoViewService } from './services/creazione-bollettino-view.service';

@Component({
  selector: 'app-creazione-bollettino',
  imports: [CommonModule, ReactiveFormsModule, FormsModule, DatePipe, DragDropModule],
  templateUrl: './creazione-bollettino.component.html',
  styleUrl: './creazione-bollettino.component.scss',
  providers: [CreazioneBollettinoViewService, CreazioneBollettinoGestioneAttiService],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class CreazioneBollettinoComponent implements OnInit, AfterViewInit {
  // id = input<number>();
  bollettino = input<BollettinoDetailResponse | undefined>();

  readonly #dialogService = inject(DialogService);
  readonly #destroyRef = inject(DestroyRef);
  readonly #router = inject(Router);
  readonly #store = inject(Store);
  readonly #viewService = inject(CreazioneBollettinoViewService);
  readonly attiService = inject(CreazioneBollettinoGestioneAttiService);
  readonly #httpService = inject(BollettinoHttpService);

  dialogRef: DynamicDialogRef | null = null;

  searchTerm = model<string>('');

  selectedPt = 1;

  dataAttoTpl = viewChild('dataAttoTpl', { read: TemplateRef });
  dataInvioAttoTpl = viewChild('dataInvioAttoTpl', { read: TemplateRef });

  selectedTipologiaBollettino = signal<TipologiaBollettino | undefined>(undefined);
  selectedSottoTipologiaBollettino = signal<SottoTipologiaBollettino | undefined>(undefined);
  selectedBollettinoAssociato = signal<GetBollettiniAssociabiliResponse | undefined>(undefined);
  selectedCopertina = signal<GetCopertinaResponse | undefined>(undefined);
  selectedTrimestre = model<{ displayValue: string; year: number; month: number } | null>(null);

  bollettinoRequest: AttiAssociabiliRequest = {
    attoAssociableSearchType: AttiAssociabiliSearch.VALIDATI_PARTE_I_II_TUTTI,
  };

  columns?: TableColumn[];

  form = signal<BollettinoFormGroup | undefined>(undefined);
  types = toSignal(this.#store.select(selectTipologiaBollettino).pipe(filter((types) => !!types && !!types.length)), { initialValue: [] });
  subTypes = toSignal(this.#store.select(selectsottoTipoBollettino).pipe(filter((types) => !!types && !!types.length)), { initialValue: [] });
  covers = toSignal(this.#store.select(selectCopertinaBollettino).pipe(filter((covers) => !!covers && !!covers.length)), { initialValue: [] });
  bollettiniAssociabili = toSignal(this.#store.select(selectBollettiniAssociabili), { initialValue: [] });

  attiAssociati = toSignal(this.#store.select(selectAttiAssociatiBollettino).pipe(filter((atti): atti is AttoAssociabile[] => !!atti && !!atti.length)), {
    initialValue: [],
  });

  newNumeroRequest = signal<GetNewNumeroBollettinoRequest | null>(null);
  showResetDefaultOrderBtn = signal<boolean>(false);

  quarterResource = rxResource({
    params: () => {
      const bollettino = this.selectedBollettinoAssociato();

      // Se bollettino non valido, ritorna undefined
      // rxResource NON farà la chiamata HTTP
      if (!bollettino?.text || bollettino.text.length < 10) {
        return undefined;
      }

      // Estraggo e valido la data
      const dateString = bollettino.text.slice(-10);
      const [day, month, year] = dateString.split('/').map(Number);

      // Creo la data
      const date = new Date(year, month - 1, day);

      return !isNaN(date.getTime()) ? { date } : undefined;
    },
    stream: ({ params }) => this.#httpService.pastQuarterByDate(params.date),
  });

  newNumeroResource = rxResource({
    params: () => {
      const request = this.newNumeroRequest();
      if (!request || !request.publishDate) return;
      return { request };
    },
    stream: ({ params }) => this.#httpService.getBollettinoNewNumero(params?.request),
  });

  constructor() {
    effect(() => {
      if (this.quarterResource.hasValue()) {
        const trimestre = this.quarterResource.value();
        this.form()?.get('trimestre')?.patchValue(trimestre);

        this.setTrimestre(trimestre);
      }
    });

    effect(() => {
      if (this.newNumeroResource.hasValue()) {
        const newNumero = this.newNumeroResource.value();
        this.form()?.get('numburv')?.patchValue(newNumero);
      }
    });

    effect(() => {
      const attiAssociati = this.attiAssociati();
      this.attiService.atti.set(attiAssociati);
    });

    this.#store
      .select(SaveBollettino)
      .pipe(takeUntilDestroyed())
      .subscribe((result) => {
        if (result) {
          const idBollettino = this.bollettino()?.id ?? result.ret_value;
          this.#router.navigateByUrl('/Bollettino/Composizione/' + idBollettino);
        }
      });

    combineLatest([
      this.#store.select(selectAttoDetails).pipe(filter((atto) => !!atto)),
      this.#store.select(selectTypes).pipe(filter((types) => !!types && !!types.length)),
    ])
      .pipe(
        map(([attoDetail, types]) => {
          this.dialogRef = this.#dialogService.open(InserimentoAttoComponent, {
            inputValues: {
              types,
              attoDetail,
              data: { tipo_atto: types.find((t) => t.value === attoDetail.fK_TIPO_ATTO) },
              popupMode: true,
            },
            modal: true,
            closable: true,
            width: '80%',
          });

          return this.dialogRef?.onClose;
        }),
        takeUntilDestroyed(),
      )
      .subscribe({
        next: () => (this.dialogRef = null),
      });
  }

  check(): void {
    console.log('parte = ' + this.bollettinoRequest.attoAssociableSearchType);
  }

  ngOnInit(): void {
    this.form.set(this.#viewService.bollettinoForm());

    this.form()!
      .events.pipe(
        filter((event) => event instanceof ValueChangeEvent),
        debounceTime(500),
        takeUntilDestroyed(this.#destroyRef),
      )
      .subscribe({
        next: (event) => {
          if (event.source instanceof FormGroup) {
            console.log('Form changed (signal effect):', event);
            const formGroup = event.source as FormGroup;
            Object.keys(formGroup.controls).forEach((controlName) => {
              this.handleFormChanges(controlName, event.value);
            });
          } else if (event.source instanceof FormControl) {
            const controlName = this.#viewService.getControlName(this.form()!, event.source);
            if (!controlName) return;
            console.log(`Form changed by ${controlName} (signal effect):`, event);
            this.handleFormChanges(controlName, (event as ValueChangeEvent<unknown>).value);
          }
        },
      });

    if (this.bollettino()) {
      const formData = this.#viewService.mapBollettinoToForm(this.bollettino()!);
      // this.initEditMode();

      // setTimeout(() => {
      this.form.update((form) => {
        form?.patchValue(formData);
        return form;
      });
      // }, 2000);

      const { trimestre, anno } = this.bollettino()!;
      this.setTrimestre(trimestre && anno ? `${anno}_${trimestre}` : null);

      this.form()?.get('idTypeCopertina')?.setValidators([Validators.required]);

      if (this.bollettino()?.statoId !== 9) {
        this.form()?.disable();
      }
    }

    this.#store.dispatch(BollettinoActions.getTipologiaBollettino({ idtypebollettino: null }));
  }

  ngAfterViewInit(): void {
    this.getColumnsPt1();
  }

  onChangeTipologiaBollettino(selectedIdType: number | null | undefined): void {
    const idType = Number(selectedIdType);

    this.resetFieldsOnIdTypeChange(idType);

    this.selectedTipologiaBollettino.set(this.types()?.find((t) => t.id === idType));
    this.selectedSottoTipologiaBollettino.set(undefined);
    this.selectedBollettinoAssociato.set(undefined);
    this.selectedCopertina.set(undefined);

    this.bollettinoRequest = {
      ...this.bollettinoRequest,
      tipoBollettinoid: idType ?? undefined,
      sottoTipoBollettinoid: undefined,
    };

    //Logica per contattare be per reperire sotto tipologia del bollettino
    if (this.selectedTipologiaBollettino()?.hasSottotipologia && idType) {
      this.#store.dispatch(BollettinoActions.getSottoTipoBollettino({ idTipoBollettino: idType }));
    }

    if (!this.bollettino()) {
      if (this.isSupplemento(idType)) {
        this.handleIdTypeSupplemento();
      } else {
        this.handleOtherIdTypes();
      }
    }

    this.getCopertine();
  }

  onChangeSottotipologiaBollettino(selectedIdSubType: number | null | undefined): void {
    const idSubType = Number(selectedIdSubType);
    this.selectedSottoTipologiaBollettino.set(this.subTypes()?.find((t) => t.id === idSubType));
    this.selectedBollettinoAssociato.set(undefined);
    this.selectedTrimestre.set(null);

    this.bollettinoRequest = {
      ...this.bollettinoRequest,
      sottoTipoBollettinoid: idSubType ?? undefined,
    };

    // if (!this.bollettino()) {
    if (this.selectedSottoTipologiaBollettino()?.hasTrimestre) {
      this.form()?.get('trimestre')?.setValidators([Validators.required]);
    } else {
      this.form()?.get('trimestre')?.clearValidators();
      this.form()?.get('trimestre')?.patchValue(null);
    }
    // }
    //  else {
    //   /* bollettino del personale */
    //   const trimestre = this.form()?.get('trimestre')?.value;
    //   if (id === 2 && trimestre) {
    //     this.onChangeTrimestre(trimestre);
    //   }
    // }

    const publishDate = this.form()?.get('publishDate')?.value;
    if (publishDate && idSubType) {
      const request = {
        publishDate: new Date(publishDate).toISOString(),
        idSubType,
      };

      this.#store.dispatch(BollettinoActions.getBollettiniAssociabili({ request }));
    }

    this.getCopertine();
  }

  onChangeBollettinoAssociato(selected: string | null | undefined): void {
    const { publishDate, idType } = this.form()!.getRawValue();
    const getNewNumeroBollettinoRequest: GetNewNumeroBollettinoRequest = {
      idTipoBollettino: Number(idType),
      publishDate: publishDate ? new Date(publishDate).toISOString() : null,
      numberBollettinoParent: Number(selected) || null,
    };

    if (this.bollettino()?.id) {
      getNewNumeroBollettinoRequest.idBollettino = this.bollettino()?.id;
    }

    this.newNumeroRequest.set(getNewNumeroBollettinoRequest);
    this.selectedBollettinoAssociato.set(this.bollettiniAssociabili()?.find((b) => b.value === selected));
  }

  // onChangeTrimestre(trimestre: string | null | undefined): void {
  //   /* bollettino del personale */
  //   if (this.selectedSottoTipologiaBollettino?.id === 2 && trimestre) {
  //     const idAttiAssociatiBollettino: number[] = [...(this.bollettino()?.lst_atti?.map((atto) => atto.codInternoAtto) || [])] as number[];
  //     const idSelectedAttiAssociati: number[] = [...new Set(this.selectedItems.values.map((a) => a.codInternoAtto))] as number[];
  //     const lstIdsAttiToExclude = [...new Set([...idAttiAssociatiBollettino, ...idSelectedAttiAssociati])] as number[];
  //     this.#store.dispatch(BollettinoActions.getAttiAssociabili({ request: { ...this.bollettinoRequest, trimestre, lstIdsAttiToExclude } }));
  //   }
  // }

  onChangeTrimestre(trimestre: string | null | undefined): void {
    this.setTrimestre(trimestre);
  }

  onChangeCopertina(selectedIdCopertina: number | null | undefined): void {
    const coverId = Number(selectedIdCopertina);
    this.selectedCopertina.set(this.covers()?.find((c) => c.id === coverId));
  }

  onChangeDataPubblicazione(date: string | null | undefined): void {
    const { idType } = this.form()!.getRawValue();
    if (date && idType) {
      if (this.bollettinoRequest.sottoTipoBollettinoid) {
        const request = {
          publishDate: new Date(date).toISOString(),
          idSubType: this.bollettinoRequest.sottoTipoBollettinoid,
        };

        this.#store.dispatch(BollettinoActions.getBollettiniAssociabili({ request }));
      }

      // se non è supplemento o se è supplemento ma sono stati selezionati sia la sottotipologia che il bollettino associato
      if (!this.isSupplemento(idType) || (this.isSupplemento(idType) && this.selectedSottoTipologiaBollettino() && this.selectedBollettinoAssociato())) {
        // trigger check cambio numero bollettino
        this.onChangeBollettinoAssociato(this.selectedBollettinoAssociato()?.value ?? null);
      }
    }
  }

  onChangeMultiVolume(): void {
    this.form()?.get('numVolume')?.patchValue(null);
  }

  getCopertine(): void {
    const getCopertinaRequest: GetCopertinaRequest = {
      idTipoBollettino: this.selectedTipologiaBollettino()?.id ?? undefined,
      idSottoTipoBollettino: this.selectedSottoTipologiaBollettino()?.id ?? undefined,
    };

    this.#store.dispatch(BollettinoActions.getCopertinaBollettino({ getCopertinaRequest }));
  }

  pt1Selected(): void {
    this.selectedPt = 1;
    this.attiService.filters.update(() => ({ attoSearchType: AttiAssociabiliSearch.VALIDATI_PARTE_I_II_TUTTI, term: '' }));
    this.searchTerm.set('');
    this.bollettinoRequest = {
      ...this.bollettinoRequest,
      attoAssociableSearchType: AttiAssociabiliSearch.VALIDATI_PARTE_I_II_TUTTI,
    };

    this.getColumnsPt1();
  }

  pt2Selected(): void {
    this.selectedPt = 2;
    this.attiService.filters.update(() => ({ attoSearchType: AttiAssociabiliSearch.VALIDATI_PARTE_III_IV_TUTTI, term: '' }));
    this.searchTerm.set('');

    this.bollettinoRequest = {
      ...this.bollettinoRequest,
      attoAssociableSearchType: AttiAssociabiliSearch.VALIDATI_PARTE_III_IV_TUTTI,
    };

    this.getColumnsPt2();
  }

  getValue(item: AttoAssociabile, prop: string) {
    return item[prop as keyof AttoAssociabile];
  }

  getColumnsPt1(): void {
    this.columns = [...this.#viewService.getColumnsPt1(this.dataAttoTpl()!, this.dataInvioAttoTpl()!), ...this.#viewService.getActionColumns()];
  }

  getColumnsPt2(): void {
    this.columns = [...this.#viewService.getColumnsPt2(this.dataAttoTpl()!, this.dataInvioAttoTpl()!), ...this.#viewService.getActionColumns()];
  }

  //METODI PER DRAG DROP E BOTTONI SU TABELLA
  /* sortByPosition(): void {
      this.AttiAssociabili = this.AttiAssociabiliT.toSorted((a, b) => a.ordinamento - b.ordinamento);
      this.updatePositions();
      // this.AttiAssociabiliT.sort((a, b) => a.ordinamento - b.ordinamento);
    }
  
    sortByDefault(): void {
      this.AttiAssociabiliT = this.AttiAssociabiliT.toSorted((a, b) =>
        a.nomeFile!.localeCompare(b.nomeFile!, undefined, { numeric: true, sensitivity: 'base' }),
      );
      this.updatePositions();
    } */

  updatePositions(): void {
    const { tipoBollettinoid: idType, sottoTipoBollettinoid: idSubType } = this.bollettinoRequest;
    const atti = this.attiService.atti().map((el) => ({ idAtto: el.codInternoAtto!, order: el.numOrdinamentoInBurv! }));
    const request = { atti, idBurv: this.bollettino()!.id, idType: idType ?? 0, idSubType: idSubType ?? 0 };
    this.#store.dispatch(BollettinoActions.reorderAtti(request));
    // this.selectedItems().values = this.selectedItems().values.map((el, i) => ({ ...el, ordinamento: i }));
  }

  onRemoveAct(index: number, atto: AttoAssociabile): void {
    const data: ConfirmDialogConfig = {
      message: "Sei sicuro di voler rimuovere l'associazione per questo atto?",
      confirm: () => {
        // se è un atto già associato va rimosso a BE
        if (this.bollettino()?.lst_atti.some((a) => a.codInternoAtto === atto.codInternoAtto)) {
          const { idType, idSubType } = this.form()!.getRawValue();
          const request: RemoveAttoAssociabileRequest = {
            idBurv: this.bollettino()!.id,
            idTipoBollettino: Number(idType),
            idSottoTipoBollettino: Number(idSubType),
            idsAtto: [atto.codInternoAtto!],
          };
          this.#store.dispatch(BollettinoActions.disassociaAtti({ request }));
        } else {
          // altrimenti lo rimuoviamo solamente dalla lista corrente
          // this.selectedItems().values = this.selectedItems().values.toSpliced(index, 1);
          this.updatePositions();
        }
      },
    };
    this.dialogRef = this.#dialogService.open(ConfirmDialogComponent, {
      data,
      width: '30%',
      header: 'Conferma disassociazione atto da bollettino',
    });
  }

  onDrop(event: CdkDragDrop<AttoAssociabile[]>) {
    const { previousIndex, currentIndex } = event;
    if (previousIndex === currentIndex) return;
    this.attiService.updateOrderProp(event);
    this.updatePositions();
    this.showResetDefaultOrderBtn.set(true);
  }

  resetOrder(): void {
    const request = {
      idBurv: this.bollettino()!.id,
      idType: this.bollettinoRequest.tipoBollettinoid!,
      idSubType: this.bollettinoRequest.sottoTipoBollettinoid!,
    };

    this.#store.dispatch(BollettinoActions.resetDefaultOrder(request));
    this.showResetDefaultOrderBtn.set(false);
  }

  salva(): void {
    const saveBollettinoRequest = this.getBollettinoRequest(9);
    this.#store.dispatch(BollettinoActions.saveBollettino({ saveBollettinoRequest }));
  }

  toConfirm(): void {
    const data: ConfirmDialogConfig = {
      message: `Sei sicuro di impostare il bollettino come "Da Confermare"?`,
      confirmLabel: 'Conferma',
      rejectLabel: 'Annulla',
      confirm: () => {
        const saveRequest = this.getBollettinoRequest(14);
        this.#store.dispatch(
          BollettinoActions.saveAndUpdateStatus({
            saveRequest,
            id: this.bollettino()!.id,
            request: { typeId: this.bollettino()!.tipoBollettinoId, subTypeId: this.bollettino()!.sottoTipoBollettinoId },
            action: BollettinoAction.DaConfermare,
          }),
        );
      },
    };

    this.dialogRef = this.#dialogService.open(ConfirmDialogComponent, {
      data,
      header: 'Da confermare',
      width: '30%',
      modal: true,
    });
  }

  confirm(): void {
    const data: ConfirmDialogConfig = {
      message: `Sei sicuro di impostare il bollettino come "Disponibile per firma"?`,
      confirmLabel: 'Conferma',
      rejectLabel: 'Annulla',
      confirm: () => {
        this.#store.dispatch(
          BollettinoActions.saveAndUpdateStatus({
            id: this.bollettino()!.id,
            request: { typeId: this.bollettino()!.tipoBollettinoId, subTypeId: this.bollettino()!.sottoTipoBollettinoId },
            action: BollettinoAction.Conferma,
          }),
        );
      },
    };

    this.dialogRef = this.#dialogService.open(ConfirmDialogComponent, {
      data,
      header: 'Conferma',
      width: '30%',
      modal: true,
    });
  }

  private getBollettinoRequest(idStato: number): SaveBollettinoRequest {
    const allSelected = this.attiService.atti()!.filter((item) => item.codInternoAtto !== undefined);

    const tipo1 = allSelected.filter((item) => item.bollettinoAttiAssociablesSearchType === 1);
    const tipo2 = allSelected.filter((item) => item.bollettinoAttiAssociablesSearchType === 2);

    const attiAssociati: AttiAssociati[] = [...tipo1, ...tipo2].map((item, index) => ({
      idAtto: item.codInternoAtto as number,
      order: item.numOrdinamentoInBurv ?? index + 1,
    }));

    const saveBollettinoRequest: SaveBollettinoRequest = this.#viewService.createSaveRequest(this.form()!, attiAssociati, idStato, this.selectedCopertina());
    return saveBollettinoRequest;
  }

  // Metodo placeholder per invio del form o salvataggio dati
  /* onSubmit(): void {
    
  }*/

  openRicercaAttiBollettino() {
    const idAttiAssociatiBollettino: number[] = [...(this.bollettino()?.lst_atti?.map((atto) => atto.codInternoAtto) || [])] as number[];
    const idSelectedAttiAssociati: number[] = [...new Set(this.attiService.atti()?.map((a) => a.codInternoAtto))] as number[];
    const lstIdsAttiToExclude = [...new Set([...idAttiAssociatiBollettino, ...idSelectedAttiAssociati])] as number[];
    const trimestre = this.form()?.get('trimestre')?.value;
    if (trimestre) {
      this.bollettinoRequest = { ...this.bollettinoRequest, trimestre };
    }
    this.bollettinoRequest = { ...this.bollettinoRequest, lstIdsAttiToExclude };

    this.dialogRef = this.#dialogService.open(RicercaAttiBollettinoComponent, {
      data: {
        request: this.bollettinoRequest,
        columns:
          this.bollettinoRequest.attoAssociableSearchType === AttiAssociabiliSearch.VALIDATI_PARTE_I_II_TUTTI
            ? this.#viewService.getColumnsPt1(this.dataAttoTpl()!, this.dataInvioAttoTpl()!)
            : this.#viewService.getColumnsPt2(this.dataAttoTpl()!, this.dataInvioAttoTpl()!),
        selectedItems: this.attiService.atti(),
        onConfirm: (atti: AttoAssociabile[]) => {
          const attiRequest = {
            idBurv: this.bollettino()!.id,
            idType: this.bollettinoRequest.tipoBollettinoid!,
            idSubType: this.bollettinoRequest.sottoTipoBollettinoid!,
            idsAtti: [...new Set([...this.attiService.atti()!.map((a) => a.codInternoAtto!), ...atti.map((a) => a.codInternoAtto!)])],
          };
          this.#store.dispatch(BollettinoActions.associaAtti(attiRequest));
          this.showResetDefaultOrderBtn.set(false);
          this.dialogRef?.close();
          this.dialogRef = null;
        },
      },
      header: 'Ricerca Atti Associabili',
      width: '90%',
      height: '90%',
      modal: true,
      closable: true,
    });
  }

  openAnteprimaPdf() {
    if (this.bollettino()?.id) {
      const request = this.getBollettinoRequest(this.bollettino()!.statoId);
      this.#store.dispatch(BollettinoActions.previewPdf({ request }));
    }
  }

  openAnteprimaHtml() {
    if (this.bollettino()?.id) {
      const request = this.getBollettinoRequest(this.bollettino()!.statoId);
      this.#store.dispatch(BollettinoActions.previewHtml({ request }));
    }
  }

  handleDiscard(): void {
    const data: ConfirmDialogConfig = {
      message: 'Sei sicuro di voler annullare le modifiche? Tutti i dati non salvati andranno persi.',
      confirmLabel: 'Conferma',
      rejectLabel: 'Annulla',
      confirm: () => {
        this.#router.navigateByUrl('/');
      },
    };

    this.dialogRef = this.#dialogService.open(ConfirmDialogComponent, {
      data,
      header: 'Annulla modifiche',
      width: '30%',
      modal: true,
    });
  }

  saveDisabled() {
    const { publishDate, idType, idSubType, trimestre, numberBurvParent } = this.form()!.getRawValue();
    if (!publishDate || !idType) {
      return true;
    } else {
      // se hai selezionato Supplemento come tipologia bollettino
      if (idType === 2) {
        return !idSubType || !numberBurvParent || !trimestre;
      }

      return false;
    }
  }

  openGallery(): void {
    const data: GalleriaBollettinoConfig = {
      confirm: (idImgCopertinaGallery: number | null | undefined) => {
        this.form()?.get('idImgCopertinaGallery')?.patchValue(idImgCopertinaGallery);
        this.dialogRef?.close();
      },
    };

    this.dialogRef = this.#dialogService.open(GalleriaBollettinoComponent, {
      data,
      header: 'Galleria Bollettino',
      width: '70%',
      height: '70%',
      modal: true,
    });
  }

  openAttoDetails(id: number): void {
    if (this.bollettino()?.statoId === 9) {
      this.#store.dispatch(AttoActions.getAttoById({ id }));
      this.#store.dispatch(GestioneAttoActions.getTypes());
    }
  }

  onChangeSearchTerm(term: string): void {
    this.attiService.filters.update(({ attoSearchType }) => ({ attoSearchType, term }));
  }

  private handleFormChanges(controlName: string | null, value: unknown): void {
    if (!controlName) return;
    switch (controlName) {
      case 'publishDate': {
        const { publishDate } = value as { publishDate: string | null | undefined };
        this.onChangeDataPubblicazione(publishDate as string | null | undefined);
        break;
      }
      case 'idType': {
        const { idType } = value as { idType: number | null | undefined };
        this.onChangeTipologiaBollettino(idType as number | null | undefined);
        break;
      }
      case 'idSubType': {
        const { idSubType } = value as { idSubType: number | null | undefined };
        this.onChangeSottotipologiaBollettino(idSubType as number | null | undefined);
        break;
      }
      case 'numberBurvParent': {
        const { numberBurvParent } = value as { numberBurvParent: string | null | undefined };
        this.onChangeBollettinoAssociato(numberBurvParent as string | null | undefined);
        break;
      }
      case 'trimestre': {
        const { trimestre } = value as { trimestre: string | null | undefined };
        this.onChangeTrimestre(trimestre as string | null | undefined);
        break;
      }
      case 'idTypeCopertina': {
        const { idTypeCopertina } = value as { idTypeCopertina: number | null | undefined };
        this.onChangeCopertina(idTypeCopertina as number | null | undefined);
        break;
      }
      case 'fgMultivolume': {
        this.onChangeMultiVolume();
        break;
      }
      default:
        break;
    }
  }

  private isSupplemento(idType: number | null | undefined): boolean {
    return idType === 2;
  }

  private handleIdTypeSupplemento(): void {
    if (this.selectedTipologiaBollettino()?.hasSottotipologia) {
      this.form()?.get('idSubType')?.setValidators([Validators.required]);
    }

    if (this.selectedTipologiaBollettino()?.hasTipologiaAssociabile) {
      this.form()?.get('numberBurvParent')?.setValidators([Validators.required]);
    }

    this.form()?.get('fgMultivolume')?.reset();
    this.form()?.get('numVolume')?.reset();
  }

  private handleOtherIdTypes(): void {
    if (!this.selectedTipologiaBollettino()?.hasMultiVolume) {
      this.form()?.get('fgMultivolume')?.patchValue(null);
    }

    this.form()?.get('idSubType')?.reset();
    this.form()?.get('numberBurvParent')?.reset();
    this.form()?.get('trimestre')?.reset();
    this.form()?.get('idSubType')?.clearValidators();
    this.form()?.get('numberBurvParent')?.clearValidators();
    this.form()?.get('trimestre')?.clearValidators();

    // trigger change per prendere il nuovo numero bollettino
    this.onChangeBollettinoAssociato(null);
  }

  private idTypeHasChanged(newIdType: number | null | undefined): boolean {
    return this.selectedTipologiaBollettino()?.id !== newIdType;
  }

  private resetFieldsOnIdTypeChange(newIdType: number | null | undefined): void {
    if (this.idTypeHasChanged(newIdType)) {
      this.form()?.get('numburv')?.reset();
      this.form()?.get('idTypeCopertina')?.reset();
      this.form()?.get('idImgCopertinaGallery')?.reset();

      if (this.isSupplemento(this.selectedTipologiaBollettino()?.id)) {
        this.form()?.get('fgMultivolume')?.reset();
        this.form()?.get('numVolume')?.reset();
      } else {
        this.form()?.get('idSubType')?.reset();
        this.form()?.get('numberBurvParent')?.reset();
        this.form()?.get('trimestre')?.reset();
      }
    }
  }

  private setTrimestre(trimestre: string | null | undefined): void {
    if (!trimestre) return;
    let trimestreText = '';
    const [year, month] = trimestre.split('_').map((n: string) => Number(n));
    if (month === 1) trimestreText = `I Trimestre ${year}`;
    else if (month === 4) trimestreText = `II Trimestre ${year}`;
    else if (month === 7) trimestreText = `III Trimestre ${year}`;
    else if (month === 10) trimestreText = `IV Trimestre ${year}`;

    this.selectedTrimestre.set({ displayValue: trimestreText, year, month });
  }

  private initEditMode(): void {
    if (this.bollettino()) {
      const bollettino = this.bollettino();
      const { tipoBollettinoId: idTipoBollettino, sottoTipoBollettinoId: idSubType, dataPubblicazione: publishDate } = bollettino!;
      if (idTipoBollettino) {
        if (idTipoBollettino === 2) {
          this.#store.dispatch(BollettinoActions.getSottoTipoBollettino({ idTipoBollettino }));
        }
        this.#store.dispatch(BollettinoActions.getCopertinaBollettino({ getCopertinaRequest: { idTipoBollettino, idSottoTipoBollettino: idSubType } }));
      }

      if (idSubType) {
        this.#store.dispatch(BollettinoActions.getBollettiniAssociabili({ request: { publishDate: publishDate.toString(), idSubType } }));
      }
    }
  }
}
