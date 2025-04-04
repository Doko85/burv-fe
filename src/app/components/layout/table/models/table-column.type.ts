import { TemplateRef } from '@angular/core';

export type TableColumn = {
  label: string;
  propName: string;
  template: TemplateRef<unknown> | null;
  classHeader?: string;
  classBody?: string;
};
