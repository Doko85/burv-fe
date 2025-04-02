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
    if (
      [
        TipoAtto.LEGGI_REGIONALI,
        TipoAtto.LEGGI_REGIONALI_STATUTARIE,
        TipoAtto.REGOLAMENTI_DEL_CONSIGLIO_REGIONALE,
        TipoAtto.REGOLAMENTI_DELLA_GIUNTA_REGIONALE,
      ].includes(tipo_atto)
    ) {
      return this.getLrLsRcrRgrForm(tipo_atto, data);
    } else {
      return this.initForm({ tipo_atto });
    }
  }

  private getLrLsRcrRgrForm(tipo_atto: string, data = null): FormGroup<AttoLeggeRegionaleForm> {
    return new FormGroup<AttoLeggeRegionaleForm>({
      tipo_atto: new FormControl<string>(tipo_atto, { nonNullable: true }),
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
