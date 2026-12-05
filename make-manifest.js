// 由 pack 文件生成 manifest.json：node make-manifest.js
const fs = require('fs');
const path = require('path');
const dir = __dirname;
const packs = fs.readdirSync(dir).filter(f => /^pack-.*\.json$/.test(f)).sort();
const latest = packs[packs.length - 1];
const content = JSON.parse(fs.readFileSync(path.join(dir, latest), 'utf8'));
const manifest = {
  version: '2.0.1',
  updated: new Date().toISOString().slice(0, 10),
  pack: latest,
  notes: content.notes || '',
  content
};
fs.writeFileSync(path.join(dir, 'manifest.json'), JSON.stringify(manifest, null, 2), 'utf8');
console.log('manifest <- ' + latest + ' | glossary ' + (content.glossary || []).length + ' | videos ' + (content.videos || []).length);