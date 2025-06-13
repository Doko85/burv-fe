import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'sliceList',
  pure: true,
  standalone: true,
})
export class SliceListPipe implements PipeTransform {
  transform<T>(array: T[] | null | undefined, shouldLimit = false, limit = 5): T[] {
    // Gestisce casi null/undefined
    if (!array || !Array.isArray(array)) {
      return [];
    }

    // Se shouldLimit è false, restituisce l'array completo
    if (!shouldLimit) {
      return array;
    }

    // Applica il limite
    return array.slice(0, limit);
  }
}
