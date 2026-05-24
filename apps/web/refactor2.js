const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, 'src');

function processDirectory(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      processDirectory(fullPath);
    } else if (fullPath.endsWith('.ts') || fullPath.endsWith('.tsx')) {
      let content = fs.readFileSync(fullPath, 'utf8');
      let changed = false;
      
      const replacements = [
        { old: '@tetuku/types', new: '@/core/entities' },
        { old: '@tetuku/utils', new: '@/core/use-cases/utils' },
        { old: '@/store/auth.store', new: '@/interface/hooks/use-auth' },
        { old: 'useAuthStore', new: 'useAuth' },
        { old: '@/store/ui.store', new: '@/interface/hooks/use-ui' },
        { old: 'useUIStore', new: 'useUI' }
      ];

      replacements.forEach(({ old, new: newStr }) => {
        if (content.includes(old)) {
          content = content.split(old).join(newStr);
          changed = true;
        }
      });

      if (changed) {
        fs.writeFileSync(fullPath, content, 'utf8');
      }
    }
  }
}

processDirectory(srcDir);
console.log('Fixed imports in src');
