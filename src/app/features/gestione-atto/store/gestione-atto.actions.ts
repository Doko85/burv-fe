import { FileItem } from '@components/form/attachments/models/file';
import { AttoSearchType } from '@features/ricerca-atti/models/atto-search-type.enum';
import { DefaultField } from '@models/types/default-field.type';
import { ListItem } from '@models/types/list-item.type';
import { RifiutaAtto } from '@models/types/rifiuta-atto-type';
import { TariffarioAtto } from '@models/types/tariffario-atto.type';
import { createActionGroup, emptyProps, props } from '@ngrx/store';

import { ActCheckNumberDate } from '../models/act-check-num-date';
import { AttoRequest } from '../models/atto-request.type';
import { AzioneFormureRequest } from '../models/azione-formule-request-type';
import { CodiceFatturazioneFilter } from '../models/codice-fatturazione-filter.type';
import { CodiceFatturazione } from '../models/codice-fatturazione.type';
import { Ente } from '../models/ente.type';

export const GestioneAttoActions = createActionGroup({
  source: 'Gestione Atto',
  events: {
    GetTypes: emptyProps(),
    GetTypesSuccess: props<{ types: ListItem[] }>(),
    GetMateria: emptyProps(),
    GetMateriaSuccess: props<{ materia: ListItem[] }>(),
    GetAttoIntegrale: emptyProps(),
    GetAttoIntegraleSuccess: props<{ atto_integrale: ListItem[] }>(),
    GetSottoscrivente: emptyProps(),
    GetSottoscriventeSuccess: props<{ sottoscrivente: ListItem[] }>(),
    GetTipoConcorso: emptyProps(),
    GetTipoConcorsoSuccess: props<{ tipo_concorso: ListItem[] }>(),
    GetCodiceFatturazione: props<CodiceFatturazioneFilter>(),
    GetCodiceFatturazioneSuccess: props<{ codice_fatturazione: CodiceFatturazione[] }>(),
    GetTipoPagamento: emptyProps(),
    GetTipoPagamentoSuccess: props<{ tipo_pagamento: ListItem[] }>(),
    GetEstrattoConcorso: emptyProps(),
    GetEstrattoConcorsoSuccess: props<{ estratto_concorso: ListItem[] }>(),
    CheckActNumber: props<{ atto_request: AttoRequest; attachments: FileItem[] }>(),
    CheckActNumberIsValid: props<{ act_number_valid: boolean }>(),
    CheckActDate: props<{ atto_request: ActCheckNumberDate }>(),
    CheckActDateIsValid: props<{ act_date_valid: boolean }>(),
    SaveAtto: props<{ atto_request: AttoRequest; attachments: FileItem[]; action?: 'save' | 'validate' | 'send' | null }>(),
    SaveAttoSuccess: props<{ atto_id: number }>(),
    GetFormule: props<{ filter: AzioneFormureRequest }>(),
    GetFormuleSuccess: props<{ formule: DefaultField[] }>(),
    GetAzione: props<{ filter: AzioneFormureRequest }>(),
    GetAzioneSuccess: props<{ azione: DefaultField | undefined }>(),
    GetStrutture: props<{ tipoAtto?: number; filter?: string }>(),
    GetStruttureSuccess: props<{ strutture: ListItem[] }>(),
    GetPrefissoStrutture: emptyProps(),
    GetPrefissoStruttureSuccess: props<{ prefisso_strutture: ListItem[] }>(),
    GetSottotipo: props<{ tipoAtto: number }>(),
    GetSottotipoSuccess: props<{ sottotipo: ListItem[] }>(),
    GetEnteUtente: emptyProps(),
    GetEnteUtenteSuccess: props<{ ente_utente: Ente }>(),
    GetEnti: props<{ query?: string }>(),
    GetEntiSuccess: props<{ enti: ListItem[] }>(),
    getTipologieEnti: emptyProps(),
    getTipologieEntiSuccess: props<{ tipologie_enti: ListItem[] }>(),
    GetEnteAutore: props<{ id_tipo_ente: number }>(),
    GetEnteAutoreSuccess: props<{ enti_autore: ListItem[] }>(),
    GetStatiAtto: props<{ attoSearchType: AttoSearchType }>(),
    GetStatiAttoSuccess: props<{ stati_atto: ListItem[] }>(),
    GetAllEntiInserzionista: props<{ query?: string; filterOnlyCode?: boolean; type_ente?: number }>(),
    GetAllEntiInserzionistaSuccess: props<{ enti_inserzionista: Record<string, ListItem[]> }>(),
    GetTariffarioAtto: props<{ atto_request: AttoRequest; attachments: FileItem[] }>(),
    GetTariffarioAttoSuccess: props<{ tariffario_atto: TariffarioAtto }>(),
    GetRifiutaAtto: props<{ id_atto: number }>(),
    GetRifiutaAttoSuccess: props<{ rifiuta_atto: RifiutaAtto | undefined }>(),
    SetRifiutaAtto: props<{ rifiuto_atto: RifiutaAtto }>(),
    SetRifiutaAttoSuccess: emptyProps(),
    GetOperazioniAtto: emptyProps(),
    GetOperazioniAttoSuccess: props<{ operazioni_atto: ListItem[] }>(),
    ResetCachedData: emptyProps(),
  },
});
