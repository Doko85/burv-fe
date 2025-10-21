import { createActionGroup, props } from '@ngrx/store';

export const SystemActions = createActionGroup({
  source: 'System',
  events: {
    Redirect: props<{ url: string }>(),
  },
});
