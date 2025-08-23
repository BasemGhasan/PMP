// Debug file to test layout import
import { layout } from './src/theme/sizing.js';
import { layout as layoutFromBarrel } from './src/theme/index.js';

console.log('Direct import layout keys:', Object.keys(layout || {}));
console.log('Barrel import layout keys:', Object.keys(layoutFromBarrel || {}));
console.log('Direct layout.icon.profile:', layout?.icon?.profile);
console.log('Barrel layout.icon.profile:', layoutFromBarrel?.icon?.profile);
