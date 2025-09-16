import { AfterViewInit, Component, inject, input, signal, ViewEncapsulation } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';

import { CKEditor4, CKEditorModule } from 'ckeditor4-angular';

import { CKEditor4WrapperViewService } from './services/ckeditor4-wrapper-view.service';
import { WordCountConfig } from './types/wordcount-config.type';

@Component({
  selector: 'app-ckeditor4-wrapper',
  imports: [CKEditorModule, ReactiveFormsModule],
  templateUrl: './ckeditor4-wrapper.component.html',
  styleUrl: './ckeditor4-wrapper.component.scss',
  providers: [CKEditor4WrapperViewService],
  encapsulation: ViewEncapsulation.None,
})
export class Ckeditor4WrapperComponent implements AfterViewInit {
  form = input.required<FormGroup>();
  wordcountConfig = input<Partial<WordCountConfig> | undefined>();
  fieldName = input.required<string>();
  data = input<string>('');
  config = input<CKEditor4.Config>();

  viewConfig = signal<CKEditor4.Config | undefined>(undefined);
  readonly #viewService = inject(CKEditor4WrapperViewService);

  ngAfterViewInit(): void {
    if (this.config()) {
      this.viewConfig.set(this.config()!);
    } else {
      this.viewConfig.set(this.#viewService.getConfig());
    }

    if (this.wordcountConfig()) {
      this.viewConfig()!['extraPlugins'] = [this.viewConfig()!['extraPlugins']!, 'wordcount', 'notification'].join(',');
      this.viewConfig()!['wordcount'] = this.wordcountConfig();
    }
  }

  onNamespaceLoaded(): void {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const CKEDITOR = (window as any).CKEDITOR;
    CKEDITOR.plugins.addExternal('texttransform', `${window.location.origin}/assets/ckeditor/plugins/texttransform/plugin.js`);
    CKEDITOR.plugins.addExternal('autocorrect', `${window.location.origin}/assets/ckeditor/plugins/autocorrect/plugin.js`);
    CKEDITOR.plugins.addExternal('menubutton', `${window.location.origin}/assets/ckeditor/plugins/menubutton/plugin.js`);
    CKEDITOR.plugins.addExternal('liststyle', `${window.location.origin}/assets/ckeditor/plugins/liststyle/plugin.js`);
    CKEDITOR.plugins.addExternal('tableresize', `${window.location.origin}/assets/ckeditor/plugins/tableresize/plugin.js`);
    CKEDITOR.plugins.addExternal('wordcount', `${window.location.origin}/assets/ckeditor/plugins/wordcount/plugin.js`);
    CKEDITOR.plugins.addExternal('notification', `${window.location.origin}/assets/ckeditor/plugins/notification/plugin.js`);

    CKEDITOR.plugins.addExternal('tabSpaces', `${window.location.origin}/assets/ckeditor/plugins/tabSpaces/plugin.js`);
    CKEDITOR.plugins.addExternal('pasteTabReplace', `${window.location.origin}/assets/ckeditor/plugins/pasteTabReplace/plugin.js`);
    CKEDITOR.plugins.addExternal('removeAnchors', `${window.location.origin}/assets/ckeditor/plugins/removeAnchors/plugin.js`);
    CKEDITOR.plugins.addExternal('customCss', `${window.location.origin}/assets/ckeditor/plugins/customCss/plugin.js`);
    CKEDITOR.plugins.addExternal('afterCommandExec', `${window.location.origin}/assets/ckeditor/plugins/afterCommandExec/plugin.js`);
  }
}
