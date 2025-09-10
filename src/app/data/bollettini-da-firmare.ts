import { BollettinoDaFirmare } from '@models/types/bollettino-da-firmare.type';
import { GridData } from '@models/types/grid-data.type';

export const BOLLETTINI_DA_FIRMARE = {
  values: [
    {
      id_bollettino: 1,
      numero_bollettino: '41',
      tipologia_bollettino_id: '3',
      tipologia_bollettino_desc: 'Personale',
      data_pubblicazione: new Date('2025-04-01'),
      descrizione_bollettino: 'Bollettino Ufficiale N. 41 del 01/04/2025',
    },
    {
      id_bollettino: 2,
      numero_bollettino: '43',
      tipologia_bollettino_id: '4',
      tipologia_bollettino_desc: 'Straordinario',
      data_pubblicazione: new Date('2025-04-04'),
      descrizione_bollettino: 'Bollettino Ufficiale N. 43 del 04/04/2025',
    },
    {
      id_bollettino: 3,
      numero_bollettino: '46',
      tipologia_bollettino_id: '5',
      tipologia_bollettino_desc: 'Speciale',
      data_pubblicazione: new Date('2025-04-11'),
      descrizione_bollettino: 'Bollettino Ufficiale N. 46 del 11/04/2025',
    },
    {
      id_bollettino: 4,
      numero_bollettino: '50',
      tipologia_bollettino_id: '2',
      tipologia_bollettino_desc: 'Oggetto',
      data_pubblicazione: new Date('2025-04-18'),
      descrizione_bollettino: 'Bollettino Ufficiale N. 50 del 18/04/2025',
    },
    {
      id_bollettino: 5,
      numero_bollettino: '58',
      tipologia_bollettino_id: '3',
      tipologia_bollettino_desc: 'Personale',
      data_pubblicazione: new Date('2025-05-02'),
      descrizione_bollettino: 'Bollettino Ufficiale N. 58 del 06/05/2025',
    },
  ],
  totalCount: 5,
} as GridData<BollettinoDaFirmare>;
