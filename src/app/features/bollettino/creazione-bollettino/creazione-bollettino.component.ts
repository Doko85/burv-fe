import { ConfirmDialogComponent } from '@components/layout/confirm-dialog/confirm-dialog.component';
import { ConfirmDialogConfig } from '@components/layout/confirm-dialog/types/confirm-dialog-config.type';
import { TableColumn } from '@components/layout/table/models/table-column.type';
import { GridData } from '@models/types/grid-data.type';
import { ListItem } from '@models/types/list-item.type';
import { SottoTipologiaBollettino } from '@models/types/sotto-tipologia-bollettino';
import { TipologiaBollettino } from '@models/types/tipologia-bollettino';
import { Store } from '@ngrx/store';
import { NotifService } from '@providers/services/notif.service';
import { BollettinoActions } from '@store/actions/bollettino.actions';
import {
  SaveBollettino,
  selectAttiAssociabili,
  selectBollettiniAssociabili,
  selectBollettinoNewNumero,
  selectCopertinaBollettino,
  selectsottoTipoBollettino,
  selectTipologiaBollettino,
  selectTrimestri,
} from '@store/selectors/bollettino.selector';

import { CdkDragDrop, DragDropModule, moveItemInArray } from '@angular/cdk/drag-drop';
import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, inject, input, OnInit, TemplateRef, viewChild } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { DialogService, DynamicDialogRef } from 'primeng/dynamicdialog';
import { filter, Observable } from 'rxjs';

import { CustomDatePipe } from '../../../providers/pipes/custom-date.pipe';
import { AttiAssociabiliRequest } from '../models/atti-associabili-request.type';
import { AttiAssociabiliSearch } from '../models/atti-associabili-search.enum';
import { GalleriaBollettinoComponent } from './components/galleria-bollettino/galleria-bollettino.component';
import { RicercaAttiBollettinoComponent } from './components/ricerca-atti-bollettino/ricerca-atti-bollettino.component';
import { AttoAssociabile } from './models/atto-associabile.type';
import { GetBollettiniAssociabiliResponse } from './models/get-bollettini-associabili-models';
import { GetNewNumeroBollettinoRequest, GetNewNumeroBollettinoResponse } from './models/get-bollettino-new-numero-models';
import { GetCopertinaRequest, GetCopertinaResponse } from './models/get-copertina-models';
import { getPreviewRequest } from './models/get-preview-request';
import { AttiAssociati, SaveBollettinoRequest, SaveBollettinoResponse } from './models/save-bollettino-models';
import { CreazioneBollettinoViewService } from './services/creazione-bolletino-view.service';

@Component({
  selector: 'app-creazione-bollettino',
  imports: [CommonModule, FormsModule, GalleriaBollettinoComponent, CustomDatePipe, DragDropModule],
  templateUrl: './creazione-bollettino.component.html',
  styleUrl: './creazione-bollettino.component.scss',
  providers: [CreazioneBollettinoViewService],
})
export default class CreazioneBollettinoComponent implements OnInit, AfterViewInit {
  id = input<number>();

  readonly #dialogService = inject(DialogService);
  readonly #router = inject(Router);
  readonly #store = inject(Store);
  readonly #viewService = inject(CreazioneBollettinoViewService);
  readonly #notifService = inject(NotifService);

  dialogRef: DynamicDialogRef | null = null;
  searchTerm = '';
  dataPubblicazione = '';
  numeroBollettino = '';
  descrizioneBollettino = '';
  selectedCopertina: GetCopertinaResponse | undefined;
  copertinaOptions: string[] = ['Copertina A', 'Copertina B'];

  selectedPt = 1;
  bollettinoId: number | undefined;

  dataAttoTpl = viewChild('dataAttoTpl', { read: TemplateRef });
  dataInvioAttoTpl = viewChild('dataInvioAttoTpl', { read: TemplateRef });
  dataInsertAttoTpl = viewChild('dataInsertAttoTpl', { read: TemplateRef });

  newNumero: GetNewNumeroBollettinoResponse | undefined;

