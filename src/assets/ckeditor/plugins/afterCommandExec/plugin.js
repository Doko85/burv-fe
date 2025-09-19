CKEDITOR.plugins.add('afterCommandExec', {
  init: function (editor) {
    // editor.on('key', function (evt) {
    //   if (evt.data.keyCode === 13) {
    //     setTimeout(cleanCurrentList, 0);
    //   }
    // });
    editor.on('afterCommandExec', function (evt) {
      // var name = e.data.name;
      // if (name === 'bulletedlist' || name === 'numberedlist' || name === 'indent' || name === 'outdent' || name === 'removeformat') {
      //   // lascia finire il comando, poi ripulisci
      //   setTimeout(cleanCurrentListPreservingCaret, 0);
      // }
      if (evt.data.name === 'indent' || evt.data.name === 'outdent') {
        editor.document
          .find('p')
          .toArray()
          .forEach(function (p) {
            var style = p.getAttribute('style');
            if (style && (style.includes('margin-left') || style.includes('text-indent'))) {
              const patched = style.replace(/((?:margin-left|text-indent)\s*:\s*[^;!]+)(?!\s*!important)(?=\s*(?:;|$))/gi, '$1 !important');
              p.setAttribute('style', patched);
            }
            editor.fire('saveSnapshot');
          });
      }
      if (evt.data.name === 'removeFormat') {
        var sel = editor.getSelection();
        if (!sel) return;

        editor.fire('saveSnapshot');

        var ranges = sel.getRanges();
        for (var r = 0; r < ranges.length; r++) {
          var range = ranges[r];

          // 1) pulisci tutti i LI interni alla selezione
          var walker = new CKEDITOR.dom.walker(range);
          walker.evaluator = function (node) {
            return node.type === CKEDITOR.NODE_ELEMENT && node.is('li');
          };
          var node;
          while ((node = walker.next())) {
            node.removeAttribute('style'); // via TUTTO lo style
            node.removeAttribute('class'); // opzionale
          }

          // 2) pulisci i nodi di frontiera: LI di start e end
          var startLi = range.startContainer.getAscendant('li', true);
          if (startLi) startLi.removeAttribute('style');

          var endLi = range.endContainer.getAscendant('li', true);
          if (endLi) endLi.removeAttribute('style');

          // 3) pulisci l’antenato OL/UL (che RemoveFormat non tocca)
          var ancestor = range.getCommonAncestor(true);
          var listAncestor = ancestor.getAscendant(function (el) {
            return el && el.type === CKEDITOR.NODE_ELEMENT && (el.is('ol') || el.is('ul'));
          }, true);
          if (listAncestor) listAncestor.removeAttribute('style');
        }

        editor.fire('saveSnapshot');
      }
      // if (evt.data.name === 'removeFormat') {
      //   var sel = editor.getSelection();
      //   if (!sel) return;

      //   // Per ogni range controlla se stai dentro UL/OL
      //   var ranges = sel.getRanges();
      //   var didBulleted = false,
      //     didNumbered = false;

      //   for (var i = 0; i < ranges.length; i++) {
      //     var start = ranges[i].getCommonAncestor(true);

      //     // Trova ascendente UL/OL
      //     var ul = start.getAscendant('ul', true);
      //     var ol = start.getAscendant('ol', true);

      //     // Esegui il toggle SOLO se sei davvero dentro quell’elenco
      //     if (ul && !didBulleted) {
      //       editor.execCommand('bulletedlist'); // toglie l'elenco puntato
      //       didBulleted = true;
      //     }
      //     if (ol && !didNumbered) {
      //       editor.execCommand('numberedlist'); // toglie l'elenco numerato
      //       didNumbered = true;
      //     }
      //   }
      // }
    });
  },
});
// function stripMargins(el) {
//   if (!el || !el.getAttribute) return;
//   var style = el.getAttribute('style');
//   if (!style) return;

//   // rimuove TUTTE le dichiarazioni margin* (anche con !important)
//   style = style.replace(/\s*margin(?:-(?:bottom|left|right|top))?\s*:\s*[^;!]+(?:\s*!important)?;?/gi, '');
//   style = style.replace(/^\s*;|;\s*$/g, '').trim();

//   if (style) el.setAttribute('style', style);
//   else el.removeAttribute('style');
// }

// function cleanCurrentListPreservingCaret() {
//   var sel = editor.getSelection();
//   if (!sel) return;

//   // Salva posizione caret/selection
//   var bookmarks = sel.createBookmarks2(true);

//   // Trova UL/OL ascendente dal punto attivo
//   var startEl = sel.getStartElement();
//   if (!startEl) return;

//   var list = startEl.getAscendant(function (el) {
//     return el && el.type === CKEDITOR.NODE_ELEMENT && (el.is('ul') || el.is('ol'));
//   }, true);
//   if (!list) return;

//   editor.fire('lockSnapshot'); // evita snapshot in mezzo
//   try {
//     // Pulisci la lista e tutti i LI
//     stripMargins(list);
//     var lis = list.find('li');
//     for (var i = 0; i < lis.count(); i++) stripMargins(lis.getItem(i));
//   } finally {
//     editor.getSelection().selectBookmarks(bookmarks); // ripristina caret
//     editor.fire('unlockSnapshot');
//     editor.fire('saveSnapshot'); // unico snapshot pulito
//   }
// }
