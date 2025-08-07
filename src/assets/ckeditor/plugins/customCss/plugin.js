CKEDITOR.plugins.add('customCss', {
  init: function(editor) {
    editor.on('paste', function(evt) {
      if (evt.data && evt.data.dataValue) {
        let data = evt.data.dataValue;

        // Cerca i tag <p> con attributo style
        data = data.replace(/<p([^>]*?)style="([^"]*?)"([^>]*?)>/gi, function(match, before, styleContent, after) {
          // Spezza gli stili per riga
          const updatedStyle = styleContent
            .split(';')
            .map(rule => {
              let [property, value] = rule.split(':');
              if (!property || !value) return rule; // lascia stare se non valido

              property = property.trim().toLowerCase();
              value = value.trim();

              // Solo margin-bottom → aggiungi !important se non già presente
              if (property === 'margin-bottom' && !/!important$/i.test(value)) {
                value += ' !important';
              }
              if (property === 'margin-left' && !/!important$/i.test(value)) {
                value += ' !important';
              }

              return `${property}: ${value}`;
            })
            .join('; ');

          return `<p${before}style="${updatedStyle}"${after}>`;
        });

        evt.data.dataValue = data;
      }
    });
  }
});
