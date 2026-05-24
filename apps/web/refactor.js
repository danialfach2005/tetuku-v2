const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, 'src');

// Define new architecture folders
const dirs = [
  'core/entities',
  'core/use-cases',
  'infrastructure/supabase',
  'infrastructure/analytics',
  'infrastructure/adapters',
  'interface/api',
  'interface/ui',
  'interface/hooks'
];

dirs.forEach(d => {
  const fullPath = path.join(srcDir, d);
  if (!fs.existsSync(fullPath)) {
    fs.mkdirSync(fullPath, { recursive: true });
  }
});

// Mapping of old paths to new paths
const moveMap = [
  { from: 'types', to: 'core/entities' },
  { from: 'components', to: 'interface/ui/components' },
  { from: 'features', to: 'interface/ui/features' },
  { from: 'hooks', to: 'interface/hooks' },
  { from: 'lib/supabase', to: 'infrastructure/supabase' },
  { from: 'lib/firebase', to: 'infrastructure/analytics' },
  { from: 'lib/utils.ts', to: 'core/use-cases/utils.ts' }, // simple utils
  { from: 'lib/cn.ts', to: 'interface/ui/cn.ts' },
  { from: 'lib/api-client.ts', to: 'infrastructure/adapters/api-client.ts' },
  { from: 'lib/query-client.ts', to: 'infrastructure/query-client.ts' }
];

// Helper to move with overwrite
function moveSync(src, dest) {
  if (!fs.existsSync(src)) return;
  const stat = fs.statSync(src);
  if (stat.isDirectory()) {
    if (!fs.existsSync(dest)) fs.mkdirSync(dest, { recursive: true });
    fs.readdirSync(src).forEach(file => {
      moveSync(path.join(src, file), path.join(dest, file));
    });
    fs.rmdirSync(src);
  } else {
    fs.renameSync(src, dest);
  }
}

// Perform moves
moveMap.forEach(({ from, to }) => {
  const srcPath = path.join(srcDir, from);
  const destPath = path.join(srcDir, to);
  moveSync(srcPath, destPath);
});

// Now we need to update all imports across all .ts and .tsx files
const importMap = [
  { old: '@/types', new: '@/core/entities' },
  { old: '@/components', new: '@/interface/ui/components' },
  { old: '@/features', new: '@/interface/ui/features' },
  { old: '@/hooks', new: '@/interface/hooks' },
  { old: '@/lib/supabase', new: '@/infrastructure/supabase' },
  { old: '@/lib/firebase', new: '@/infrastructure/analytics' },
  { old: '@/lib/api-client', new: '@/infrastructure/adapters/api-client' },
  { old: '@/lib/query-client', new: '@/infrastructure/query-client' },
  { old: '@/lib/utils', new: '@/core/use-cases/utils' },
  { old: '@/lib/cn', new: '@/interface/ui/cn' },
];

function processDirectory(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      processDirectory(fullPath);
    } else if (fullPath.endsWith('.ts') || fullPath.endsWith('.tsx')) {
      let content = fs.readFileSync(fullPath, 'utf8');
      let changed = false;
      importMap.forEach(({ old, new: newPath }) => {
        // Regex to match exact import path, handles both single and double quotes
        const regex = new RegExp(`(['"])${old.replace(/\//g, '\\/')}(['"/])`, 'g');
        if (regex.test(content)) {
          content = content.replace(regex, `$1${newPath}$2`);
          changed = true;
        }
      });
      if (changed) {
        fs.writeFileSync(fullPath, content, 'utf8');
      }
    }
  }
}

// Update imports in src and app directory
processDirectory(srcDir);

console.log('Refactor script completed.');
