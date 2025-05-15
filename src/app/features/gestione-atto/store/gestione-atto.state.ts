import { DefaultField } from '@models/types/default-field.type';
import { ListItem } from '@models/types/list-item.type';

export type GestioneAttoState = {
  atto_integrale: ListItem[];
  materia: ListItem[];
  sottoscrivente: ListItem[];
  types: ListItem[];
  tipo_concorso: ListItem[];
  codice_fatturazione: ListItem[];
  tipo_pagamento: ListItem[];
  estratto_concorso: ListItem[];
  formule: DefaultField[];
  atto_id: number | undefined;
};
