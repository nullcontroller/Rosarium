import fs from 'node:fs';
import {visualLabelTokens} from '../src/lib/visual-labels.mjs';
const labels=JSON.parse(fs.readFileSync(0,'utf8'));
process.stdout.write(JSON.stringify(labels.map(visualLabelTokens)));
