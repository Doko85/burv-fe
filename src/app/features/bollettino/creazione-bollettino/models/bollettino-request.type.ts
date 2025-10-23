import { BollettinoAction } from '@features/ricerca-bollettini/types/bollettino-actions.enum';
import { BollettinoActionsRequest } from '@features/ricerca-bollettini/types/bollettino-request.type';

export type BaseBollettino = {
  /** p_idBurv */
  idBurv?: number;
  /** p_publishData */
  publishDate: Date;
  /** p_numburv */
  numburv: string;
  /** p_idStato */
  idStato: number;
  /** p_descrbollettino */
  descrbollettino?: string;
  /** p_idType */
  idType: number;
  /** p_idSubType */
  idSubType?: number;
  /** p_idTypeCopertina */
  idTypeCopertina: number;
  /** p_cod_ente */
  codEnte?: string;
  /**
   * atti da associare al burv solo nel caso di stato DaConfermare
   */
  lstAttiAssociati?: AttoAssociato[];
};

export type bollettinoRequest = BaseBollettino & {
  fgstoricizzato?: boolean;
  fgMultivolume?: boolean;
  numVolume?: number;
  idImgCopertinaGallery?: number;
  /** per bollettino personale */
  trimestre?: string;
};

export type AttoAssociato = {
  idAtto: number;
  /**
   * Ordine di visualizzazione dell'atto associato nel bollettino
   */
  order?: number;
};

export type UpdateBollettinoRequest = {
  id: number;
  request: BollettinoActionsRequest;
  action: BollettinoAction;
};

export type GenericBollettinoRequest = {
  idBurv: number;
  idType: number;
  idSubType: number;
};
