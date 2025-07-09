/* eslint-disable no-useless-escape */
import { Injectable } from '@angular/core';

@Injectable()
export class CKEditorUtilsService {
  cleanText(text: string): string {
    let newText = structuredClone(text);
    newText = newText.replaceAll('&nbsp; ', '&nbsp;');
    newText = newText.replaceAll('&nbsp;&nbsp;', '&nbsp;');
    newText = newText.replaceAll(' &nbsp;', '&nbsp;');
    newText = this.cleanLineEndings(newText);

    return newText;
  }

  cleanLineEndings(text: string): string {
    let newText = structuredClone(text);

    //Rimuove tutti gli stili strani di word ecc..
    newText = this.removeWordTags(newText);

    newText = newText.replaceAll('<p>\r\n\t&nbsp;</p>\r\n<p>\r\n\t&nbsp;</p>\r\n', '<p>\r\n\t&nbsp;</p>\r\n');
    newText = newText.replaceAll('<div>\r\n\t&nbsp;</div>\r\n<div>\r\n\t&nbsp;</div>\r\n', '<div>\r\n\t&nbsp;</div>\r\n');
    newText = newText.replaceAll('<p>\r\n&nbsp;</p>\r\n<p>\r\n&nbsp;</p>\r\n', '<p>\r\n&nbsp;</p>\r\n');

    //Elimino anche gli a capi singoli (vuoti)
    //se il testo finisce con un a capo lo elimino
    newText = newText.replaceAll('<p>\r\n\t&nbsp;</p>\r\n', '');
    newText = newText.replaceAll('<p>\r\n&nbsp;</p>\r\n', '');
    newText = newText.replaceAll('<p>\r\n &nbsp;</p>\r\n', '');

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
    newText = newText.replaceAll('(\n\r){2,}', '');
    newText = newText.replaceAll('(\n){2,}', '');

    newText = newText.replaceAll('“', '&ldquo;');
    newText = newText.replaceAll('”', '&rdquo;');
    newText = newText.replaceAll('–', '&mdash;');

    return newText;
  }
}
