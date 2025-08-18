import { TableColumn } from '@components/layout/table/models/table-column.type';
import { AttoResponse } from '@features/ricerca-atti/models/atto-response';
import { GridData } from '@models/types/grid-data.type';
import { SottoTipologiaBollettino } from '@models/types/sotto-tipologia-bollettino';
import { TipologiaBollettino } from '@models/types/tipologia-bollettino';
import { Store } from '@ngrx/store';
import { BollettinoActions } from '@store/actions/bollettino.actions';
import {
  selectBollettiniAssociabili,
  selectBollettinoNewNumero,
  selectCopertinaBollettino,
  selectsottoTipoBollettino,
  selectTipologiaBollettinoCreate,
} from '@store/selectors/bollettino.selector';

import { CdkDragDrop, DragDropModule, moveItemInArray } from '@angular/cdk/drag-drop';
import { CommonModule } from '@angular/common';
import { Component, inject, OnInit, TemplateRef, viewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { Observable } from 'rxjs';

import { CustomDatePipe } from '../../../providers/pipes/custom-date.pipe';
import { GalleriaBollettinoComponent } from './components/galleria-bollettino/galleria-bollettino.component';
import { RicercaAttiBollettinoComponent } from './components/ricerca-atti-bollettino/ricerca-atti-bollettino/ricerca-atti-bollettino.component';
import { GetBollettiniAssociabiliRequest, GetBollettiniAssociabiliResponse } from './models/get-bollettini-associabili-models';
import { GetNewNumeroBollettinoRequest, GetNewNumeroBollettinoResponse } from './models/get-bollettino-new-numero-models';
import { GetCopertinaRequest, GetCopertinaResponse } from './models/get-copertina-models';

@Component({
  selector: 'app-creazione-bollettino',
  imports: [CommonModule, FormsModule, RicercaAttiBollettinoComponent, GalleriaBollettinoComponent, CustomDatePipe, DragDropModule],
  templateUrl: './creazione-bollettino.component.html',
  styleUrl: './creazione-bollettino.component.scss',
})
export default class CreazioneBollettinoComponent implements OnInit {
  readonly #store = inject(Store);
  parte = 1;

  searchTerm = '';
  dataPubblicazione = '';
  numeroBollettino = '';
  descrizioneBollettino = '';
  selectedCopertina: GetCopertinaResponse | undefined;
  copertinaOptions: string[] = ['Copertina A', 'Copertina B'];

  dataAttoTpl = viewChild('dataAttoTpl', { read: TemplateRef });
  dataInvioAttoTpl = viewChild('dataInvioAttoTpl', { read: TemplateRef });

  newNumero: GetNewNumeroBollettinoResponse | undefined;

  tipologiaBollettino$: Observable<TipologiaBollettino[] | undefined>;
  //sottoTipologiaBollettino$: Observable<SottoTipologiaBollettino[] | undefined>;
  tipologieBollettino: TipologiaBollettino[] | undefined;
  sottoTipologieBollettino: SottoTipologiaBollettino[] | undefined;
  copertina: GetCopertinaResponse[] | undefined;
  selectedTipologiaBollettino: TipologiaBollettino | undefined;
  selectedSottoTipologiaBollettino: SottoTipologiaBollettino | undefined;
  AttiAssociabili: GetBollettiniAssociabiliResponse[] | undefined;
  AttiAssociabiliT: GetBollettiniAssociabiliResponse[] = [];

  selectedItems: GridData<AttoResponse> = {
    totalCount: 0,
    values: [],
  };

  constructor() {
    this.tipologiaBollettino$ = this.#store.select(selectTipologiaBollettinoCreate);
  }

  check(): void {
    console.log('parte = ' + this.parte);
  }

  ngOnInit(): void {
    this.getColumnsPt1(this.dataAttoTpl()!, this.dataInvioAttoTpl()!);
    this.#store.dispatch(BollettinoActions.getTipologiaBollettinoCreate());
    this.#store.select(selectTipologiaBollettinoCreate).subscribe((data) => {
      this.tipologieBollettino = data;
    });
  }

  // --- Dropdown Tipologia Bollettino (PADRE) ---
  /*tipologieBollettino: string[] = [
    //'Bollettino del Personale',
    'Bollettino Ordinario',
    'Bollettino in Supplemento',
    'Bollettino in edizione Straordinaria',
    'Bollettino in edizione Speciale',
    //'Bollettino Solo Oggetto/Altro'
  ];*/

  selectedTipologiaSupplemento = '';
  tipologieSupplemento: string[] = [];

  isBollettinoMultiVolume = false;
  volumeBollettino = '';

  showRicercaAtti = false;
  showGalleria = false;

  openRicercaAtti() {
    this.showRicercaAtti = true;
    document.body.style.overflow = 'hidden'; // blocca scroll
  }

  openGalleria() {
    this.showGalleria = true;
    document.body.style.overflow = 'hidden'; // blocca scroll
  }

  closeRicercaAtti() {
    this.showRicercaAtti = false;
    document.body.style.overflow = ''; // sblocca scroll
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

    //Logica per contattare be per reperire sotto tipologia del bollettino
    if (this.selectedTipologiaBollettino?.hasSottotipologia) {
      this.#store.dispatch(BollettinoActions.getSottoTipoBollettino({ idTipoBollettino: this.selectedTipologiaBollettino.id }));
      this.#store.select(selectsottoTipoBollettino).subscribe((data) => {
        this.sottoTipologieBollettino = data;
      });
    }

    this.getCopertinaOnChange();

    // Logica per popolare la dropdown "Tipologia Supplemento"
    /* if (this.datiTipologieSupplemento[this.selectedTipologiaBollettino]) {
      this.tipologieSupplemento = this.datiTipologieSupplemento[this.selectedTipologiaBollettino];
      if (this.tipologieSupplemento.length === 1) {
        this.selectedTipologiaSupplemento = this.tipologieSupplemento[0];
      }
    }*/
    this.getNumeroBollettino();
  }

  onSottoTipologiaBollettinoChange(): void {
    this.getCopertinaOnChange();
    this.getNumeroBollettino();
  }

  riceviAssociazione(itemsSelezionati: AttoResponse[]) {
    document.body.style.overflow = ''; // sblocca scroll

    this.selectedItems.values = itemsSelezionati;
    this.selectedItems.totalCount = itemsSelezionati.length;
    this.showRicercaAtti = false;
  }

  columns?: TableColumn[];

  getValue(item: AttoResponse, prop: string) {
    return item[prop as keyof AttoResponse];
  }

  getColumnsPt1(dataAttoTpl: TemplateRef<unknown>, dataInvioAttoTpl: TemplateRef<unknown>): void {
    this.columns = [
      { propName: 'numAtto', label: 'Numero Atto', template: null },
      { propName: 'dtDataAtto', label: 'Data Atto', template: dataAttoTpl },
      { propName: 'dtInvio', label: 'Data Invio', template: dataInvioAttoTpl },
      { propName: 'dsTipoAtto', label: 'Tipologia Atto', template: null },
      { propName: 'strutturaName', label: 'Struttura', template: null },
      { propName: 'dsOggettoTxt', label: 'Oggetto', template: null },
      { propName: 'idAtto', label: 'Codice Interno', template: null },
      { propName: 'Sposta', label: 'Sposta', template: null },
      { propName: 'Rimuovi', label: 'Rimuovi', template: null },
    ];
  }

  getColumnsPt2(dataAttoTpl: TemplateRef<unknown>, dataInvioAttoTpl: TemplateRef<unknown>): void {
    this.columns = [
      { propName: 'idAtto', label: 'Codice Interno', template: null },
      { propName: 'enteInserzionistaName', label: 'Ente Inserzionista', template: null },
      { propName: 'dsTipoAtto', label: 'Tipologia Atto', template: null },
      { propName: 'dsOggettoTxt', label: 'Oggetto', template: null },
      { propName: 'numAtto', label: 'Numero', template: null },
      { propName: 'dtInserimento', label: 'Data Inserimento', template: dataInvioAttoTpl },
      { propName: 'dtInvio', label: 'Data Invio', template: dataAttoTpl },
      { propName: 'Sposta', label: 'Sposta', template: null },
      { propName: 'Rimuovi', label: 'Rimuovi', template: null },
    ];
  }

  getCopertinaOnChange(): void {
    const getCopertinaReq: GetCopertinaRequest = {
      idTipoBollettino: this.selectedTipologiaBollettino?.id ?? undefined,
      idSottoTipoBollettino: this.selectedSottoTipologiaBollettino?.id ?? undefined,
    };
    this.#store.dispatch(BollettinoActions.getCopertinaBollettino({ getCopertinaRequest: getCopertinaReq }));
    this.#store.select(selectCopertinaBollettino).subscribe((data) => {
      this.copertina = data;
    });
  }

  onDataPubblicazioneChange(): void {
    //const a = this.dataPubblicazione;
    const a: GetBollettiniAssociabiliRequest = {
      date: new Date(this.dataPubblicazione).toISOString(),
    };
    this.#store.dispatch(BollettinoActions.getBollettiniAssociabili({ getBollettiniAssociabiliRequest: a }));
    this.#store.select(selectBollettiniAssociabili).subscribe((data) => {
      this.AttiAssociabili = data;
    });

    this.getNumeroBollettino();
  }

  getNumeroBollettino(): void {
    const getNumeroBollettinoReq: GetNewNumeroBollettinoRequest = {
      idTipoBollettino: this.selectedTipologiaBollettino?.id ?? 0,
      publishDate: new Date(this.dataPubblicazione).toISOString(),
      numberBollettinoParent: 0,
    };
    this.#store.dispatch(BollettinoActions.getBollettinoNewNumero({ getNewNumeroBollettinoRequest: getNumeroBollettinoReq }));
    this.#store.select(selectBollettinoNewNumero).subscribe((data) => {
      this.numeroBollettino = data ?? '';
    });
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

  onDrop(event: CdkDragDrop<AttoResponse[]>) {
    moveItemInArray(this.selectedItems.values, event.previousIndex, event.currentIndex);
    this.updatePositions();
  }

  salva() {
    console.log('SALVATO');
  }

  get filteredItems() {
    if (!this.searchTerm) return this.selectedItems.values;

    const lowerSearch = this.searchTerm.toLowerCase();

    return this.selectedItems.values.filter(
      (item) =>
        item.dsOggettoTxt?.toLowerCase().includes(lowerSearch) ||
        item.idAtto?.toString().toLowerCase().includes(lowerSearch) ||
        item.numAtto?.toString().toLowerCase().includes(lowerSearch),
    );
  }

  // Metodo placeholder per invio del form o salvataggio dati
  /* onSubmit(): void {
    
  }*/
}
