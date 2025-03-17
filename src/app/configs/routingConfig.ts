export const routingConfig = {
    public:{
        unauthorized: "Unauthorized",
        login: "Login",
        callback: "Callback"
    },
    dashboard:{
        route: 'Dashboard',
        active: true,
        functionCode:'Menu_Dashboard'
    },
    home:{
        route: 'Home',
        active: true,
        functionCode:'Menu_Home'
    },
    inserzioni:{
        route: 'Inserzioni',
        active: true,
        functionCode:'Menu_Inserzioni',
        childrens: {
            inserimentoAtto: {
                route: 'Inserzioni/Atto/Nuovo',
                active: true,
                functionCode:'Menu_Inserzioni_Atto_Nuovo'
            },
            gestioneInserzione: {
                route: 'Inserzioni/Atto/Gestione',
                active: true,
                functionCode:'Menu_Inserzioni_Atto_Gestione'
            }
        }
    },
    bollettino:{
        route: 'Bollettino',
        active: true,
        functionCode: 'Menu_Bollettino',
        childrens:{
            creazioneBollettino:{
                route: 'Bollettino/Composizione',
                active: true,
                functionCode: 'Menu_Bollettino_Composizione'
            },
            gestioneBollettino:{
                route: 'Bollettino/Gestione',
                active: true,
                functionCode: 'Menu_Bollettino_Gestione'
            }
        }
    },
    costifatturazione:{
        route: 'CostiFatturazione',
        active: true,
        functionCode:''
    }
}