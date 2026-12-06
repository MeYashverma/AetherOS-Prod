import { copyFileSync, mkdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
mkdirSync('assets/vendor', { recursive: true });
const files = {
  'gsap/dist/gsap.min.js': 'gsap-3.12.2.min.js',
  'gsap/dist/Draggable.min.js': 'Draggable-3.12.2.min.js',
  'three/build/three.min.js': 'three-0.128.0.min.js',
  'three/examples/js/loaders/GLTFLoader.js': 'GLTFLoader-0.128.0.js',
  'lucide/dist/umd/lucide.min.js': 'lucide-0.468.0.min.js',
  'three/LICENSE': 'LICENSE-three.txt',
  'lucide/LICENSE': 'LICENSE-lucide.txt',
};
for (const [source, target] of Object.entries(files)) copyFileSync(`node_modules/${source}`, `assets/vendor/${target}`);
execFileSync(process.execPath, ['node_modules/tailwindcss/lib/cli.js', '-i', 'styles/utilities.input.css', '-o', 'styles/utilities.css', '--minify'], { stdio: 'inherit' });
