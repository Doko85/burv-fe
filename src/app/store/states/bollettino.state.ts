import { BollettinoDaFirmare } from '@models/types/bollettino-da-firmare.type';
import { GridData } from '@models/types/grid-data.type';
import { ListItem } from '@models/types/list-item.type';

export type BollettinoState = {
  bollettiniDaFirmare?: GridData<BollettinoDaFirmare> | undefined;
  tipologiaBollettino?: ListItem[] | undefined;
  sottoTipoBollettino?: ListItem[] | undefined;
};
