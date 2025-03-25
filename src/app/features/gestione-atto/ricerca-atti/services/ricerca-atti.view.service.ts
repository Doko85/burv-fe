import { Injectable } from "@angular/core";
import { AttoResponse } from "@features/gestione-atto/ricerca-atti/models/atto-response";
import { GridData } from "@models/types/gridData";

@Injectable()
export class RicercaAttiViewService {
    getTableData(filter: any): GridData<AttoResponse>{
        return {
            totalItems: 230,
            data: [
              {
                codiceInterno: 1001,
                struttura: "Dipartimento Finanze",
                enteInserzionista: "Regione Veneto",
                tipologia: "Delibera",
                oggetto: "Approvazione bilancio previsionale 2025",
                dataAtto: new Date("2025-01-15"),
                numeroAtto: "1",
                stato: "Pubblicato",
              },
              {
                codiceInterno: 1002,
                struttura: "Settore Ambiente",
                enteInserzionista: "Comune di Padova",
                tipologia: "Ordinanza",
                oggetto: "Limitazione traffico veicolare nei mesi invernali",
                dataAtto: new Date("2025-02-10"),
                numeroAtto: "12",
                stato: "Bozza",
              },
              {
                codiceInterno: 1003,
                struttura: "Servizi Sociali",
                enteInserzionista: "Comune di Verona",
                tipologia: "Determina",
                oggetto: "Contributi alle famiglie numerose",
                dataAtto: new Date("2025-03-05"),
                numeroAtto: "205",
                stato: "Approvato",
              },
              {
                codiceInterno: 1004,
                struttura: "Ufficio Tecnico",
                enteInserzionista: "Provincia di Vicenza",
                tipologia: "Delibera",
                oggetto: "Interventi di manutenzione stradale",
                dataAtto: new Date("2025-03-20"),
                numeroAtto: "78",
                stato: "Pubblicato",
              },
              {
                codiceInterno: 1005,
                struttura: "Area Cultura",
                enteInserzionista: "Regione Veneto",
                tipologia: "Ordinanza",
                oggetto: "Programmazione eventi culturali estivi",
                dataAtto: new Date("2025-04-02"),
                numeroAtto: "44",
                stato: "Revocato",
              },
              {
                codiceInterno: 1006,
                struttura: "Direzione Sanità",
                enteInserzionista: "ASL Venezia",
                tipologia: "Determina",
                oggetto: "Acquisto dispositivi di protezione individuale",
                dataAtto: new Date("2025-01-25"),
                numeroAtto: "301",
                stato: "Approvato",
              },
              {
                codiceInterno: 1007,
                struttura: "Edilizia Scolastica",
                enteInserzionista: "Comune di Treviso",
                tipologia: "Delibera",
                oggetto: "Ristrutturazione scuola primaria 'Manzoni'",
                dataAtto: new Date("2025-05-10"),
                numeroAtto: "91",
                stato: "Pubblicato",
              },
              {
                codiceInterno: 1008,
                struttura: "Polizia Locale",
                enteInserzionista: "Unione Comuni Dolomiti",
                tipologia: "Ordinanza",
                oggetto: "Chiusura strade per evento sportivo",
                dataAtto: new Date("2025-06-12"),
                numeroAtto: "150",
                stato: "Bozza",
              },
              {
                codiceInterno: 1009,
                struttura: "Risorse Umane",
                enteInserzionista: "Comune di Belluno",
                tipologia: "Determina",
                oggetto: "Assunzione personale a tempo determinato",
                dataAtto: new Date("2025-02-18"),
                numeroAtto: "32",
                stato: "Approvato",
              },
              {
                codiceInterno: 1010,
                struttura: "Servizi Informatici",
                enteInserzionista: "Provincia di Rovigo",
                tipologia: "Delibera",
                oggetto: "Aggiornamento sistemi informatici provinciali",
                dataAtto: new Date("2025-03-30"),
                numeroAtto: "67",
                stato: "Pubblicato",
              }
            ]
        };
    }
}