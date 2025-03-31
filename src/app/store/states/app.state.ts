import { SystemState } from "@store/states/system.state";

export type AppState = {
    readonly system: SystemState;
}