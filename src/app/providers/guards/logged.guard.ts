import { inject } from "@angular/core";
import { Store } from "@ngrx/store";
import { selectUser } from "@store/selectors/account.selectors";

export const loggedGuard = () => {
    const store = inject(Store);
    return store.select(selectUser);
}