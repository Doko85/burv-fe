import { ListItem } from '@models/types/list-item.type';

import { FormControl, FormGroup } from '@angular/forms';

export type AttoForm = {
  tipo_atto: FormControl<ListItem>;
  extra_fields?: FormGroup<AttoFormExtraFieldType>;
};

export type AttoFormExtraFieldType =
  | AttoLeggeRegionaleForm
  | AttoRegolamentoRegionaleForm
  | AttoCircolareForm
  | ConcorsoForm
  | AttiEntiVariForm
  | EcarForm
  | AvvisiForm
  | EsitiGaraForm
  | AppaltiForm
  | SorForm
  | PasPviaForm
  | AttoDgrIntegraleForm
  | AttoDgrSoloOggettoForm
  | AttoDcrIntegraleForm
  | AttoDcrSoloOggettoForm
  | AttoDupcrIntegraleForm
  | AttoDupcrSoloOggettoForm
  | AttoDscrDdcrPcrIntegraleForm
  | AttoDscrDdcrPcrSoloOggettoForm
  | AttoDdrOdrIntegraleForm
  | AttoDdrOdrSoloOggettoForm
  | AttoDPGROPGRIntegraleForm
  | AttoDPGROPGRSoloOggettoForm;

export type BaseExtraFieldsType = {
  numero_atto: FormControl<string>;
  data_atto: FormControl<string | null>;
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
} & BaseExtraFieldsType;

export type AttoRegolamentoRegionaleForm = {
  formula_iniziale: FormControl<string>;
  testo: FormControl<string>;
  formula_finale: FormControl<string>;
  luogo_data: FormControl<string>;
  sottoscrivente: FormControl<number | undefined>;
  sottotipo: FormControl<number | undefined>;
  articoli: FormControl<string | null>;
  ndr: FormControl<string | null>;
  dati_informativi: FormControl<string | null>;
} & BaseExtraFieldsType;

export type AttoCircolareForm = {
  materia: FormControl<number | undefined>;
  testo: FormControl<string>;
  sottoscrivente: FormControl<number | undefined>;
  ndr: FormControl<string | null>;
} & BaseExtraFieldsType;

export type AttoDPGROPGRSoloOggettoForm = {
  atto_integrale: FormControl<string>;
  materia: FormControl<number | undefined>;
  sottoscrivente: FormControl<number | undefined>;
} & BaseExtraFieldsType;

export type AttoDPGROPGRIntegraleForm = {
  note_trasparenza: FormControl<string | null>;
  art_23: FormControl<boolean>;
  art_26: FormControl<boolean>;
  dirigente: FormControl<string>;
  premessa: FormControl<string | null>;
  dispositivo: FormControl<string | null>;
  ndr: FormControl<string | null>;
} & AttoDPGROPGRSoloOggettoForm;

export type AttoDdrOdrSoloOggettoForm = {
  soggetto_adottante: FormControl<string | null>;
  struttura_ente_autore_code: FormControl<string | null>;
  bollettino_personale: FormControl<boolean | null>;
  atto_integrale: FormControl<string>;
} & BaseExtraFieldsType;

export type AttoDdrOdrIntegraleForm = {
  materia: FormControl<number | undefined>;
  note_trasparenza: FormControl<string | null>;
  art_23: FormControl<boolean>;
  art_26: FormControl<boolean>;
  dirigente: FormControl<string>;
  premessa: FormControl<string | null>;
  azione: FormControl<string | null>;
  dispositivo: FormControl<string | null>;
  // sottoscrivente: FormControl<number | undefined>;
  dsSottoscrivente: FormControl<string | null>;
  ndr: FormControl<string | null>;
} & AttoDdrOdrSoloOggettoForm;

export type AttoDscrDdcrPcrSoloOggettoForm = {
  soggetto_adottante: FormControl<string | null>;
  struttura_ente_autore_code: FormControl<string | null>;
  atto_integrale: FormControl<string>;
} & BaseExtraFieldsType;

export type AttoDscrDdcrPcrIntegraleForm = {
  materia: FormControl<number | undefined>;
  note_trasparenza: FormControl<string | null>;
  art_23: FormControl<boolean>;
  art_26: FormControl<boolean>;
  dirigente: FormControl<string>;
  premessa: FormControl<string | null>;
  azione: FormControl<string | null>;
  dispositivo: FormControl<string | null>;
  // sottoscrivente: FormControl<number | undefined>;
  dsSottoscrivente: FormControl<string | null>;
  ndr: FormControl<string | null>;
} & AttoDscrDdcrPcrSoloOggettoForm;

export type AttoDpcrSoloOggettoForm = {
  soggetto_adottante: FormControl<string | null>;
  struttura_ente_autore_code: FormControl<string | null>;
  atto_integrale: FormControl<string>;
  materia: FormControl<number | null>;
  dsSottoscrivente: FormControl<string | null>;
} & BaseExtraFieldsType;

