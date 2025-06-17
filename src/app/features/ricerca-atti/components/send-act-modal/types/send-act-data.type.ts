import { AttoResponse } from '@features/ricerca-atti/models/atto-response';

export type SendActModalData = {
  atto: AttoResponse;
  confirm?: () => void;
};
