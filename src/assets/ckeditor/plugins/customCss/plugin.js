CKEDITOR.plugins.add('customCss', {
  init: function(editor) {
    editor.on('paste', function(evt) {
      if (evt.data && evt.data.dataValue) {
        let data = evt.data.dataValue;

        // Converti <h1>-<h6> in <p style="..."><strong>...</strong></p>
        data = data.replace(/<h[1-6]([^>]*)style="([^"]*?)"([^>]*)>([\s\S]*?)<\/h[1-6]>/gi, function(match, before, styleContent, after, innerHtml) {
          const hasTextAlignCenter = /text-align\s*:\s*center/i.test(styleContent);
          const styleAttr = hasTextAlignCenter ? ' style="text-align: center"' : '';
          return `<p${styleAttr}><strong>${innerHtml}</strong></p>`;
        });

        // Aggiungi !important a margin-bottom e margin-left nei <p>
        data = data.replace(/<p([^>]*?)style="([^"]*?)"([^>]*?)>/gi, function(match, before, styleContent, after) {
          const updatedStyle = styleContent
            .split(';')
            .map(rule => {
              let [property, value] = rule.split(':');
              if (!property || !value) return rule;

              property = property.trim().toLowerCase();
              value = value.trim();

              if ((property === 'margin-top' || property === 'margin-bottom' || property === 'margin-left') && !/!important$/i.test(value)) {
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