export type AttoDpcrIntegraleForm = {
  note_trasparenza: FormControl<string | null>;
  art_23: FormControl<boolean>;
  art_26: FormControl<boolean>;
  dirigente: FormControl<string>;
  premessa: FormControl<string | null>;
  azione: FormControl<string | null>;
  dispositivo: FormControl<string | null>;
  // sottoscrivente: FormControl<number | undefined>;
  ndr: FormControl<string | null>;
} & AttoDscrDdcrPcrSoloOggettoForm;

export type AttoDupcrSoloOggettoForm = {
  materia: FormControl<number | undefined>;
  atto_integrale: FormControl<string>;
} & BaseExtraFieldsType;

export type AttoDupcrIntegraleForm = {
  note_trasparenza: FormControl<string | null>;
  premessa: FormControl<string | null>;
  azione: FormControl<string | null>;
  dispositivo: FormControl<string | null>;
  ndr: FormControl<string | null>;
} & AttoDupcrSoloOggettoForm;

export type AttoDcrSoloOggettoForm = {
  materia: FormControl<number | undefined>;
  atto_integrale: FormControl<string>;
} & BaseExtraFieldsType;

export type AttoDcrIntegraleForm = {
  note_trasparenza: FormControl<string | null>;
  premessa: FormControl<string | null>;
  azione: FormControl<string | null>;
  dispositivo: FormControl<string | null>;
  ndr: FormControl<string | null>;
} & AttoDcrSoloOggettoForm;

export type AttoDgrSoloOggettoForm = {
  materia: FormControl<number | undefined>;
  atto_integrale: FormControl<string>;
} & BaseExtraFieldsType;

export type AttoDgrIntegraleForm = {
  note_trasparenza: FormControl<string | null>;
  art_23: FormControl<boolean>;
  art_26: FormControl<boolean>;
  premessa: FormControl<string | null>;
  azione: FormControl<string | null>;
  dispositivo: FormControl<string | null>;
  ndr: FormControl<string | null>;
} & AttoDgrSoloOggettoForm;

export type SorForm = {
  sottotipo: FormControl<number | undefined>;
  testo: FormControl<string>;
  ndr: FormControl<string | null>;
} & BaseExtraFieldsType;

export type PasPviaForm = {
  codice_fatturazione: FormControl<number | undefined>;
  cod_uni_ou: FormControl<string>;
  note_ou: FormControl<string>;
  cig: FormControl<string | null>;
  cup: FormControl<string | null>;
  numero_determina: FormControl<number | null>;
  data_determina: FormControl<string | null>;
  proponente: FormControl<string | null>;
  testo: FormControl<string>;
  // sottoscrivente: FormControl<number | undefined>;
  dsSottoscrivente: FormControl<string | null>;
  ndr: FormControl<string | null>;
  oggetto: FormControl<string>;
  // importo_con_iva: FormControl<number | undefined>;
};

export type ConcorsoForm = {
  // sottotipo
  tipo_Concorso: FormControl<number | undefined>;
  ente_inserzionista_desc: FormControl<string | null>;
  ente_inserzionista_code: FormControl<string | null>;
  ente_inserzionista_type: FormControl<number | null>;
  ente_autore_code: FormControl<string | null>;
  ente_autore_type: FormControl<number | null>;
  codice_fatturazione: FormControl<number | undefined>;
  // Codice ufficio
  cod_uni_ou: FormControl<string | null>;
  // Pec
  note_ou: FormControl<string | null>;
  cig: FormControl<string | null>;
  cup: FormControl<string | null>;
  numero_determina: FormControl<number | null>;
  data_determina: FormControl<string | null>;
  tipo_pagamento: FormControl<number | undefined>;
  // split_payment: FormControl<boolean | null>;
  oggetto: FormControl<string>;
  testo: FormControl<string | null>;
  // sottoscrivente: FormControl<number | null>;
  dsSottoscrivente: FormControl<string | null>;
  ndr: FormControl<string | null>;
  // importo: FormControl<number | null>;
  ufficio_referente: FormControl<string | null>;
  numero_telefono: FormControl<string | null>;
  indirizzo_email: FormControl<string | null>;
  split_payment: FormControl<boolean | null>;
  // importo_con_iva: FormControl<number | undefined>;
};

