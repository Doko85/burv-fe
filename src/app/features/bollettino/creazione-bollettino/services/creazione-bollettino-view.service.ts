import { TableColumn } from '@components/layout/table/models/table-column.type';
import { BaseAttiAssociabiliRequest } from '@features/bollettino/models/atti-associabili-request.type';
import { AttiAssociabiliSearch } from '@features/bollettino/models/atti-associabili-search.enum';
import { BollettinoDetailResponse } from '@features/ricerca-bollettini/types/bollettino-response.type';

import { inject, Injectable, TemplateRef } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, Validators } from '@angular/forms';

import { BollettinoFormControls, BollettinoFormGroup } from '../models/bollettino-form.type';
import { GetCopertinaResponse } from '../models/get-copertina-models';
import { RicercaAttiForm } from '../models/ricerca-atti-form.type';
import { AttiAssociati, SaveBollettinoRequest } from '../models/save-bollettino-models';
import { CreazioneBollettinoGestioneAttiService } from './creazione-bollettino-gestione-atti.service';

@Injectable()
export class CreazioneBollettinoViewService {
  readonly #attiService = inject(CreazioneBollettinoGestioneAttiService);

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

  getColumnsPt2(dataAttoTpl: TemplateRef<unknown>, dataInvioAttoTpl: TemplateRef<unknown>): TableColumn[] {
    return [
      { propName: 'codInternoAtto', label: 'Codice Interno', template: null },
      { propName: 'enteInserzionistaName', label: 'Ente Inserzionista', template: null },
      { propName: 'tipoAttoDescr', label: 'Tipologia Atto', template: null },
      { propName: 'oggetto', label: 'Oggetto', template: null, isClampable: true },
      { propName: 'numAtto', label: 'Numero', template: null },
      { propName: 'dataAtto', label: 'Data atto', template: dataAttoTpl },
      { propName: 'dataInvioAtto', label: 'Data Invio', template: dataInvioAttoTpl },
    ];
  }

  getActionColumns(): TableColumn[] {
    return [
      // { propName: 'Sposta', label: 'Sposta', template: null },
      { propName: 'Azioni', label: 'Azioni', template: null },
    ];
  }

  bollettinoForm(): FormGroup<BollettinoFormControls> {
    const form = new FormGroup<BollettinoFormControls>({
      idBurv: new FormControl<number | null>(null),
      publishDate: new FormControl<string | null>(null, { validators: [Validators.required] }),
      idType: new FormControl<number | null>(null, { validators: [Validators.required] }),
      idSubType: new FormControl<number | null>(null),
      numberBurvParent: new FormControl<string | null>(null),
      trimestre: new FormControl<string | null>({ value: null, disabled: true }),
      descrbollettino: new FormControl<string | null>(null),
      idTypeCopertina: new FormControl<number | null>(null),
      idImgCopertinaGallery: new FormControl<number | null>(null),
      numburv: new FormControl<string | null>({ value: null, disabled: true }),
      fgMultivolume: new FormControl<boolean | null>(null),
      numVolume: new FormControl<number | null>(null),
    });

    // if (bollettino?.id) {
    //   if (bollettino?.tipoBollettinoId === 2) {
    //     form.addControl('idSubType', new FormControl<number | null>(bollettino?.sottoTipoBollettinoId ?? null, { validators: [Validators.required] }));
    //     form.addControl('numberBurvParent', new FormControl<string | null>(bollettino?.numeroBurvParent ?? null, { validators: [Validators.required] }));
    //     form.addControl(
    //       'trimestre',
    //       new FormControl<string | null>(bollettino?.trimestre && bollettino?.anno ? `${bollettino.anno}_${bollettino?.trimestre}` : null, {
    //         validators: [Validators.required],
    //       }),
    //     );
    //   } else {
    //     form.addControl('fgMultivolume', new FormControl<boolean | null>(bollettino?.isMultivolume ?? null));
    //     form.addControl('numVolume', new FormControl<number | null>(bollettino?.numeroVolume ?? null));
    //   }
    // }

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
      idBurv: idBurv ?? 0,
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

  mapBollettinoToForm(bollettino: BollettinoDetailResponse): ReturnType<BollettinoFormGroup['getRawValue']> {
    const publishDate = bollettino.dataPubblicazione.toString().substring(0, 10);
    const formValue: ReturnType<BollettinoFormGroup['getRawValue']> = {
      idBurv: bollettino.id ?? null,
      publishDate,
      numburv: bollettino.numero ?? null,
      descrbollettino: bollettino.descrizioneBollettino ?? null,
      idType: bollettino.tipoBollettinoId ?? null,
      idSubType: bollettino.sottoTipoBollettinoId ?? null,
      idTypeCopertina: bollettino.tipoCopertinaId ?? null,
      fgMultivolume: bollettino.isMultivolume ?? null,
      numVolume: bollettino.numeroVolume ?? null,
      trimestre: bollettino.trimestre && bollettino.anno ? `${bollettino.anno}_${bollettino.trimestre}` : null,
      numberBurvParent: bollettino.numeroBurvParent ?? null,
      idImgCopertinaGallery: bollettino.galleryImgId ?? null,
    };
    return formValue;
  }

  getControlName(formGroup: FormGroup, control: AbstractControl): string | null {
    for (const [name, ctrl] of Object.entries(formGroup.controls)) {
      if (ctrl === control) {
        return name;
      }
    }
    return null;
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
}
