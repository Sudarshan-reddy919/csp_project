const fs = require('fs');
const path = require('path');

const srcDir = path.resolve(__dirname, '..', 'src');

function normalizeImports(code) {
  let out = code;
  // Insert semicolon/newline between back-to-back import statements with no separator
  out = out.replace(/(import[\s\S]*?from\s+"[^"]+"|import[\s\S]*?from\s+'[^']+')(\s*)import\s/g, '$1;\nimport ');
  // Ensure imports end with semicolon
  out = out.replace(/(\bimport[\s\S]*?from\s+"[^"]+"\s*)(\r?\n)/g, (m, p1, nl) => p1.trimEnd().endsWith(';') ? m : p1 + ';' + nl);
  out = out.replace(/(\bimport[\s\S]*?from\s+'[^']+'\s*)(\r?\n)/g, (m, p1, nl) => p1.trimEnd().endsWith(';') ? m : p1 + ';' + nl);
  // Remove `import type` lines entirely
  out = out.replace(/\bimport\s+type\s+[^;]+;?\r?\n/g, '');
  // Remove `, type X` fragments inside named imports
  out = out.replace(/,\s*type\s+[A-Za-z0-9_]+/g, '');
  // Special: class-variance-authority often imported with type VariantProps
  out = out.replace(/import\s+\{\s*cva\s*,\s*\}\s*from\s+(["'])class-variance-authority\1;?/g, 'import { cva } from $1class-variance-authority$1;');
  return out;
}

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (/\.(jsx|js)$/.test(entry.name)) {
      const before = fs.readFileSync(full, 'utf8');
      const after = normalizeImports(before);
      if (after !== before) fs.writeFileSync(full, after, 'utf8');
    }
  }
}

walk(srcDir);
console.log('Import normalization complete.');


