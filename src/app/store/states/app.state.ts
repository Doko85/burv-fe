import { SystemState } from "@store/states/system.state";
import { AccountState } from "./account.state";

export interface AppState {
    readonly account: AccountState;
    readonly system: SystemState;
}