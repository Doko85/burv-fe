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

        const container = document.createElement('div');
        container.innerHTML = data;

        // Funzione helper: rimuove eventuali proprietà esistenti e imposta i margini a 0
        const setZeroBlockMargins = (el) => {
          const curr = el.getAttribute('style') || '';
          // rimuovi eventuali margin-block-* già presenti per evitare duplicati
          let next = curr
            .replace(/(?:^|;)\s*margin-block-start\s*:[^;]*;?/gi, '')
            .replace(/(?:^|;)\s*margin-block-end\s*:[^;]*;?/gi, '')
            .trim();
          // assicurati che finisca con ';' se non è vuoto
          if (next && !/;\s*$/.test(next)) next += '; ';
          // aggiungi le proprietà desiderate
          // next += 'margin-block-start: 0;';
          next += 'margin-block-start: 0; margin-block-end: 0;';
          el.setAttribute('style', next);
        };

        container.querySelectorAll('table').forEach(table => {
          table.removeAttribute('border');
          table.style.borderCollapse = 'collapse';
          table.style.border = '1px solid black';
        });

        container.querySelectorAll('h1').forEach(h1 => {
          const span = document.createElement('span');
          span.style.fontFamily = 'Times New Roman';
          span.style.fontWeight = 'bold';
          span.style.fontSize = '10pt';

          span.innerHTML = h1.innerHTML;

          h1.parentNode.replaceChild(span, h1);
        });

        container.querySelectorAll('td, th').forEach(cell => {
          cell.style.border = '1px solid black'; 
          cell.style.padding = '2px';
        });

        // Applica a tutti i li e ol
        container.querySelectorAll('li, ol').forEach(setZeroBlockMargins);

        // Reimposta l'HTML trasformato
        evt.data.dataValue = container.innerHTML;

        // evt.data.dataValue = data;
      }
    });
  }
});