import { TableColumn } from '@components/layout/table/models/table-column.type';
import { BaseAttiAssociabiliRequest } from '@features/bollettino/models/atti-associabili-request.type';
import { AttiAssociabiliSearch } from '@features/bollettino/models/atti-associabili-search.enum';
import { BollettinoDetailResponse } from '@features/ricerca-bollettini/types/bollettino-response.type';

import { Injectable, TemplateRef } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

import { BollettinoFormControls, BollettinoFormGroup } from '../models/bollettino-form.type';
import { GetCopertinaResponse } from '../models/get-copertina-models';
import { RicercaAttiForm } from '../models/ricerca-atti-form.type';
import { AttiAssociati, SaveBollettinoRequest } from '../models/save-bollettino-models';

@Injectable()
export class CreazioneBollettinoViewService {
  getColumnsPt1(dataAttoTpl: TemplateRef<unknown>, dataInvioAttoTpl: TemplateRef<unknown>): TableColumn[] {
    return [
      { propName: 'numAtto', label: 'Numero Atto', template: null },
      { propName: 'dataAtto', label: 'Data Atto', template: dataAttoTpl },
      { propName: 'dataInvioAtto', label: 'Data Invio', template: dataInvioAttoTpl },
      { propName: 'tipoAttoDescr', label: 'Tipologia Atto', template: null },
      { propName: 'strutturaName', label: 'Struttura', template: null },
      { propName: 'oggetto', label: 'Oggetto', template: null, isClampable: true },
      { propName: 'codInternoAtto', label: 'Codice Interno', template: null },
    ];
  }

  getColumnsPt2(dataInvioAttoTpl: TemplateRef<unknown>, dataInsertAttoTpl: TemplateRef<unknown>): TableColumn[] {
    return [
      { propName: 'codInternoAtto', label: 'Codice Interno', template: null },
      { propName: 'enteInserzionistaName', label: 'Ente Inserzionista', template: null },
      { propName: 'tipoAttoDescr', label: 'Tipologia Atto', template: null },
      { propName: 'oggetto', label: 'Oggetto', template: null, isClampable: true },
      { propName: 'numAtto', label: 'Numero', template: null },
      { propName: 'dataInsertAtto', label: 'Data Inserimento', template: dataInvioAttoTpl },
      { propName: 'dataInvioAtto', label: 'Data Invio', template: dataInsertAttoTpl },
    ];
  }

  getActionColumns(): TableColumn[] {
    return [
      { propName: 'Sposta', label: 'Sposta', template: null },
      { propName: 'Rimuovi', label: 'Rimuovi', template: null },
    ];
  }

  bollettinoForm(bollettino?: BollettinoDetailResponse): FormGroup<BollettinoFormControls> {
    const publishDate = bollettino?.dataPubblicazione.toString().substring(0, 10) ?? null;
    const idTypeCopertinaValidators = bollettino?.id ? [Validators.required] : [];
    const form = new FormGroup<BollettinoFormControls>({
      idBurv: new FormControl<number | null>(bollettino?.id ?? null),
      publishDate: new FormControl<string | null>(publishDate, { validators: [Validators.required] }),
      idType: new FormControl<number | null>(bollettino?.tipoBollettinoId ?? null, { validators: [Validators.required] }),
      descrbollettino: new FormControl<string | null>(bollettino?.descrizioneBollettino ?? null),
      idTypeCopertina: new FormControl<number | null>(bollettino?.tipoCopertinaId ?? null, { validators: [...idTypeCopertinaValidators] }),
      numburv: new FormControl<string | null>({ value: bollettino?.numero ?? null, disabled: true }),
    });

    if (bollettino?.id) {
      if (bollettino?.tipoBollettinoId === 2) {
        form.addControl('idSubType', new FormControl<number | null>(bollettino?.sottoTipoBollettinoId ?? null, { validators: [Validators.required] }));
        form.addControl('numberBurvParent', new FormControl<string | null>(bollettino?.numeroBurvParent ?? null, { validators: [Validators.required] }));
        form.addControl(
          'trimestre',
          new FormControl<string | null>(bollettino?.trimestre && bollettino?.anno ? `${bollettino.anno}_${bollettino?.trimestre}` : null, {
            validators: [Validators.required],
          }),
        );
      } else {
        form.addControl('fgMultivolume', new FormControl<boolean | null>(bollettino?.isMultivolume ?? null));
        form.addControl('numVolume', new FormControl<number | null>(bollettino?.numeroVolume ?? null));
      }
    }

    return form;
  }

  getForm(bollettinoRequest: BaseAttiAssociabiliRequest): FormGroup<RicercaAttiForm> {
    const form = new FormGroup<RicercaAttiForm>({
      idAtto: new FormControl<string>(''),
      attoType: new FormControl<number | null>(null),
      oggetto: new FormControl<string>(''),
      numAtto: new FormControl<number | null>(null),
      materiaId: new FormControl<number | null>(null),
      dataInvioAtto: new FormControl<Date | null>(null),
    });

    if (bollettinoRequest.attoAssociableSearchType === AttiAssociabiliSearch.VALIDATI_PARTE_I_II_TUTTI) {
      form.addControl('strutturaCode', new FormControl<number | null>(null));
      form.addControl(
        'isAttoIntegrale',
        new FormControl<string | null>(bollettinoRequest.tipoBollettinoid === 2 && bollettinoRequest.sottoTipoBollettinoid === 1 ? 'N' : null),
      );
      form.addControl('dataAtto', new FormControl<Date | null>(null));
    } else if (bollettinoRequest.attoAssociableSearchType === AttiAssociabiliSearch.VALIDATI_PARTE_III_IV_TUTTI) {
      form.addControl('enteInserzionistaCode', new FormControl<number | null>(null));
      form.addControl('dataInserimentoAtto', new FormControl<Date | null>(null));
    }

    return form;
  }

  createSaveRequest(
    form: BollettinoFormGroup,
    lst_AttiAssociati: AttiAssociati[],
    idStato: number,
    selectedCopertina?: GetCopertinaResponse,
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
    } = form!.getRawValue();

    const saveBollettinoRequest: Partial<SaveBollettinoRequest> = {
      publishDate: new Date(publishDate ?? ''),
      numburv: numburv ?? '',
      idStato,
      fgstoricizzato: false,
      descrbollettino: descrbollettino ?? '',
      codEnte: '0',
      lst_AttiAssociati,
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

      if (selectedCopertina?.hasImage && idImgCopertinaGallery) {
        saveBollettinoRequest.idImgCopertinaGallery = idImgCopertinaGallery;
      }
    }
    return saveBollettinoRequest as SaveBollettinoRequest;
  }
}
