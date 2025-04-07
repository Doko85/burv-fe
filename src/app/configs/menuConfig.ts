import { MenuElement } from "@models/interfaces/menuElement";

export const menuConfig : Array<MenuElement> = [
    {
        id: "DASHBOARD",
        displayName: "Dashboard",
        route: null,
        code: "DASHBOARD",
        tooltip: null,
        type: 1,
        funcCode: "Menu_Dashboard"
    },
    {
        id: "HOME",
        displayName: "Home",
        route: null,
        code: "HOME",
        tooltip: null,
        type: 1,
        funcCode: "Menu_Home"
    },
    {
        id: "INSERZIONI",
        displayName: "Inserzioni",
        route: "",
        code: "INSERZIONI",
        funcCode: "Menu_Inserzioni",
        tooltip: "",
        type: 2,
        childrens: [
            {
                id: "INSERZIONI_ATTO_AGGIUNGI",
                displayName: "Inserimento Atto",
                route: "Inserzioni/Atto/Nuovo",
                code: "INSERZIONI_ATTO_AGGIUNGI",
                funcCode: "Menu_Inserzioni_Atto_Nuovo",
                type: 1,
                tooltip: "Attraverso questa pagina si possono aggiungere nuovi atti."
            },
            {
                id: "INSERZIONI_ATTO_GESTIONE",
                displayName: "Gestione Inserzioni",
                route: "gestione-inserzioni",
                code: "INSERZIONI_ATTO_GESTIONE",
                funcCode: "Menu_Inserzioni_Atto_Gestione",
                type: 1,
                tooltip: "Attraverso questa pagina si possono consultare gli atti."
            }
        ]
    },
    {
        id: "BOLLETTINO",
        displayName: "Bollettino",
        route: "",
        code: "BOLLETTINO",
        funcCode: "Menu_Bollettino",
        tooltip: "",
        type: 2,
        childrens: [
            {
                id: "BOLLETTINO_COMPOSIZIONE",
                displayName: "Creazione e Composizione Bollettino",
                route: "Bollettino/Composizione",
                code: "BOLLETTINO_COMPOSIZIONE",
                funcCode: "Menu_Bollettino_Composizione",
                type: 1,
                tooltip: "Attraverso questa pagina si possono comporre i bollettini."
            },
            {
                id: "BOLLETTINO_GESTIONE",
                displayName: "Gestione Bollettini",
                route: "gestione-bollettini",
                code: "BOLLETTINO_GESTIONE",
                funcCode: "Menu_Bollettino_Gestione",
                type: 1,
                tooltip: "Attraverso questa pagina si possono consultare i bollettini."
            }
        ]
    },
    {
        id: "GESTIONE_COSTI_FATT",
        displayName: "Gestione Costi e Fatturazione",
        route: null,
        code: "GESTIONE_COSTI_FATT",
        tooltip: null,
        type: 1,
        funcCode: "Menu_Gestione_Costi"
    }
]