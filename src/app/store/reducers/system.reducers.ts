import { createReducer } from "@ngrx/store";
import { SystemState } from "@store/states/system.state";

const INIT_STATE: SystemState = {
    loading: false
}

export const systemReducers = createReducer(
    INIT_STATE
)