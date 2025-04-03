import { Injectable } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

import { AttoCircolareForm, AttoDPGROPGRIntegraleForm, AttoDPGROPGRSoloOggettoForm, AttoForm, AttoLeggeRegionaleForm } from '../models/atto-form.type';
import { TipoAtto } from '../models/tipo-atto';

@Injectable()
export class GestioneAttoViewService {
  initForm(data?: { tipo_atto: string }): FormGroup<AttoForm> {
    return new FormGroup<AttoForm>({
      tipo_atto: new FormControl<string>(data?.tipo_atto ?? '', { nonNullable: true }),
    });
  }

  getForm(tipo_atto: string, data = null) {
    switch (tipo_atto) {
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