export type AppaltiForm = {
  ente_inserzionista_desc: FormControl<string | null>;
  ente_inserzionista_code: FormControl<string | null>;
  ente_inserzionista_type: FormControl<number | null>;
  ente_autore_code: FormControl<string | null>;
  ente_autore_type: FormControl<number | null>;
  codice_fatturazione: FormControl<number | undefined>;
  // Codice ufficio
  cod_uni_ou: FormControl<string | null>;
  // Pec
  note_ou: FormControl<string | null>;
  cig: FormControl<string | null>;
  cup: FormControl<string | null>;
  numero_determina: FormControl<number | null>;
  data_determina: FormControl<string | null>;
  tipo_pagamento: FormControl<number | undefined>;
  oggetto: FormControl<string>;
  testo: FormControl<string | null>;
  // sottoscrivente: FormControl<number | null>;
  dsSottoscrivente: FormControl<string | null>;
  ndr: FormControl<string | null>;
  ufficio_referente: FormControl<string | null>;
  numero_telefono: FormControl<string | null>;
  indirizzo_email: FormControl<string | null>;
  split_payment: FormControl<boolean | null>;
  struttura_code: FormControl<string | null>;
  // importo_con_iva: FormControl<number | undefined>;
};

export type EsitiGaraForm = {
  ente_inserzionista_desc: FormControl<string | null>;
  ente_inserzionista_code: FormControl<string | null>;
  ente_inserzionista_type: FormControl<number | null>;
  ente_autore_code: FormControl<string | null>;
  ente_autore_type: FormControl<number | null>;
  codice_fatturazione: FormControl<number | undefined>;
  // Codice ufficio
  cod_uni_ou: FormControl<string | null>;
  // Pec
  note_ou: FormControl<string | null>;
  cig: FormControl<string | null>;
  cup: FormControl<string | null>;
  numero_determina: FormControl<number | null>;
  data_determina: FormControl<string | null>;
  tipo_pagamento: FormControl<number | undefined>;
  oggetto: FormControl<string>;
  testo: FormControl<string | null>;
  // sottoscrivente: FormControl<number | null>;
  dsSottoscrivente: FormControl<string | null>;
  ndr: FormControl<string | null>;
  ufficio_referente: FormControl<string | null>;
  numero_telefono: FormControl<string | null>;
  indirizzo_email: FormControl<string | null>;
  split_payment: FormControl<boolean | null>;
  struttura_code: FormControl<string | null>;
  // importo_con_iva: FormControl<number | undefined>;
};

export type AvvisiForm = {
  // sottotipo
  tipo_Avviso: FormControl<number | undefined>;
  ente_inserzionista_desc: FormControl<string | null>;
  ente_inserzionista_code: FormControl<string | null>;
  ente_inserzionista_type: FormControl<number | null>;
  ente_autore_code: FormControl<string | null>;
  ente_autore_type: FormControl<number | null>;
  struttura_code: FormControl<string | null>;
  codice_fatturazione: FormControl<number | undefined>;
  // Codice ufficio
  cod_uni_ou: FormControl<string | null>;
  // Pec
  note_ou: FormControl<string | null>;
  cig: FormControl<string | null>;
  cup: FormControl<string | null>;
  numero_determina: FormControl<number | null>;
  data_determina: FormControl<string | null>;
  tipo_pagamento: FormControl<number | undefined>;
  testo: FormControl<string | null>;
  // sottoscrivente: FormControl<number | null>;
  dsSottoscrivente: FormControl<string | null>;
  ndr: FormControl<string | null>;
  ufficio_referente: FormControl<string | null>;
  numero_telefono: FormControl<string | null>;
  indirizzo_email: FormControl<string | null>;
  split_payment: FormControl<boolean | null>;
  // importo_con_iva: FormControl<number | undefined>;
  numero_atto: FormControl<string | null>;
  data_atto: FormControl<string | null>;
  oggetto: FormControl<string>;
};

export type AttiEntiVariForm = {
  ente_inserzionista_desc: FormControl<string | null>;
  ente_inserzionista_code: FormControl<string | null>;
  ente_inserzionista_type: FormControl<number | null>;
  ente_autore_code: FormControl<string | null>;
  ente_autore_type: FormControl<number | null>;
  codice_fatturazione: FormControl<number | undefined>;
  // Codice ufficio
  cod_uni_ou: FormControl<string | null>;
  // Pec
  note_ou: FormControl<string | null>;
  cig: FormControl<string | null>;
  cup: FormControl<string | null>;
  numero_determina: FormControl<number | null>;
  data_determina: FormControl<string | null>;
  tipo_pagamento: FormControl<number | undefined>;
  materia: FormControl<number | undefined>;
  testo: FormControl<string | null>;
  // sottoscrivente: FormControl<number | null>;
  dsSottoscrivente: FormControl<string | null>;
  ndr: FormControl<string | null>;
  ufficio_referente: FormControl<string | null>;
  numero_telefono: FormControl<string | null>;
  indirizzo_email: FormControl<string | null>;
  split_payment: FormControl<boolean | null>;
  // importo_con_iva: FormControl<number | undefined>;
} & BaseExtraFieldsType;

export type EcarForm = {
  formula_iniziale: FormControl<string>; // dicitura_fissa
  sottotipo: FormControl<number | undefined>;
  testo: FormControl<string | null>;
  oggetto: FormControl<string>;
};