  tipologieBollettino$: Observable<TipologiaBollettino[] | undefined>;
  sottoTipologieBollettino$: Observable<SottoTipologiaBollettino[] | undefined>;
  copertine$: Observable<GetCopertinaResponse[] | undefined>;
  selectedTipologiaBollettino: TipologiaBollettino | undefined;
  selectedSottoTipologiaBollettino: SottoTipologiaBollettino | undefined;
  selectedBollettinoAssociato: GetBollettiniAssociabiliResponse | undefined;
  bollettiniOrdinariSupplemento$: Observable<GetBollettiniAssociabiliResponse[] | undefined>;
  AttiAssociabili: GetBollettiniAssociabiliResponse[] | undefined;
  AttiAssociabiliT: GetBollettiniAssociabiliResponse[] = [];
  trimestri$: Observable<ListItem[] | undefined>;
  salvaResult$: Observable<SaveBollettinoResponse | undefined>;
  selectedTrimestre?: string;

  selectedItems: GridData<AttoAssociabile> = {
    totalCount: 0,
    values: [],
  };

  bollettinoRequest: AttiAssociabiliRequest = {
    attoAssociableSearchType: AttiAssociabiliSearch.VALIDATI_PARTE_I_II_TUTTI,
  };

  selectedTipologiaSupplemento = '';
  tipologieSupplemento: string[] = [];

  isBollettinoMultiVolume = false;
  volumeBollettino = '';

  showRicercaAtti = false;
  showGalleria = false;

  columns?: TableColumn[];

  constructor() {
    this.tipologieBollettino$ = this.#store.select(selectTipologiaBollettino);
    this.sottoTipologieBollettino$ = this.#store.select(selectsottoTipoBollettino);
    this.copertine$ = this.#store.select(selectCopertinaBollettino);
    this.trimestri$ = this.#store.select(selectTrimestri);
    this.bollettiniOrdinariSupplemento$ = this.#store.select(selectBollettiniAssociabili);
    this.salvaResult$ = this.#store.select(SaveBollettino);
    this.#store
      .select(selectBollettinoNewNumero)
      .pipe(takeUntilDestroyed())
      .subscribe({
        next: (numeroBollettino) => (this.numeroBollettino = numeroBollettino || ''),
      });

    this.#store
      .select(selectAttiAssociabili)
      .pipe(
        filter(() => this.selectedSottoTipologiaBollettino?.id === 2),
        takeUntilDestroyed(),
      )
      .subscribe({
        next: (attiAssociabili: GridData<AttoAssociabile> | undefined) => {
          this.selectedItems.values.push(...(attiAssociabili?.values ?? []));
          this.selectedItems.totalCount += attiAssociabili?.totalCount ?? 0;
        },
      });

    this.salvaResult$.pipe(takeUntilDestroyed()).subscribe((result) => {
      if (result) {
        this.bollettinoId = result.ret_value;
        this.#notifService.addNotification('Salvataggio avvenuto correttamente', 'success');
      }
    });
    // this.#store
    //       .select(selectActionExecuted)
    //       .pipe(filter((actionExecuted) => !!actionExecuted))
    //       .subscribe({
    //         next: () => {
    //           this.dialogRef?.close();
    //           this.dialogRef = undefined;
    //           this.search();
    //           this.store.dispatch(AttoActions.setActionExecuted({ actionExecuted: false }));
    //         },
    //         error: (error) => console.error('Error fetching action executed state:', error),
    //       });
  }

  check(): void {
    console.log('parte = ' + this.bollettinoRequest.attoAssociableSearchType);
  }

  ngOnInit(): void {
    if (this.id()) {
      console.log('id bollettino', this.id());
    }

    this.#store.dispatch(BollettinoActions.getTrimestri());
    this.#store.dispatch(BollettinoActions.getTipologiaBollettino({ idtypebollettino: null }));
  }

  ngAfterViewInit(): void {
    this.getColumnsPt1();
  }

  openGalleria() {
    this.showGalleria = true;
    document.body.style.overflow = 'hidden'; // blocca scroll
  }

  closeGalleria() {
    this.showGalleria = false;
    document.body.style.overflow = ''; // sblocca scroll
  }

  // Metodo chiamato quando cambia la selezione nella dropdown "Tipologia Bollettino"
  onTipologiaBollettinoChange(): void {
    // Reset delle dropdown dipendenti
    this.selectedTipologiaSupplemento = '';
    this.tipologieSupplemento = [];
    this.isBollettinoMultiVolume = false;
    this.volumeBollettino = '';
    this.selectedSottoTipologiaBollettino = undefined;

    this.bollettinoRequest = {
      ...this.bollettinoRequest,
      tipoBollettinoid: this.selectedTipologiaBollettino?.id ?? undefined,
      sottoTipoBollettinoid: undefined,
    };

    //Logica per contattare be per reperire sotto tipologia del bollettino
    if (this.selectedTipologiaBollettino?.hasSottotipologia) {
      this.#store.dispatch(BollettinoActions.getSottoTipoBollettino({ idTipoBollettino: this.selectedTipologiaBollettino.id }));
    }

    this.getCopertinaOnChange();
  }

