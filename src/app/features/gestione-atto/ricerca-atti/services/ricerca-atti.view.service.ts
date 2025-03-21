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
                codiceInterno: 1051,
                enteInserzionista: "Ente Inserzionista1",
                tipologiaAtto: "Esiti Di Gara",
                oggetto: "Oggetto 1",
                dataAtto: new Date("2024-02-01")
              },
              {
                codiceInterno: 1052,
                enteInserzionista: "Ente Inserzionista2",
                tipologiaAtto: "Avvisi",
                oggetto: "Oggetto 2",
                dataAtto: new Date("2024-02-02")
              },
              {
                codiceInterno: 1054,
                enteInserzionista: "Ente Inserzionista3",
                tipologiaAtto: "Concorsi",
                oggetto: "Oggetto 4",
                dataAtto: new Date("2024-02-04")
              },
              {
                codiceInterno: 1055,
                enteInserzionista: "Ente Inserzionista4",
                tipologiaAtto: "Atti di Enti Vari",
                oggetto: "Oggetto 5",
                dataAtto: new Date("2024-02-05")
              },
              
              {
                codiceInterno: 1056,
                enteInserzionista: "Ente Inserzionista5",
                tipologiaAtto: "Appalti",
                oggetto: "Oggetto 6",
                dataAtto: new Date("2024-02-06")
              }
            ]
        };
    }
}