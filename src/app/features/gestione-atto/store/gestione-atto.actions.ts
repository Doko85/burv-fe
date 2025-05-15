import { FileItem } from '@components/form/attachments/models/file';
import { DefaultField } from '@models/types/default-field.type';
import { ListItem } from '@models/types/list-item.type';
import { createActionGroup, emptyProps, props } from '@ngrx/store';

import { AttoRequest } from '../models/atto-request.type';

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
    SaveAtto: props<{ atto_request: AttoRequest; attachments: FileItem[] }>(),
    SaveAttoSuccess: props<{ atto_id: number }>(),
    GetFormule: props<{ tipoAtto: number }>(),
    GetFormuleSuccess: props<{ formule: DefaultField[] }>(),
  },
});
