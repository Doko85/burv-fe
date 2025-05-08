import { SystemState } from '@store/states/system.state';

import { AccountState } from './account.state';
import { AttoState } from './atto.state';
import { BollettinoState } from './bollettino.state';

export type AppState = {
  readonly account: AccountState;
  readonly atto: AttoState;
  readonly system: SystemState;
  readonly bollettino: BollettinoState;
};
