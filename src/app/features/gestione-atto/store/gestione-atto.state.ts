import { DefaultField } from '@models/types/default-field.type';
import { ListItem } from '@models/types/list-item.type';
import { RifiutaAtto } from '@models/types/rifiuta-atto-type';
import { TariffarioAtto } from '@models/types/tariffario-atto.type';

import { CodiceFatturazione } from '../models/codice-fatturazione.type';
import { Ente } from '../models/ente.type';

export type GestioneAttoState = {
  atto_integrale: ListItem[];
  materia: ListItem[];
  sottoscrivente: ListItem[];
  types: ListItem[];
  tipo_concorso: ListItem[];
  codice_fatturazione: CodiceFatturazione[];
  tipo_pagamento: ListItem[];
  estratto_concorso: ListItem[];
  formule: DefaultField[];
  azione: DefaultField | undefined;
  atto_id: number | undefined;
  prefisso_strutture: ListItem[];
  strutture: ListItem[];
  sottotipo: ListItem[];
  ente_utente: Ente | undefined;
  tipologie_enti: ListItem[];
  enti_autore: ListItem[];
  enti: ListItem[];
  stati_atto: ListItem[];
  enti_inserzionista: Record<string, ListItem[]>;
  tariffario_atto: TariffarioAtto | undefined;
  rifiuta_atto: RifiutaAtto | undefined;
  act_number_valid: boolean;
  act_date_valid: boolean;
  operazioni_atto: ListItem[];
};
