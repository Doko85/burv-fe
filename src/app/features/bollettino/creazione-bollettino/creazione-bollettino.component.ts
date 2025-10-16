import { ConfirmDialogComponent } from '@components/layout/confirm-dialog/confirm-dialog.component';
import { ConfirmDialogConfig } from '@components/layout/confirm-dialog/types/confirm-dialog-config.type';
import { TableColumn } from '@components/layout/table/models/table-column.type';
import InserimentoAttoComponent from '@features/gestione-atto/inserimento-atto/inserimento-atto.component';
import { selectTypes } from '@features/gestione-atto/store';
import { GestioneAttoActions } from '@features/gestione-atto/store/gestione-atto.actions';
import { BollettinoDetailResponse } from '@features/ricerca-bollettini/types/bollettino-response.type';
import { GridData } from '@models/types/grid-data.type';
import { ListItem } from '@models/types/list-item.type';
import { SottoTipologiaBollettino } from '@models/types/sotto-tipologia-bollettino';
import { TipologiaBollettino } from '@models/types/tipologia-bollettino';
import { Store } from '@ngrx/store';
// import { NotifService } from '@providers/services/notif.service';
import { AttoActions } from '@store/actions/atto.actions';
import { BollettinoActions } from '@store/actions/bollettino.actions';
import { selectAttoDetails } from '@store/selectors/atto.selector';
import {
  SaveBollettino,
  selectBollettiniAssociabili,
  selectBollettino,
  selectBollettinoNewNumero,
  selectCopertinaBollettino,
  selectsottoTipoBollettino,
  selectTipologiaBollettino,
  selectTrimestri,
} from '@store/selectors/bollettino.selector';

import { CdkDragDrop, DragDropModule, moveItemInArray } from '@angular/cdk/drag-drop';
import { CommonModule, DatePipe } from '@angular/common';
import { AfterViewInit, Component, DestroyRef, effect, inject, input, model, OnInit, signal, TemplateRef, viewChild } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';

import { DialogService, DynamicDialogRef } from 'primeng/dynamicdialog';
import { combineLatest, debounceTime, distinctUntilChanged, filter, map, Observable } from 'rxjs';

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
import { CreazioneBollettinoViewService } from './services/creazione-bolletino-view.service';

@Component({
  selector: 'app-creazione-bollettino',
  imports: [CommonModule, ReactiveFormsModule, FormsModule, DatePipe, DragDropModule],
  templateUrl: './creazione-bollettino.component.html',
  styleUrl: './creazione-bollettino.component.scss',
  providers: [CreazioneBollettinoViewService],
})
export default class CreazioneBollettinoComponent implements OnInit, AfterViewInit {
  id = input<number>();

  readonly #dialogService = inject(DialogService);
  readonly #destroyRef = inject(DestroyRef);
  readonly #router = inject(Router);
  readonly #store = inject(Store);
  readonly #viewService = inject(CreazioneBollettinoViewService);
  // readonly #notifService = inject(NotifService);

  dialogRef: DynamicDialogRef | null = null;

  bollettino: BollettinoDetailResponse | undefined;

  searchTerm = model<string>('');
  selectedCopertina: GetCopertinaResponse | undefined;

  selectedPt = 1;

  dataAttoTpl = viewChild('dataAttoTpl', { read: TemplateRef });
  dataInvioAttoTpl = viewChild('dataInvioAttoTpl', { read: TemplateRef });
  dataInsertAttoTpl = viewChild('dataInsertAttoTpl', { read: TemplateRef });

  tipologieBollettino$: Observable<TipologiaBollettino[] | undefined>;
  sottoTipologieBollettino$: Observable<SottoTipologiaBollettino[] | undefined>;
  copertine$: Observable<GetCopertinaResponse[] | undefined>;
  selectedTipologiaBollettino: TipologiaBollettino | undefined;
  selectedSottoTipologiaBollettino: SottoTipologiaBollettino | undefined;
  selectedBollettinoAssociato: GetBollettiniAssociabiliResponse | undefined;
  bollettiniOrdinariSupplemento$: Observable<GetBollettiniAssociabiliResponse[] | undefined>;
  trimestri$: Observable<ListItem[] | undefined>;

