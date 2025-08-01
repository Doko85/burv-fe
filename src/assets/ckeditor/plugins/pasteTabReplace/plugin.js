CKEDITOR.plugins.add('pasteTabReplace', {
  init: function(editor) {
    editor.on('paste', function(evt) {
      if (evt.data && evt.data.dataValue) {
        let data = evt.data.dataValue;

        // Sostituisci 3 &nbsp; consecutivi con un &emsp;
        data = data.replace(/(&nbsp;){3}/g, '&emsp;');

        // Rimuovi spazio successivo a &emsp;
        data = data.replace(/&emsp;\s+/g, '&emsp;');
        
        data = data.replace(/(&nbsp;){2} /g, '');

        evt.data.dataValue = data;
      }
    });
  }
});