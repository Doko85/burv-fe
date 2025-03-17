export const environment = {
    app: {
        title: 'Regione del Veneto',
        subtitle: 'Bollettino Ufficiale Regione Veneto',
        imageUrl: './assets/img/company_logo.png',
        imagePdfUrl: './assets/img/logo.png',
        customItems:{
          urls:{
            oldApplication: 'https://bur.collaudo.regione.veneto.it/Burvet/Public/Login',
          }
        },
        auth:{
          fake: false,
          enabled: true,
          encriptedUser: true,
          cryptoKey: 'f3QnSkRxjvzgl6LqbVdYdQ==',
          authority: 'https://vamis.collaudo.regione.veneto.it/oauth2/token',
          clientId: 'kqQKeooYYwjfJrwXoxiD_USnjKUa',
          redirectUrl: 'https://localhost:4200/Callback',
          postLogoutRedirectUri: 'https://localhost:4200/Login'
  
        }
    },
    api: {
        baseUrl: 'https://localhost:7242/api/'
    }
};
