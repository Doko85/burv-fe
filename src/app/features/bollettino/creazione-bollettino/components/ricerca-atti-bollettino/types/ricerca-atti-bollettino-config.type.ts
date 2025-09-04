import { TableColumn } from '@components/layout/table/models/table-column.type';
import { AttoAssociabile } from '@features/bollettino/creazione-bollettino/models/atto-associabile.type';
import { BaseAttiAssociabiliRequest } from '@features/bollettino/models/atti-associabili-request.type';

export type RicercaAttiBollettinoConfig = {
  request: BaseAttiAssociabiliRequest;
  columns: TableColumn[];
  selectedItems: AttoAssociabile[];
  onConfirm: (selectedItems: AttoAssociabile[]) => void;
};
