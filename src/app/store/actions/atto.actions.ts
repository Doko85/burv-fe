import { FileItem } from '@components/form/attachments/models/file';
import { AllegatiAtto } from '@features/gestione-atto/models/allegati-atto.type';
import { AttoDetail } from '@features/gestione-atto/models/atto-detail.type';
import { AttoRequest } from '@features/gestione-atto/models/atto-request.type';
import { ActHistoryRequest } from '@features/ricerca-atti/components/consulta-storico/models/act-history-request.type';
import { AttoResponse } from '@features/ricerca-atti/models/atto-response';
import { CercaAttoRequest } from '@features/ricerca-atti/models/cerca-atto-request.type';
import { ActionExecuted } from '@models/types/action-executed.type';
import { GridData } from '@models/types/grid-data.type';
import { ListItem } from '@models/types/list-item.type';
import { RifiutaAttoSimple } from '@models/types/rifiuta-atto-simple';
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
    GetAttoById: props<{ id: number }>(),
    GetAttoByIdSuccess: props<{ atto: AttoDetail }>(),
    ResetCercaAtto: emptyProps(),
    GetTariffario: emptyProps(),
    GetTariffarioSuccess: props<{ tariffario: TariffarioGenericoAtto }>(),

    GetActAttachemnts: props<{ act_id: number }>(),
    GetActAttachemntsSuccess: props<{ act_attachments: AllegatiAtto[] }>(),

    // #region Massive Actions
    ValidateActsAsync: props<{ ids: number[]; numBollettino: number }>(),
    ValidateActsAsyncSuccess: emptyProps(),
    RejectActsAsync: props<{ request: RifiutaAttoSimple }>(),
    RejectActsAsyncSuccess: emptyProps(),
    DeleteActsAsync: props<{ ids: number[] }>(),
    DeleteActsAsyncSuccess: emptyProps(),
    ToggleAttachableStatusActsAsync: props<{ ids: number[] }>(),
    ToggleAttachableStatusActsAsyncSuccess: emptyProps(),
    // #endregion

    // #region Single Actions
    SaveAct: props<{ atto: AttoRequest }>(),
    SaveActSuccess: emptyProps(),
    RejectAct: props<{ reject_act: RifiutaAtto }>(),
    RejectActSuccess: emptyProps(),
    DeleteAct: props<{ id: number }>(),
    DeleteActSuccess: emptyProps(),
    HTMLPreview: props<{ atto_request: AttoRequest; attachments: FileItem[] }>(),
    HTMLPreviewSuccess: props<{ response: HttpResponse<Blob> }>(),
    HTMLPreviewById: props<{ id: number; attachments: boolean }>(),
    HTMLPreviewByIdSuccess: props<{ response: HttpResponse<Blob> }>(),
    PDFPreview: props<{ atto_request: AttoRequest; attachments: FileItem[] }>(),
    PDFPreviewSuccess: props<{ response: HttpResponse<Blob> }>(),
    PDFPreviewById: props<{ id: number; attachments: boolean }>(),
    PDFPreviewByIdSuccess: props<{ response: HttpResponse<Blob> }>(),
    DownloadPromulga: props<{ atto_request: AttoRequest; attachments: FileItem[] }>(),
    DownloadPromulgaSuccess: props<{ response: HttpResponse<Blob> }>(),
    DownloadAnnesso: props<{ id_act: number; id_attachment: number }>(),
    DownloadAnnessoSuccess: props<{ response: HttpResponse<Blob> }>(),
    ViewActHistory: props<{ request: ActHistoryRequest }>(),
    ViewActHistorySuccess: props<{ history: StoricoAtto[] }>(),
    ExportActHistoryExcel: props<{ request: ActHistoryRequest }>(),
    ExportActHistoryExcelSuccess: props<{ response: HttpResponse<Blob> }>(),
    SendAct: props<{ atto: AttoRequest; attachments: FileItem[] }>(),
    SendActSuccess: emptyProps(),
    SendActById: props<{ id: number }>(),
    SendActByIdSuccess: emptyProps(),
    // #endregion
    SetActionExecuted: props<{ actionExecuted: ActionExecuted }>(),

    GetEntiAutocomplete: props<{ context: string; query?: string; filterOnlyCode?: boolean; type_ente?: number }>(),
    GetEntiAutocompleteSuccess: props<{ enti_autocomplete: Record<string, Record<string, ListItem[]>> }>(),
    GetStruttureAutocomplete: props<{ context: string; tipoAtto?: number; filter?: string }>(),
    GetStruttureAutocompleteSuccess: props<{ strutture_autocomplete: Record<string, ListItem[]> }>(),
  },
});
