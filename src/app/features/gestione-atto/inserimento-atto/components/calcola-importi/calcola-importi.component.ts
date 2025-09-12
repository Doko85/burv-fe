import { TariffarioAtto } from '@models/types/tariffario-atto.type';
import { TariffarioGenericoAtto } from '@models/types/tariffario-generico-atto.type';
import { Store } from '@ngrx/store';
import { AttoActions } from '@store/actions/atto.actions';
import { selectTariffario } from '@store/selectors/atto.selector';

import { CommonModule } from '@angular/common';
import { Component, inject, input, OnInit, output } from '@angular/core';

import { Observable } from 'rxjs';

@Component({
  selector: 'app-calcola-importi',
  imports: [CommonModule],
  templateUrl: './calcola-importi.component.html',
  styleUrl: './calcola-importi.component.scss',
})
export class CalcolaImportiComponent implements OnInit {
  tariffarioAtto = input<TariffarioAtto | undefined | null>();
  hideTariffario = input<boolean>(false);
  calcolaTariffa = output();
  actState = input<number>();

  readonly store = inject(Store);

  tariffario$: Observable<TariffarioGenericoAtto | undefined>;

  constructor() {
    this.tariffario$ = this.store.select(selectTariffario);
  }

  ngOnInit(): void {
    this.store.dispatch(AttoActions.getTariffario());
  }
}
