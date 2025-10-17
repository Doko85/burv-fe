import { FileItem } from '@components/form/attachments/models/file';
import { WordCountConfig } from '@components/form/ckeditor4-wrapper/types/wordcount-config.type';
import { AttoRequest } from '@features/gestione-atto/models/atto-request.type';
import { AttoStates } from '@models/enums/atto-states.enum';
import { ListItem } from '@models/types/list-item.type';

import { Injectable } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

import { AttoDetail } from '../models/atto-detail.type';
import {
  AppaltiForm,
  AttiEntiVariForm,
  AttoCircolareForm,
  AttoDcrIntegraleForm,
  AttoDcrSoloOggettoForm,
  AttoDdrOdrIntegraleForm,
  AttoDdrOdrSoloOggettoForm,
  AttoDgrIntegraleForm,
  AttoDgrSoloOggettoForm,
  AttoDpcrIntegraleForm,
  AttoDpcrSoloOggettoForm,
  AttoDPGROPGRIntegraleForm,
  AttoDPGROPGRSoloOggettoForm,
  AttoDscrDdcrPcrIntegraleForm,
  AttoDscrDdcrPcrSoloOggettoForm,
  AttoDupcrIntegraleForm,
  AttoDupcrSoloOggettoForm,
  AttoForm,
  AttoLeggeRegionaleForm,
  AttoRegolamentoRegionaleForm,
  AvvisiForm,
  ConcorsoForm,
  EcarForm,
  EsitiGaraForm,
  PasPviaForm,
  SorForm,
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
        return this.getLeggiForm(data);
      case TipoAtto.REGOLAMENTI:
        return this.getRegolamentiForm(data);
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
      case TipoAtto.DECRETI_DEI_DIRIGENTI_REGIONALI:
      case TipoAtto.ORDINANZE_DIRIGENTI_REGIONALI:
        if (data) {
          if (data?.fG_ATTO_INTEGRALE) {
            return this.getDdrOdrIntegraleForm(data);
          } else {
            return this.getDdrOdrSoloOggettoForm(data);
          }
        } else {
          return this.getDdrOdrSoloOggettoForm(data);
        }
      case TipoAtto.DECRETI_DEL_SEGRETARIO_GENERALE_DEL_CONSIGLIO:
      case TipoAtto.DECRETI_DEI_DIRIGENTI_DEL_CONSIGLIO:
        if (data) {
          if (data?.fG_ATTO_INTEGRALE) {
            return this.getDscrDdcrIntegraleForm(data);
          } else {
            return this.getDscrDdcrSoloOggettoForm(data);
          }
        } else {
          return this.getDscrDdcrSoloOggettoForm(data);
        }
      case TipoAtto.DECRETI_DEL_PRESIDENTE_DEL_CONSIGLIO:
        if (data) {
          if (data?.fG_ATTO_INTEGRALE) {
            return this.getDpcrIntegraleForm(data);
          } else {
            return this.getDpcrSoloOggettoForm(data);
          }
        } else {
          return this.getDpcrSoloOggettoForm(data);
        }
      case TipoAtto.DELIBERAZIONI_UFFICIO_DI_PRESIDENZA_DEL_CONSIGLIO_REGIONALE:
        if (data) {
          if (data?.fG_ATTO_INTEGRALE) {
            return this.getDupcrIntegraleForm(data);
          } else {
            return this.getDupcrSoloOggettoForm(data);
          }
        } else {
          return this.getDupcrSoloOggettoForm(data);
        }
      case TipoAtto.DELIBERAZIONI_DEL_CONSIGLIO_REGIONALE:
        if (data) {
          if (data?.fG_ATTO_INTEGRALE) {
            return this.getDcrIntegraleForm(data);
          } else {
            return this.getDcrSoloOggettoForm(data);
          }
        } else {
          return this.getDcrSoloOggettoForm(data);
        }

      case TipoAtto.DELIBERAZIONI_DELLA_GIUNTA_REGIONALE:
        if (data) {
          if (data?.fG_ATTO_INTEGRALE) {
            return this.getDgrIntegraleForm(data);
          } else {
            return this.getDgrSoloOggettoForm(data);
          }
        } else {
          return this.getDgrSoloOggettoForm(data);
        }
      case TipoAtto.SENTENZE_ORDINANZE_RICORSI:
        return this.getSorForm(data);
      case TipoAtto.PROCEDURA_ABILITATIVA_SEMPLIFICATA:
      case TipoAtto.PROCEDIMENTI_VIA:
        return this.getPasPviaForm(data);
      case TipoAtto.CONCORSI:
        return this.getConcorsiForm(data);
      case TipoAtto.APPALTI:
        return this.getAppaltiForm(data);
      case TipoAtto.ESITI_DI_GARA:
        return this.getEsitiGaraForm(data);
      case TipoAtto.AVVISI:
        return this.getAvvisiForm(data);
      case TipoAtto.ATTI_DI_ENTI_VARI:
        return this.getAttiEntiVariForm(data);
      case TipoAtto.ERRATA_CORRIGE_AVVISI_DI_RETTIFICA:
        return this.getEcarForm(data);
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
      idAtto,
      fkTipoAtto: tipo_atto.value as number,
      fkStato: idStato ?? 1,
    };

    switch (tipo_atto.text) {
      case TipoAtto.LEGGI_REGIONALI:
      case TipoAtto.LEGGI_REGIONALI_STATUTARIE:
        return this.buildLeggiFormRequest(request, form, fileItems);
      case TipoAtto.REGOLAMENTI:
        return this.buildRegolamentiFormRequest(request, form, fileItems);
      case TipoAtto.CIRCOLARI:
        return this.buildCircolareFormRequest(request, form, fileItems);
      case TipoAtto.DECRETO_DEL_PRESIDENTE_DELLA_GIUNTA_REGIONALE:
      case TipoAtto.ORDINANZE_DEL_PRESIDENTE_DELLA_GIUNTA_REGIONALE:
        return this.buildDPGROPGRFormRequest(request, form, fileItems);
      case TipoAtto.DECRETI_DEI_DIRIGENTI_REGIONALI:
      case TipoAtto.ORDINANZE_DIRIGENTI_REGIONALI:
        return this.buildDdrOdrFormRequest(request, form, fileItems);
      case TipoAtto.DECRETI_DEL_SEGRETARIO_GENERALE_DEL_CONSIGLIO:
      case TipoAtto.DECRETI_DEI_DIRIGENTI_DEL_CONSIGLIO:
        return this.buildDscrDdcrFormRequest(request, form, fileItems);
      case TipoAtto.DECRETI_DEL_PRESIDENTE_DEL_CONSIGLIO:
        return this.buildDpcrFormRequest(request, form, fileItems);
      case TipoAtto.DELIBERAZIONI_UFFICIO_DI_PRESIDENZA_DEL_CONSIGLIO_REGIONALE:
        return this.buildDupcrFormRequest(request, form, fileItems);
      case TipoAtto.DELIBERAZIONI_DEL_CONSIGLIO_REGIONALE:
        return this.buildDcrFormRequest(request, form, fileItems);
      case TipoAtto.DELIBERAZIONI_DELLA_GIUNTA_REGIONALE:
        return this.buildDgrFormRequest(request, form, fileItems);
      case TipoAtto.SENTENZE_ORDINANZE_RICORSI:
        return this.buildSorFormRequest(request, form, fileItems);
      case TipoAtto.PROCEDURA_ABILITATIVA_SEMPLIFICATA:
      case TipoAtto.PROCEDIMENTI_VIA:
        return this.buildPasPviaFormRequest(request, form, fileItems);
      case TipoAtto.CONCORSI:
        return this.buildConcorsiFormRequest(request, form, fileItems);
      case TipoAtto.APPALTI:
        return this.buildAppaltiFormRequest(request, form, fileItems);
      case TipoAtto.ESITI_DI_GARA:
        return this.buildEsitiGaraFormRequest(request, form, fileItems);
      case TipoAtto.AVVISI:
        return this.buildAvvisisFormRequest(request, form, fileItems);
      case TipoAtto.ATTI_DI_ENTI_VARI:
        return this.buildAttiEntiVariFormRequest(request, form, fileItems);
      case TipoAtto.ERRATA_CORRIGE_AVVISI_DI_RETTIFICA:
        return this.buildEcarFormRequest(request, form, fileItems);
      default:
        return null;
    }
  }

  buildLeggiFormRequest(request: AttoRequest, form: FormGroup<AttoForm>, fileItems: FileItem[]) {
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

  buildRegolamentiFormRequest(request: AttoRequest, form: FormGroup<AttoForm>, fileItems: FileItem[]) {
    const atto = (form?.get('extra_fields') as FormGroup<AttoRegolamentoRegionaleForm>).getRawValue();
    if (atto) {
      request.numAtto = parseInt(atto.numero_atto);
      request.dtDataAtto = atto.data_atto as unknown as Date;
      request.dsOggetto = atto.oggetto as unknown as string;
      request.fkSottotipologiaAtto = atto.sottotipo;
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
      request.fgArt23 = atto.art_23;
      request.fgArt26 = atto.art_26;
      request.dsDirigente = atto.dirigente;
      request.dePremessa = atto.premessa;
      request.deDispositivo = atto.dispositivo;
      request.deNdr = atto.ndr ?? '';
      request.lst_elencoAllegati = fileItems;
      request.dsAzione = atto.azione;
    }
    return request;
  }

  buildDdrOdrFormRequest(request: AttoRequest, form: FormGroup<AttoForm>, fileItems: FileItem[]) {
    const atto = (form?.get('extra_fields') as FormGroup).getRawValue();

    request.isIntegrale = atto.atto_integrale == 'S';

    request.dsPrefissoStruttura = atto.soggetto_adottante;
    request.codStruttura = atto.struttura_ente_autore_code;
    request.numAtto = parseInt(atto.numero_atto);
    request.dtDataAtto = atto.data_atto as unknown as Date;
    request.dsOggetto = atto.oggetto as unknown as string;
    request.isBollettinoPersonale = atto.bollettino_personale;

    if (request.isIntegrale) {
      request.fkMateria = atto.materia;
      request.notePerTrasparenza = atto.note_trasparenza;
      request.fgArt23 = atto.art_23;
      request.fgArt26 = atto.art_26;
      request.dsDirigente = atto.dirigente;
      request.dePremessa = atto.premessa;
      request.dsAzione = atto.azione;
      request.deDispositivo = atto.dispositivo;
      request.dsSottoscrivente = atto.dsSottoscrivente;
      request.deNdr = atto.ndr;
      request.lst_elencoAllegati = fileItems;
    }
    return request;
  }

  buildDscrDdcrFormRequest(request: AttoRequest, form: FormGroup<AttoForm>, fileItems: FileItem[]) {
    const atto = (form?.get('extra_fields') as FormGroup).getRawValue();

    request.isIntegrale = atto.atto_integrale == 'S';

    request.dsPrefissoStruttura = atto.soggetto_adottante;
    request.codStruttura = atto.struttura_ente_autore_code;
    request.numAtto = parseInt(atto.numero_atto);
    request.dtDataAtto = atto.data_atto as unknown as Date;
    request.dsOggetto = atto.oggetto as unknown as string;
    request.isBollettinoPersonale = atto.bollettino_personale;

    if (request.isIntegrale) {
      request.fkMateria = atto.materia;
      request.notePerTrasparenza = atto.note_trasparenza;
      request.fgArt23 = atto.art_23;
      request.fgArt26 = atto.art_26;
      request.dsDirigente = atto.dirigente;
      request.dePremessa = atto.premessa;
      request.dsAzione = atto.azione;
      request.deDispositivo = atto.dispositivo;
      request.dsSottoscrivente = atto.dsSottoscrivente;
      request.deNdr = atto.ndr;
      request.lst_elencoAllegati = fileItems;
    }
    return request;
  }

  buildDpcrFormRequest(request: AttoRequest, form: FormGroup<AttoForm>, fileItems: FileItem[]) {
    const atto = (form?.get('extra_fields') as FormGroup).getRawValue();

    request.isIntegrale = atto.atto_integrale == 'S';

    request.dsPrefissoStruttura = atto.soggetto_adottante;
    request.codStruttura = atto.struttura_ente_autore_code;
    request.numAtto = parseInt(atto.numero_atto);
    request.dtDataAtto = atto.data_atto as unknown as Date;
    request.dsOggetto = atto.oggetto as unknown as string;
    request.isBollettinoPersonale = atto.bollettino_personale;
    request.fkMateria = atto.materia;
    request.dsSottoscrivente = atto.dsSottoscrivente;

    if (request.isIntegrale) {
      request.notePerTrasparenza = atto.note_trasparenza;
      request.fgArt23 = atto.art_23;
      request.fgArt26 = atto.art_26;
      request.dsDirigente = atto.dirigente;
      request.dePremessa = atto.premessa;
      request.dsAzione = atto.azione;
      request.deDispositivo = atto.dispositivo;
      request.deNdr = atto.ndr;
      request.lst_elencoAllegati = fileItems;
    }
    return request;
  }

  buildDupcrFormRequest(request: AttoRequest, form: FormGroup<AttoForm>, fileItems: FileItem[]) {
    const atto = (form?.get('extra_fields') as FormGroup).getRawValue();

    request.isIntegrale = atto.atto_integrale == 'S';

    request.numAtto = parseInt(atto.numero_atto);
    request.dtDataAtto = atto.data_atto as unknown as Date;
    request.dsOggetto = atto.oggetto as unknown as string;
    request.fkMateria = atto.materia;

    if (request.isIntegrale) {
      request.notePerTrasparenza = atto.note_trasparenza;
      request.dePremessa = atto.premessa;
      request.dsAzione = atto.azione;
      request.deDispositivo = atto.dispositivo;
      request.deNdr = atto.ndr;
      request.lst_elencoAllegati = fileItems;
    }
    return request;
  }

  buildDcrFormRequest(request: AttoRequest, form: FormGroup<AttoForm>, fileItems: FileItem[]) {
    const atto = (form?.get('extra_fields') as FormGroup).getRawValue();

    request.isIntegrale = atto.atto_integrale == 'S';

    request.numAtto = parseInt(atto.numero_atto);
    request.dtDataAtto = atto.data_atto as unknown as Date;
    request.dsOggetto = atto.oggetto as unknown as string;
    request.fkMateria = atto.materia;

    if (request.isIntegrale) {
      request.notePerTrasparenza = atto.note_trasparenza;
      request.dePremessa = atto.premessa;
      request.dsAzione = atto.azione;
      request.deDispositivo = atto.dispositivo;
      request.deNdr = atto.ndr;
      request.lst_elencoAllegati = fileItems;
    }
    return request;
  }

  buildDgrFormRequest(request: AttoRequest, form: FormGroup<AttoForm>, fileItems: FileItem[]) {
    const atto = (form?.get('extra_fields') as FormGroup).getRawValue();

    request.isIntegrale = atto.atto_integrale == 'S';

    request.numAtto = parseInt(atto.numero_atto);
    request.dtDataAtto = atto.data_atto as unknown as Date;
    request.dsOggetto = atto.oggetto as unknown as string;
    request.fkMateria = atto.materia;

    if (request.isIntegrale) {
      request.notePerTrasparenza = atto.note_trasparenza;
      request.fgArt23 = atto.art_23;
      request.fgArt26 = atto.art_26;
      request.dePremessa = atto.premessa;
      request.dsAzione = atto.azione;
      request.deDispositivo = atto.dispositivo;
      request.deNdr = atto.ndr;
      request.lst_elencoAllegati = fileItems;
    }
    return request;
  }

  buildSorFormRequest(request: AttoRequest, form: FormGroup<AttoForm>, fileItems: FileItem[]) {
    const atto = (form?.get('extra_fields') as FormGroup).getRawValue();

    request.fkSottotipologiaAtto = atto.sottotipo;
    request.numAtto = atto.numero_atto;
    request.dtDataAtto = atto.data_atto;
    request.dsOggetto = atto.oggetto;
    request.deTesto = atto.testo;
    request.deNdr = atto.ndr;
    request.lst_elencoAllegati = fileItems;
    return request;
  }

  buildPasPviaFormRequest(request: AttoRequest, form: FormGroup<AttoForm>, fileItems: FileItem[]) {
    const atto = (form?.get('extra_fields') as FormGroup).getRawValue();

    request.fkIpaOu = atto.codice_fatturazione;
    request.codUniOu = atto.cod_uni_ou;
    request.noteOu = atto.note_ou;
    request.cig = atto.cig;
    request.cup = atto.cup;
    request.numDetermina = atto.numero_determina as number;
    request.dtDataDetermina = atto.data_determina;
    request.dePremessa = atto.proponente;
    request.deTesto = atto.testo;
    request.fkSottotipologiaAtto = atto.sottotipo;
    request.deNdr = atto.ndr;
    // request.numAtto = atto.numero_atto;
    request.dtDataAtto = atto.data_atto;
    request.dsOggetto = atto.oggetto;
    request.lst_elencoAllegati = fileItems;
    request.dsSottoscrivente = atto.dsSottoscrivente;
    return request;
  }

  buildConcorsiFormRequest(request: AttoRequest, form: FormGroup<AttoForm>, fileItems: FileItem[]) {
    const atto = (form?.get('extra_fields') as FormGroup).getRawValue();

    request.fkSottotipologiaAtto = atto.tipo_Concorso;
    request.codEnteInserzionista = atto.ente_inserzionista_code;
    request.fK_ENTE_INSERZIONISTA_TIPO = atto.ente_inserzionista_type;
    request.descEnteInserzionista = atto.ente_inserzionista_desc;
    request.codEnte = atto.ente_autore_code;
    request.fk_ENTE_TIPO = atto.ente_autore_type;
    request.fkIpaOu = atto.codice_fatturazione;
    request.codUniOu = atto.cod_uni_ou;
    request.noteOu = atto.note_ou;
    request.cig = atto.cig;
    request.cup = atto.cup;
    request.numDetermina = atto.numero_determina;
    request.dtDataDetermina = atto.data_determina;
    request.fkModalitaPagamento = atto.tipo_pagamento;
    request.deTesto = atto.testo;
    request.dsOggetto = atto.oggetto;
    request.dsSottoscrivente = atto.dsSottoscrivente;
    request.deNdr = atto.ndr;
    request.dsUfficioRiferimento = atto.ufficio_referente;
    request.numTelefono = atto.numero_telefono;
    request.dsEmail = atto.indirizzo_email;
    request.lst_elencoAllegati = fileItems;
    request.split_payment = atto.split_payment;
    return request;
  }

  buildAppaltiFormRequest(request: AttoRequest, form: FormGroup<AttoForm>, fileItems: FileItem[]) {
    const atto = (form?.get('extra_fields') as FormGroup).getRawValue();

    request.codEnteInserzionista = atto.ente_inserzionista_code;
    request.fK_ENTE_INSERZIONISTA_TIPO = atto.ente_inserzionista_type;
    request.descEnteInserzionista = atto.ente_inserzionista_desc;
    request.fk_ENTE_TIPO = atto.ente_autore_type;
    request.codEnte = atto.ente_autore_code;
    request.fkIpaOu = atto.codice_fatturazione;
    request.codUniOu = atto.cod_uni_ou;
    request.noteOu = atto.note_ou;
    request.cig = atto.cig;
    request.cup = atto.cup;
    request.numDetermina = atto.numero_determina;
    request.dtDataDetermina = atto.data_determina;
    request.fkModalitaPagamento = atto.tipo_pagamento;
    request.deTesto = atto.testo;
    request.dsOggetto = atto.oggetto;
    request.dsSottoscrivente = atto.dsSottoscrivente;
    request.deNdr = atto.ndr;
    request.dsUfficioRiferimento = atto.ufficio_referente;
    request.numTelefono = atto.numero_telefono;
    request.dsEmail = atto.indirizzo_email;
    request.split_payment = atto.split_payment;
    request.lst_elencoAllegati = fileItems;
    request.codStruttura = atto.struttura_code;
    return request;
  }

  buildEsitiGaraFormRequest(request: AttoRequest, form: FormGroup<AttoForm>, fileItems: FileItem[]) {
    const atto = (form?.get('extra_fields') as FormGroup).getRawValue();

    request.codEnteInserzionista = atto.ente_inserzionista_code;
    request.fK_ENTE_INSERZIONISTA_TIPO = atto.ente_inserzionista_type;
    request.descEnteInserzionista = atto.ente_inserzionista_desc;
    request.codEnte = atto.ente_autore_code;
    request.fk_ENTE_TIPO = atto.ente_autore_type;
    request.fkIpaOu = atto.codice_fatturazione;
    request.codUniOu = atto.cod_uni_ou;
    request.noteOu = atto.note_ou;
    request.cig = atto.cig;
    request.cup = atto.cup;
    request.numDetermina = atto.numero_determina;
    request.dtDataDetermina = atto.data_determina;
    request.fkModalitaPagamento = atto.tipo_pagamento;
    request.codStruttura = atto.struttura_code;
    request.deTesto = atto.testo;
    request.dsOggetto = atto.oggetto;
    request.dsSottoscrivente = atto.dsSottoscrivente;
    request.deNdr = atto.ndr;
    request.dsUfficioRiferimento = atto.ufficio_referente;
    request.numTelefono = atto.numero_telefono;
    request.dsEmail = atto.indirizzo_email;
    request.lst_elencoAllegati = fileItems;
    request.split_payment = atto.split_payment;
    return request;
  }

  buildAvvisisFormRequest(request: AttoRequest, form: FormGroup<AttoForm>, fileItems: FileItem[]) {
    const atto = (form?.get('extra_fields') as FormGroup).getRawValue();

    request.fkSottotipologiaAtto = atto.tipo_Avviso;
    request.codEnteInserzionista = atto.ente_inserzionista_code;
    request.fK_ENTE_INSERZIONISTA_TIPO = atto.ente_inserzionista_type;
    request.descEnteInserzionista = atto.ente_inserzionista_desc;
    request.codEnte = atto.ente_autore_code;
    request.fk_ENTE_TIPO = atto.ente_autore_type;
    request.fkIpaOu = atto.codice_fatturazione;
    request.codUniOu = atto.cod_uni_ou;
    request.noteOu = atto.note_ou;
    request.codStruttura = atto.struttura_code;
    request.cig = atto.cig;
    request.cup = atto.cup;
    request.numDetermina = atto.numero_determina;
    request.dtDataDetermina = atto.data_determina;
    request.fkModalitaPagamento = atto.tipo_pagamento;
    request.deTesto = atto.testo;
    request.numAtto = atto.numero_atto;
    request.dtDataAtto = atto.data_atto;
    request.dsOggetto = atto.oggetto;
    request.dsSottoscrivente = atto.dsSottoscrivente;
    request.deNdr = atto.ndr;
    request.dsUfficioRiferimento = atto.ufficio_referente;
    request.numTelefono = atto.numero_telefono;
    request.dsEmail = atto.indirizzo_email;
    request.lst_elencoAllegati = fileItems;
    request.split_payment = atto.split_payment;
    return request;
  }

  buildAttiEntiVariFormRequest(request: AttoRequest, form: FormGroup<AttoForm>, fileItems: FileItem[]) {
    const atto = (form?.get('extra_fields') as FormGroup).getRawValue();
    request.codEnteInserzionista = atto.ente_inserzionista_code;
    request.fK_ENTE_INSERZIONISTA_TIPO = atto.ente_inserzionista_type;
    request.descEnteInserzionista = atto.ente_inserzionista_desc;
    request.codEnte = atto.ente_autore_code;
    request.fk_ENTE_TIPO = atto.ente_autore_type;
    request.fkIpaOu = atto.codice_fatturazione;
    request.codUniOu = atto.cod_uni_ou;
    request.noteOu = atto.note_ou;
    request.cig = atto.cig;
    request.cup = atto.cup;
    request.numDetermina = atto.numero_determina;
    request.dtDataDetermina = atto.data_determina;
    request.fkModalitaPagamento = atto.tipo_pagamento;
    request.fkMateria = atto.materia;
    request.numAtto = atto.numero_atto;
    request.dtDataAtto = atto.data_atto;
    request.dsOggetto = atto.oggetto;
    request.fkSottotipologiaAtto = atto.sottotipo;
    request.deTesto = atto.testo;
    request.deNdr = atto.ndr;
    request.lst_elencoAllegati = fileItems;
    request.dsUfficioRiferimento = atto.ufficio_referente;
    request.numTelefono = atto.numero_telefono;
    request.dsEmail = atto.indirizzo_email;
    request.dsSottoscrivente = atto.dsSottoscrivente;
    request.split_payment = atto.split_payment;
    return request;
  }

  buildEcarFormRequest(request: AttoRequest, form: FormGroup<AttoForm>, fileItems: FileItem[]) {
    const atto = (form?.get('extra_fields') as FormGroup).getRawValue();

    request.deFormulazione = atto.formula_iniziale;
    request.fkSottotipologiaAtto = atto.sottotipo;
    request.deTesto = atto.testo;
    request.dsOggetto = atto.oggetto;
    request.lst_elencoAllegati = fileItems;
    return request;
  }

  private getLeggiForm(data: AttoDetail | null = null): FormGroup<AttoLeggeRegionaleForm> {
    return new FormGroup<AttoLeggeRegionaleForm>({
      numero_atto: this.getNumeroAttoField(data),
      data_atto: this.getDataAttoField(data),
      oggetto: new FormControl<string>(data?.dS_OGGETTO ?? '', { nonNullable: true, validators: [Validators.required, Validators.maxLength(2000)] }),
      formula_iniziale: new FormControl<string>(data?.dE_FORMULAZIONE ?? '', { nonNullable: true, validators: [Validators.required] }),
      testo: new FormControl<string>(data?.dE_TESTO ?? '', { nonNullable: true, validators: [Validators.required] }),
      formula_finale: new FormControl<string>(data?.dE_FORMULA_FINALE ?? '', { nonNullable: true, validators: [Validators.required] }),
      luogo_data: new FormControl<string>(data?.dS_LUOGO_DATA ?? '', { nonNullable: true, validators: [Validators.required] }),
      sottoscrivente: new FormControl<number | undefined>(data?.fK_SOTTOSCRIVENTE ?? undefined, { nonNullable: true, validators: [Validators.required] }),
      articoli: new FormControl<string | null>(data?.dE_ARTICOLI ?? null),
      ndr: new FormControl<string | null>(data?.dE_NDR ?? null),
      dati_informativi: new FormControl<string | null>(data?.dE_DATI_INFORMATIVI ?? null),
    });
  }

  private getRegolamentiForm(data: AttoDetail | null = null): FormGroup<AttoRegolamentoRegionaleForm> {
    return new FormGroup<AttoRegolamentoRegionaleForm>({
      numero_atto: this.getNumeroAttoField(data),
      data_atto: this.getDataAttoField(data),
      sottotipo: new FormControl<number | undefined>(data?.fK_SOTTOTIPOLOGIA_ATTO, { nonNullable: true, validators: [Validators.required] }),
      oggetto: new FormControl<string>(data?.dS_OGGETTO ?? '', { nonNullable: true, validators: [Validators.required, Validators.maxLength(2000)] }),
      formula_iniziale: new FormControl<string>(data?.dE_FORMULAZIONE ?? '', { nonNullable: true, validators: [Validators.required] }),
      testo: new FormControl<string>(data?.dE_TESTO ?? '', { nonNullable: true, validators: [Validators.required] }),
      formula_finale: new FormControl<string>(data?.dE_FORMULA_FINALE ?? '', { nonNullable: true, validators: [Validators.required] }),
      luogo_data: new FormControl<string>(data?.dS_LUOGO_DATA ?? '', { nonNullable: true, validators: [Validators.required] }),
      sottoscrivente: new FormControl<number | undefined>(data?.fK_SOTTOSCRIVENTE ?? undefined, { nonNullable: true, validators: [Validators.required] }),
      articoli: new FormControl<string | null>(data?.dE_ARTICOLI ?? null),
      ndr: new FormControl<string | null>(data?.dE_NDR ?? null),
      dati_informativi: new FormControl<string | null>(data?.dE_DATI_INFORMATIVI ?? null),
    });
  }

  private getCircolareForm(data: AttoDetail | null = null): FormGroup<AttoCircolareForm> {
    return new FormGroup<AttoCircolareForm>({
      numero_atto: this.getNumeroAttoField(data),
      data_atto: this.getDataAttoField(data),
      oggetto: new FormControl<string>(data?.dS_OGGETTO ?? '', { nonNullable: true, validators: [Validators.required, Validators.maxLength(2000)] }),
      materia: new FormControl<number | undefined>(data?.fK_MATERIA, { nonNullable: true, validators: [Validators.required] }),
      testo: new FormControl<string>(data?.dE_TESTO ?? '', { nonNullable: true, validators: [Validators.required] }),
      ndr: new FormControl<string | null>(data?.dE_NDR ?? null),
      sottoscrivente: new FormControl<number | undefined>(data?.fK_SOTTOSCRIVENTE, { nonNullable: true, validators: [Validators.required] }),
    });
  }

  private getConcorsiForm(data: AttoDetail | null = null): FormGroup<ConcorsoForm> {
    return new FormGroup<ConcorsoForm>({
      tipo_Concorso: new FormControl<number | undefined>(data?.fK_SOTTOTIPOLOGIA_ATTO, { nonNullable: true, validators: [Validators.required] }),
      codice_fatturazione: new FormControl<number | undefined>(data?.fK_IPA_OU, { nonNullable: true, validators: [Validators.required] }),
      tipo_pagamento: new FormControl<number | undefined>(data?.fk_modalitaPagamento, { nonNullable: true, validators: [Validators.required] }),
      oggetto: new FormControl<string>(data?.dS_OGGETTO ?? '', { nonNullable: true, validators: [Validators.required, Validators.maxLength(2000)] }),
      testo: new FormControl<string>(data?.dE_TESTO ?? '', { nonNullable: true, validators: [Validators.required] }),
      split_payment: new FormControl<boolean | null>(data?.split_payment ?? null, { nonNullable: true, validators: [Validators.required] }),
      ente_inserzionista_code: new FormControl<string>(data?.cod_ente_inserzionista ?? '', { nonNullable: true, validators: [Validators.required] }),
      ente_inserzionista_type: new FormControl<number | null>(data?.fK_ENTE_INSERZIONISTA_TIPO ?? null),
      ente_inserzionista_desc: new FormControl<string | null>(data?.dS_ENTE_INSERZIONISTA ?? null),
      ente_autore_code: new FormControl<string>(data?.cod_ente ?? '', { nonNullable: true, validators: [Validators.required] }),
      ente_autore_type: new FormControl<number | null>(data?.fK_ENTE_TIPO ?? null),
      cod_uni_ou: new FormControl<string | null>(data?.coD_UNI_OU ?? null),
      note_ou: new FormControl<string | null>(data?.notE_OU ?? null),
      cig: new FormControl<string | null>(data?.cig ?? null),
      cup: new FormControl<string | null>(data?.cup ?? null),
      numero_determina: new FormControl<number | null>(data?.nuM_DETERMINA ?? null),
      data_determina: new FormControl<string | null>(data?.dT_DATA_DETERMINA ? (data?.dT_DATA_DETERMINA?.toString().substring(0, 10) ?? null) : null),
      dsSottoscrivente: new FormControl<string | null>(data?.dS_SOTTOSCRIVENTE ?? null),
      ndr: new FormControl<string | null>(data?.dE_NDR ?? null),
      ufficio_referente: new FormControl<string | null>(data?.dS_UFFICIO_RIFERIMENTO ?? ''),
      numero_telefono: new FormControl<string | null>(data?.nuM_TELEFONO ?? ''),
      indirizzo_email: new FormControl<string | null>(data?.dS_EMAIL ?? ''),
    });
  }

  private getAppaltiForm(data: AttoDetail | null = null): FormGroup<AppaltiForm> {
    return new FormGroup<AppaltiForm>({
      ente_inserzionista_code: new FormControl<string>(data?.cod_ente_inserzionista ?? '', { nonNullable: true, validators: [Validators.required] }),
      ente_inserzionista_type: new FormControl<number | null>(data?.fK_ENTE_INSERZIONISTA_TIPO ?? null),
      ente_inserzionista_desc: new FormControl<string | null>(data?.dS_ENTE_INSERZIONISTA ?? null),
      ente_autore_code: new FormControl<string>(data?.cod_ente ?? '', { nonNullable: true, validators: [Validators.required] }),
      ente_autore_type: new FormControl<number | null>(data?.fK_ENTE_TIPO ?? null),
      codice_fatturazione: new FormControl<number | undefined>(data?.fK_IPA_OU, { nonNullable: true, validators: [Validators.required] }),
      cod_uni_ou: new FormControl<string | null>(data?.coD_UNI_OU ?? null),
      note_ou: new FormControl<string | null>(data?.notE_OU ?? null),
      cig: new FormControl<string | null>(data?.cig ?? null),
      cup: new FormControl<string | null>(data?.cup ?? null),
      numero_determina: new FormControl<number | null>(data?.nuM_DETERMINA ?? null),
      data_determina: new FormControl<string | null>(data?.dT_DATA_DETERMINA ? (data?.dT_DATA_DETERMINA?.toString().substring(0, 10) ?? null) : null),
      tipo_pagamento: new FormControl<number | undefined>(data?.fk_modalitaPagamento, { nonNullable: true, validators: [Validators.required] }),
      oggetto: new FormControl<string>(data?.dS_OGGETTO ?? '', { nonNullable: true, validators: [Validators.required, Validators.maxLength(2000)] }),
      testo: new FormControl<string | null>(data?.dE_TESTO ?? '', { nonNullable: true, validators: [Validators.required] }),
      dsSottoscrivente: new FormControl<string | null>(data?.dS_SOTTOSCRIVENTE ?? null),
      ndr: new FormControl<string | null>(data?.dE_NDR ?? null),
      ufficio_referente: new FormControl<string | null>(data?.dS_UFFICIO_RIFERIMENTO ?? ''),
      numero_telefono: new FormControl<string | null>(data?.nuM_TELEFONO ?? ''),
      indirizzo_email: new FormControl<string | null>(data?.dS_EMAIL ?? ''),
      split_payment: new FormControl<boolean | null>(data?.split_payment ?? null, { nonNullable: true, validators: [Validators.required] }),
      struttura_code: new FormControl<string>(data?.coD_STRUTTURA ?? ''),
    });
  }

  private getEsitiGaraForm(data: AttoDetail | null = null): FormGroup<EsitiGaraForm> {
    return new FormGroup<EsitiGaraForm>({
      ente_inserzionista_code: new FormControl<string>(data?.cod_ente_inserzionista ?? '', { nonNullable: true, validators: [Validators.required] }),
      ente_inserzionista_type: new FormControl<number | null>(data?.fK_ENTE_INSERZIONISTA_TIPO ?? null),
      ente_inserzionista_desc: new FormControl<string | null>(data?.dS_ENTE_INSERZIONISTA ?? null),
      ente_autore_code: new FormControl<string>(data?.cod_ente ?? '', { nonNullable: true, validators: [Validators.required] }),
      ente_autore_type: new FormControl<number | null>(data?.fK_ENTE_TIPO ?? null),
      codice_fatturazione: new FormControl<number | undefined>(data?.fK_IPA_OU, { nonNullable: true, validators: [Validators.required] }),
      cod_uni_ou: new FormControl<string | null>(data?.coD_UNI_OU ?? null),
      note_ou: new FormControl<string | null>(data?.notE_OU ?? null),
      cig: new FormControl<string | null>(data?.cig ?? null),
      cup: new FormControl<string | null>(data?.cup ?? null),
      struttura_code: new FormControl<string>(data?.coD_STRUTTURA ?? ''),
      numero_determina: new FormControl<number | null>(data?.nuM_DETERMINA ?? null),
      data_determina: new FormControl<string | null>(data?.dT_DATA_DETERMINA ? (data?.dT_DATA_DETERMINA?.toString().substring(0, 10) ?? null) : null),
      tipo_pagamento: new FormControl<number | undefined>(data?.fk_modalitaPagamento, { nonNullable: true, validators: [Validators.required] }),
      oggetto: new FormControl<string>(data?.dS_OGGETTO ?? '', { nonNullable: true, validators: [Validators.required, Validators.maxLength(2000)] }),
      testo: new FormControl<string | null>(data?.dE_TESTO ?? '', { nonNullable: true, validators: [Validators.required] }),
      dsSottoscrivente: new FormControl<string | null>(data?.dS_SOTTOSCRIVENTE ?? null),
      ndr: new FormControl<string | null>(data?.dE_NDR ?? null),
      ufficio_referente: new FormControl<string | null>(data?.dS_UFFICIO_RIFERIMENTO ?? ''),
      numero_telefono: new FormControl<string | null>(data?.nuM_TELEFONO ?? ''),
      indirizzo_email: new FormControl<string | null>(data?.dS_EMAIL ?? ''),
      split_payment: new FormControl<boolean | null>(data?.split_payment ?? null, { nonNullable: true, validators: [Validators.required] }),
    });
  }

  /*
 ,  ,  , Modalità di pagamento

*/

  private getAvvisiForm(data: AttoDetail | null = null): FormGroup<AvvisiForm> {
    return new FormGroup<AvvisiForm>({
      tipo_Avviso: new FormControl<number | undefined>(data?.fK_SOTTOTIPOLOGIA_ATTO, { nonNullable: true, validators: [Validators.required] }),
      codice_fatturazione: new FormControl<number | undefined>(data?.fK_IPA_OU, { nonNullable: true, validators: [Validators.required] }),
      tipo_pagamento: new FormControl<number | undefined>(data?.fk_modalitaPagamento, { nonNullable: true, validators: [Validators.required] }),
      oggetto: new FormControl<string>(data?.dS_OGGETTO ?? '', { nonNullable: true, validators: [Validators.required, Validators.maxLength(2000)] }),
      testo: new FormControl<string | null>(data?.dE_TESTO ?? '', { nonNullable: true, validators: [Validators.required] }),
      split_payment: new FormControl<boolean | null>(data?.split_payment ?? null, { nonNullable: true, validators: [Validators.required] }),
      ente_inserzionista_code: new FormControl<string>(data?.cod_ente_inserzionista ?? '', { nonNullable: true, validators: [Validators.required] }),
      ente_inserzionista_type: new FormControl<number | null>(data?.fK_ENTE_INSERZIONISTA_TIPO ?? null),
      ente_inserzionista_desc: new FormControl<string | null>(data?.dS_ENTE_INSERZIONISTA ?? null),
      ente_autore_code: new FormControl<string>(data?.cod_ente ?? '', { nonNullable: true, validators: [Validators.required] }),
      ente_autore_type: new FormControl<number | null>(data?.fK_ENTE_TIPO ?? null),
      struttura_code: new FormControl<string>(data?.coD_STRUTTURA ?? ''),
      cod_uni_ou: new FormControl<string | null>(data?.coD_UNI_OU ?? null),
      note_ou: new FormControl<string | null>(data?.notE_OU ?? null),
      cig: new FormControl<string | null>(data?.cig ?? null),
      cup: new FormControl<string | null>(data?.cup ?? null),
      numero_determina: new FormControl<number | null>(data?.nuM_DETERMINA ?? null),
      data_determina: new FormControl<string | null>(data?.dT_DATA_DETERMINA ? (data?.dT_DATA_DETERMINA?.toString().substring(0, 10) ?? null) : null),
      dsSottoscrivente: new FormControl<string | null>(data?.dS_SOTTOSCRIVENTE ?? null),
      ndr: new FormControl<string | null>(data?.dE_NDR ?? null),
      ufficio_referente: new FormControl<string | null>(data?.dS_UFFICIO_RIFERIMENTO ?? ''),
      numero_telefono: new FormControl<string | null>(data?.nuM_TELEFONO ?? ''),
      indirizzo_email: new FormControl<string | null>(data?.dS_EMAIL ?? ''),
      numero_atto: new FormControl<string | null>(data?.nuM_ATTO?.toString() ?? ''),
      data_atto: new FormControl<string | null>(data?.dT_DATA_ATTO ? (data?.dT_DATA_ATTO?.toString().substring(0, 10) ?? null) : null),
    });
  }

  private getAttiEntiVariForm(data: AttoDetail | null = null): FormGroup<AttiEntiVariForm> {
    return new FormGroup<AttiEntiVariForm>({
      ente_inserzionista_code: new FormControl<string>(data?.cod_ente_inserzionista ?? '', { nonNullable: true, validators: [Validators.required] }),
      ente_inserzionista_type: new FormControl<number | null>(data?.fK_ENTE_INSERZIONISTA_TIPO ?? null),
      ente_inserzionista_desc: new FormControl<string | null>(data?.dS_ENTE_INSERZIONISTA ?? null),
      ente_autore_code: new FormControl<string>(data?.cod_ente ?? '', { nonNullable: true, validators: [Validators.required] }),
      ente_autore_type: new FormControl<number | null>(data?.fK_ENTE_TIPO ?? null),
      codice_fatturazione: new FormControl<number | undefined>(data?.fK_IPA_OU, { nonNullable: true, validators: [Validators.required] }),
      cod_uni_ou: new FormControl<string | null>(data?.coD_UNI_OU ?? null),
      note_ou: new FormControl<string | null>(data?.notE_OU ?? null),
      cig: new FormControl<string | null>(data?.cig ?? null),
      cup: new FormControl<string | null>(data?.cup ?? null),
      numero_determina: new FormControl<number | null>(data?.nuM_DETERMINA ?? null),
      data_determina: new FormControl<string | null>(data?.dT_DATA_DETERMINA ? (data?.dT_DATA_DETERMINA?.toString().substring(0, 10) ?? null) : null),
      tipo_pagamento: new FormControl<number | undefined>(data?.fk_modalitaPagamento, { nonNullable: true, validators: [Validators.required] }),
      testo: new FormControl<string | null>(data?.dE_TESTO ?? '', { nonNullable: true, validators: [Validators.required] }),
      dsSottoscrivente: new FormControl<string | null>(data?.dS_SOTTOSCRIVENTE ?? null),
      ndr: new FormControl<string | null>(data?.dE_NDR ?? null),
      ufficio_referente: new FormControl<string | null>(data?.dS_UFFICIO_RIFERIMENTO ?? ''),
      numero_telefono: new FormControl<string | null>(data?.nuM_TELEFONO ?? ''),
      indirizzo_email: new FormControl<string | null>(data?.dS_EMAIL ?? ''),
      numero_atto: new FormControl<string>(data?.nuM_ATTO?.toString() ?? '', { nonNullable: true, validators: [Validators.required] }),
      data_atto: new FormControl<string | null>(data?.dT_DATA_ATTO ? (data?.dT_DATA_ATTO?.toString().substring(0, 10) ?? null) : null, {
        nonNullable: true,
        validators: [Validators.required],
      }),
      oggetto: new FormControl<string>(data?.dS_OGGETTO ?? '', { nonNullable: true, validators: [Validators.required, Validators.maxLength(2000)] }),
      materia: new FormControl<number | undefined>(data?.fK_MATERIA, { nonNullable: true, validators: [Validators.required] }),
      split_payment: new FormControl<boolean | null>(data?.split_payment ?? null, { nonNullable: true, validators: [Validators.required] }),
    });
  }

  private getEcarForm(data: AttoDetail | null = null): FormGroup<EcarForm> {
    return new FormGroup<EcarForm>({
      formula_iniziale: new FormControl<string>(data?.dE_FORMULAZIONE ?? '', { nonNullable: true, validators: [Validators.required] }),
      sottotipo: new FormControl<number | undefined>(data?.fK_SOTTOTIPOLOGIA_ATTO, { nonNullable: true, validators: [Validators.required] }),
      testo: new FormControl<string | null>(data?.dE_TESTO ?? ''),
      oggetto: new FormControl<string>(data?.dS_OGGETTO ?? '', { nonNullable: true, validators: [Validators.required, Validators.maxLength(2000)] }),
    });
  }

  private getPasPviaForm(data: AttoDetail | null = null): FormGroup<PasPviaForm> {
    return new FormGroup<PasPviaForm>({
      codice_fatturazione: new FormControl<number | undefined>(data?.fK_IPA_OU, { nonNullable: true, validators: [Validators.required] }),
      cod_uni_ou: new FormControl<string>(data?.coD_UNI_OU ?? '', { nonNullable: true, validators: [Validators.required] }),
      note_ou: new FormControl<string>(data?.notE_OU ?? '', { nonNullable: true, validators: [Validators.required] }),
      cig: new FormControl<string | null>(data?.cig ?? ''),
      cup: new FormControl<string | null>(data?.cup ?? ''),
      numero_determina: new FormControl<number | null>(data?.nuM_DETERMINA ?? null),
      data_determina: new FormControl<string | null>(data?.dT_DATA_DETERMINA ? (data?.dT_DATA_DETERMINA?.toString().substring(0, 10) ?? null) : null),
      proponente: new FormControl<string>(data?.dE_PREMESSA ?? '', { validators: [Validators.required] }),
      testo: new FormControl<string>(data?.dE_TESTO ?? '', { nonNullable: true, validators: [Validators.required] }),
      dsSottoscrivente: new FormControl<string | null>(data?.dS_SOTTOSCRIVENTE ?? null),
      ndr: new FormControl<string | null>(data?.dE_NDR ?? null),
      oggetto: new FormControl<string>(data?.dS_OGGETTO ?? '', { nonNullable: true, validators: [Validators.required, Validators.maxLength(2000)] }),
    });
  }

  private getSorForm(data: AttoDetail | null = null): FormGroup<SorForm> {
    const result = new FormGroup<SorForm>({
      sottotipo: new FormControl<number | undefined>(data?.fK_SOTTOTIPOLOGIA_ATTO, { nonNullable: true, validators: [Validators.required] }),
      numero_atto: new FormControl<string>(data?.nuM_ATTO ? data?.nuM_ATTO.toString() : '', { nonNullable: true }),
      data_atto: new FormControl<string | null>(data?.dT_DATA_ATTO ? (data?.dT_DATA_ATTO?.toString().substring(0, 10) ?? null) : null),
      oggetto: new FormControl<string>(data?.dS_OGGETTO ?? '', { nonNullable: true, validators: [Validators.required, Validators.maxLength(2000)] }),
      testo: new FormControl<string>(data?.dE_TESTO ?? '', { nonNullable: true }),
      ndr: new FormControl<string | null>(data?.dE_NDR ?? null),
    });
    return result;
  }

  private getDPGROPGRSoloOggettoForm(data: AttoDetail | null = null): FormGroup<AttoDPGROPGRSoloOggettoForm> {
    return new FormGroup<AttoDPGROPGRSoloOggettoForm>({
      atto_integrale: new FormControl<string>(data ? (data.fG_ATTO_INTEGRALE ? 'S' : 'N') : '', { nonNullable: true, validators: [Validators.required] }),
      numero_atto: this.getNumeroAttoField(data),
      data_atto: this.getDataAttoField(data),
      oggetto: new FormControl<string>(data?.dS_OGGETTO ?? '', { nonNullable: true, validators: [Validators.required, Validators.maxLength(2000)] }),
      materia: new FormControl<number | undefined>(data?.fK_MATERIA, { nonNullable: true, validators: [Validators.required] }),
      sottoscrivente: new FormControl<number | undefined>(data?.fK_SOTTOSCRIVENTE, { nonNullable: true, validators: [Validators.required] }),
    });
  }

  initDPGROPGRIntegraleForm(data: AttoDetail | null = null) {
    return new FormGroup({
      dirigente: new FormControl<string>(data ? data.dS_DIRIGENTE : 'Il Presidente', { nonNullable: true }),
      premessa: new FormControl<string | null>(data?.dE_PREMESSA ?? null),
      azione: new FormControl<string>({ value: data?.dS_AZIONE ?? '', disabled: true }, { nonNullable: true }),
      note_trasparenza: new FormControl<string | null>(data?.dE_FORMULAZIONE ?? null),
      art_23: new FormControl<boolean>(data?.fG_ART23 ?? false, { nonNullable: true }),
      art_26: new FormControl<boolean>(data?.fG_ART23 ?? false, { nonNullable: true }),
      dispositivo: new FormControl<string | null>(data?.dE_DISPOSITIVO ?? null),
      ndr: new FormControl<string | null>(data?.dE_NDR ?? null),
    });
  }

  private getDPGROPGRIntegraleForm(data: AttoDetail | null = null): FormGroup<AttoDPGROPGRIntegraleForm> {
    return new FormGroup<AttoDPGROPGRIntegraleForm>({
      ...this.getDPGROPGRSoloOggettoForm(data).controls,
      ...this.initDPGROPGRIntegraleForm(data).controls,
    });
  }

  private getDdrOdrSoloOggettoForm(data: AttoDetail | null = null): FormGroup<AttoDdrOdrSoloOggettoForm> {
    return new FormGroup<AttoDdrOdrSoloOggettoForm>({
      atto_integrale: new FormControl<string>(data ? (data.fG_ATTO_INTEGRALE ? 'S' : 'N') : '', { nonNullable: true, validators: [Validators.required] }),
      numero_atto: this.getNumeroAttoField(data),
      data_atto: this.getDataAttoField(data),
      oggetto: new FormControl<string>(data?.dS_OGGETTO ?? '', { nonNullable: true, validators: [Validators.required, Validators.maxLength(2000)] }),
      soggetto_adottante: new FormControl<string | null>(data?.dS_PREFISSO_STRUTTURA ?? null, { nonNullable: true, validators: [Validators.required] }),
      struttura_ente_autore_code: new FormControl<string | null>(data?.coD_STRUTTURA ?? null, { nonNullable: true, validators: [Validators.required] }),
      //bollettino_personale: new FormControl<boolean | null>(data?.fG_BOLLETTINO_PERSONALE ?? null, { nonNullable: true, validators: [Validators.required] }),
      bollettino_personale: new FormControl<boolean | null>(data?.fG_BOLLETTINO_PERSONALE ?? null),
    });
  }
  inittDdrOdrIntegraleForm(data: AttoDetail | null = null) {
    return new FormGroup({
      materia: new FormControl<number | undefined>(data?.fK_MATERIA, { nonNullable: true, validators: [Validators.required] }),
      note_trasparenza: new FormControl<string | null>(data?.dE_FORMULAZIONE ?? null),
      art_23: new FormControl<boolean>(data?.fG_ART23 ?? false, { nonNullable: true }),
      art_26: new FormControl<boolean>(data?.fG_ART23 ?? false, { nonNullable: true }),
      dirigente: new FormControl<string>(data?.dS_DIRIGENTE ?? '', { nonNullable: true, validators: [Validators.required] }),
      //premessa: new FormControl<string | null>(data?.dE_PREMESSA ?? null, { nonNullable: true , validators: [Validators.required] }),
      premessa: new FormControl<string | null>(data?.dE_PREMESSA ?? null),
      azione: new FormControl<string | null>(data?.dS_AZIONE ?? null, { nonNullable: true, validators: [Validators.required] }),
      dispositivo: new FormControl<string | null>(data?.dE_DISPOSITIVO ?? null),
      dsSottoscrivente: new FormControl<string | null>(data?.dS_SOTTOSCRIVENTE ?? null),
      ndr: new FormControl<string | null>(data?.dE_NDR ?? null),
    });
  }

  private getDdrOdrIntegraleForm(data: AttoDetail | null = null): FormGroup<AttoDdrOdrIntegraleForm> {
    return new FormGroup<AttoDdrOdrIntegraleForm>({
      ...this.getDdrOdrSoloOggettoForm(data).controls,
      ...this.inittDdrOdrIntegraleForm(data).controls,
    });
  }

  private getDscrDdcrSoloOggettoForm(data: AttoDetail | null = null): FormGroup<AttoDscrDdcrPcrSoloOggettoForm> {
    return new FormGroup<AttoDscrDdcrPcrSoloOggettoForm>({
      atto_integrale: new FormControl<string>(data ? (data.fG_ATTO_INTEGRALE ? 'S' : 'N') : '', { nonNullable: true, validators: [Validators.required] }),
      numero_atto: this.getNumeroAttoField(data),
      data_atto: this.getDataAttoField(data),
      oggetto: new FormControl<string>(data?.dS_OGGETTO ?? '', { nonNullable: true, validators: [Validators.required, Validators.maxLength(2000)] }),
      soggetto_adottante: new FormControl<string | null>(data?.dS_PREFISSO_STRUTTURA ?? null, { nonNullable: true }),
      struttura_ente_autore_code: new FormControl<string | null>(data?.coD_STRUTTURA ?? null, { nonNullable: true, validators: [Validators.required] }),
    });
  }
  initDscrDdcrPcrIntegraleForm(data: AttoDetail | null = null) {
    return new FormGroup({
      materia: new FormControl<number | undefined>(data?.fK_MATERIA, { nonNullable: true, validators: [Validators.required] }),
      note_trasparenza: new FormControl<string | null>(data?.dE_FORMULAZIONE ?? null),
      art_23: new FormControl<boolean>(data?.fG_ART23 ?? false, { nonNullable: true }),
      art_26: new FormControl<boolean>(data?.fG_ART23 ?? false, { nonNullable: true }),
      dirigente: new FormControl<string>(data?.dS_DIRIGENTE ?? '', { nonNullable: true, validators: [Validators.required] }),
      premessa: new FormControl<string | null>(data?.dE_PREMESSA ?? null, { nonNullable: true, validators: [Validators.required] }),
      azione: new FormControl<string | null>(data?.dS_AZIONE ?? null, { nonNullable: true, validators: [Validators.required] }),
      dispositivo: new FormControl<string | null>(data?.dE_DISPOSITIVO ?? null),
      dsSottoscrivente: new FormControl<string | null>(data?.dS_SOTTOSCRIVENTE ?? null),
      ndr: new FormControl<string | null>(data?.dE_NDR ?? null),
    });
  }

  private getDscrDdcrIntegraleForm(data: AttoDetail | null = null): FormGroup<AttoDscrDdcrPcrIntegraleForm> {
    return new FormGroup<AttoDscrDdcrPcrIntegraleForm>({
      ...this.getDscrDdcrSoloOggettoForm(data).controls,
      ...this.initDscrDdcrPcrIntegraleForm(data).controls,
    });
  }

  private getDpcrSoloOggettoForm(data: AttoDetail | null = null): FormGroup<AttoDpcrSoloOggettoForm> {
    return new FormGroup<AttoDpcrSoloOggettoForm>({
      atto_integrale: new FormControl<string>(data ? (data.fG_ATTO_INTEGRALE ? 'S' : 'N') : '', { nonNullable: true, validators: [Validators.required] }),
      numero_atto: this.getNumeroAttoField(data),
      data_atto: this.getDataAttoField(data),
      oggetto: new FormControl<string>(data?.dS_OGGETTO ?? '', { nonNullable: true, validators: [Validators.required, Validators.maxLength(2000)] }),
      soggetto_adottante: new FormControl<string | null>(data?.dS_PREFISSO_STRUTTURA ?? null, { nonNullable: true }),
      struttura_ente_autore_code: new FormControl<string | null>(data?.coD_STRUTTURA ?? null, { nonNullable: true, validators: [Validators.required] }),
      materia: new FormControl<number | null>(data?.fK_MATERIA ?? null),
      dsSottoscrivente: new FormControl<string | null>(data?.dS_SOTTOSCRIVENTE ?? null),
    });
  }

  initDpcrIntegraleForm(data: AttoDetail | null = null) {
    return new FormGroup({
      materia: new FormControl<number | undefined>(data?.fK_MATERIA, { nonNullable: true, validators: [Validators.required] }),
      note_trasparenza: new FormControl<string | null>(data?.dE_FORMULAZIONE ?? null),
      art_23: new FormControl<boolean>(data?.fG_ART23 ?? false, { nonNullable: true }),
      art_26: new FormControl<boolean>(data?.fG_ART23 ?? false, { nonNullable: true }),
      dirigente: new FormControl<string>(data?.dS_DIRIGENTE ?? '', { nonNullable: true, validators: [Validators.required] }),
      premessa: new FormControl<string | null>(data?.dE_PREMESSA ?? null, { nonNullable: true, validators: [Validators.required] }),
      azione: new FormControl<string | null>(data?.dS_AZIONE ?? null, { nonNullable: true, validators: [Validators.required] }),
      dispositivo: new FormControl<string | null>(data?.dE_DISPOSITIVO ?? null),
      ndr: new FormControl<string | null>(data?.dE_NDR ?? null),
    });
  }

  private getDpcrIntegraleForm(data: AttoDetail | null = null): FormGroup<AttoDpcrIntegraleForm> {
    return new FormGroup<AttoDpcrIntegraleForm>({
      ...this.getDpcrSoloOggettoForm(data).controls,
      ...this.initDpcrIntegraleForm(data).controls,
    });
  }

  private getDupcrSoloOggettoForm(data: AttoDetail | null = null): FormGroup<AttoDupcrSoloOggettoForm> {
    return new FormGroup<AttoDupcrSoloOggettoForm>({
      atto_integrale: new FormControl<string>(data ? (data.fG_ATTO_INTEGRALE ? 'S' : 'N') : '', { nonNullable: true, validators: [Validators.required] }),
      numero_atto: this.getNumeroAttoField(data),
      data_atto: this.getDataAttoField(data),
      oggetto: new FormControl<string>(data?.dS_OGGETTO ?? '', { nonNullable: true, validators: [Validators.required, Validators.maxLength(2000)] }),
      materia: new FormControl<number | undefined>(data?.fK_MATERIA, { nonNullable: true, validators: [Validators.required] }),
    });
  }
  initDupcrIntegraleForm(data: AttoDetail | null = null) {
    const form = new FormGroup({
      note_trasparenza: new FormControl<string | null>(data?.dE_FORMULAZIONE ?? null),
      premessa: new FormControl<string | null>(data?.dE_PREMESSA ?? null, { nonNullable: true, validators: [Validators.required] }),
      azione: new FormControl<string | null>(data?.dS_AZIONE ?? null, { nonNullable: true, validators: [Validators.required] }),
      dispositivo: new FormControl<string | null>(data?.dE_DISPOSITIVO ?? null),
      ndr: new FormControl<string | null>(data?.dE_NDR ?? null),
    });
    return form;
  }

  private getDupcrIntegraleForm(data: AttoDetail | null = null): FormGroup<AttoDupcrIntegraleForm> {
    return new FormGroup<AttoDupcrIntegraleForm>({
      ...this.getDupcrSoloOggettoForm(data).controls,
      ...this.initDupcrIntegraleForm(data).controls,
    });
  }

  private getDcrSoloOggettoForm(data: AttoDetail | null = null): FormGroup<AttoDcrSoloOggettoForm> {
    return new FormGroup<AttoDcrSoloOggettoForm>({
      atto_integrale: new FormControl<string>(data ? (data.fG_ATTO_INTEGRALE ? 'S' : 'N') : '', { nonNullable: true, validators: [Validators.required] }),
      numero_atto: this.getNumeroAttoField(data),
      data_atto: this.getDataAttoField(data),
      oggetto: new FormControl<string>(data?.dS_OGGETTO ?? '', { nonNullable: true, validators: [Validators.required, Validators.maxLength(2000)] }),
      materia: new FormControl<number | undefined>(data?.fK_MATERIA, { nonNullable: true, validators: [Validators.required] }),
    });
  }
  initDcrIntegraleForm(data: AttoDetail | null = null) {
    return new FormGroup({
      note_trasparenza: new FormControl<string | null>(data?.dE_FORMULAZIONE ?? null),
      premessa: new FormControl<string | null>(data?.dE_PREMESSA ?? null, { nonNullable: true, validators: [Validators.required] }),
      azione: new FormControl<string | null>(data?.dS_AZIONE ?? null, { nonNullable: true, validators: [Validators.required] }),
      dispositivo: new FormControl<string | null>(data?.dE_DISPOSITIVO ?? null),
      ndr: new FormControl<string | null>(data?.dE_NDR ?? null),
    });
  }

  private getDcrIntegraleForm(data: AttoDetail | null = null): FormGroup<AttoDcrIntegraleForm> {
    return new FormGroup<AttoDcrIntegraleForm>({
      ...this.getDcrSoloOggettoForm(data).controls,
      ...this.initDcrIntegraleForm(data).controls,
    });
  }

  private getDgrSoloOggettoForm(data: AttoDetail | null = null): FormGroup<AttoDgrSoloOggettoForm> {
    return new FormGroup<AttoDgrSoloOggettoForm>({
      atto_integrale: new FormControl<string>(data ? (data.fG_ATTO_INTEGRALE ? 'S' : 'N') : '', { nonNullable: true, validators: [Validators.required] }),
      numero_atto: this.getNumeroAttoField(data),
      data_atto: this.getDataAttoField(data),
      oggetto: new FormControl<string>(data?.dS_OGGETTO ?? '', { nonNullable: true, validators: [Validators.required, Validators.maxLength(2000)] }),
      materia: new FormControl<number | undefined>(data?.fK_MATERIA, { nonNullable: true, validators: [Validators.required] }),
    });
  }
  initDgrIntegraleForm(data: AttoDetail | null = null) {
    return new FormGroup({
      note_trasparenza: new FormControl<string | null>(data?.dE_FORMULAZIONE ?? null),
      art_23: new FormControl<boolean>(data?.fG_ART23 ?? false, { nonNullable: true }),
      art_26: new FormControl<boolean>(data?.fG_ART23 ?? false, { nonNullable: true }),
      premessa: new FormControl<string | null>(data?.dE_PREMESSA ?? null, { nonNullable: true, validators: [Validators.required] }),
      azione: new FormControl<string | null>(data?.dS_AZIONE ?? null, { nonNullable: true, validators: [Validators.required] }),
      dispositivo: new FormControl<string | null>(data?.dE_DISPOSITIVO ?? null),
      ndr: new FormControl<string | null>(data?.dE_NDR ?? null),
    });
  }

  private getDgrIntegraleForm(data: AttoDetail | null = null): FormGroup<AttoDgrIntegraleForm> {
    return new FormGroup<AttoDgrIntegraleForm>({
      ...this.getDgrSoloOggettoForm(data).controls,
      ...this.initDgrIntegraleForm(data).controls,
    });
  }

  private getNumeroAttoField(atto: AttoDetail | null): FormControl<string> {
    const isDisabled =
      !!atto && (atto?.fK_STATO === AttoStates.AssociatoABURV || atto?.fK_STATO === AttoStates.PubblicatosuInternet || atto?.dS_SOURCE !== 'BURV');

    return new FormControl<string>(
      {
        value: atto?.nuM_ATTO?.toString() ?? '',
        disabled: isDisabled,
      },
      { nonNullable: true, validators: [Validators.required] },
    );
  }

  private getDataAttoField(atto: AttoDetail | null): FormControl<string | null> {
    const isDisabled =
      !!atto && (atto?.fK_STATO === AttoStates.AssociatoABURV || atto?.fK_STATO === AttoStates.PubblicatosuInternet || atto?.dS_SOURCE !== 'BURV');

    return new FormControl<string | null>(
      {
        value: atto?.dT_DATA_ATTO ? (atto?.dT_DATA_ATTO?.toString().substring(0, 10) ?? null) : null,
        disabled: isDisabled,
      },
      { nonNullable: true, validators: [Validators.required] },
    );
  }

  isPartI_IIType(tipo_atto: string | undefined): boolean {
    return (
      tipo_atto === TipoAtto.DECRETI_DEI_DIRIGENTI_DEL_CONSIGLIO ||
      tipo_atto === TipoAtto.DECRETI_DEI_DIRIGENTI_REGIONALI ||
      tipo_atto === TipoAtto.DECRETI_DEL_PRESIDENTE_DEL_CONSIGLIO ||
      tipo_atto === TipoAtto.DECRETI_DEL_SEGRETARIO_GENERALE_DEL_CONSIGLIO ||
      tipo_atto === TipoAtto.DECRETO_DEL_PRESIDENTE_DELLA_GIUNTA_REGIONALE ||
      tipo_atto === TipoAtto.DELIBERAZIONI_DELLA_GIUNTA_REGIONALE ||
      tipo_atto === TipoAtto.DELIBERAZIONI_DEL_CONSIGLIO_REGIONALE ||
      tipo_atto === TipoAtto.DELIBERAZIONI_UFFICIO_DI_PRESIDENZA_DEL_CONSIGLIO_REGIONALE ||
      tipo_atto === TipoAtto.CIRCOLARI ||
      tipo_atto === TipoAtto.LEGGI_REGIONALI ||
      tipo_atto === TipoAtto.LEGGI_REGIONALI_STATUTARIE ||
      tipo_atto === TipoAtto.REGOLAMENTI ||
      tipo_atto === TipoAtto.ORDINANZE_DEL_PRESIDENTE_DELLA_GIUNTA_REGIONALE ||
      tipo_atto === TipoAtto.ORDINANZE_DIRIGENTI_REGIONALI
    );
  }

  isPartIII_IVType(tipo_atto: string | undefined): boolean {
    return (
      tipo_atto === TipoAtto.APPALTI ||
      tipo_atto === TipoAtto.ATTI_DI_ENTI_VARI ||
      tipo_atto === TipoAtto.AVVISI ||
      tipo_atto === TipoAtto.CONCORSI ||
      tipo_atto === TipoAtto.SENTENZE_ORDINANZE_RICORSI ||
      tipo_atto === TipoAtto.PROCEDURA_ABILITATIVA_SEMPLIFICATA ||
      tipo_atto === TipoAtto.ERRATA_CORRIGE_AVVISI_DI_RETTIFICA ||
      tipo_atto === TipoAtto.ESITI_DI_GARA ||
      tipo_atto === TipoAtto.PROCEDIMENTI_VIA
    );
  }

  wordcountOggettoConfig(): Partial<WordCountConfig> {
    return {
      showParagraphs: false,
      showWordCount: false,
      showCharCount: true,
      showRemaining: true,
      countSpacesAsChars: true,
      countLineBreaks: true,
      countHTML: false,
      hardLimit: true,
      maxCharCount: 2000,
      pasteWarningDuration: 5000,
    };
  }
}
