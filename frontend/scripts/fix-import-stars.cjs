const fs = require('fs');
const path = require('path');

const srcDir = path.resolve(__dirname, '..', 'src');

function pascalCase(name) {
  return name
    .replace(/\.[^.]+$/, '')
    .split(/[-_]/)
    .map((s) => s.charAt(0).toUpperCase() + s.slice(1))
    .join('');
}

function detectVarName(filePath, content) {
  const base = path.basename(filePath, path.extname(filePath));
  // Special cases
  if (base === 'tooltip') return 'TooltipPrimitive';
  // Heuristic: first Capitalized identifier followed by a dot usage
  const match = content.match(/\b([A-Z][A-Za-z0-9_]*)\s*\./);
  if (match) return match[1];
  return pascalCase(base);
}

function fixFile(file) {
  if (!/\.(jsx|js)$/.test(file)) return;
  let text = fs.readFileSync(file, 'utf8');
  let changed = false;

  // Fix react namespace import
  text = text.replace(/(^|\n)\s*import \* from\s+["']react["']\s*;?/g, (m, p1) => {
    changed = true; return `${p1}import * as React from "react"`;
  });

  // Fix other star imports without alias
  text = text.replace(/(^|\n)\s*import \* from\s+["']([^"']+)["']\s*;?/g, (m, p1, mod) => {
    changed = true; const varName = detectVarName(file, text); return `${p1}import * as ${varName} from "${mod}"`;
  });

  if (changed) fs.writeFileSync(file, text, 'utf8');
}

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else fixFile(full);
  }
}

walk(srcDir);
console.log('Star imports fixed.');


