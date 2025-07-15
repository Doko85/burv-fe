import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { RicercaAttiBollettinoComponent } from './ricerca-atti-bollettino/ricerca-atti-bollettino/ricerca-atti-bollettino.component';

@Component({
  selector: 'app-creazione-bollettino',
  imports: [CommonModule, FormsModule, RicercaAttiBollettinoComponent],
  templateUrl: './creazione-bollettino.component.html',
  styleUrl: './creazione-bollettino.component.scss',
})
export default class CreazioneBollettinoComponent {
  dataPubblicazione = '';
  numeroBollettino = '';
  descrizioneBollettino = '';
  selectedCopertina = '';
  copertinaOptions: string[] = ['Copertina A', 'Copertina B'];

  // --- Dropdown Tipologia Bollettino (PADRE) ---
  selectedTipologiaBollettino = '';
  tipologieBollettino: string[] = [
    //'Bollettino del Personale',
    'Bollettino Ordinario',
    'Bollettino in Supplemento',
    'Bollettino in edizione Straordinaria',
    'Bollettino in edizione Speciale',
    //'Bollettino Solo Oggetto/Altro'
  ];

  selectedTipologiaSupplemento = '';
  tipologieSupplemento: string[] = [];

  private datiTipologieSupplemento: Record<string, string[]> = {
    'Bollettino del Personale': ['Bollettino del Personale'],
    'Bollettino in Supplemento': ['Bollettino in solo oggetto', 'Bollettino del Personale', 'Altra tipologia'],
  };

  isBollettinoMultiVolume = false;
  volumeBollettino = '';

  showRicercaAtti = false;

  openRicercaAtti() {
    this.showRicercaAtti = true;
  }

  closeRicercaAtti() {
    this.showRicercaAtti = false;
  }

  //constructor() { }

  // Metodo chiamato quando cambia la selezione nella dropdown "Tipologia Bollettino"
  onTipologiaBollettinoChange(): void {
    console.log('Tipologia Bollettino selezionata:', this.selectedTipologiaBollettino);

    // Reset delle dropdown dipendenti
    this.selectedTipologiaSupplemento = '';
    this.tipologieSupplemento = [];
    this.isBollettinoMultiVolume = false;
    this.volumeBollettino = '';

    // Logica per popolare la dropdown "Tipologia Supplemento"
    if (this.datiTipologieSupplemento[this.selectedTipologiaBollettino]) {
      this.tipologieSupplemento = this.datiTipologieSupplemento[this.selectedTipologiaBollettino];
      if (this.tipologieSupplemento.length === 1) {
        this.selectedTipologiaSupplemento = this.tipologieSupplemento[0];
      }
    }
  }

  // Metodo per mostrare/nascondere il campo Volume in base alla checkbox
  onMultiVolumeChange(): void {
    if (!this.isBollettinoMultiVolume) {
      this.volumeBollettino = '';
    }
  }

  // Metodo placeholder per invio del form o salvataggio dati
  onSubmit(): void {
    console.log('Dati del Bollettino:', {
      dataPubblicazione: this.dataPubblicazione,
      numeroBollettino: this.numeroBollettino,
      descrizioneBollettino: this.descrizioneBollettino,
      selectedCopertina: this.selectedCopertina,
      selectedTipologiaBollettino: this.selectedTipologiaBollettino,
      selectedTipologiaSupplemento: this.selectedTipologiaSupplemento,
      isBollettinoMultiVolume: this.isBollettinoMultiVolume,
      volumeBollettino: this.volumeBollettino,
    });
  }
}
