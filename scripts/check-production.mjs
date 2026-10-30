import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import ts from 'typescript';

export function validateProduction(text) {
  const source = ts.createSourceFile('environment.prod.ts', text, ts.ScriptTarget.Latest, true);
  const declarations = source.statements.filter(ts.isVariableStatement)
    .flatMap(statement => [...statement.declarationList.declarations])
    .filter(declaration => declaration.name.getText(source) === 'environment');
  if (declarations.length !== 1 || !declarations[0].initializer ||
      !ts.isObjectLiteralExpression(declarations[0].initializer)) {
    throw new Error('Production environment must be a single literal object');
  }
  const values = new Map();
  for (const property of declarations[0].initializer.properties) {
    if (!ts.isPropertyAssignment(property) ||
        !(ts.isIdentifier(property.name) || ts.isStringLiteral(property.name))) {
      throw new Error('Production settings must use literal properties');
    }
    const key = property.name.text;
    const value = property.initializer;
    if (values.has(key)) throw new Error(`Duplicate production setting: ${key}`);
    if (ts.isStringLiteral(value)) values.set(key, value.text);
    else if (value.kind === ts.SyntaxKind.TrueKeyword) values.set(key, true);
    else if (value.kind === ts.SyntaxKind.FalseKeyword) values.set(key, false);
    else throw new Error(`Production setting must be a literal: ${key}`);
  }
  if (values.get('production') !== true) throw new Error('Production flag must be true');
  const expected = {
  "signalRURL": "https://crm.researchmantra.in/notification",
  "apiurl": "https://crm.researchmantra.in/api/",
  "mobilePushNotificationUrl": "https://product.researchmantra.in/api/",
  "mobileBaseUrl": "https://product.researchmantra.in/api/",
  "azureBlobUrl": "https://communitypostdata.blob.core.windows.net/mobileapp/",
  "websiteBlogApiUrl": "https://crm.researchmantra.in/api/",
  "gatewayUrl": "https://gateway.researchmantra.in/gateway/"
};
  for (const [key, value] of Object.entries(expected)) {
    if (values.get(key) !== value) throw new Error(`Unapproved production setting: ${key}`);
  }
  for (const value of values.values()) {
    if (typeof value === 'string' && /^https?:\/\//i.test(value) &&
        !Object.values(expected).includes(value)) throw new Error('Unapproved production URL');
  }
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  validateProduction(readFileSync(new URL('../src/environments/environment.prod.ts', import.meta.url), 'utf8'));
  console.log('Production endpoints validated');
}
