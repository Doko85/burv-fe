export type TipologiaBollettino = {
  id: number;
  nomeTipologia: string;
  descrizioneTipologia: string;
  hasSottotipologia: boolean;
  hasMultiVolume: boolean;
  hasTipologiaAssociabile: boolean;
};

export type TipologieResponse = {
  code: string;
  value: string;
  data: TipologiaBollettino[];
  isSuccess: boolean;
};
