import { ListItem } from '@models/types/list-item.type';

import { FormControl, FormGroup } from '@angular/forms';

export type AttoForm = {
  tipo_atto: FormControl<ListItem>;
  extra_fields?: FormGroup<AttoFormExtraFieldType>;
};

export type AttoFormExtraFieldType = AttoLeggeRegionaleForm | AttoCircolareForm | ConcorsoForm | AttiEntiVariForm;

export type BaseExtraFieldsType = {
  numero_atto: FormControl<string>;
  data_atto: FormControl<Date | null>;
  oggetto: FormControl<string>;
};

export type AttoLeggeRegionaleForm = {
  formula_iniziale: FormControl<string>;
  testo: FormControl<string>;
  formula_finale: FormControl<string>;
  luogo_data: FormControl<string>;
  sottoscrivente: FormControl<number | undefined>;
  articoli: FormControl<string | null>;
  ndr: FormControl<string | null>;
  dati_informativi: FormControl<string | null>;
  // allegati
} & BaseExtraFieldsType;

export type AttoCircolareForm = {
  materia: FormControl<number | undefined>;
  testo: FormControl<string>;
  sottoscrivente: FormControl<number | undefined>;
  ndr: FormControl<string | null>;
  // allegati
} & BaseExtraFieldsType;

export type ConcorsoForm = {
  tipo_Concorso: FormControl<number>;
  codice_fatturazione: FormControl<number>;
  cod_ufficio: FormControl<string | null>;
  cig: FormControl<string | null>;
  cup: FormControl<string | null>;
  numero_fatturazione: FormControl<string | null>;
  data_fatturazione: FormControl<Date | null>;
  split_payment: FormControl<boolean | null>;
  tipo_pagamento: FormControl<number | null>;
  ente_inserzionista: FormControl<string | null>;
  ente_autore: FormControl<string | null>;
  oggetto: FormControl<string>;
  testo: FormControl<string>;
  sottoscrivente: FormControl<string>;
  ndr: FormControl<string | null>;
  importo: FormControl<number | null>;
  // allegati
};
export type AttiEntiVariForm = {
  codice_fatturazione: FormControl<number>;
  cig: FormControl<string | null>;
  cup: FormControl<string | null>;
  numero_determina: FormControl<string | null>;
  data_determina: FormControl<Date | null>;
  split_payment: FormControl<boolean | null>;
  tipo_pagamento: FormControl<number | null>;
  ente_inserzionista: FormControl<string | null>;
  ente_autore: FormControl<string | null>;
  materia: FormControl<number>;
  testo: FormControl<string>;
  sottoscrivente: FormControl<string>;
  ndr: FormControl<string | null>;
  importo: FormControl<number | null>;
  ufficio: FormControl<string | null>;
  telefono: FormControl<string | null>;
  email: FormControl<string | null>;
  // allegati
} & BaseExtraFieldsType;

export type AAAA = {
  ente_inserzionista: FormControl<string>;
  ente_autore: FormControl<string>;
  tipologia: FormControl<string>;
  tipologia_fatturazione: FormControl<string>;
  pec: FormControl<string>;
  cig: FormControl<string>;
  cup: FormControl<string>;
  numero_determina: FormControl<string>;
  data_determina: FormControl<string>;
  split_payment: FormControl<number | boolean>;
  tipo_pagamento: FormControl<string>;
  sottoscrivente: FormControl<string>;
};

export type AttoDPGROPGRSoloOggettoForm = {
  atto_integrale: FormControl<string>;
  materia: FormControl<number | undefined>;
  sottoscrivente: FormControl<number | undefined>;
} & BaseExtraFieldsType;

export type AttoDPGROPGRIntegraleForm = {
  note_trasparenza: FormControl<string | null>;
  dirigente: FormControl<string>;
  premessa: FormControl<string | null>;
  dispositivo: FormControl<string | null>;
  ndr: FormControl<string | null>;
  // allegati
} & AttoDPGROPGRSoloOggettoForm;
