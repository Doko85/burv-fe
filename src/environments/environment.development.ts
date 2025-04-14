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
  },
  app: {
    title: 'Regione del Veneto',
    subtitle: 'Bollettino Ufficiale Regione Veneto',
    imageUrl: 'assets/img/company_logo.png',
    imagePdfUrl: 'assets/img/logo.png',
    oldUrl: 'https://bur.collaudo.regione.veneto.it/BurvServices/pubblica/HomeConsultazione.aspx',
    customItems: {
      urls: {
        oldApplication: 'https://bur.collaudo.regione.veneto.it/Burvet/Public/Login',
      },
    },
  },
  api: {
    api_url: 'http://localhost:5069/api/',
  },
  hubs: {
    hubs_url: 'http://localhost:5069/hubs/',
    gestione_atti_autosave_interval: 300_000,
  },
};
