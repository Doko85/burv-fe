// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
const ENV_VARS = { ...window['env'] };

export const environment = {
  production: ENV_VARS.configuration,
  crypto_key: ENV_VARS.crypto_key,
  auth: {
    fake: false,
    enabled: true,
    encriptedUser: false,
    ...ENV_VARS.auth,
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
    api_url: ENV_VARS.api_url,
  },
  hubs: {
    hubs_url: ENV_VARS.hubs_url as string,
    gestione_atti_autosave_interval: ENV_VARS.gestione_atti_autosave_interval as number,
  },
};
