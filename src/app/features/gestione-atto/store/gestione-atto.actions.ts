import { ListItem } from '@models/types/list-item.type';
import { createActionGroup, emptyProps, props } from '@ngrx/store';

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
    GetCodiceFatturazione: emptyProps(),
    GetCodiceFatturazioneSuccess: props<{ codice_fatturazione: ListItem[] }>(),
    GetTipoPagamento: emptyProps(),
    GetTipoPagamentoSuccess: props<{ tipo_pagamento: ListItem[] }>(),
    GetEstrattoConcorso: emptyProps(),
    GetEstrattoConcorsoSuccess: props<{ estratto_concorso: ListItem[] }>(),
    GetFormulaIniziale: props<{ tipoAtto: number }>(),
    GetFormulaInizialeSuccess: props<{ formula_iniziale: string | undefined }>(),
    GetFormulaFinale: props<{ tipoAtto: number }>(),
    GetFormulaFinaleSuccess: props<{ formula_finale: string | undefined }>(),
  },
});
