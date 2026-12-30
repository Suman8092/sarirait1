// Bundles the homepage 3D product scene. Run: npm run product3d  (only after editing src/product3d/)
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const outfile = path.join(root, 'public/js/product-design.js');

// Textures are embedded so the scene also works when dist/ is opened straight from disk.
await build({ entryPoints: [path.join(root, 'src/product3d/main.js')], outfile, bundle: true, minify: true, format: 'iife', target: 'es2020', loader: { '.webp': 'dataurl' }, legalComments: 'eof' });
console.log(`product-design.js ${Math.round(fs.statSync(outfile).size / 1024)} KB`);