  selectedItems = signal<GridData<AttoAssociabile>>({
    totalCount: 0,
    values: [],
  });

  filteredItems = signal<AttoAssociabile[]>([]);

  bollettinoRequest: AttiAssociabiliRequest = {
    attoAssociableSearchType: AttiAssociabiliSearch.VALIDATI_PARTE_I_II_TUTTI,
  };

  columns?: TableColumn[];

  form: BollettinoFormGroup | undefined;

  constructor() {
    this.tipologieBollettino$ = this.#store.select(selectTipologiaBollettino);
    this.sottoTipologieBollettino$ = this.#store.select(selectsottoTipoBollettino);
    this.copertine$ = this.#store.select(selectCopertinaBollettino);
    this.trimestri$ = this.#store.select(selectTrimestri);
    this.bollettiniOrdinariSupplemento$ = this.#store.select(selectBollettiniAssociabili);

    effect(() => {
      const lowerSearch = this.searchTerm().toLowerCase();

      const selectedItems = { values: [...this.selectedItems().values], totalCount: this.selectedItems().totalCount } as GridData<AttoAssociabile>;
      if (this.bollettinoRequest.attoAssociableSearchType) {
        selectedItems.values = [
          ...selectedItems.values.filter((item) => item.bollettinoAttiAssociablesSearchType === this.bollettinoRequest.attoAssociableSearchType),
        ];
        selectedItems.totalCount = selectedItems.values.length;
      }

      this.filteredItems.set(
        selectedItems.values.filter(
          (item) =>
            item.oggetto?.toLowerCase().includes(lowerSearch) ||
            item.codInternoAtto?.toString().toLowerCase().includes(lowerSearch) ||
            item.numAtto?.toString().toLowerCase().includes(lowerSearch),
        ),
      );
    });

    this.#store
      .select(selectBollettinoNewNumero)
      .pipe(takeUntilDestroyed())
      .subscribe({
        next: (numeroBollettino) => this.form?.get('numburv')?.setValue(numeroBollettino || ''),
      });

    this.#store
      .select(SaveBollettino)
      .pipe(takeUntilDestroyed())
      .subscribe((result) => {
        if (result) {
          this.#router.navigateByUrl('/Bollettino/Composizione/' + result.ret_value);
        }
      });

    this.#store
      .select(selectBollettino)
      .pipe(
        filter((bollettino) => !!bollettino),
        takeUntilDestroyed(),
      )
      .subscribe({
        next: (bollettino) => {
          this.bollettino = bollettino;
          this.form = this.#viewService.bollettinoForm(bollettino);
          this.setupStaticFormListeners();
          this.setupIdTypeChangeFormListeners();
          // this.setupIdSubTypeChangeFormListeners();
          this.setupMultiVolumeFormListeners();

          this.form.get('idTypeCopertina')?.updateValueAndValidity({ emitEvent: true });
          this.form.get('idType')?.updateValueAndValidity({ emitEvent: true });
          this.form.get('idSubType')?.updateValueAndValidity({ emitEvent: true });

          this.selectedItems.set({ values: [...(bollettino?.lst_atti ?? [])], totalCount: bollettino?.lst_atti?.length ?? 0 });
          this.getCopertine();
        },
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
    if (this.id()) {
      this.#store.dispatch(BollettinoActions.getBollettinoDetails({ id: +this.id()! }));
    } else {
      this.form = this.#viewService.bollettinoForm();
      this.setupStaticFormListeners();
    }

    this.#store.dispatch(BollettinoActions.getTipologiaBollettino({ idtypebollettino: null }));
    this.#store.dispatch(BollettinoActions.getTrimestri());
  }

  ngAfterViewInit(): void {
    this.getColumnsPt1();
  }

  onChangeTipologiaBollettino(idType: number | null | undefined, tipologieBollettino: TipologiaBollettino[] | undefined): void {
    const id = Number(idType);
    this.selectedTipologiaBollettino = tipologieBollettino?.find((t) => t.id === id);
    this.selectedSottoTipologiaBollettino = undefined;

    this.form?.get('numburv')?.reset();
    this.form?.get('idTypeCopertina')?.reset();

    if (this.form?.get('idSubType')) {
      this.form?.get('idSubType')?.reset();
    }

    if (this.form?.get('numberBurvParent')) {
      this.form?.get('numberBurvParent')?.reset();
    }

    this.bollettinoRequest = {
      ...this.bollettinoRequest,
      tipoBollettinoid: id ?? undefined,
      sottoTipoBollettinoid: undefined,
    };

    //Logica per contattare be per reperire sotto tipologia del bollettino
    if (this.selectedTipologiaBollettino?.hasSottotipologia && id) {
      this.#store.dispatch(BollettinoActions.getSottoTipoBollettino({ idTipoBollettino: id }));
    }

    if (!this.id()) {
      // se supplemento
      if (id === 2) {
        if (this.selectedTipologiaBollettino?.hasSottotipologia) {
          this.form?.addControl('idSubType', new FormControl<number | null>(null, { validators: [Validators.required] }));
        }

        if (this.selectedTipologiaBollettino?.hasTipologiaAssociabile) {
          this.form?.addControl('numberBurvParent', new FormControl<string | null>(null, { validators: [Validators.required] }));
        }

        this.setupIdTypeChangeFormListeners();

        this.form?.removeControl('fgMultivolume');
        this.form?.removeControl('numVolume');
      } else {
        if (this.selectedTipologiaBollettino?.hasMultiVolume) {
          this.form?.addControl('fgMultivolume', new FormControl<boolean | null>(null));
          this.setupMultiVolumeFormListeners();
        }

        this.form?.removeControl('idSubType');
        this.form?.removeControl('numberBurvParent');
        this.form?.removeControl('trimestre');

        // trigger change per prendere il nuovo numero bollettino
        this.onChangeBollettinoAssociato(null);
      }
    }

    this.getCopertine();
  }

  onChangeSottotipologiaBollettino(idSubType: number | null | undefined, sottotipologieBollettino: SottoTipologiaBollettino[] | undefined): void {
    const id = Number(idSubType);
    this.selectedSottoTipologiaBollettino = sottotipologieBollettino?.find((t) => t.id === id);

    this.bollettinoRequest = {
      ...this.bollettinoRequest,
      sottoTipoBollettinoid: id ?? undefined,
    };

    if (!this.id()) {
      if (this.selectedSottoTipologiaBollettino?.hasTrimestre) {
        this.form?.addControl('trimestre', new FormControl<string | null>(null, { validators: [Validators.required] }));
        // this.setupIdSubTypeChangeFormListeners();
      }
    }
    //  else {
    //   /* bollettino del personale */
    //   const trimestre = this.form?.get('trimestre')?.value;
    //   if (id === 2 && trimestre) {
    //     this.onChangeTrimestre(trimestre);
    //   }
    // }

    const publishDate = this.form?.get('publishDate')?.value;
    if (publishDate && id) {
      const request = {
        publishDate: new Date(publishDate).toISOString(),
        idSubType: id,
      };

      this.#store.dispatch(BollettinoActions.getBollettiniAssociabili({ request }));
    }

    this.getCopertine();
  }

  onChangeBollettinoAssociato(selected: string | null | undefined): void {
    const { publishDate, idType } = this.form!.getRawValue();
    const getNewNumeroBollettinoRequest: GetNewNumeroBollettinoRequest = {
      idTipoBollettino: Number(idType),
      publishDate: publishDate ? new Date(publishDate).toISOString() : new Date().toISOString(),
      numberBollettinoParent: Number(selected) || null,
    };

    if (this.bollettino?.id) {
      getNewNumeroBollettinoRequest.idBollettino = this.bollettino?.id;
    }

    this.#store.dispatch(BollettinoActions.getBollettinoNewNumero({ getNewNumeroBollettinoRequest }));
  }

  // onChangeTrimestre(trimestre: string | null | undefined): void {
  //   /* bollettino del personale */
  //   if (this.selectedSottoTipologiaBollettino?.id === 2 && trimestre) {
  //     const idAttiAssociatiBollettino: number[] = [...(this.bollettino?.lst_atti?.map((atto) => atto.codInternoAtto) || [])] as number[];
  //     const idSelectedAttiAssociati: number[] = [...new Set(this.selectedItems.values.map((a) => a.codInternoAtto))] as number[];
  //     const lstIdsAttiToExclude = [...new Set([...idAttiAssociatiBollettino, ...idSelectedAttiAssociati])] as number[];
  //     this.#store.dispatch(BollettinoActions.getAttiAssociabili({ request: { ...this.bollettinoRequest, trimestre, lstIdsAttiToExclude } }));
  //   }
  // }

  onChangeCopertina(idCopertina: number | null | undefined, copertine: GetCopertinaResponse[] | undefined): void {
    const id = Number(idCopertina);
    this.selectedCopertina = copertine?.find((c) => c.id === id);
  }

  onChangeDataPubblicazione(date: string | null | undefined): void {
    const { numberBurvParent } = this.form!.getRawValue();
    if (date) {
      if (this.bollettinoRequest.sottoTipoBollettinoid) {
        const request = {
          publishDate: new Date(date).toISOString(),
          idSubType: this.bollettinoRequest.sottoTipoBollettinoid,
        };

        this.#store.dispatch(BollettinoActions.getBollettiniAssociabili({ request }));
      }

      if (this.selectedTipologiaBollettino?.id) {
        // trigger check cambio numero bollettino
        this.onChangeBollettinoAssociato(numberBurvParent ?? null);
      }
    }
  }

  // Metodo per mostrare/nascondere il campo Volume in base alla checkbox
  onChangeMultiVolume(checked: boolean): void {
    if (checked) {
      this.form?.addControl('numVolume', new FormControl<number | null>(null));
    } else {
      this.form?.removeControl('numVolume');
    }
  }

  getCopertine(): void {
    const getCopertinaRequest: GetCopertinaRequest = {
      idTipoBollettino: this.selectedTipologiaBollettino?.id ?? undefined,
      idSottoTipoBollettino: this.selectedSottoTipologiaBollettino?.id ?? undefined,
    };

    this.#store.dispatch(BollettinoActions.getCopertinaBollettino({ getCopertinaRequest }));
  }

  pt1Selected(): void {
    this.selectedPt = 1;

    this.bollettinoRequest = {
      ...this.bollettinoRequest,
      attoAssociableSearchType: AttiAssociabiliSearch.VALIDATI_PARTE_I_II_TUTTI,
    };
    this.getColumnsPt1();
  }

  pt2Selected(): void {
    this.selectedPt = 2;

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
    this.columns = [...this.#viewService.getColumnsPt2(this.dataInvioAttoTpl()!, this.dataInsertAttoTpl()!), ...this.#viewService.getActionColumns()];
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
    this.selectedItems().values = this.selectedItems().values.map((el, i) => ({ ...el, ordinamento: i }));
  }

  onRemoveAct(index: number, atto: AttoAssociabile): void {
    const data: ConfirmDialogConfig = {
      message: "Sei sicuro di voler rimuovere l'associazione per questo atto?",
      confirm: () => {
        // se è un atto già associato va rimosso a BE
        if (this.bollettino?.lst_atti.some((a) => a.codInternoAtto === atto.codInternoAtto)) {
          const { idType, idSubType } = this.form!.getRawValue();
          const request: RemoveAttoAssociabileRequest = {
            idBurv: this.bollettino.id,
            idTipoBollettino: Number(idType),
            idSottoTipoBollettino: Number(idSubType),
            idsAtto: [atto.codInternoAtto!],
          };
          this.#store.dispatch(BollettinoActions.disassociaAtti({ request }));
        } else {
          // altrimenti lo rimuoviamo solamente dalla lista corrente
          this.selectedItems().values = this.selectedItems().values.toSpliced(index, 1);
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

  moveUp(index: number): void {
    if (index <= 0) return;
    [this.selectedItems().values[index - 1], this.selectedItems().values[index]] = [this.selectedItems().values[index], this.selectedItems().values[index - 1]];
    this.updatePositions();
  }

  moveDown(index: number): void {
    if (index >= this.selectedItems().values.length - 1) return;
    [this.selectedItems().values[index + 1], this.selectedItems().values[index]] = [this.selectedItems().values[index], this.selectedItems().values[index + 1]];
    this.updatePositions();
  }

  onDrop(event: CdkDragDrop<AttoAssociabile[]>) {
    moveItemInArray(this.selectedItems().values, event.previousIndex, event.currentIndex);
    this.updatePositions();
  }

  resetOrder(): void {
    console.log('reset order');
  }

  salva(): void {
    this.handleSave(9);
  }

  conferma(): void {
    this.handleSave(14);
  }

  private handleSave(idStato: number): void {
    const saveBollettinoRequest = this.getBollettinoRequest(idStato);
    this.#store.dispatch(BollettinoActions.saveBollettino({ saveBollettinoRequest }));
  }

  private getBollettinoRequest(idStato: number): SaveBollettinoRequest {
    const allSelected = this.selectedItems().values.filter((item) => item.numAtto !== undefined);

    const tipo1 = allSelected.filter((item) => item.bollettinoAttiAssociablesSearchType === 1);
    const tipo2 = allSelected.filter((item) => item.bollettinoAttiAssociablesSearchType === 2);

    const attiAssociati: AttiAssociati[] = [...tipo1, ...tipo2].map((item, index) => ({
      idAtto: item.numAtto as number,
      order: index + 1,
    }));

    const saveBollettinoRequest: SaveBollettinoRequest = this.#viewService.createSaveRequest(this.form!, attiAssociati, idStato, this.selectedCopertina);
    return saveBollettinoRequest;
  }

  get filteredItems() {
    //if (!this.searchTerm) return this.selectedItems.values;

    const lowerSearch = this.searchTerm.toLowerCase();

    const selectedItems = { values: [...this.selectedItems.values], totalCount: this.selectedItems.totalCount } as GridData<AttoAssociabile>;
    if (this.bollettinoRequest.attoAssociableSearchType) {
       selectedItems.values = [
         ...selectedItems.values.filter((item) => item.bollettinoAttiAssociablesSearchType === this.bollettinoRequest.attoAssociableSearchType),
       ];
      selectedItems.totalCount = selectedItems.values.length;
    }

    return selectedItems.values.filter(
      (item) =>
        item.oggetto?.toLowerCase().includes(lowerSearch) ||
        item.codInternoAtto?.toString().toLowerCase().includes(lowerSearch) ||
        item.numAtto?.toString().toLowerCase().includes(lowerSearch),
    );
  }

  // Metodo placeholder per invio del form o salvataggio dati
  /* onSubmit(): void {
    
  }*/

  openRicercaAttiBollettino() {
    const idAttiAssociatiBollettino: number[] = [...(this.bollettino?.lst_atti?.map((atto) => atto.codInternoAtto) || [])] as number[];
    const idSelectedAttiAssociati: number[] = [...new Set(this.selectedItems().values.map((a) => a.codInternoAtto))] as number[];
    const lstIdsAttiToExclude = [...new Set([...idAttiAssociatiBollettino, ...idSelectedAttiAssociati])] as number[];
    this.bollettinoRequest = { ...this.bollettinoRequest, lstIdsAttiToExclude };

    this.dialogRef = this.#dialogService.open(RicercaAttiBollettinoComponent, {
      data: {
        request: this.bollettinoRequest,
        columns:
          this.bollettinoRequest.attoAssociableSearchType === AttiAssociabiliSearch.VALIDATI_PARTE_I_II_TUTTI
            ? this.#viewService.getColumnsPt1(this.dataAttoTpl()!, this.dataInvioAttoTpl()!)
            : this.#viewService.getColumnsPt2(this.dataInvioAttoTpl()!, this.dataInsertAttoTpl()!),
        selectedItems: this.selectedItems().values,
        onConfirm: (atti: AttoAssociabile[]) => {
          this.selectedItems().values = atti;
          this.selectedItems().totalCount = atti.length;
          this.dialogRef?.close();
        },
      },
      header: 'Ricerca Atti Associabili',
      width: '80%',
      height: '80%',
      modal: true,
      closable: true,
    });
  }

  confirm() {
    const data: ConfirmDialogConfig = {
      message: `Sei sicuro di impostare il bollettino come "Da Confermare"?`,
      confirmLabel: 'Conferma',
      rejectLabel: 'Annulla',
      confirm: () => {
        console.log(this.form?.getRawValue());
        // this.#store.dispatch(AttoActions.rejectActsAsync({ ids: atti.map((atto) => atto.idAtto) }));
      },
    };

    this.dialogRef = this.#dialogService.open(ConfirmDialogComponent, {
      data,
      header: 'Da confermare',
      width: '30%',
      modal: true,
    });
  }

  openAnteprimaPdf() {
    if (this.bollettino?.id) {
      const request = this.getBollettinoRequest(this.bollettino.statoId);
      this.#store.dispatch(BollettinoActions.previewPdf({ request }));
    }
  }

  openAnteprimaHtml() {
    if (this.bollettino?.id) {
      const request = this.getBollettinoRequest(this.bollettino.statoId);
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
    const { publishDate, idType, idSubType, trimestre, numberBurvParent } = this.form!.getRawValue();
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
      confirm: (idGallery: number | null | undefined) => {
        const galleryControl = this.form?.get('idImgCopertinaGallery');
        if (!galleryControl) {
          this.form?.addControl('idImgCopertinaGallery', new FormControl<number | null>(null));
        }

        this.form?.patchValue({ idImgCopertinaGallery: idGallery });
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
    if (this.bollettino?.statoId === 9) {
      this.#store.dispatch(AttoActions.getAttoById({ id }));
      this.#store.dispatch(GestioneAttoActions.getTypes());
    }
  }

  // #region form listeners
  private setupStaticFormListeners(): void {
    if (!this.form) return;
    const idType$ = this.form.get('idType')!.valueChanges;
    combineLatest([idType$, this.tipologieBollettino$.pipe(filter((tipologia) => !!tipologia && tipologia.length > 0))])
      .pipe(takeUntilDestroyed(this.#destroyRef))
      .subscribe({
        next: ([id, tipologieBollettino]) => this.onChangeTipologiaBollettino(id, tipologieBollettino),
      });

    this.form
      ?.get('publishDate')
      ?.valueChanges.pipe(debounceTime(1000), distinctUntilChanged(), takeUntilDestroyed(this.#destroyRef))
      .subscribe({
        next: (date) => this.onChangeDataPubblicazione(date),
      });

    const idTypeCopertina$ = this.form.get('idTypeCopertina')!.valueChanges;
    combineLatest([idTypeCopertina$, this.copertine$.pipe(filter((copertine) => !!copertine && copertine.length > 0))])
      .pipe(takeUntilDestroyed(this.#destroyRef))
      .subscribe({
        next: ([idTypeCopertina, copertine]) => this.onChangeCopertina(idTypeCopertina, copertine),
      });
  }

  private setupIdTypeChangeFormListeners(): void {
    // if (!this.form) return;
    // const idSubType$ = this.form.get('idSubType')?.valueChanges;
    // combineLatest([idSubType$, this.sottoTipologieBollettino$.pipe(filter((tipologia) => !!tipologia && tipologia.length > 0))])
    //   .pipe(takeUntilDestroyed(this.#destroyRef))
    //   .subscribe({
    //     next: ([id, sottoTipologieBollettino]) => this.onChangeSottotipologiaBollettino(id, sottoTipologieBollettino),
    //   });
    // this.form
    //   ?.get('numberBurvParent')
    //   ?.valueChanges.pipe(takeUntilDestroyed(this.#destroyRef))
    //   .subscribe({
    //     next: (selected) => this.onChangeBollettinoAssociato(selected),
    //   });
  }

  // private setupIdSubTypeChangeFormListeners(): void {
  //   this.form
  //     ?.get('trimestre')
  //     ?.valueChanges.pipe(takeUntilDestroyed(this.#destroyRef))
  //     .subscribe({
  //       next: (trimestre) => this.onChangeTrimestre(trimestre),
  //     });
  // }

  private setupMultiVolumeFormListeners(): void {
    this.form
      ?.get('fgMultivolume')
      ?.valueChanges.pipe(takeUntilDestroyed(this.#destroyRef))
      .subscribe({
        next: (checked) => this.onChangeMultiVolume(checked ?? false),
      });
  }
  // #endregion
}
