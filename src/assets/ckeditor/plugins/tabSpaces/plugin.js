CKEDITOR.plugins.add('tabSpaces', {
  init: function(editor) {
    // Intercetta il tasto TAB e inserisce &emsp;
    editor.on('key', function(evt) {
      if (evt.data.keyCode === 9) { // Tab key
        evt.cancel(); // Blocca comportamento predefinito
        editor.insertHtml('&emsp;');
      }
    });

    // Aggiunge un comando editoriale
    editor.addCommand('insertTabSpace', {
      exec: function(editor) {
        editor.insertHtml('&emsp;');
      }
    });

    // Aggiunge il pulsante alla toolbar
    editor.ui.addButton('TabSpace', {
      label: 'Inserisci Tab',
      command: 'insertTabSpace', 
      toolbar: 'insert,10',
      icon: '/assets/ckeditor/plugins/tabSpaces/arrowRight.png' // usa un'icona tua se preferisci
    });
  }
});
