// The package is `"type": "module"`, so Node reads every `.js` under it as ESM.
// Dropping a CommonJS package.json into dist/cjs scopes that build back to CJS
// without renaming files to `.cjs`.
import { writeFileSync } from 'node:fs';

writeFileSync('dist/cjs/package.json', `${JSON.stringify({ type: 'commonjs' }, null, 2)}\n`);
writeFileSync('dist/esm/package.json', `${JSON.stringify({ type: 'module' }, null, 2)}\n`);
