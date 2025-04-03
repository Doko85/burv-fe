import { Injectable } from '@angular/core';

import { TableColumn } from '../models/table-column.type';

@Injectable()
export class TableViewService {
  getHeadings(columns?: TableColumn[]): string[] {
    return columns?.map((c) => c.label) ?? [];
  }
}
