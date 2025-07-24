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

import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { Observable } from 'rxjs';

import { GalleriaBollettinoComponent } from './galleria/galleria-bollettino/galleria-bollettino.component';
import { GetBollettiniAssociabiliRequest, GetBollettiniAssociabiliResponse } from './Models/get-bollettini-associabili-models';
import { GetNewNumeroBollettinoRequest, GetNewNumeroBollettinoResponse } from './Models/get-bollettino-new-numero-models';
import { GetCopertinaRequest, GetCopertinaResponse } from './Models/get-copertina-models';
import { RicercaAttiBollettinoComponent } from './ricerca-atti-bollettino/ricerca-atti-bollettino/ricerca-atti-bollettino.component';

@Component({
  selector: 'app-creazione-bollettino',
  imports: [CommonModule, FormsModule, RicercaAttiBollettinoComponent, GalleriaBollettinoComponent],
  templateUrl: './creazione-bollettino.component.html',
  styleUrl: './creazione-bollettino.component.scss',
})
export default class CreazioneBollettinoComponent implements OnInit {
  readonly #store = inject(Store);
  parte = 1;

  dataPubblicazione = '';
  numeroBollettino = '';
  descrizioneBollettino = '';
  selectedCopertina: GetCopertinaResponse | undefined;
  copertinaOptions: string[] = ['Copertina A', 'Copertina B'];

  newNumero: GetNewNumeroBollettinoResponse | undefined;

  tipologiaBollettino$: Observable<TipologiaBollettino[] | undefined>;
  //sottoTipologiaBollettino$: Observable<SottoTipologiaBollettino[] | undefined>;
  tipologieBollettino: TipologiaBollettino[] | undefined;
  sottoTipologieBollettino: SottoTipologiaBollettino[] | undefined;
  copertina: GetCopertinaResponse[] | undefined;
  selectedTipologiaBollettino: TipologiaBollettino | undefined;
  selectedSottoTipologiaBollettino: SottoTipologiaBollettino | undefined;
  AttiAssociabili: GetBollettiniAssociabiliResponse[] | undefined;

  constructor() {
    this.tipologiaBollettino$ = this.#store.select(selectTipologiaBollettinoCreate);
  }

  check(): void {
    console.log('parte = ' + this.parte);
  }

  ngOnInit(): void {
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
  }

  openGalleria() {
    this.showGalleria = true;
  }

  closeRicercaAtti() {
    this.showRicercaAtti = false;
  }

  closeGalleria() {
    this.showGalleria = false;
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

  // Metodo placeholder per invio del form o salvataggio dati
  /* onSubmit(): void {
    
  }*/
}
