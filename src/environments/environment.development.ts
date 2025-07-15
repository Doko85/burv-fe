// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
const ENV_VARS = { ...window['env'] };

export const environment = {
  production: ENV_VARS.configuration,
  crypto_key: ENV_VARS.crypto_key,
  auth: {
    fake: true,
    enabled: true,
    encriptedUser: true,
    ...ENV_VARS.auth,
    authority: 'https://vamis.collaudo.regione.veneto.it/oauth2/token',
    client_id: 'kqQKeooYYwjfJrwXoxiD_USnjKUa',
  },
  app: {
    title: 'Regione del Veneto',
    subtitle: 'Bollettino Ufficiale Regione Veneto',
    imageUrl: 'assets/img/company_logo.png',
    imagePdfUrl: 'assets/img/logo.png',
    breadcrumbEnabled: 'true',
    oldUrl: 'https://bur.collaudo.regione.veneto.it/BurvServices/pubblica/HomeConsultazione.aspx',
    customItems: {
      urls: {
        oldApplication: 'https://bur.collaudo.regione.veneto.it/Burvet/Public/Login',
      },
    },
  },
  api: {
    api_url: ENV_VARS.api_url ?? 'https://localhost:7242/api/',
  },
  hubs: {
    hubs_url: ENV_VARS.hubs_url ?? 'https://localhost:7242/hubs/',
    gestione_atti_autosave_interval: ENV_VARS.gestione_atti_autosave_interval ?? 300_000,
  },
};