  onSottoTipologiaBollettinoChange(selected: SottoTipologiaBollettino): void {
    this.bollettinoRequest = {
      ...this.bollettinoRequest,
      sottoTipoBollettinoid: selected?.id ?? undefined,
    };

    /* bollettino del personale */
    if (selected.id === 2 && this.selectedTrimestre) {
      this.#store.dispatch(BollettinoActions.getAttiAssociabili({ request: { ...this.bollettinoRequest, trimestre: this.selectedTrimestre } }));
    }

    if (this.dataPubblicazione) {
      const request = {
        publishDate: new Date(this.dataPubblicazione).toISOString(),
        idSubType: selected.id,
      };

      this.#store.dispatch(BollettinoActions.getBollettiniAssociabili({ request }));
    }
  }

  onBollettinoAssociatoChange(selected: number): void {
    const getNewNumeroBollettinoRequest: GetNewNumeroBollettinoRequest = {
      idTipoBollettino: this.bollettinoRequest.tipoBollettinoid ?? 0,
      publishDate: new Date(this.dataPubblicazione).toISOString(),
      numberBollettinoParent: Number(selected) || 0,
    };

    if (this.bollettinoId) {
      getNewNumeroBollettinoRequest.idBollettino = this.bollettinoId;
    }

    this.#store.dispatch(BollettinoActions.getBollettinoNewNumero({ getNewNumeroBollettinoRequest }));
  }

  onTrimestreChange(): void {
    /* bollettino del personale */
    if (this.selectedSottoTipologiaBollettino?.id === 2 && this.selectedTrimestre) {
      this.#store.dispatch(BollettinoActions.getAttiAssociabili({ request: { ...this.bollettinoRequest, trimestre: this.selectedTrimestre } }));
    }
  }

  riceviAssociazione(itemsSelezionati: AttoAssociabile[]) {
    document.body.style.overflow = ''; // sblocca scroll

    this.selectedItems.values = itemsSelezionati;
    this.selectedItems.totalCount = itemsSelezionati.length;
    this.showRicercaAtti = false;
  }

  pt1Selected(): void {
    this.selectedPt = 1;
    console.log('pt1 Sel');

    //this.bollettinoRequest.attoAssociableSearchType = AttiAssociabiliSearch.VALIDATI_PARTE_I_II_TUTTI;
    //Cambiato perchè per qualche ragione l'oggetto è congelato
    this.bollettinoRequest = {
      ...this.bollettinoRequest,
      attoAssociableSearchType: AttiAssociabiliSearch.VALIDATI_PARTE_I_II_TUTTI,
    };
    this.getColumnsPt1();
  }

