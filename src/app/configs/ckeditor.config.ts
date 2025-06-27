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
    ['JustifyLeft', 'JustifyCenter', 'JustifyRight', 'JustifyBlock', '-', 'BidiLtr', 'BidiRtl'],
    ['Table', '-', 'SpecialChar', '-', 'Maximize', '-', 'NewPage', '-', 'RemoveFormat'],
  ],
  extraPlugins: 'texttransform',
  removePlugins: 'elementspath,exportpdf',
  fontSize_defaultLabel: '10',
  font_defaultLabel: 'Times New Roman/Times New Roman',
} as const;
