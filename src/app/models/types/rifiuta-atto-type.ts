import { MailTemplate } from './mail-template-type';

export type RifiutaAtto = {
  code_struttura: string;
  tipo_atto_id: number;
  tipo_atto_descr: string;
  num_atto: number;
  data_atto: Date;
  id_atto: number;
  data_inserimento: number;
  tipo_ente_inserizionista: number;
  code_ente_inserizionista: string;
  tornaAttoAgregato: number;
  email: string;
  is_ente_interno: boolean;
  ente: string;
  motivo_rifiuto: string;
} & MailTemplate;
