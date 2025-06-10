(function (window) {
  // const projectName = "BURV880FE__";

  window.env = window.env || {};
  window.env.configuration = '${BURV880FE__CONFIGURATION}';
  window.env.api_url = '${BURV880FE__API__API_URL}';
  window.env.hubs_url = '${BURV880FE__HUBS__HUBS_URL}';
  window.env.gestione_atti_autosave_interval = '${BURV880FE__HUBS__GESTIONE_ATTI_AUTOSAVE_INTERVAL}';
  window.env.auth = {
    authority: '${BURV880FE__AUTH__AUTHORITY}',
    clientId: '${BURV880FE__AUTH__CLIENT_ID}',
    redirectUrl: '${BURV880FE__AUTH__REDIRECT_URL}',
    postLogoutRedirectUri: '${BURV880FE__AUTH__POST_LOGOUT_REDIRECT_URI}',
  };

  window.env.crypto_key = '${BURV880FE__CRYPTO_KEY}';
})(this);
