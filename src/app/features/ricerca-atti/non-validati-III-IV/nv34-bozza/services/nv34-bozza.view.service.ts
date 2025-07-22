import { TableColumn } from '@components/layout/table/models/table-column.type';
import { Roles } from '@models/roles';
import { UserSessionService } from '@providers/services/user-session.service';

import { inject, Injectable, TemplateRef } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';

import { NV34BozzaForm } from '../types/nv34-bozza-form.type';

@Injectable()
export class Nv34BozzaViewService {
  readonly userSessionService = inject(UserSessionService);

  getColumns(dataAttoTpl: TemplateRef<unknown>): TableColumn[] {
    return [
      { propName: 'idAtto', label: 'codice interno', template: null },
      ...this.handleEnteInserzionistaColumn(),
      { propName: 'dsTipoAtto', label: 'tipologia', template: null },
      { propName: 'dsOggettoTxt', label: 'oggetto', template: null, isClampable: true, bodyClass: 'w-500px' },
      { propName: 'numAtto', label: 'n. atto', template: null },
      { propName: 'dtDataAtto', label: 'data atto', template: dataAttoTpl },
    ];
  }

  handleEnteInserzionistaColumn(): TableColumn[] {
    if (this.userSessionService.selectedRole()?.description === Roles.NEW_AMMINISTRATORE) {
      return [{ propName: 'enteInserzionistaName', label: 'ente inserzionista', template: null }];
    } else {
      return [];
    }
  }

  getEmptyForm(): FormGroup<NV34BozzaForm> {
    const form = new FormGroup<NV34BozzaForm>({
      idAtto: new FormControl<number | null>(null),
      tipologia: new FormControl<number | null>(null),
    });

    const role = this.userSessionService.selectedRole();

    if (role?.code.toLocaleLowerCase() === Roles.NEW_AMMINISTRATORE.toLocaleLowerCase()) {
      form.addControl('idEnteInserzionista', new FormControl<number | null>(null));
    }

    if (role?.code.toLocaleLowerCase() === Roles.NEW_INSERZIONISTA.toLocaleLowerCase()) {
      form.addControl('numAtto', new FormControl<number | null>(null));
      form.addControl('dataAtto', new FormControl<Date | null>(null));
    }

    return form;
  }
}
