import { TableColumn } from '@components/layout/table/models/table-column.type';

import { Injectable, TemplateRef } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';

import { ActionByState } from '../types/bollettino-response.type';
import { BollettinoSearchForm } from '../types/bollettino-search-form.type';

@Injectable()
export class RicercaBollettiniViewService {
  getForm(state: number | null): FormGroup<BollettinoSearchForm> {
    const form = new FormGroup<BollettinoSearchForm>({
      lst_idsTipology: new FormControl<number | null>(null),
      lst_idsSubTipology: new FormControl<number | null>(null),
      datePublish: new FormControl<Date | null>(null),
      numBurv: new FormControl<string | null>(null),
      descrizione: new FormControl<string | null>(null),
    });

    if (!state) {
      form.addControl('lst_idsState', new FormControl<number | null>(null));
    }

    return form;
  }

  getColumns(dateTpl: TemplateRef<unknown>, invioConservazioneTpl: TemplateRef<unknown>, state: number | null): TableColumn[] {
    const columns = [
      { propName: 'numero', label: 'Numero', template: null },
      { propName: 'tipoBollettinoDescr', label: 'Tipologia', template: null },
      { propName: 'dataPubblicazione', label: 'Data di Pubblicazione', template: dateTpl },
      { propName: 'descrizioneBollettino', label: 'Descrizione', template: null },
    ];

    if (!state) {
      columns.push({ propName: 'statoDescr', label: 'stato', template: null });
    }

    /* gestione colonna invio in conservazione per stati 'Firmato' e 'Pubblicato su Internet' */
    // if (state === 11 || state === 16) {
    //   columns.push({ propName: 'isMultivolume', label: 'Esito invio in conservazione', template: invioConservazioneTpl });
    // }

    return columns;
  }

  getActionClass(azione: ActionByState): string {
    let classList = '';
    switch (azione.azioneDescr.toLocaleLowerCase()) {
      case 'dettaglio':
        classList += 'pi pi-pen-to-square';
        break;
      case 'da confermare':
        classList += 'pi pi-spinner';
        break;
      case 'anteprima':
        classList += 'pi pi-file';
        break;
      case 'conferma':
        classList += 'pi pi-check';
        break;
      case 'firma':
        classList += 'pi pi-pencil';
        break;
      case 'pubblica su internet':
        classList += 'pi pi-plus-circle text-primary-emphasis';
        break;
      case 'conservazione':
        /* ok => text-success pi pi-verified */
        /* ko => text-danger pi pi-times-circle */
        // classList += 'pi pi-cloud-upload';
        break;
      case 'consulta storico':
        classList += 'pi pi-book';
        break;
      case 'rivedi':
        classList += 'pi pi-replay';
        break;
      case 'report':
        classList += 'pi pi-file-excel';
        break;
      case 'elimina':
        classList += 'pi pi-trash';
        break;
      case 'upload file':
        classList += 'pi pi-upload';
        break;
      default:
        classList += '';
        break;
    }

    return classList;
  }
}
