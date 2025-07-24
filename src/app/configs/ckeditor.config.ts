import { CKEditor4 } from 'ckeditor4-angular';

export const CKEDITOR_CONFIG: CKEditor4.Config = {
  language: 'it',
  versionCheck: false,
  skin: 'moono-lisa',
  toolbar: [
    ['Source', 'Templates', 'Cut', 'Copy', 'Paste', 'PasteText'],
    ['Undo', 'Redo'],
    ['Find', 'Replace', '-', 'SelectAll'],
    ['Bold', 'Italic', 'Underline', 'Strike', 'Superscript', 'Subscript'],
    ['TransformTextToUppercase', 'TransformTextToLowercase', 'TransformTextCapitalize', 'TransformTextSwitcher'],
    ['PageBreak'],
    ['NumberedList', 'BulletedList', '-', 'Outdent', 'Indent'],
    ['Styles', 'Format', 'Font', 'FontSize'],
    ['JustifyLeft', 'JustifyCenter', 'JustifyRight', 'JustifyBlock', '-', 'BidiLtr'],
    ['Table', '-', 'SpecialChar', '-', 'Maximize', '-', 'NewPage', '-', 'RemoveFormat'],
  ],
  extraPlugins: 'texttransform',
  removePlugins: 'elementspath,exportpdf',
  fontSize_sizes: '8/8pt;9/9pt;10/10pt;11/11pt;12/12pt;14/14pt;16/16pt;18/18pt;20/20pt;22/22pt;24/24pt;26/26pt;28/28pt;36/36pt;',
  fontSize_defaultLabel: '10',
  font_defaultLabel: 'Times New Roman',
  pasteFromWordRemoveFontStyles: true,
  pasteFromWordRemoveStyles: true,
  contentsCss: [`${window.location.origin}/assets/ckeditor/css/overrides.css`],
  allowedContent: true,
  autoParagraph: false,
} as const;
