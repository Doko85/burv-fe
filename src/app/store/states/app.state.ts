import { SystemState } from "@store/states/system.state";

export interface AppState {
    readonly system: SystemState;
}