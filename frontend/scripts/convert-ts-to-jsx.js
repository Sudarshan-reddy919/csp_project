/*
  Script: convert-ts-to-jsx.js
  Purpose: Convert a Vite React project from TypeScript to JS/JSX.
  - Rename .tsx -> .jsx and .ts -> .js (excluding .d.ts)
  - Remove src/vite-env.d.ts
  - Convert top-level config files vite.config.ts and tailwind.config.ts -> .js
  - Update import paths inside files replacing .ts/.tsx extensions with .js/.jsx
*/

const fs = require('fs');
const path = require('path');

const projectRoot = path.resolve(__dirname, '..');
const srcDir = path.join(projectRoot, 'src');

function walkDirectory(dirPath, onFile) {
  const entries = fs.readdirSync(dirPath, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dirPath, entry.name);
    if (entry.isDirectory()) {
      walkDirectory(fullPath, onFile);
    } else {
      onFile(fullPath);
    }
  }
}

function renameWithNewExt(filePath, newExt) {
  const dir = path.dirname(filePath);
  const base = path.basename(filePath, path.extname(filePath));
  const newPath = path.join(dir, base + newExt);
  if (filePath === newPath) return filePath;
  fs.renameSync(filePath, newPath);
  return newPath;
}

function updateImportsInFile(filePath) {
  const text = fs.readFileSync(filePath, 'utf8');
  // Replace explicit extension imports:
  // "from './x.tsx'" => "from './x.jsx'"
  // "from './x.ts'"  => "from './x.js'"
  // Handles both single and double quotes and dynamic import("...")
  const updated = text
    .replace(/(from\s+['"])((?:\.|..|[^'"])+?)\.tsx(['"])/g, '$1$2.jsx$3')
    .replace(/(from\s+['"])((?:\.|..|[^'"])+?)\.ts(['"])/g, '$1$2.js$3')
    .replace(/(import\s*\(\s*['"])((?:\.|..|[^'"])+?)\.tsx(['"])\s*\)/g, 'import($1$2.jsx$3)')
    .replace(/(import\s*\(\s*['"])((?:\.|..|[^'"])+?)\.ts(['"])\s*\)/g, 'import($1$2.js$3)');

  if (updated !== text) {
    fs.writeFileSync(filePath, updated, 'utf8');
  }
}

function convertSourceTree() {
  const renamedFiles = [];
  const updatedFiles = [];

  // 1) Convert .tsx -> .jsx first
  walkDirectory(srcDir, (file) => {
    if (file.endsWith('.tsx')) {
      const newPath = renameWithNewExt(file, '.jsx');
      renamedFiles.push([file, newPath]);
    }
  });

  // 2) Convert .ts -> .js (excluding .d.ts)
  walkDirectory(srcDir, (file) => {
    if (file.endsWith('.ts') && !file.endsWith('.d.ts')) {
      const newPath = renameWithNewExt(file, '.js');
      renamedFiles.push([file, newPath]);
    }
  });

  // 3) Remove vite-env.d.ts if present
  const viteEnv = path.join(srcDir, 'vite-env.d.ts');
  if (fs.existsSync(viteEnv)) {
    fs.unlinkSync(viteEnv);
  }

  // 4) Update import statements across .js/.jsx files in src
  walkDirectory(srcDir, (file) => {
    if (file.endsWith('.js') || file.endsWith('.jsx')) {
      updateImportsInFile(file);
      updatedFiles.push(file);
    }
  });

  return { renamedFiles, updatedFiles };
}

function convertConfigs() {
  const root = path.resolve(projectRoot, '..');
  // But our projectRoot is already frontend/, so config paths are here
  const viteConfigTs = path.join(projectRoot, 'vite.config.ts');
  const tailwindConfigTs = path.join(projectRoot, 'tailwind.config.ts');

  if (fs.existsSync(viteConfigTs)) {
    const viteConfigJs = viteConfigTs.replace(/\.ts$/, '.js');
    fs.renameSync(viteConfigTs, viteConfigJs);
  }

  if (fs.existsSync(tailwindConfigTs)) {
    const tailwindConfigJs = tailwindConfigTs.replace(/\.ts$/, '.js');
    fs.renameSync(tailwindConfigTs, tailwindConfigJs);
  }
}

function updateImportsInConfigs() {
  // Some configs might reference ts file paths; fix extensions
  const configFiles = ['vite.config.js', 'tailwind.config.js', 'eslint.config.js', 'postcss.config.js'];
  for (const cfg of configFiles) {
    const full = path.join(projectRoot, cfg);
    if (fs.existsSync(full)) {
      updateImportsInFile(full);
    }
  }
}

function main() {
  if (!fs.existsSync(srcDir)) {
    console.error('No src directory found at', srcDir);
    process.exit(1);
  }

  const { renamedFiles, updatedFiles } = convertSourceTree();
  convertConfigs();
  updateImportsInConfigs();

  console.log('Renamed files:', renamedFiles.length);
  console.log('Updated files:', updatedFiles.length);
}

main();



