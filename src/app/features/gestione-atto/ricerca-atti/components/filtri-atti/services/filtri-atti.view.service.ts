import { Injectable } from "@angular/core";
import { FormControl, FormGroup } from "@angular/forms";

@Injectable()
export class FiltriAttiViewService {
    getEmptyForm(): FormGroup{
        return new FormGroup({
            filter_codiceInterno: new FormControl(),
            filter_tipologia: new FormControl(),
            filter_stato: new FormControl(),
            filter_oggetto: new FormControl(),
            filter_data: new FormControl(),
            filter_struttura: new FormControl(),
            filter_enteInserzionista: new FormControl(),
            filter_numeroAtto: new FormControl()
        });
    }
}