import { Component, computed, Directive, inject, input, output, TemplateRef, viewChild } from '@angular/core';
import { TableColumn } from './models/table-column.type';
import { TableViewService } from './providers/table-view.service';

// interface TableRowTemplateContext<TItem extends object> {
//   $implicit: TItem;
// }
// @Directive({
//   selector: 'ng-template[appTableHeadings]'
// })
// export class TableHeadingsTemplateDirective<TItem extends object> {
//   data = input.required<TItem[]>({ alias: 'appTableHeadings' });
// }

// @Directive({
//   selector: 'ng-template[appTableRows]'
// })
// export class TableRowsTemplateDirective<TItem extends object> {
//   data = input.required<TItem[]>({ alias: 'appTableRows' });

//   static ngTemplateContextGuard<TContextItem extends object>(
//     dir: TableRowsTemplateDirective<TContextItem>,
//     ctx: unknown
//   ): ctx is TableRowTemplateContext<TContextItem> {
//     return true;
//   }
// }

@Component({
  selector: 'app-griglia-atti',
  templateUrl: './griglia-atti.component.html',
  styleUrl: './griglia-atti.component.scss',
  providers: [TableViewService]
})
// <TItem extends object> 
export class GrigliaAttiComponent {
  columns = input.required<TableColumn[]>();
  data = input.required<any[]>();
  clicked = output<any>();
  dblClicked = output<any>();

  headers = viewChild('appTableHeadings',  { read: TemplateRef });
  headings = computed(() => this.#viewService.getHeadings(this.columns()));

  readonly #viewService = inject(TableViewService);

  handleRowClicked(row: any): void {

  }
  // @Input() tableData: AttoResponse[] = [];
  // @Output() click: EventEmitter<GrigliaAttiData> = new  EventEmitter<GrigliaAttiData>();

  // action(actionType: GrigliaAttiDataAction, item: AttoResponse){
  //   this.click.emit({[actionType]: item });
  // }
}
