import { build } from 'vite';
import react from '@vitejs/plugin-react';
import { writeFile } from 'node:fs/promises';

// A single, offline, double-clickable HTML file. No server or CDN is required.
const result = await build({
  configFile: false, base: './', plugins: [react()],
  build: { write: false, modulePreload: false, cssCodeSplit: false,
    rolldownOptions: { output: { codeSplitting: false } } },
});
const files = result.output;
const script = files.find(x => x.type === 'chunk' && x.isEntry).code;
const css = files.find(x => x.fileName.endsWith('.css')).source;
const html = files.find(x => x.fileName === 'index.html').source
  .replace(/<script [^>]*src="[^"]+"[^>]*><\/script>/g, '')
  .replace(/<link rel="stylesheet"[^>]*>/, () => '<style>'+css+'</style>')
  .replace('</body>', () => '<script type="module">'+script.replace(/<\/script/gi, '<\\/script')+'</script></body>');
await writeFile('Horizonte.html', html);
