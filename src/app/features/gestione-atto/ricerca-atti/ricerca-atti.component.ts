import { AfterViewInit, Component, inject } from '@angular/core';
import { Paginator } from '@components/core/paginator/models/paginator.view';
import { PaginatorComponent } from '@components/core/paginator/paginator.component';
import { AttoResponse } from '@features/gestione-atto/ricerca-atti/models/atto-response';
import { RicercaAttiViewService } from '@features/gestione-atto/ricerca-atti/services/ricerca-atti.view.service';
import { GrigliaAttiComponent } from '@features/gestione-atto/ricerca-atti/components/griglia-atti/griglia-atti.component';
import { GrigliaAttiData } from '@features/gestione-atto/ricerca-atti/models/gliglia-atti-data.type';
import { FiltriAttiComponent } from './components/filtri-atti/filtri-atti.component';
import { TableColumn } from './components/griglia-atti/models/table-column.type';

@Component({
  selector: 'app-ricerca-atti',
  imports: [PaginatorComponent, GrigliaAttiComponent, FiltriAttiComponent],
  templateUrl: './ricerca-atti.component.html',
  styleUrl: './ricerca-atti.component.scss',
  providers: [RicercaAttiViewService]
})
export default class RicercaAttiComponent implements AfterViewInit {
  readonly #viewService = inject(RicercaAttiViewService);
  paginator: Paginator = new Paginator();
  tableData: AttoResponse[] = [];
  
  columns: TableColumn[] = [
    
  ];

  ngAfterViewInit(): void {
    const resultTable = this.#viewService.getTableData('');
    if(resultTable){
      this.tableData = resultTable.data;
      this.paginator.totalItems = resultTable.totalItems;
    }
  }

  onPageChanged() {
    console.log(this.paginator.currentPage);
  }

  action(action: GrigliaAttiData){
    console.log(action);
  }


}
