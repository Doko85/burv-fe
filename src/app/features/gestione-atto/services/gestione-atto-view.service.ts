import { ListItem } from '@models/types/list-item.type';

import { Injectable } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

import {
  AttiEntiVariForm,
  AttoCircolareForm,
  AttoDPGROPGRIntegraleForm,
  AttoDPGROPGRSoloOggettoForm,
  AttoForm,
  AttoLeggeRegionaleForm,
  ConcorsoForm,
} from '../models/atto-form.type';
import { TipoAtto } from '../models/tipo-atto';

@Injectable()
export class GestioneAttoViewService {
  initForm(data?: { tipo_atto: ListItem }): FormGroup<AttoForm> {
    return new FormGroup<AttoForm>({
      tipo_atto: new FormControl<ListItem>(data?.tipo_atto ?? {}, { nonNullable: true }),
    });
  }

  getForm(tipo_atto: ListItem, data = null) {
    switch (tipo_atto.text) {
      case TipoAtto.LEGGI_REGIONALI:
      case TipoAtto.LEGGI_REGIONALI_STATUTARIE:
      case TipoAtto.REGOLAMENTI_DEL_CONSIGLIO_REGIONALE:
      case TipoAtto.REGOLAMENTI_DELLA_GIUNTA_REGIONALE:
        return this.getLrLsRcrRgrForm(data);
      case TipoAtto.CIRCOLARI:
        return this.getCircolareForm(data);
      case TipoAtto.DECRETO_DEL_PRESIDENTE_DELLA_GIUNTA_REGIONALE:
      case TipoAtto.ORDINANZE_DEL_PRESIDENTE_DELLA_GIUNTA_REGIONALE:
        if (data) {
          if (data['atto_integrale'] === 'S') {
            return this.getDPGROPGRIntegraleForm(data);
          } else {
            return this.getDPGROPGRSoloOggettoForm(data);
          }
        } else {
          return this.getDPGROPGRSoloOggettoForm(data);
        }
      case TipoAtto.CONCORSI:
        return this.getConcorsiForm();
      case TipoAtto.ATTI_DI_ENTI_VARI:
        return this.getAttiEntiVariForm(data);
      default:
        return this.initForm({ tipo_atto });
    }
  }

  private getLrLsRcrRgrForm(data = null): FormGroup<AttoLeggeRegionaleForm> {
    return new FormGroup<AttoLeggeRegionaleForm>({
      numero_atto: new FormControl<string>(data?.['numero_atto'] ?? '', { nonNullable: true, validators: [Validators.required] }),
      data_atto: new FormControl<string>('', { nonNullable: true, validators: [Validators.required] }),
      oggetto: new FormControl<string>('', { nonNullable: true, validators: [Validators.required] }),
      formula_iniziale: new FormControl<string>('', { nonNullable: true, validators: [Validators.required] }),
      testo: new FormControl<string>('', { nonNullable: true, validators: [Validators.required] }),
      formula_finale: new FormControl<string>('', { nonNullable: true, validators: [Validators.required] }),
      luogo_data: new FormControl<string>('', { nonNullable: true, validators: [Validators.required] }),
      sottoscrivente: new FormControl<string>('', { nonNullable: true, validators: [Validators.required] }),
      articoli: new FormControl<string | null>(null),
      ndr: new FormControl<string | null>(null),
      dati_informativi: new FormControl<string | null>(null),
      // allegati
    });
  }

