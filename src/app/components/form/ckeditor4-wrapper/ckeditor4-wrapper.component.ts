import { Component, inject, input, OnInit, signal, ViewEncapsulation } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';

import { CKEditor4, CKEditorModule } from 'ckeditor4-angular';

import { CKEditor4WrapperViewService } from './services/ckeditor4-wrapper-view.service';

@Component({
  selector: 'app-ckeditor4-wrapper',
  imports: [CKEditorModule, ReactiveFormsModule],
  templateUrl: './ckeditor4-wrapper.component.html',
  styleUrl: './ckeditor4-wrapper.component.scss',
  providers: [CKEditor4WrapperViewService],
  encapsulation: ViewEncapsulation.None,
})
export class Ckeditor4WrapperComponent implements OnInit {
  form = input.required<FormGroup>();
  fieldName = input.required<string>();
  data = input<string>('');
  config = input<CKEditor4.Config>();

  viewConfig = signal<CKEditor4.Config | undefined>(undefined);
  readonly #viewService = inject(CKEditor4WrapperViewService);

  ngOnInit(): void {
    if (this.config()) {
      this.viewConfig.set(this.config()!);
    } else {
      this.viewConfig.set(this.#viewService.getConfig());
    }
  }

  onNamespaceLoaded(): void {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const CKEDITOR = (window as any).CKEDITOR;
    CKEDITOR.plugins.addExternal('texttransform', `${window.location.origin}/assets/ckeditor/plugins/texttransform/plugin.js`);
  }
}
