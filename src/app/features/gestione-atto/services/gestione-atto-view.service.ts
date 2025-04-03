import { CKEDITOR_CONFIG } from '@configs/ckeditor.config';

import { Injectable } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

import { AttoCircolareForm, AttoForm, AttoLeggeRegionaleForm, AttoSottoscriventeForm } from '../models/atto-form.type';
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
    return this.getLrLsRcrRgrForm(data);
   case TipoAtto.CIRCOLARI:
    return this.getCircolareForm(data);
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
   firma: new FormControl<string>('', { nonNullable: true, validators: [Validators.required] }),
   articoli: new FormControl<string | null>(null),
   ndr: new FormControl<string | null>(null),
   dati_informativi: new FormControl<string | null>(null),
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
   sottoscrivente: new FormGroup<AttoSottoscriventeForm>({
    prefix: new FormControl<string>('', { nonNullable: true }),
    sottoscrivente: new FormControl<string>('', { nonNullable: true }),
   }),
  });
 }
}
