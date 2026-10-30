import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { validateProduction } from './check-production.mjs';
const source = readFileSync(new URL('../src/environments/environment.prod.ts', import.meta.url), 'utf8');
test('production configuration is approved', () => validateProduction(source));
for (const host of ['crmapitest.researchmantra.in', 'localhost:44380', 'crmapi.researchmantra.in']) {
  test(`rejects ${host}`, () => assert.throws(() => validateProduction(source.replaceAll('crm.researchmantra.in', host))));
}
test('rejects test media', () => assert.throws(() => validateProduction(source.replace('/mobileapp/', '/mobileapptest/'))));
test('rejects missing setting', () => assert.throws(() => validateProduction(source.replace('apiurl:', 'missing:'))));

test('rejects concatenated URL suffix', () => assert.throws(() => validateProduction(source.replace("/api/',", "/api/' + 'test',"))));
test('rejects object spread override', () => assert.throws(() => validateProduction(source.replace('production: true,', "production: true, ...{ apiurl: 'https://crmapitest.researchmantra.in/api/' },"))));
test('rejects disabled production flag', () => assert.throws(() => validateProduction(source.replace('production: true', 'production: false'))));
