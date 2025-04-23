import { DatePipe } from '@angular/common';
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'customDate',
})
export class CustomDatePipe implements PipeTransform {
  constructor(private datePipe: DatePipe) {}

  transform(value?: Date, format = 'dd/MM/yyyy'): string | null {
    if (value) return this.datePipe.transform(value, format);
    return '';
  }
}
