import { CKEDITOR_CONFIG } from '@configs/ckeditor.config';

import { Injectable } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';

import { AttoForm, AttoLeggeRegionaleForm } from '../models/atto-form.type';
import { TipoAtto } from '../models/tipo-atto';

@Injectable()
export class GestioneAttoViewService {
 getConfig() {
  return {
   ...CKEDITOR_CONFIG,
  };
 }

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
    return this.getLrLsRcrRgrForm(tipo_atto, data);
   case TipoAtto.CIRCOLARI:
    return this.getCircolareForm(tipo_atto, data);
   default:
    return this.initForm({ tipo_atto });
  }
 }

 private getLrLsRcrRgrForm(tipo_atto: string, data = null): FormGroup<AttoLeggeRegionaleForm> {
  return new FormGroup<AttoLeggeRegionaleForm>({
   numero_atto: new FormControl<string>(data?.['numero_atto'] ?? '', { nonNullable: true }),
   data_atto: new FormControl<string>('', { nonNullable: true }),
   oggetto_txt: new FormControl<string>('', { nonNullable: true }),
   formula_iniziale: new FormControl<string>('', { nonNullable: true }),
   testo: new FormControl<string>('', { nonNullable: true }),
   formula_finale: new FormControl<string>('', { nonNullable: true }),
   luogo_data: new FormControl<string>('', { nonNullable: true }),
   firma: new FormControl<string>('', { nonNullable: true }),
   articoli: new FormControl<string>('', { nonNullable: true }),
   ndr: new FormControl<string>('', { nonNullable: true }),
   dati_informativi: new FormControl<string>('', { nonNullable: true }),
  });
 }

 private getCircolareForm(tipo_atto: string, data = null): FormGroup {
  return new FormGroup<AttoLeggeRegionaleForm>({
   numero_atto: new FormControl<string>(data?.['numero_atto'] ?? '', { nonNullable: true }),
   data_atto: new FormControl<string>('', { nonNullable: true }),
   oggetto_txt: new FormControl<string>('', { nonNullable: true }),
   formula_iniziale: new FormControl<string>('', { nonNullable: true }),
   testo: new FormControl<string>('', { nonNullable: true }),
   formula_finale: new FormControl<string>('', { nonNullable: true }),
   luogo_data: new FormControl<string>('', { nonNullable: true }),
   firma: new FormControl<string>('', { nonNullable: true }),
   articoli: new FormControl<string>('', { nonNullable: true }),
   ndr: new FormControl<string>('', { nonNullable: true }),
   dati_informativi: new FormControl<string>('', { nonNullable: true }),
  });
 }
}
