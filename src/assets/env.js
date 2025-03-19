(function (window) {
  window.env = window.env || {};
  window.env.api_url = "";

  // window.env.openidConfig = JSON.parse(
  //   JSON.stringify({
  //     //   //keycloack reply
  //     authority: "http://18.195.75.139:8380/realms/LIZARD",
  //     clientId: "lizard-client",

  //     //LOCALE
  //     // authority: 'http://10.21.94.151:8888/realms/LIZARD',
  //     //clientId: 'lizard-client',
  //     //collaudo regione
  //     // authority: 'https://vamis.collaudo.regione.veneto.it/oauth2/token',
  //     // clientId: '5mpGsCOcaToMDwZcSPJOWl6HuuQa',

  //     //
  //     //
  //     //   redirectUrl: 'http://localhost:4200/auth/callback',
  //     //   postLogoutRedirectUri: 'http://localhost:4200/',
  //     //   scope: 'openid profile',
  //     //   responseType: 'code',
  //     //   // silentRenew: true,
  //     //   // useRefreshToken: true,
  //     //   // renewTimeBeforeTokenExpiresInSeconds: 30
  //   })
  // );

  //window.env.app_public='true'

  // window.env.openidConfig=JSON.parse(''||'{}');

  console.log("Env Dev Mode", window.env);
})(this);
