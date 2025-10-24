import { inject, Injectable } from '@angular/core';

import { RemoveAttoAssociabileRequest } from '../models/atto-associabile.type';
import { BollettinoFormGroup } from '../models/bollettino-form.type';
import { GenericBollettinoRequest } from '../models/bollettino-request.type';
import { GetBollettiniAssociabiliRequest } from '../models/get-bollettini-associabili-models';
import { GetNewNumeroBollettinoRequest } from '../models/get-bollettino-new-numero-models';
import { GetCopertinaRequest, GetCopertinaResponse } from '../models/get-copertina-models';
import { AttiAssociati, SaveBollettinoRequest } from '../models/save-bollettino-models';
import { CreazioneBollettinoGestioneAttiService } from './creazione-bollettino-gestione-atti.service';

@Injectable({ providedIn: 'root' })
export class CreazioneBollettinoRequestProviderService {
  readonly #attiService = inject(CreazioneBollettinoGestioneAttiService);

  createSaveRequest(
    form: BollettinoFormGroup,
    lst_AttiAssociati: AttiAssociati[],
    idStato: number,
    selectedCoverType?: GetCopertinaResponse,
  ): SaveBollettinoRequest {
    const {
      publishDate,
      numburv,
      numberBurvParent,
      fgMultivolume,
      descrbollettino,
      idType,
      idSubType,
      numVolume,
      idTypeCopertina,
      idImgCopertinaGallery,
      trimestre,
      idBurv,
    } = form!.getRawValue();

    const saveBollettinoRequest: Partial<SaveBollettinoRequest> = {
      publishDate: new Date(publishDate ?? ''),
      numburv: numburv ?? '',
      idStato,
      fgstoricizzato: false,
      descrbollettino: descrbollettino ?? '',
      codEnte: '0',
      lst_AttiAssociati,
      idBurv: idBurv,
    };

    if (idType) {
      saveBollettinoRequest.idType = +idType;

      if (+idType === 2) {
        saveBollettinoRequest.idSubType = +idSubType!;
        saveBollettinoRequest.numberBurvParent = numberBurvParent ?? undefined;
        saveBollettinoRequest.trimestre = trimestre ?? undefined;
      }
    }

    if (fgMultivolume !== undefined && fgMultivolume !== null) {
      saveBollettinoRequest.fgMultivolume = fgMultivolume;
      saveBollettinoRequest.numVolume = Number(numVolume) || 0;
    }

    if (idTypeCopertina) {
      saveBollettinoRequest.idTypeCopertina = +idTypeCopertina;

      if (selectedCoverType?.hasImage && idImgCopertinaGallery) {
        saveBollettinoRequest.idImgCopertinaGallery = idImgCopertinaGallery;
      }
    }
    return saveBollettinoRequest as SaveBollettinoRequest;
  }

  getBollettinoRequest(form: BollettinoFormGroup, idStato: number, cover?: GetCopertinaResponse): SaveBollettinoRequest {
    const allSelected = this.#attiService.atti()!.filter((item) => item.codInternoAtto !== undefined);

    const tipo1 = allSelected.filter((item) => item.bollettinoAttiAssociablesSearchType === 1);
    const tipo2 = allSelected.filter((item) => item.bollettinoAttiAssociablesSearchType === 2);

    const attiAssociati: AttiAssociati[] = [...tipo1, ...tipo2].map((item, index) => ({
      idAtto: item.codInternoAtto as number,
      order: item.numOrdinamentoInBurv ?? index + 1,
    }));

    const saveBollettinoRequest: SaveBollettinoRequest = this.createSaveRequest(form, attiAssociati, idStato, cover);
    return saveBollettinoRequest;
  }

  getBollettiniAssociabiliRequest(publishDate: string, idSubType: number, id?: number): GetBollettiniAssociabiliRequest {
    const request: GetBollettiniAssociabiliRequest = { idSubType, publishDate };
    if (id) request.idBurv = id;
    return request;
  }

  getNewNumberRequest(
    idType: number | null | undefined,
    publishDate: string | null | undefined,
    numberBurvParent: string | null | undefined,
    idBurv: number | null | undefined,
  ): GetNewNumeroBollettinoRequest {
    const getNewNumeroBollettinoRequest: GetNewNumeroBollettinoRequest = {
      idTipoBollettino: Number(idType),
      publishDate: publishDate ? new Date(publishDate).toISOString() : null,
      numberBollettinoParent: Number(numberBurvParent) || null,
    };

    if (idBurv) {
      getNewNumeroBollettinoRequest.idBollettino = idBurv;
    }

    return getNewNumeroBollettinoRequest;
  }

  getCoverRequest(idType: number | undefined, idSubType: number | undefined): GetCopertinaRequest {
    return { idTipoBollettino: idType, idSottoTipoBollettino: idSubType };
  }

  getRemoveAttoRequest(idBurv: number, idType: number | null | undefined, idSubType: number | null | undefined, idAtto: number): RemoveAttoAssociabileRequest {
    const request: RemoveAttoAssociabileRequest = {
      idBurv,
      idTipoBollettino: Number(idType),
      idSottoTipoBollettino: Number(idSubType),
      idsAtto: [idAtto],
    };

    return request;
  }

  getResetOrderAttiRequest(idBurv: number, idType: number, idSubType: number): GenericBollettinoRequest {
    return { idBurv, idType, idSubType };
  }
}
