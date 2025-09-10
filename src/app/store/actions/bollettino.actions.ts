import { AttoAssociabile } from '@features/bollettino/creazione-bollettino/models/atto-associabile.type';
import {
  GetBollettiniAssociabiliRequest,
  GetBollettiniAssociabiliResponse,
} from '@features/bollettino/creazione-bollettino/models/get-bollettini-associabili-models';
import { GetNewNumeroBollettinoRequest } from '@features/bollettino/creazione-bollettino/models/get-bollettino-new-numero-models';
import {
  GetCopertinaRequest,
  GetCopertinaResponse,
  GetGalleryRequest,
  GetGalleryResponse,
} from '@features/bollettino/creazione-bollettino/models/get-copertina-models';
import { getPreviewRequest } from '@features/bollettino/creazione-bollettino/models/get-preview-request';
import { SaveBollettinoRequest, SaveBollettinoResponse } from '@features/bollettino/creazione-bollettino/models/save-bollettino-models';
import { AttiAssociabiliRequest, BaseAttiAssociabiliRequest } from '@features/bollettino/models/atti-associabili-request.type';
import { BollettinoDaFirmareRequest } from '@features/firma/models/bollettino-da-firmare-request.type';
import { BollettinoRequest } from '@features/ricerca-bollettini/types/bollettino-request.type';
import { BollettinoResponse } from '@features/ricerca-bollettini/types/bollettino-response.type';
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
    GetBollettiniDaFirmare: props<BollettinoDaFirmareRequest>(),
    GetBollettiniDaFirmareSuccess: props<{ bollettiniDaFirmare: GridData<BollettinoDaFirmare> }>(),
    GetTipologiaBollettino: props<{ idtypebollettino: number | null }>(),
    GetTipologiaBollettinoSuccess: props<{ tipologiaBollettino: TipologiaBollettino[] }>(),
    GetSottoTipoBollettino: props<{ idTipoBollettino: number }>(),
    GetSottoTipoBollettinoSuccess: props<{ sottoTipoBollettino: SottoTipologiaBollettino[] }>(),
    GetCopertinaBollettino: props<{ getCopertinaRequest: GetCopertinaRequest }>(),
    GetCopertinaBollettinoSuccess: props<{ copertinaBollettino: GetCopertinaResponse[] }>(),
    GetBollettiniAssociabili: props<{ getBollettiniAssociabiliRequest: GetBollettiniAssociabiliRequest }>(),
    GetBollettiniAssociabiliSuccess: props<{ bollettiniAssociabili: GetBollettiniAssociabiliResponse[] }>(),
    GetBollettinoNewNumero: props<{ getNewNumeroBollettinoRequest: GetNewNumeroBollettinoRequest }>(),
    GetBollettinoNewNumeroSuccess: props<{ newNumeroBollettino: string }>(),
    SaveBollettino: props<{ saveBollettinoRequest: SaveBollettinoRequest }>(),
    SaveBollettinoSuccess: props<{ saveBollettinoResponse: SaveBollettinoResponse }>(),
    GetGallery: props<{ getGalleryRequest: GetGalleryRequest }>(),
    GetGallerySuccess: props<{ getGalleryResponse: GridData<GetGalleryResponse> }>(),
    GetAttiAssociabili: props<{ request: AttiAssociabiliRequest }>(),
    GetAttiAssociabiliSuccess: props<{ attiAssociabili: GridData<AttoAssociabile> }>(),
    GetTipoAttoAssociabili: props<{ request: BaseAttiAssociabiliRequest }>(),
    GetTipoAttoAssociabiliSuccess: props<{ tipologiaAtti: ListItem[] }>(),
    GetTrimestri: emptyProps(),
    GetTrimestriSuccess: props<{ trimestri: ListItem[] }>(),
    GetRicercaBollettini: props<{ request: BollettinoRequest }>(),
    GetRicercaBollettiniSuccess: props<{ ricercaBollettini: GridData<BollettinoResponse> }>(),
    ResetRicercaBollettini: emptyProps(),
    GetStatiBollettino: emptyProps(),
    GetStatiBollettinoSuccess: props<{ statiBollettino: ListItem[] }>(),
    PreviewPdf: props<{ bollettino: BollettinoResponse }>(),
    PreviewPdfSuccess: props<{ response: HttpResponse<Blob> }>(),
    PreviewHtml: props<{ bollettino: BollettinoResponse }>(),
    PreviewHtmlSuccess: props<{ response: HttpResponse<Blob> }>(),
    PreviewDocx: props<{ bollettino: BollettinoResponse }>(),
    PreviewDocxSuccess: props<{ response: HttpResponse<Blob> }>(),
    ReportExcel: props<{ bollettino: BollettinoResponse }>(),
    ReportExcelSuccess: props<{ response: HttpResponse<Blob> }>(),
    PreviewPdfById: props<{ bollettino: getPreviewRequest }>(),
    PreviewPdfByIdSuccess: props<{ response: HttpResponse<Blob> }>(),
    PreviewHtmlById: props<{ bollettino: getPreviewRequest }>(),
    PreviewHtmlByIdSuccess: props<{ response: HttpResponse<Blob> }>(),
    FirmaBollettino: props<{ id: number; alias: string; pin: string }>(),
    FirmaBollettinoSuccess: emptyProps(),
  },
});
