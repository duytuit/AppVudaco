const fs = require('fs');
const path = require('path');

const rootDir = __dirname;
const outputFile = path.resolve(__dirname, 'files.js'); // 👈 output tại đây

const IMAGE_EXTENSIONS = ['.png', '.jpg', '.jpeg', '.webp', '.svg', '.gif'];

const entries = [];

function scanDirRecursive(dir) {
  const files = fs.readdirSync(dir);

  for (const file of files) {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);

    if (stat.isDirectory()) {
      scanDirRecursive(fullPath);
    } else {
      const ext = path.extname(file).toLowerCase();
      if (
        IMAGE_EXTENSIONS.includes(ext) &&
        !/@\dx\./.test(file)
      ) {
        const key = path
          .relative(rootDir, fullPath)
          .replace(ext, '')
          .replace(/\\/g, '/')
          .replace(/[\/\-@]/g, '_');

        const requirePath = './' + path.relative(rootDir, fullPath).replace(/\\/g, '/');

        entries.push(`  ${key}: require('${requirePath}'),`);
      }
    }
  }
}

scanDirRecursive(rootDir);

const content = 'export default {\n' + entries.join('\n') + '\n};\n';

fs.writeFileSync(outputFile, content, 'utf8');
console.log(`✅ Đã import '.png', '.jpg', '.jpeg', '.webp', '.svg', '.gif'`);
