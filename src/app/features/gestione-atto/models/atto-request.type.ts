import { AllegatiAtto } from './allegati-atto.type';
import { AttoBase } from './atto-base.type';

export type AttoRequest = {
  dsTitoloAtto?: string;
  dsOggetto?: string;
  deNdr?: string;
  deFormulazione?: string;
  deTesto?: string;
  deArticoli?: string;
  deFormulaFinale?: string;
  dsLuogoData?: string;
  fkSottoscrivente?: number | undefined;
  fkMateria?: number;
  dsDirigente?: string;
  dePremessa?: string;
  deDispositivo?: string;
  deDatiInformativi?: string;
  deIndice?: string;
  lst_elencoAllegati?: AllegatiAtto[];
  isIntegrale?: boolean;
  notePerTrasparenza?: string;
} & AttoBase;
