import { HttpInterceptorFn } from '@angular/common/http';

import { environment } from 'environments/environment';

export const authCustomInterceptor: HttpInterceptorFn = (req, next) => {
  if (!req.url.startsWith(environment.api.api_url) || !environment.auth.fake) {
    return next(req);
  }

  const token = sessionStorage.getItem('access_token') as string;
  return next(
    req.clone({
      setHeaders: {
        Authorization: 'Bearer ' + token,
      },
    }),
  );
};
