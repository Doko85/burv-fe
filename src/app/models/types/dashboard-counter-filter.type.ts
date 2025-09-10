export type DashboardCounterFilter = {
  firstLevelKey: FirstLevelKey;
  secondLevelKey?: SecondLevelKey;
  key?: string;
};

export enum FirstLevelKey {
  NON_VALIDATI = 1,
  VALIDATI,
}

export enum SecondLevelKey {
  ATTI_PARTE_I_E_II = 1,
  ATTI_PARTE_III_E_IV,
}

export type DashboardBollettiniFilter = {
  lst_idsState?: number[];
};
