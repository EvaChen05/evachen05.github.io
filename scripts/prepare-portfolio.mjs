import { rm } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

// Maid Cafe is temporarily hidden. Remove only its generated public assets so
// an earlier local build cannot copy them into the published portfolio.
// The app source and its original standalone build script remain available.
const publicRoot = fileURLToPath(new URL('../frontend/public/', import.meta.url));
const generatedAssets = path.resolve(publicRoot, 'projects', 'maid-cafe');
if (path.relative(publicRoot, generatedAssets) !== path.join('projects', 'maid-cafe')) {
  throw new Error('Unexpected generated asset path');
}
await rm(generatedAssets, { recursive: true, force: true });
console.log('Maid Cafe is hidden; building the portfolio without the private app.');