  pt2Selected(): void {
    this.selectedPt = 2;
    console.log('pt2 Sel');
    console.log(this.selectedItems);

    //Cambiato perchè per qualche ragione l'oggetto è congelato
    this.bollettinoRequest = {
      ...this.bollettinoRequest,
      attoAssociableSearchType: AttiAssociabiliSearch.VALIDATI_PARTE_III_IV_TUTTI,
    };
    //this.bollettinoRequest.attoAssociableSearchType = AttiAssociabiliSearch.VALIDATI_PARTE_III_IV_TUTTI;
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

  getCopertinaOnChange(): void {
    const getCopertinaRequest: GetCopertinaRequest = {
      idTipoBollettino: this.selectedTipologiaBollettino?.id ?? undefined,
      idSottoTipoBollettino: this.selectedSottoTipologiaBollettino?.id ?? undefined,
    };

    this.#store.dispatch(BollettinoActions.getCopertinaBollettino({ getCopertinaRequest }));
  }

  onDataPubblicazioneChange(): void {
    if (this.bollettinoRequest.sottoTipoBollettinoid) {
      const request = {
        publishDate: new Date(this.dataPubblicazione).toISOString(),
        idSubType: this.bollettinoRequest.sottoTipoBollettinoid,
      };
      this.#store.dispatch(BollettinoActions.getBollettiniAssociabili({ request }));
    }
  }

  // Metodo per mostrare/nascondere il campo Volume in base alla checkbox
  onMultiVolumeChange(): void {
    if (!this.isBollettinoMultiVolume) {
      this.volumeBollettino = '';
    }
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
    // this.AttiAssociabiliT.forEach((f, i) => (f.ordinamento = i));
    this.selectedItems.values = this.selectedItems.values.map((el, i) => ({ ...el, ordinamento: i }));
    //this.filesChanged.emit(this.AttiAssociabiliT);
  }

  onRemoveFile(index: number): void {
    // this.AttiAssociabiliT.splice(index, 1);
    this.selectedItems.values = this.selectedItems.values.toSpliced(index, 1);
    this.updatePositions();
  }

  moveUp(index: number): void {
    if (index <= 0) return;
    [this.selectedItems.values[index - 1], this.selectedItems.values[index]] = [this.selectedItems.values[index], this.selectedItems.values[index - 1]];
    this.updatePositions();
  }

  moveDown(index: number): void {
    if (index >= this.selectedItems.values.length - 1) return;
    [this.selectedItems.values[index + 1], this.selectedItems.values[index]] = [this.selectedItems.values[index], this.selectedItems.values[index + 1]];
    this.updatePositions();
  }

  onDrop(event: CdkDragDrop<AttoAssociabile[]>) {
    moveItemInArray(this.selectedItems.values, event.previousIndex, event.currentIndex);
    this.updatePositions();
  }

  salva() {
    console.log('SALVATO');

    /*const a: AttiAssociati[]  = this.filteredItems.map((item, index) => ({
      idAtto: item.numAtto,
      order: index + 1
    }));*/

    /*const attiAssociati: AttiAssociati[] = this.filteredItems
  .filter(item => item.numAtto !== undefined)
  .map((item, index) => ({
    idAtto: item.numAtto as number,
    order: index + 1
  }));*/

    const allSelected = this.selectedItems.values.filter((item) => item.numAtto !== undefined);

    const tipo1 = allSelected.filter((item) => item.bollettinoAttiAssociablesSearchType === 1);
    const tipo2 = allSelected.filter((item) => item.bollettinoAttiAssociablesSearchType === 2);

    const attiAssociati: AttiAssociati[] = [...tipo1, ...tipo2].map((item, index) => ({
      idAtto: item.numAtto as number,
      order: index + 1,
    }));

    const saveBollettinoRequest: SaveBollettinoRequest = {
      /*
      idBurv: number;
      publishDate: Date;
      numburv: string;
      idStato: number;
      fgstoricizzato: boolean;
      descrbollettino: string;
      idType: number;
      idSubType: number;
      idCopertina: number;
      fgMultivolume: boolean;
      numVolume: number;
      codEnte: string;
      lst_AttiAssociati: attiAssociati[];
      */
      //idBurv: 0,
      publishDate: new Date(this.dataPubblicazione),
      numburv: this.numeroBollettino,
      idStato: 9,
      fgstoricizzato: false,
      descrbollettino: this.descrizioneBollettino,
      idType: this.selectedTipologiaBollettino?.id ?? 0,
      //idSubType: 0,
      idCopertina: this.selectedCopertina?.id ?? null,
      fgMultivolume: this.isBollettinoMultiVolume,
      //numVolume: parseInt(this.volumeBollettino),
      codEnte: '0',
      lst_AttiAssociati: attiAssociati,
      //idImgCopertinaGallery: 0,
      idTypeCopertina: this.selectedCopertina?.id ?? 0,
      //numberBurvParent: "",
      //trimestre: ""
    };

    //Popolo i campi extra
    if (this.selectedTipologiaBollettino?.hasSottotipologia) {
      if (this.selectedSottoTipologiaBollettino?.id) {
        saveBollettinoRequest.idSubType = this.selectedSottoTipologiaBollettino.id;
      }
    }

    if (this.volumeBollettino) {
      saveBollettinoRequest.numVolume = parseInt(this.volumeBollettino);
    }

    if (this.selectedTrimestre) {
      saveBollettinoRequest.trimestre = this.selectedTrimestre;
    }

    console.log('Save bollettino req: ');
    console.log(JSON.stringify(saveBollettinoRequest));

    this.#store.dispatch(BollettinoActions.saveBollettino({ saveBollettinoRequest }));
  }

  conferma() {
    console.log('SALVATO');
    const allSelected = this.selectedItems.values.filter((item) => item.numAtto !== undefined);

    const tipo1 = allSelected.filter((item) => item.bollettinoAttiAssociablesSearchType === 1);
    const tipo2 = allSelected.filter((item) => item.bollettinoAttiAssociablesSearchType === 2);

    const attiAssociati: AttiAssociati[] = [...tipo1, ...tipo2].map((item, index) => ({
      idAtto: item.numAtto as number,
      order: index + 1,
    }));

    const saveBollettinoRequest: SaveBollettinoRequest = {
      /*
      idBurv: number;
      publishDate: Date;
      numburv: string;
      idStato: number;
      fgstoricizzato: boolean;
      descrbollettino: string;
      idType: number;
      idSubType: number;
      idCopertina: number;
      fgMultivolume: boolean;
      numVolume: number;
      codEnte: string;
      lst_AttiAssociati: attiAssociati[];
      */
      //idBurv: 0,
      publishDate: new Date(this.dataPubblicazione),
      numburv: this.numeroBollettino,
      idStato: 14,
      fgstoricizzato: false,
      descrbollettino: this.descrizioneBollettino,
      idType: this.selectedTipologiaBollettino?.id ?? 0,
      //idSubType: 0,
      idCopertina: this.selectedCopertina?.id ?? 0,
      fgMultivolume: this.isBollettinoMultiVolume,
      numVolume: parseInt(this.volumeBollettino),
      codEnte: '0',
      lst_AttiAssociati: attiAssociati,
      //idImgCopertinaGallery: 0,
      idTypeCopertina: this.selectedCopertina?.id ?? 0,
      //numberBurvParent: "",
      //trimestre: ""
    };

    //Popolo i campi extra
    if (this.selectedTipologiaBollettino?.hasSottotipologia) {
      if (this.selectedSottoTipologiaBollettino?.id) {
        saveBollettinoRequest.idSubType = this.selectedSottoTipologiaBollettino.id;
      }
    }

    if (this.volumeBollettino) {
      saveBollettinoRequest.numVolume = parseInt(this.volumeBollettino);
    }

    if (this.selectedTrimestre) {
      saveBollettinoRequest.trimestre = this.selectedTrimestre;
    }

    console.log('Save bollettino req: ');
    console.log(JSON.stringify(saveBollettinoRequest));

    this.#store.dispatch(BollettinoActions.saveBollettino({ saveBollettinoRequest }));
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
    this.dialogRef = this.#dialogService.open(RicercaAttiBollettinoComponent, {
      data: {
        request: this.bollettinoRequest,
        columns: this.columns,
        selectedItems: this.selectedItems.values,
        onConfirm: (atti: AttoAssociabile[]) => {
          this.selectedItems.values = atti;
          this.selectedItems.totalCount = atti.length;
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
      message: `Sei sicuro di voler confermare?`,
      confirmLabel: 'Conferma',
      rejectLabel: 'Annulla',
      confirm: () => {
        // this.#store.dispatch(AttoActions.rejectActsAsync({ ids: atti.map((atto) => atto.idAtto) }));
      },
    };

    this.dialogRef = this.#dialogService.open(ConfirmDialogComponent, {
      data,
      header: 'Conferma rifiuto atti selezionati',
      width: '30%',
      modal: true,
    });
  }

  openAnteprimaPdf() {
    console.log('OpenAnteprimaPdf');
    if (this.bollettinoId) {
      const bollettino: getPreviewRequest = {
        id: this.bollettinoId,
      };
      this.#store.dispatch(BollettinoActions.previewPdfById({ bollettino }));
    }
  }

  openAnteprimaHtml() {
    console.log('OpenAnteprimaHTML');
    if (this.bollettinoId) {
      const bollettino: getPreviewRequest = { id: this.bollettinoId };
      this.#store.dispatch(BollettinoActions.previewHtmlById({ bollettino }));

      /*this.actions$.pipe(
      ofType(BollettinoActions.previewHtmlByIdSuccess),
      take(1) // ascolto solo la prima volta
    ).subscribe(({ response }) => {
      console.log("Anteprima HTML ricevuta:", response);      
      });*/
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
    if (!this.dataPubblicazione || !this.selectedTipologiaBollettino) {
      return true;
    } else {
      // se hai selezionato Supplemento come tipologia bollettino
      if (this.selectedTipologiaBollettino?.id === 2) {
        return !this.selectedSottoTipologiaBollettino?.id || !this.selectedBollettinoAssociato?.value || !this.selectedTrimestre;
      }

      return false;
    }
  }
}
