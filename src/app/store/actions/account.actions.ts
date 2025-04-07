import { MenuItem } from "@components/layout/menu/models/menu-items.type";
import { User } from "@models/types/user.type";
import { createActionGroup, emptyProps, props } from "@ngrx/store";

export const AccountActions = createActionGroup({
    source: 'Account',
    events: {
        GetProfile: emptyProps(),
        GetProfileSuccess: props<{user: User}>(),
        GetMenu: emptyProps(),
        GetMenuSuccess: props<{menu: MenuItem[]}>()
    }
});