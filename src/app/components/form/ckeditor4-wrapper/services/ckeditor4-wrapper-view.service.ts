import { CKEDITOR_CONFIG } from '@configs/ckeditor.config';

import { Injectable } from '@angular/core';

import { CKEditor4 } from 'ckeditor4-angular';

@Injectable()
export class CKEditor4WrapperViewService {
  getConfig(): CKEditor4.Config {
    return {
      ...CKEDITOR_CONFIG,
    };
  }
}
