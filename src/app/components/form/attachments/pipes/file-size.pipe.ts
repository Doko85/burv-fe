import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'filesize',
})
export class FileSizePipe implements PipeTransform {
  transform(size: number, format: 'B' | 'KB' | 'MB' | 'GB' = 'MB'): string {
    let result: number;
    let unit = format;

    switch (format) {
      case 'B':
        result = size;
        unit = 'B';
        break;

      case 'KB':
        result = size / 1024;
        unit = 'KB';
        break;

      case 'MB':
        result = size / (1024 * 1024);
        unit = 'MB';
        break;

      case 'GB':
        result = size / (1024 * 1024 * 1024);
        unit = 'GB';
        break;

      default:
        result = size / (1024 * 1024);
        unit = 'MB';
        break;
    }

    return `${result.toFixed(2)} ${unit}`;
  }
}
