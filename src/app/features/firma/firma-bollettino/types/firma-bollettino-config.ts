import { BollettinoDaFirmare } from '@models/types/bollettino-da-firmare.type';

export type FirmaBollettinoConfig = {
  bollettino: BollettinoDaFirmare;
  onConfirm: (alias: string, pin: string) => void;
};
