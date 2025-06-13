export const AttoUserActions = {
  Salva: 'Azione_Atto_Salva',
  Anteprima: 'Azione_Atto_Anteprima',
  Annulla: 'Azione_Atto_Annulla',
  Invia: 'Azione_Atto_Invia',
  Valida: 'Azione_Atto_Valida',
  PulisciCampi: 'Azione_Atto_PulisciCampi',
  ScaricaPromulga: 'Azione_Atto_ScaricaPromulga',
  Modifica: 'Azione_Atto_Modifica',
  Elimina: 'Azione_Atto_Elimina',
  Storico: 'Azione_Atto_Storico',
  Rifiuta: 'Azione_Atto_Rifiuta',
  AssociaAlPersonale: 'Azione_Atto_AssociaAlPersonale',
  ValidaMassivo: 'Azione_Atto_Valida_Massivo',
  RifiutaMassivo: 'Azione_Atto_Rifiuta_Massivo',
  EliminaMassivo: 'Azione_Atto_Elimina_Massivo',
} as const;

// Tipo derivato automaticamente dai valori dell'oggetto
export type AttoUserActionsType = (typeof AttoUserActions)[keyof typeof AttoUserActions];

// Array derivato automaticamente (se ti serve)
export const ATTOUSERACTIONS = Object.values(AttoUserActions);
