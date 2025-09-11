import { HttpResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class DownloadService {
  triggerDownload(response: HttpResponse<Blob>): void {
    const a = document.createElement('a');
    const objectUrl = URL.createObjectURL(response.body as Blob);
    a.href = objectUrl;
    a.download = response.headers.get('content-disposition')?.split(';')[1].split('=')[1] ?? `downloaded_file.${response.body?.type.split('/')[1]}`;
    a.click();
    URL.revokeObjectURL(objectUrl);
  }
}
