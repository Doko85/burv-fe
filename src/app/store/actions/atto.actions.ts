import { ActHistoryRequest } from '@features/ricerca-atti/components/consulta-storico/models/act-history-request.type';
import { AttoResponse } from '@features/ricerca-atti/models/atto-response';
import { CercaAttoRequest } from '@features/ricerca-atti/models/cerca-atto-request.type';
import { GridData } from '@models/types/grid-data.type';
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
    ValidateActsAsync: props<{ ids: number[]; numBollettino: number; request: CercaAttoRequest }>(),
    ValidateActsAsyncSuccess: emptyProps(),
    RejectActsAsync: props<{ ids: number[]; request: CercaAttoRequest }>(),
    RejectActsAsyncSuccess: emptyProps(),
    DeleteActsAsync: props<{ ids: number[]; request: CercaAttoRequest }>(),
    DeleteActsAsyncSuccess: emptyProps(),
    ToggleAttachableStatusActsAsync: props<{ ids: number[]; request: CercaAttoRequest }>(),
    ToggleAttachableStatusActsAsyncSuccess: emptyProps(),
    // #endregion

    // #region Single Actions
    SaveAct: props<{ atto: AttoResponse }>(),
    SaveActSuccess: emptyProps(),
    RejectAct: props<{ id: number }>(),
    RejectActSuccess: emptyProps(),
    DeleteAct: props<{ id: number }>(),
    DeleteActSuccess: emptyProps(),
    HTMLPreview: props<{ atto: AttoResponse }>(),
    HTMLPreviewSuccess: props<{ response: HttpResponse<Blob> }>(),
    PDFPreview: props<{ atto: AttoResponse }>(),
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
