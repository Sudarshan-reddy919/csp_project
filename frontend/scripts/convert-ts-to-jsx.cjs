/* CommonJS variant for ESM projects */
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
  // .tsx -> .jsx
  walkDirectory(srcDir, (file) => {
    if (file.endsWith('.tsx')) {
      const newPath = renameWithNewExt(file, '.jsx');
      renamedFiles.push([file, newPath]);
    }
  });
  // .ts -> .js (not .d.ts)
  walkDirectory(srcDir, (file) => {
    if (file.endsWith('.ts') && !file.endsWith('.d.ts')) {
      const newPath = renameWithNewExt(file, '.js');
      renamedFiles.push([file, newPath]);
    }
  });
  // remove vite-env.d.ts
  const viteEnv = path.join(srcDir, 'vite-env.d.ts');
  if (fs.existsSync(viteEnv)) fs.unlinkSync(viteEnv);
  // update imports in src
  walkDirectory(srcDir, (file) => {
    if (file.endsWith('.js') || file.endsWith('.jsx')) {
      updateImportsInFile(file);
      updatedFiles.push(file);
    }
  });
  return { renamedFiles, updatedFiles };
}

function convertConfigs() {
  const viteConfigTs = path.join(projectRoot, 'vite.config.ts');
  const tailwindConfigTs = path.join(projectRoot, 'tailwind.config.ts');
  if (fs.existsSync(viteConfigTs)) fs.renameSync(viteConfigTs, viteConfigTs.replace(/\.ts$/, '.js'));
  if (fs.existsSync(tailwindConfigTs)) fs.renameSync(tailwindConfigTs, tailwindConfigTs.replace(/\.ts$/, '.js'));
  // Update imports inside configs if needed
  ['vite.config.js', 'tailwind.config.js', 'eslint.config.js', 'postcss.config.js'].forEach((cfg) => {
    const full = path.join(projectRoot, cfg);
    if (fs.existsSync(full)) updateImportsInFile(full);
  });
}

function main() {
  if (!fs.existsSync(srcDir)) {
    console.error('No src directory found at', srcDir);
    process.exit(1);
  }
  const { renamedFiles, updatedFiles } = convertSourceTree();
  convertConfigs();
  console.log('Renamed files:', renamedFiles.length);
  console.log('Updated files:', updatedFiles.length);
}

main();



