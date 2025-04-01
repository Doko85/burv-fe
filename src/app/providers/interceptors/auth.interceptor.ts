import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';

import { SessionService } from 'app/providers/services/session.service';
import { environment } from 'environments/environment';

export const authCustomInterceptor: HttpInterceptorFn = (req, next) => {
  const sessionService = inject(SessionService);
  if (!req.url.startsWith(environment.api.baseUrl) || !environment.app.auth.fake) {
    return next(req);
  }

  const token = sessionService.getUserToken();
  return next(
    req.clone({
      setHeaders: {
        Authorization: token,
      },
    }),
  );
};
