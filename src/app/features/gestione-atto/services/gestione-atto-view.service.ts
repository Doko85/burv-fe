import { FileItem } from '@components/form/attachments/models/file';
import { AttoRequest } from '@features/gestione-atto/models/atto-request.type';
import { ListItem } from '@models/types/list-item.type';

import { Injectable } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

import { AttoDetail } from '../models/atto-detail.type';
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

  getForm(tipo_atto: ListItem, data: AttoDetail | null = null) {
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
          if (data?.fG_ATTO_INTEGRALE) {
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

  buildRequest(
    tipo_atto: ListItem,
    form: FormGroup<AttoForm>,
    fileItems: FileItem[],
    idStato: number | undefined = undefined,
    idAtto: number | undefined = undefined,
  ) {
    const request: AttoRequest = {
      idAtto: idAtto,
      fkTipoAtto: tipo_atto.value as number,
      fkStato: idStato ?? 1,
    };

    switch (tipo_atto.text) {
      case TipoAtto.LEGGI_REGIONALI:
      case TipoAtto.LEGGI_REGIONALI_STATUTARIE:
      case TipoAtto.REGOLAMENTI_DEL_CONSIGLIO_REGIONALE:
      case TipoAtto.REGOLAMENTI_DELLA_GIUNTA_REGIONALE:
        return this.buildLrLsRcrRgrFormRequest(request, form, fileItems);
      case TipoAtto.CIRCOLARI:
        return this.buildCircolareFormRequest(request, form, fileItems);
      case TipoAtto.DECRETO_DEL_PRESIDENTE_DELLA_GIUNTA_REGIONALE:
      case TipoAtto.ORDINANZE_DEL_PRESIDENTE_DELLA_GIUNTA_REGIONALE:
        return this.buildDPGROPGRFormRequest(request, form, fileItems);
      default:
        return null;
    }
  }

  buildLrLsRcrRgrFormRequest(request: AttoRequest, form: FormGroup<AttoForm>, fileItems: FileItem[]) {
    const atto = (form?.get('extra_fields') as FormGroup<AttoLeggeRegionaleForm>).getRawValue();
    if (atto) {
      request.numAtto = parseInt(atto.numero_atto);
      request.dtDataAtto = atto.data_atto as unknown as Date;
      request.dsOggetto = atto.oggetto as unknown as string;
      request.deFormulazione = atto.formula_iniziale;
      request.deTesto = atto.testo;
      request.deFormulaFinale = atto.formula_finale;
      request.dsLuogoData = atto.luogo_data;
      request.fkSottoscrivente = atto.sottoscrivente;
      request.deArticoli = atto.articoli ?? '';
      request.deNdr = atto.ndr ?? '';
      request.deDatiInformativi = atto.dati_informativi ?? '';
      request.isIntegrale = false;
      request.lst_elencoAllegati = fileItems;
    }
    return request;
  }

  buildCircolareFormRequest(request: AttoRequest, form: FormGroup<AttoForm>, fileItems: FileItem[]) {
    const atto = (form?.get('extra_fields') as FormGroup<AttoCircolareForm>).getRawValue();
    if (atto) {
      request.numAtto = parseInt(atto.numero_atto);
      request.dtDataAtto = atto.data_atto as unknown as Date;
      request.dsOggetto = atto.oggetto as unknown as string;
      request.deTesto = atto.testo;
      request.fkSottoscrivente = atto.sottoscrivente;
      request.deNdr = atto.ndr ?? '';
      request.fkMateria = atto.materia;
      request.lst_elencoAllegati = fileItems;
    }
    return request;
  }

  buildDPGROPGRFormRequest(request: AttoRequest, form: FormGroup<AttoForm>, fileItems: FileItem[]) {
    const atto = (form?.get('extra_fields') as FormGroup).getRawValue();

    request.isIntegrale = atto.atto_integrale == 'S';

    request.numAtto = parseInt(atto.numero_atto);
    request.dtDataAtto = atto.data_atto as unknown as Date;
    request.dsOggetto = atto.oggetto as unknown as string;
    request.fkMateria = atto.materia;
    request.fkSottoscrivente = atto.sottoscrivente;

    if (request.isIntegrale) {
      request.notePerTrasparenza = atto.note_trasparenza;
      request.dsDirigente = atto.dirigente;
      request.dePremessa = atto.premessa;
      request.deDispositivo = atto.dispositivo;
      request.deNdr = atto.ndr ?? '';
      request.lst_elencoAllegati = fileItems;
    }
    return request;
  }

  private getLrLsRcrRgrForm(data: AttoDetail | null = null): FormGroup<AttoLeggeRegionaleForm> {
    return new FormGroup<AttoLeggeRegionaleForm>({
      numero_atto: new FormControl<string>(data?.nuM_ATTO?.toString() ?? '', { nonNullable: true, validators: [Validators.required] }),
      data_atto: new FormControl<Date | null>(data?.dT_DATA_ATTO ?? null, { nonNullable: true, validators: [Validators.required] }),
      oggetto: new FormControl<string>(data?.dS_OGGETTO ?? '', { nonNullable: true, validators: [Validators.required] }),
      formula_iniziale: new FormControl<string>(data?.dE_FORMULAZIONE ?? '', { nonNullable: true, validators: [Validators.required] }),
      testo: new FormControl<string>(data?.dE_TESTO ?? '', { nonNullable: true, validators: [Validators.required] }),
      formula_finale: new FormControl<string>(data?.dE_FORMULA_FINALE ?? '', { nonNullable: true, validators: [Validators.required] }),
      luogo_data: new FormControl<string>(data?.dS_LUOGO_DATA ?? '', { nonNullable: true, validators: [Validators.required] }),
      sottoscrivente: new FormControl<number | undefined>(data?.fK_SOTTOSCRIVENTE ?? undefined, { nonNullable: true, validators: [Validators.required] }),
      articoli: new FormControl<string | null>(data?.dE_ARTICOLI ?? null),
      ndr: new FormControl<string | null>(data?.dE_NDR ?? null),
      dati_informativi: new FormControl<string | null>(data?.dE_DATI_INFORMATIVI ?? null),
      // allegati
    });
  }

  private getCircolareForm(data: AttoDetail | null = null): FormGroup<AttoCircolareForm> {
    return new FormGroup<AttoCircolareForm>({
      numero_atto: new FormControl<string>(data?.nuM_ATTO?.toString() ?? '', { nonNullable: true, validators: [Validators.required] }),
      data_atto: new FormControl<Date | null>(data?.dT_DATA_ATTO ?? null, { nonNullable: true, validators: [Validators.required] }),
      oggetto: new FormControl<string>(data?.dS_OGGETTO ?? '', { nonNullable: true, validators: [Validators.required] }),
      materia: new FormControl<number | undefined>(data?.fK_MATERIA, { nonNullable: true, validators: [Validators.required] }),
      testo: new FormControl<string>(data?.dE_TESTO ?? '', { nonNullable: true, validators: [Validators.required] }),
      ndr: new FormControl<string | null>(data?.dE_NDR ?? null),
      sottoscrivente: new FormControl<number | undefined>(data?.fK_SOTTOSCRIVENTE, { nonNullable: true, validators: [Validators.required] }),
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
  private getAttiEntiVariForm(data: AttoDetail | null = null): FormGroup<AttiEntiVariForm> {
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
      numero_atto: new FormControl<string>(data?.nuM_ATTO?.toString() ?? '', { nonNullable: true, validators: [Validators.required] }),
      data_atto: new FormControl<Date | null>(data?.dT_DATA_ATTO ?? null, { nonNullable: true, validators: [Validators.required] }),
      oggetto: new FormControl<string>('', { nonNullable: true, validators: [Validators.required] }),
      // allegati
    });
  }

  private getDPGROPGRSoloOggettoForm(data: AttoDetail | null = null): FormGroup<AttoDPGROPGRSoloOggettoForm> {
    return new FormGroup<AttoDPGROPGRSoloOggettoForm>({
      atto_integrale: new FormControl<string>(data ? (data.fG_ATTO_INTEGRALE ? 'S' : 'N') : '', { nonNullable: true, validators: [Validators.required] }),
      numero_atto: new FormControl<string>(data?.nuM_ATTO?.toString() ?? '', { nonNullable: true, validators: [Validators.required] }),
      data_atto: new FormControl<Date | null>(data?.dT_DATA_ATTO ?? null, { nonNullable: true, validators: [Validators.required] }),
      oggetto: new FormControl<string>(data?.dS_OGGETTO ?? '', { nonNullable: true, validators: [Validators.required] }),
      materia: new FormControl<number | undefined>(data?.fK_MATERIA, { nonNullable: true, validators: [Validators.required] }),
      sottoscrivente: new FormControl<number | undefined>(data?.fK_SOTTOSCRIVENTE, { nonNullable: true }),
    });
  }

  initDPGROPGRIntegraleForm(data: AttoDetail | null = null) {
    return new FormGroup({
      dirigente: new FormControl<string>(data ? data.dS_DIRIGENTE : 'Il Presidente', { nonNullable: true }),
      premessa: new FormControl<string | null>(data?.dE_PREMESSA ?? null),
      note_trasparenza: new FormControl<string | null>(data?.dE_FORMULAZIONE ?? null),
      dispositivo: new FormControl<string | null>(data?.dE_DISPOSITIVO ?? null),
      ndr: new FormControl<string | null>(data?.dE_NDR ?? null),
      // allegati
    });
  }

  private getDPGROPGRIntegraleForm(data: AttoDetail | null = null): FormGroup<AttoDPGROPGRIntegraleForm> {
    return new FormGroup<AttoDPGROPGRIntegraleForm>({
      ...this.getDPGROPGRSoloOggettoForm(data).controls,
      ...this.initDPGROPGRIntegraleForm(data).controls,
    });
  }
}
