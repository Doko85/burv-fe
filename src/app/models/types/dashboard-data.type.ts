export type DashboardDataKey = 'inserzioni' | 'bollettini';
export type DashboardData = Partial<Record<DashboardDataKey, DashboardDataItem[]>>;
export type DashboardDataItem = {
  key: DashboardDataItemKey;
  items: DashboardDataItem[];
  count: number;
};

export type DashboardDataItemKey =
  | InserzioniBurvType
  | InserzioniInserzionistiType
  | InserzioniBurvValidatiType
  | InserzioniBurvValidatiI_II_Type
  | InserzioniBurvValidatiIII_IV_Type
  | InserzioniBurvNonValidatiType
  | InserzioniBurvNonValidatiI_II_Type
  | InserzioniBurvNonValidatiIII_IV_Type
  | BollettiniType;

export type InserzioniBurvType = 'NON_VALIDATI' | 'VALIDATI' | 'CERCA_ATTI';
export type InserzioniInserzionistiType = 'BOZZA' | 'INVIATI' | 'RIFIUTATI';
export type InserzioniBurvValidatiType = 'ATTI_PARTE_I_E_II' | 'ATTI_PARTE_III_E_IV';
export type InserzioniBurvValidatiI_II_Type = 'ATTI_VALIDATI' | 'ATTI_ASSOCIATI';
export type InserzioniBurvValidatiIII_IV_Type = InserzioniBurvNonValidatiI_II_Type;
export type InserzioniBurvNonValidatiType = InserzioniBurvValidatiType;
export type InserzioniBurvNonValidatiI_II_Type =
  | 'BOZZA'
  | 'DGR_DA_VALIDARE'
  | 'DPGR_OPGR_143_DA_VALIDARE'
  | 'DDR_ODR_143'
  | 'DDR_ODR_INTEGRALI_DA_VALIDARE'
  | 'DDR_ODR_OGGETTO_DA_VALIDARE'
  | 'DPGR_OPGR_143_OGGETTO_DA_VALIDARE';
export type InserzioniBurvNonValidatiIII_IV_Type = 'BOZZA' | 'ATTI_PARTE_III_DA_VALIDARE' | 'ATTI_PARTE_IV_DA_VALIDARE' | 'AVVISI_PRESIDENTE_DA_VALIDARE';

export type BollettiniType = 'BOZZA' | 'DA_CONFERMARE' | 'DA_FIRMARE' | 'FIRMATI' | 'PUBBLICATI';

export type DashboardBollettiniType = {
  statoId: number;
  statoDescr: string;
  countburv: number;
  countburvPers: number;
  totalCount: number;
};
