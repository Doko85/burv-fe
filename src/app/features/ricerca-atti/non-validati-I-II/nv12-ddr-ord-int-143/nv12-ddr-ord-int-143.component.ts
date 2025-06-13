import { TableComponent } from '@components/layout/table/table.component';
import { selectStrutture } from '@features/gestione-atto/store';
import { GestioneAttoActions } from '@features/gestione-atto/store/gestione-atto.actions';
import { AttoSearchType } from '@features/ricerca-atti/models/atto-search-type.enum';
import { CercaAttoRequest } from '@features/ricerca-atti/models/cerca-atto-request.type';
import { BaseRicercaComponent } from '@features/ricerca-atti/shared/base-ricerca/base-ricerca.component';
import { ListItem } from '@models/types/list-item.type';
import { selectCercaAtto } from '@store/selectors/atto.selector';

import { CommonModule, DatePipe } from '@angular/common';
import { AfterViewInit, Component, inject, OnInit, TemplateRef, viewChild } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';

import { DialogService } from 'primeng/dynamicdialog';
import { Observable } from 'rxjs';

import { Nv12DdrOrdInt143ViewService } from './services/nv12-ddr-ord-int-143.view.service';

@Component({
  selector: 'app-nv12-ddr-ord-int-143',
  imports: [TableComponent, ReactiveFormsModule, DatePipe, CommonModule],
  templateUrl: './nv12-ddr-ord-int-143.component.html',
  styleUrl: './nv12-ddr-ord-int-143.component.scss',
  providers: [Nv12DdrOrdInt143ViewService, DialogService],
})
export default class Nv12DdrOrdInt143Component extends BaseRicercaComponent implements OnInit, AfterViewInit {
  readonly #viewService = inject(Nv12DdrOrdInt143ViewService);

  dataAttoTpl = viewChild('dataAttoTpl', { read: TemplateRef });

  form!: FormGroup;
  strutture$: Observable<ListItem[]>;

  constructor(dialogService: DialogService) {
    super(dialogService);

    this.form = this.#viewService.getEmptyForm();
    this.strutture$ = this.store.select(selectStrutture);
    this.attoSearchType = AttoSearchType.NONVALIDATI_I_II_DDR_ODR_143;
  }

  ngOnInit(): void {
    this.store.dispatch(GestioneAttoActions.getStrutture({}));
  }

  ngAfterViewInit(): void {
    this.columns = this.#viewService.getColumns(this.dataAttoTpl()!);
    this.cercaAtto$ = this.store.select(selectCercaAtto);
    this.cerca();
  }

  setRequest(): CercaAttoRequest {
    const { idAtto, idStruttura, tipologia: attoType, oggetto, dataAtto, numAtto } = this.form.getRawValue();
    this.attoRequest = {
      attoSearchType: this.attoSearchType,
      idAtto: idAtto ?? undefined,
      idStruttura: idStruttura ?? undefined,
      attoType: attoType ?? undefined,
      oggetto: oggetto ?? undefined,
      dataAtto: dataAtto ?? undefined,
      numAtto: numAtto ?? undefined,
      ...this.pagingFilter,
    };

    return this.getRequest();
  }

  resetta() {
    this.form = this.#viewService.getEmptyForm();
  }

  validaSelezionati() {
    console.log('validaSelezionati');
  }

  rifiutaSelezionati() {
    console.log('rifiutaSelezionati');
  }
}
