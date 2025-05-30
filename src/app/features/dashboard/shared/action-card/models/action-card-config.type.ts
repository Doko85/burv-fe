import { DashboardDataItemKey } from '@models/types/dashboard-data.type';

import { TemplateRef } from '@angular/core';

export type ActionCardConfig = {
  key?: DashboardDataItemKey;
  title: string;
  content?: TemplateRef<unknown>;
  footer?: TemplateRef<unknown>;
  count?: number;
  classes: string;
  url?: string;
};
