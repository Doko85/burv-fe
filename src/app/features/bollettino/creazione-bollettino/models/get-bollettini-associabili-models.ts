export type GetBollettiniAssociabiliResponse = {
  value: string;
  text: string;
  code: string;
  grouped: string;
  groupedDescription: string;
  boolInfo: boolean;
  description: string;
  selected: boolean;
};

export type GetBollettiniAssociabiliRequest = {
  publishDate: string;
  idSubType: number;
  idBurv?: number;
};
