const fs = require('fs');
const v = JSON.parse(fs.readFileSync('version.json', 'utf8'));
fs.mkdirSync('pizarra', { recursive: true });
fs.writeFileSync('pizarra/v.js', 'window.__HHV=' + JSON.stringify(v) + ';\n');
fs.writeFileSync('pizarra/package.json', JSON.stringify({
  name: '@hhbot-equipo17/version',
  version: '1.0.' + (process.env.GITHUB_RUN_NUMBER || '0'),
  description: 'Pizarra con el número de la última versión del bot',
  license: 'MIT'
}, null, 2));
