import { TemplateRef } from '@angular/core';

export type TableColumn = {
  label: string;
  propName: string;
  template: TemplateRef<unknown> | null;
  headerClass?: string;
  bodyClass?: string;
  isClampable?: boolean;
};