  private getCircolareForm(data = null): FormGroup<AttoCircolareForm> {
    return new FormGroup<AttoCircolareForm>({
      numero_atto: new FormControl<string>(data?.['numero_atto'] ?? '', { nonNullable: true, validators: [Validators.required] }),
      data_atto: new FormControl<string>('', { nonNullable: true, validators: [Validators.required] }),
      oggetto: new FormControl<string>('', { nonNullable: true, validators: [Validators.required] }),
      materia: new FormControl<string>('', { nonNullable: true, validators: [Validators.required] }),
      testo: new FormControl<string>('', { nonNullable: true, validators: [Validators.required] }),
      ndr: new FormControl<string | null>(null),
      sottoscrivente: new FormControl<string>('', { nonNullable: true }),
      // allegati
    });
  }
  private getConcorsiForm(): FormGroup<ConcorsoForm> {
    return new FormGroup<ConcorsoForm>({
      tipo_Concorso: new FormControl<number>(-1, { nonNullable: true, validators: [Validators.required] }),
      codice_fatturazione: new FormControl<number>(-1, { nonNullable: true, validators: [Validators.required] }),
      cod_ufficio: new FormControl<string | null>(null),
      cig: new FormControl<string | null>(null),
      cup: new FormControl<string | null>(null),
      numero_fatturazione: new FormControl<string | null>(null),
      data_fatturazione: new FormControl<Date | null>(null),
      split_payment: new FormControl<boolean>(false),
      tipo_pagamento: new FormControl<number>(0),
      ente_inserzionista: new FormControl<string>(''),
      ente_autore: new FormControl<string>(''),
      oggetto: new FormControl<string>('', { nonNullable: true, validators: [Validators.required] }),
      testo: new FormControl<string>('', { nonNullable: true, validators: [Validators.required] }),
      sottoscrivente: new FormControl<string>('', { nonNullable: true }),
      ndr: new FormControl<string | null>(null),
      importo: new FormControl<number>(0),
      // allegati
    });
  }
  private getAttiEntiVariForm(data = null): FormGroup<AttiEntiVariForm> {
    return new FormGroup<AttiEntiVariForm>({
      codice_fatturazione: new FormControl<number>(-1, { nonNullable: true, validators: [Validators.required] }),
      cig: new FormControl<string | null>(null),
      cup: new FormControl<string | null>(null),
      numero_determina: new FormControl<string | null>(null),
      data_determina: new FormControl<Date | null>(null),
      split_payment: new FormControl<boolean>(false),
      tipo_pagamento: new FormControl<number>(0),
      ente_inserzionista: new FormControl<string>(''),
      ente_autore: new FormControl<string>(''),
      materia: new FormControl<number>(-1, { nonNullable: true, validators: [Validators.required] }),
      testo: new FormControl<string>('', { nonNullable: true, validators: [Validators.required] }),
      sottoscrivente: new FormControl<string>('', { nonNullable: true }),
      ndr: new FormControl<string | null>(null),
      importo: new FormControl<number>(0),
      ufficio: new FormControl<string | null>(null),
      telefono: new FormControl<string | null>(null),
      email: new FormControl<string | null>(null),
      numero_atto: new FormControl<string>(data?.['numero_atto'] ?? '', { nonNullable: true, validators: [Validators.required] }),
      data_atto: new FormControl<string>('', { nonNullable: true, validators: [Validators.required] }),
      oggetto: new FormControl<string>('', { nonNullable: true, validators: [Validators.required] }),
      // allegati
    });
  }

  private getDPGROPGRSoloOggettoForm(data = null): FormGroup<AttoDPGROPGRSoloOggettoForm> {
    return new FormGroup<AttoDPGROPGRSoloOggettoForm>({
      atto_integrale: new FormControl<string>(data ? data['atto_integrale'] : '', { nonNullable: true, validators: [Validators.required] }),
      numero_atto: new FormControl<string>(data?.['numero_atto'] ?? '', { nonNullable: true, validators: [Validators.required] }),
      data_atto: new FormControl<string>('', { nonNullable: true, validators: [Validators.required] }),
      oggetto: new FormControl<string>('', { nonNullable: true, validators: [Validators.required] }),
      materia: new FormControl<string>('', { nonNullable: true, validators: [Validators.required] }),
      sottoscrivente: new FormControl<string>('', { nonNullable: true }),
    });
  }

  initDPGROPGRIntegraleForm(data = null) {
    return new FormGroup({
      dirigente: new FormControl<string>(data ? data['dirigente'] : 'Il Presidente', { nonNullable: true }),
      premessa: new FormControl<string | null>(null),
      note_trasparenza: new FormControl<string | null>(null),
      dispositivo: new FormControl<string | null>(null),
      ndr: new FormControl<string | null>(null),
      // allegati
    });
  }

  private getDPGROPGRIntegraleForm(data = null): FormGroup<AttoDPGROPGRIntegraleForm> {
    return new FormGroup<AttoDPGROPGRIntegraleForm>({
      ...this.getDPGROPGRSoloOggettoForm().controls,
      ...this.initDPGROPGRIntegraleForm(data).controls,
    });
  }
}
