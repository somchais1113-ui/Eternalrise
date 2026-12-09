import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const code = fs.readFileSync(new URL('../src/data.js', import.meta.url), 'utf8');
const sandbox = {window: {}};
vm.runInNewContext(code, sandbox, {filename: 'src/data.js', timeout: 1000});
const {brands, categories, services, company} = sandbox.window.ERA_DATA;

const unique = values => new Set(values).size === values.length;
assert(Array.isArray(brands) && brands.length >= 25, 'Expected source brand listing');
assert(Array.isArray(categories) && categories.length >= 10, 'Expected proposed categories');
assert(Array.isArray(services) && services.length >= 4, 'Expected services');
assert(unique(brands.map(b => b.id)), 'Brand ids must be unique');
assert(unique(brands.map(b => b.path)), 'Brand source paths must be unique');
assert(unique(categories.map(c => c.id)), 'Category ids must be unique');
assert(unique(services.map(s => s.id)), 'Service ids must be unique');

const catIds = new Set(categories.map(c => c.id));
for (const brand of brands) {
  assert(brand.name && brand.path && Array.isArray(brand.categories), 'Brand has required fields');
  for (const category of brand.categories)
    assert(catIds.has(category), `Unknown category "${category}" for ${brand.name}`);
}
assert(company.en && company.th && company.phone, 'Company base content must be present');
console.log('PASS: Catalog identifiers and references are internally consistent');
