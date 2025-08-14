import { OpenIdConfiguration } from 'angular-auth-oidc-client';
import { environment } from 'environments/environment';

export const authConfig: { config: OpenIdConfiguration } = {
  config: {
    authority: environment.auth.authority,
    redirectUrl: window.location.origin,
    postLogoutRedirectUri: window.location.origin,
    clientId: environment.auth.client_id,
    scope: 'openid profile email offline_access',
    responseType: 'code',
    silentRenew: true,
    useRefreshToken: true,
    triggerRefreshWhenIdTokenExpired: false,
    renewTimeBeforeTokenExpiresInSeconds: 60,
  },
};
