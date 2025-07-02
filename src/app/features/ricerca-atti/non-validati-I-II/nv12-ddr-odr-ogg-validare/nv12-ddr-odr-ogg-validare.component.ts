import { TableComponent } from '@components/layout/table/table.component';
import { selectStrutture } from '@features/gestione-atto/store';
import { GestioneAttoActions } from '@features/gestione-atto/store/gestione-atto.actions';
import { AttoSearchType } from '@features/ricerca-atti/models/atto-search-type.enum';
import { CercaAttoRequest } from '@features/ricerca-atti/models/cerca-atto-request.type';
import { BaseRicercaComponent } from '@features/ricerca-atti/shared/base-ricerca/base-ricerca.component';
import { ListItem } from '@models/types/list-item.type';
import { HasFunctionalityDirective } from '@providers/directives/has-functionality.directive';
import { selectCercaAtto } from '@store/selectors/atto.selector';

import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, inject, OnInit, TemplateRef, viewChild } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';

import { DialogService } from 'primeng/dynamicdialog';
import { Observable } from 'rxjs';

import { Nv12DdrOdrOggValidareViewService } from './services/nv12-ddr-odr-ogg-validare.view.service';

@Component({
  selector: 'app-nv12-ddr-odr-ogg-validare',
  imports: [TableComponent, ReactiveFormsModule, CommonModule, HasFunctionalityDirective],
  templateUrl: './nv12-ddr-odr-ogg-validare.component.html',
  styleUrl: './nv12-ddr-odr-ogg-validare.component.scss',
  providers: [Nv12DdrOdrOggValidareViewService, DialogService],
})
export default class Nv12DdrOdrOggValidareComponent extends BaseRicercaComponent implements OnInit, AfterViewInit {
  readonly #viewService = inject(Nv12DdrOdrOggValidareViewService);

  dataAttoTpl = viewChild('dataAttoTpl', { read: TemplateRef });
  bollettinoDelPersonaleTpl = viewChild('bollettinoDelPersonaleTpl', { read: TemplateRef });

  form!: FormGroup;
  strutture$: Observable<ListItem[]>;

  constructor(dialogService: DialogService) {
    super(dialogService);

    this.form = this.#viewService.getEmptyForm();
    this.strutture$ = this.store.select(selectStrutture);
    this.attoSearchType = AttoSearchType.NONVALIDATI_I_II_DDR_ODR_OGGETTO_DA_VALIDARE;
  }

  ngOnInit(): void {
    this.store.dispatch(GestioneAttoActions.getStrutture({}));
  }

  ngAfterViewInit(): void {
    this.columns = this.#viewService.getColumns(this.dataAttoTpl()!, this.bollettinoDelPersonaleTpl()!);
    this.cercaAtto$ = this.store.select(selectCercaAtto);
    this.search();
  }

  override setRequest(): CercaAttoRequest {
    const { numAtto, dataAtto, idStruttura: strutturaCode } = this.form.getRawValue();

    this.attoRequest = {
      attoSearchType: this.attoSearchType,
      numAtto,
      dataAtto,
      strutturaCode,
      ...this.pagingFilter,
    };

    return this.getRequest();
  }

  reset() {
    this.form = this.#viewService.getEmptyForm();
    this.search();
  }
}
