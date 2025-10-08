/* eslint-disable no-useless-escape */
import { Injectable } from '@angular/core';

@Injectable()
export class CKEditorUtilsService {
  cleanText(text: string): string {
    let newText = structuredClone(text);
    // newText = newText.replaceAll('&nbsp; ', '&nbsp;');
    // newText = newText.replaceAll('&nbsp;&nbsp;', '&nbsp;');
    // newText = newText.replaceAll(' &nbsp;', '&nbsp;');
    // newText = this.cleanLineEndings(newText);

    newText = this.removeWordTags(newText);
    newText = this.removeMultipleSpaces(newText);
    newText = this.removeEmptyParagraphs(newText);
    return newText;
  }

  mergeSpecialEmptyParagraphsPreferTxt(newText: string): string {
    const rx = /<p\b[^>]*>\s*(?:&nbsp;|&#160;|\u00A0)\s*<\/p>/gi;
    return newText.replace(rx, '<p>&nbsp;</p>');
  }
  removeEmptyParagraphs(html: string): string {
    if (!html) return '';

    let s = html;

    // normalizza tutte le forme di NBSP per rendere la regex più affidabile
    s = s.replace(/&#160;|&#xA0;|\u00A0/gi, '&nbsp;');

    // 1) elimina QUALSIASI <p> "vuoto"
    //    - consente solo spazi, &nbsp;, <br>, e wrapper inline comuni (span/b/strong/i/em/u/font/o:p)
    const emptyP = /<p\b[^>]*>(?:\s|&nbsp;|<br\s*\/?>|<(?:span|b|strong|i|em|u|font|o:p)\b[^>]*>|<\/(?:span|b|strong|i|em|u|font|o:p)>)*<\/p>/gi;
    s = s.replace(emptyP, '');

    // 2) compatta <br> multipli in uno
    s = s.replace(/(?:\s*<br\s*\/?>\s*){2,}/gi, '<br>');

    // 3) rimuove <br> iniziali e finali (righe vuote ai bordi)
    s = s.replace(/^(?:\s*<br\s*\/?>)+/i, '').replace(/(?:<br\s*\/?>\s*)+$/i, '');

    return s;
  }

  cleanLineEndings(text: string): string {
    let newText = structuredClone(text);

    //Rimuove tutti gli stili strani di word ecc..
    newText = this.removeWordTags(newText);
    newText = this.removeMultipleSpaces(newText);
    newText = this.removeEmptyParagraphs(newText);
    newText = this.mergeSpecialEmptyParagraphsPreferTxt(newText);

    newText = newText.replaceAll('<p>\r\n\t&nbsp;</p>\r\n<p>\r\n\t&nbsp;</p>\r\n', '<p>\r\n\t&nbsp;</p>\r\n');
    newText = newText.replaceAll('<div>\r\n\t&nbsp;</div>\r\n<div>\r\n\t&nbsp;</div>\r\n', '<div>\r\n\t&nbsp;</div>\r\n');
    newText = newText.replaceAll('<p>\r\n&nbsp;</p>\r\n<p>\r\n&nbsp;</p>\r\n', '<p>\r\n&nbsp;</p>\r\n');

    //Elimino anche gli a capi singoli (vuoti)
    //se il testo finisce con un a capo lo elimino
    newText = newText.replaceAll('<p>\r\n\t&nbsp;</p>\r\n', '');
    newText = newText.replaceAll('<p>\r\n&nbsp;</p>\r\n', '');
    newText = newText.replaceAll('<p>\r\n &nbsp;</p>\r\n', '');
    newText = newText.replaceAll('<p>&nbsp;</p>', '');
    return newText;
  }

  removeWordTags(text: string): string {
    let newText = structuredClone(text);
    //Eliminazione tab
    newText = newText.replaceAll('\t', '');

    //Eliminazione spazi doppi ciclicamente
    const cycles = newText.length;
    let i = 0;
    let found = true;
    while (found && i < cycles) {
      //Se non trova IndexOf restituisce -1
      found = newText.indexOf('  ') >= 0;

      //Se found elimino il doppio con singolo
      if (found) newText = newText.replace('  ', ' ');

      i++;
    }

    // elimina commenti e titolo
    newText = newText.replaceAll('<!--(\w|\W)+?-->', '');
    newText = newText.replaceAll('<title>(\w|\W)+?</title>', '');
    // elimina class e stili
    newText = newText.replaceAll('\s?class=\w+', '');
    newText = newText.replaceAll("\s+class='[^']+'", '');
    newText = newText.replaceAll("\s+class=''[^'']+''", '');
    newText = newText.replaceAll("\s+style='[^']+'", '');
    newText = newText.replaceAll("\s+style=''[^'']+''", '');
    //Elimina gli align
    newText = newText.replaceAll("\s+align='[^']+'", '');
    newText = newText.replaceAll("\s+align=''[^'']+''", '');
    // elimina tag non neccessari
    newText = newText.replaceAll('<(meta|link|/?o:|/?style|/?st\d|/?head|/?html|body|/?body|!\[)[^>]*?>', '');
    //aggiunta <font>
    newText = newText.replaceAll('<(meta|link|/?o:|/?style|/?st\d|/?font|/?head|/?html|body|/?body|!\[)[^>]*?>', '');
    // elimina element v:
    newText = newText.replaceAll("\s+v:\w+=''[^'']+''", '');
    // rimuovi le linee extra

    newText = newText.replaceAll('“', '&ldquo;');
    newText = newText.replaceAll('”', '&rdquo;');
    newText = newText.replaceAll('–', '&mdash;');

    return newText;
  }

  removeMultipleSpaces(text: string): string {
    let newText = structuredClone(text);
    newText = newText
      .replaceAll('&nbsp; ', '&nbsp;')
      .replace(/&nbsp;|\u00A0/g, ' ')
      .replace(/[ \t]{2,}/g, ' ')
      .trim();
    newText = newText.replaceAll('(\n\r){2,}', '');
    newText = newText.replaceAll('(\n){2,}', '');
    return newText;
  }
}
