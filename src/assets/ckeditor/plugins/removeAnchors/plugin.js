CKEDITOR.plugins.add('removeAnchors', {
  init: function (editor) {

    // Funzione di pulizia completa: rimuove tutti i tag <a name="...">...</a>, tenendo il contenuto interno
    function removeAnchorTags(html) {
      return html.replace(/<a\s+name="[^"]*"\s*>(.*?)<\/a>/gi, '$1');
    }

    // Comando manuale
    editor.addCommand('removeAnchors', {
      exec: function (editor) {
        const cleaned = removeAnchorTags(editor.getData());
        editor.setData(cleaned);
      }
    });

    // Pulsante toolbar (opzionale)
    // editor.ui.addButton('RemoveAnchors', {
    //   label: 'Rimuovi Ancore',
    //   command: 'removeAnchors',
    //   toolbar: 'cleanup,10',
    //   icon: 'https://cdn-icons-png.flaticon.com/512/753/753345.png' // Puoi usare la tua
    // });

    // Pulizia automatica all'incolla
    editor.on('paste', function (evt) {
      if (evt.data && evt.data.dataValue) {
        evt.data.dataValue = removeAnchorTags(evt.data.dataValue);
      }
    });
  }
});
