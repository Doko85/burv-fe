import { FormArray, FormControl, FormGroup } from '@angular/forms';

export type BaseBollettinoFormControls = {
  idBurv?: FormControl<number | null>;
  publishDate?: FormControl<Date | null>;
  numburv?: FormControl<string | null>;
  idStato?: FormControl<number | null>;
  descrbollettino?: FormControl<string | null>;
  idType?: FormControl<number | null>;
  idSubType?: FormControl<number | null>;
  idTypeCopertina?: FormControl<number | null>;
  codEnte?: FormControl<string | null>;
  lstAttiAssociati?: FormArray<FormGroup<AttoAssociatoFormControls>>;
};

export type BollettinoFormControls = BaseBollettinoFormControls & {
  fgstoricizzato?: FormControl<boolean | null>;
  fgMultivolume?: FormControl<boolean | null>;
  numVolume?: FormControl<number | null>;
  idImgCopertinaGallery?: FormControl<number | null>;
  trimestre?: FormControl<string | null>;
};

export type AttoAssociatoFormControls = {
  idAtto?: FormControl<number | null>;
  order?: FormControl<number | null>;
};

export type BaseBollettinoFormGroup = FormGroup<BaseBollettinoFormControls>;
export type BollettinoFormGroup = FormGroup<BollettinoFormControls>;
export type AttoAssociatoFormGroup = FormGroup<AttoAssociatoFormControls>;
