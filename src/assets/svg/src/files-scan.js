const fs = require('fs');
const path = require('path');

const imageDir = __dirname; 
const outputFile = path.resolve(imageDir, 'files.js'); 

const files = fs.readdirSync(imageDir)
  .filter(file => /\.svg$/.test(file) && file !== 'files.js' && file !== 'files-scan.js')  

  .map(file => {
    const key = file.split('.')[0]; 
    return `export { default as ${key} } from './${file}';`;
  });

const content = files.join('\n') + '\n';

fs.writeFileSync(outputFile, content, 'utf8');
console.log('\x1b[32m✅ Đã import *.svg ' );
