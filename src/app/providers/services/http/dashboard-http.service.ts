import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { DashboardData } from '@models/types/dashboard-data.type';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DashboardHttpService {
  readonly #http: HttpClient = inject(HttpClient);

  data(mode: number): Observable<DashboardData>{
    switch (mode){
      case 1:
        return this.dashboardData();
      case 2:
        return this.gestioneInserzioniData();
      case 3:
        return this.gestioneBollettiniData();
      default:
        return of();
    }
  }

  dashboardData(): Observable<DashboardData>{
    return of({
      inserzioni: {
        NON_VALIDATI: 5,
        VALIDATI: 20
      },
      bollettini: {
        BOZZA: 5,
        DA_CONFERMARE: 3,
        DA_FIRMARE: 2,
        FIRMATI: 45,
        PUBBLICATI: 40
      }
    });
  }
  gestioneInserzioniData(): Observable<DashboardData>{
    return of({
      inserzioni: {
        BOZZA: 5,
        INVIATI: 5,
        RIFIUTATI: 20
      }
    });
  }
  gestioneBollettiniData(): Observable<DashboardData>{
    return of({
      bollettini: {
        BOZZA: 5,
        DA_CONFERMARE: 3,
        DA_FIRMARE: 2,
        FIRMATI: 45,
        PUBBLICATI: 40
      }
    });
  }
}
