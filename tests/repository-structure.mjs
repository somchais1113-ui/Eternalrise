import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const required = [
  'index.html', 'src/app.js', 'src/data.js', 'src/styles.css',
  'src/pages/README.md', 'src/components/README.md', 'src/lib/README.md',
  'content/schema/brand.schema.json', 'content/schema/product-family.schema.json',
  'content/schema/rfq.schema.json', 'assets/approved/README.md',
  'docs/PROJECT_STRUCTURE.md', 'docs/ASSET_INTAKE.md', 'docs/CONTENT_MODEL.md',
  'tools/asset-manifest.json', '.github/workflows/quality.yml'
];
for (const p of required)
  assert(fs.existsSync(path.join(root, p)), `Missing required file: ${p}`);
for (const name of ['brand','product-family','rfq']) {
  const schema = JSON.parse(fs.readFileSync(path.join(root,'content/schema',`${name}.schema.json`),'utf8'));
  assert(schema.type === 'object' && Array.isArray(schema.required), `Invalid schema: ${name}`);
}
const manifest = JSON.parse(fs.readFileSync(path.join(root,'tools/asset-manifest.json'),'utf8'));
assert(manifest.assets?.length === 31, 'Expected 31 captured legacy asset references');
for (const a of manifest.assets) {
  const url = new URL(a.url);
  assert(['image.makewebcdn.com','image.makewebeasy.net'].includes(url.hostname),
    `Unrecognized legacy asset host: ${url.hostname}`);
}
console.log('PASS: Repository scaffolding, JSON schemas and legacy source references');
