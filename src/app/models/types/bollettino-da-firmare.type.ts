export type BollettinoDaFirmare = {
  id_bollettino: number;
  numero_bollettino: string;
  tipologia_bollettino_id: string;
  tipologia_bollettino_desc: string;
  data_pubblicazione?: Date;
  descrizione_bollettino?: string;
};
