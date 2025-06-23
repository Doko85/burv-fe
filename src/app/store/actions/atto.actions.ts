import { ActHistoryRequest } from '@features/ricerca-atti/components/consulta-storico/models/act-history-request.type';
import { AttoResponse } from '@features/ricerca-atti/models/atto-response';
import { CercaAttoRequest } from '@features/ricerca-atti/models/cerca-atto-request.type';
import { GridData } from '@models/types/grid-data.type';
import { RifiutaAtto } from '@models/types/rifiuta-atto-type';
import { StoricoAtto } from '@models/types/storico-atto.type';
import { TariffarioGenericoAtto } from '@models/types/tariffario-generico-atto.type';
import { createActionGroup, emptyProps, props } from '@ngrx/store';

import { HttpResponse } from '@angular/common/http';

export const AttoActions = createActionGroup({
  source: 'Atto',
  events: {
    GetCercaAtto: props<{ request: CercaAttoRequest }>(),
    GetCercaAttoSuccess: props<{ cercaAtto: GridData<AttoResponse> }>(),
    GetTariffario: emptyProps(),
    GetTariffarioSuccess: props<{ tariffario: TariffarioGenericoAtto }>(),

    // #region Massive Actions
    ValidateActsAsync: props<{ ids: number[]; numBollettino: number }>(),
    ValidateActsAsyncSuccess: emptyProps(),
    RejectActsAsync: props<{ ids: number[] }>(),
    RejectActsAsyncSuccess: emptyProps(),
    DeleteActsAsync: props<{ ids: number[] }>(),
    DeleteActsAsyncSuccess: emptyProps(),
    ToggleAttachableStatusActsAsync: props<{ ids: number[] }>(),
    ToggleAttachableStatusActsAsyncSuccess: emptyProps(),
    // #endregion

    // #region Single Actions
    SaveAct: props<{ atto: AttoResponse }>(),
    SaveActSuccess: emptyProps(),
    RejectAct: props<{ reject_act: RifiutaAtto }>(),
    RejectActSuccess: emptyProps(),
    DeleteAct: props<{ id: number }>(),
    DeleteActSuccess: emptyProps(),
    HTMLPreview: props<{ atto: AttoResponse; attachments: boolean }>(),
    HTMLPreviewSuccess: props<{ response: HttpResponse<Blob> }>(),
    PDFPreview: props<{ atto: AttoResponse; attachments: boolean }>(),
    PDFPreviewSuccess: props<{ response: HttpResponse<Blob> }>(),
    DownloadPromulga: props<{ atto: AttoResponse }>(),
    DownloadPromulgaSuccess: props<{ response: HttpResponse<Blob> }>(),
    ViewActHistory: props<{ request: ActHistoryRequest }>(),
    ViewActHistorySuccess: props<{ history: GridData<StoricoAtto> }>(),
    ExportActHistoryExcel: props<{ request: ActHistoryRequest }>(),
    ExportActHistoryExcelSuccess: props<{ response: HttpResponse<Blob> }>(),
    // #endregion
    SetActionExecuted: props<{ actionExecuted: boolean }>(),
  },
});
