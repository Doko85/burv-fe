import { AttoAssociabile, AttoAssociato, RemoveAttoAssociabileRequest } from '@features/bollettino/creazione-bollettino/models/atto-associabile.type';
import {
  GetBollettiniAssociabiliRequest,
  GetBollettiniAssociabiliResponse,
} from '@features/bollettino/creazione-bollettino/models/get-bollettini-associabili-models';
import {
  GetCopertinaRequest,
  GetCopertinaResponse,
  GetGalleryRequest,
  GetGalleryResponse,
} from '@features/bollettino/creazione-bollettino/models/get-copertina-models';
import { SaveBollettinoRequest, SaveBollettinoResponse } from '@features/bollettino/creazione-bollettino/models/save-bollettino-models';
import { AttiAssociabiliRequest, BaseAttiAssociabiliRequest } from '@features/bollettino/models/atti-associabili-request.type';
import { BollettinoDaFirmareRequest } from '@features/firma/models/bollettino-da-firmare-request.type';
import { BollettinoAction } from '@features/ricerca-bollettini/types/bollettino-actions.enum';
import { BollettinoActionsRequest, BollettinoHistoryRequest, BollettinoRequest } from '@features/ricerca-bollettini/types/bollettino-request.type';
import { BollettinoDetailResponse, BollettinoHistoryResponse, BollettinoResponse } from '@features/ricerca-bollettini/types/bollettino-response.type';
import { BollettinoDaFirmare } from '@models/types/bollettino-da-firmare.type';
import { GridData } from '@models/types/grid-data.type';
import { ListItem } from '@models/types/list-item.type';
import { SottoTipologiaBollettino } from '@models/types/sotto-tipologia-bollettino';
import { TipologiaBollettino } from '@models/types/tipologia-bollettino';
import { createActionGroup, emptyProps, props } from '@ngrx/store';

import { HttpResponse } from '@angular/common/http';

export const BollettinoActions = createActionGroup({
  source: 'Bollettino',
  events: {
    GetBollettinoDetails: props<{ id: number }>(),
    GetBollettinoDetailsSuccess: props<{ bollettino: BollettinoDetailResponse }>(),
    GetBollettiniDaFirmare: props<BollettinoDaFirmareRequest>(),
    GetBollettiniDaFirmareSuccess: props<{ bollettiniDaFirmare: GridData<BollettinoDaFirmare> }>(),
    GetTipologiaBollettino: props<{ idtypebollettino: number | null }>(),
    GetTipologiaBollettinoSuccess: props<{ tipologiaBollettino: TipologiaBollettino[] }>(),
    GetSottoTipoBollettino: props<{ idTipoBollettino: number }>(),
    GetSottoTipoBollettinoSuccess: props<{ sottoTipoBollettino: SottoTipologiaBollettino[] }>(),
    GetCopertinaBollettino: props<{ getCopertinaRequest: GetCopertinaRequest }>(),
    GetCopertinaBollettinoSuccess: props<{ copertinaBollettino: GetCopertinaResponse[] }>(),
    GetBollettiniAssociabili: props<{ request: GetBollettiniAssociabiliRequest }>(),
    GetBollettiniAssociabiliSuccess: props<{ bollettiniAssociabili: GetBollettiniAssociabiliResponse[] }>(),
    SaveBollettino: props<{ saveBollettinoRequest: SaveBollettinoRequest }>(),
    SaveBollettinoSuccess: props<{ saveBollettinoResponse: SaveBollettinoResponse }>(),
    GetGallery: props<{ getGalleryRequest: GetGalleryRequest }>(),
    GetGallerySuccess: props<{ getGalleryResponse: GridData<GetGalleryResponse> }>(),
    GetAttiAssociabili: props<{ request: AttiAssociabiliRequest }>(),
    GetAttiAssociabiliSuccess: props<{ attiAssociabili: GridData<AttoAssociabile> }>(),
    GetTipoAttoAssociabili: props<{ request: BaseAttiAssociabiliRequest }>(),
    GetTipoAttoAssociabiliSuccess: props<{ tipologiaAtti: ListItem[] }>(),
    GetRicercaBollettini: props<{ request: BollettinoRequest }>(),
    GetRicercaBollettiniSuccess: props<{ ricercaBollettini: GridData<BollettinoResponse> }>(),
    ResetRicercaBollettini: emptyProps(),
    GetStatiBollettino: emptyProps(),
    GetStatiBollettinoSuccess: props<{ statiBollettino: ListItem[] }>(),
    PreviewPdf: props<{ request: SaveBollettinoRequest }>(),
    PreviewPdfSuccess: props<{ response: HttpResponse<Blob> }>(),
    PreviewHtml: props<{ request: SaveBollettinoRequest }>(),
    PreviewHtmlSuccess: props<{ response: HttpResponse<Blob> }>(),
    PreviewDocx: props<{ id: number }>(),
    PreviewDocxSuccess: props<{ response: HttpResponse<Blob> }>(),
    ReportExcel: props<{ id: number }>(),
    ReportExcelSuccess: props<{ response: HttpResponse<Blob> }>(),
    PreviewPdfById: props<{ id: number }>(),
    PreviewPdfByIdSuccess: props<{ response: HttpResponse<Blob> }>(),
    PreviewHtmlById: props<{ id: number }>(),
    PreviewHtmlByIdSuccess: props<{ response: HttpResponse<Blob> }>(),
    FirmaBollettino: props<{ id: number; alias: string; pin: string }>(),
    FirmaBollettinoSuccess: emptyProps(),
    DisassociaAtti: props<{ request: RemoveAttoAssociabileRequest }>(),
    DisassociaAttiSuccess: props<{ attiToRemove: number[] }>(),
    UpdateStatus: props<{ id: number; request: BollettinoActionsRequest; action: BollettinoAction }>(),
    UpdateStatusSuccess: props<{ response: boolean }>(),
    SetActionExecuted: props<{ actionExecuted: boolean }>(),
    DeleteBollettino: props<{ id: number; idType: number; idSubType: number }>(),
    DeleteBollettinoSuccess: emptyProps(),
    GetBollettinoHistory: props<{ id: number; request: BollettinoHistoryRequest }>(),
    GetBollettinoHistorySuccess: props<{ history: BollettinoHistoryResponse[] }>(),
    AssociaAtti: props<{ idBurv: number; idType: number; idSubType: number; idsAtti: number[] }>(),
    AssociaAttiSuccess: props<{ atti: AttoAssociabile[] }>(),
    ReorderAtti: props<{ idBurv: number; idType: number; idSubType: number; atti: AttoAssociato[] }>(),
    ReorderAttiSuccess: emptyProps(),
    ResetDefaultOrder: props<{ idBurv: number; idType: number; idSubType: number }>(),
    ResetDefaultOrderSuccess: emptyProps(),
    SaveAndUpdateStatus: props<{ saveRequest?: SaveBollettinoRequest; id: number; request: BollettinoActionsRequest; action: BollettinoAction }>(),
    SaveAndUpdateStatusSuccess: props<{ id: number; statusId: number }>(),
  },
});
