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
  formula_iniziale: string | undefined;
  formula_finale: string | undefined;
};
