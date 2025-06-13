import { AttoResponse } from '@features/ricerca-atti/models/atto-response';

export type ValidaAttoConfig = {
  atti: AttoResponse[];
  onConfirm: (bollettinoSelezionato: number | undefined) => void;
};
