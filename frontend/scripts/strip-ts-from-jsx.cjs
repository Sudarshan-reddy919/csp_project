const fs = require('fs');
const path = require('path');

const projectRoot = path.resolve(__dirname, '..');
const srcDir = path.join(projectRoot, 'src');

function walk(dir, cb) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, cb);
    else cb(full);
  }
}

function stripTypes(code) {
  let out = code;
  // Remove React.forwardRef<...>( to React.forwardRef(
  out = out.replace(/React\.forwardRef<[^>]+>\s*\(/g, 'React.forwardRef(');
  // Remove parameter type annotations like (: SomeType)
  out = out.replace(/(\([^)]*?)\)\s*:\s*[^=\n{)]+/g, '$1');
  // Common pattern: ({ ...props }: SomeType, ref) -> ({ ...props }, ref)
  out = out.replace(/\(\s*\{([^)]*)\}\s*:\s*[^,]+,\s*ref\s*\)/g, '({$1}, ref)');
  // props: Type -> props
  out = out.replace(/\(\s*props\s*:\s*[^)]+\)/g, '(props)');
  // Remove `as const`
  out = out.replace(/\s+as\s+const\b/g, '');
  // Remove simple `as Type` assertions
  out = out.replace(/\s+as\s+[A-Za-z0-9_\.\[\]"'|<>]+/g, '');
  return out;
}

function processFile(file) {
  if (!/\.(jsx|js)$/.test(file)) return;
  const before = fs.readFileSync(file, 'utf8');
  const after = stripTypes(before);
  if (after !== before) fs.writeFileSync(file, after, 'utf8');
}

walk(srcDir, processFile);
console.log('Type stripping complete.');


