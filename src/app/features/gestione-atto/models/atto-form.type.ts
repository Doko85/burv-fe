import { FormControl, FormGroup } from '@angular/forms';

export type AttoForm = {
  tipo_atto: FormControl<string>;
  extra_fields?: FormGroup<AttoFormExtraFieldType>;
};

export type AttoFormExtraFieldType = AttoLeggeRegionaleForm | AttoCircolareForm;

type BaseExtraFieldsType = {
  numero_atto: FormControl<string>;
  data_atto: FormControl<string>;
  oggetto: FormControl<string>;
};

export type AttoLeggeRegionaleForm = {
  formula_iniziale: FormControl<string>;
  testo: FormControl<string>;
  formula_finale: FormControl<string>;
  luogo_data: FormControl<string>;
  sottoscrivente: FormControl<string>;
  articoli: FormControl<string | null>;
  ndr: FormControl<string | null>;
  dati_informativi: FormControl<string | null>;
  // allegati
} & BaseExtraFieldsType;

export type AttoCircolareForm = {
  materia: FormControl<string>;
  testo: FormControl<string>;
  sottoscrivente: FormControl<string>;
  ndr: FormControl<string | null>;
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
  materia: FormControl<string>;
  sottoscrivente: FormControl<string>;
} & BaseExtraFieldsType;

export type AttoDPGROPGRIntegraleForm = {
  note_trasparenza: FormControl<string | null>;
  dirigente: FormControl<string>;
  premessa: FormControl<string | null>;
  dispositivo: FormControl<string | null>;
  ndr: FormControl<string | null>;
  // allegati
} & AttoDPGROPGRSoloOggettoForm;
