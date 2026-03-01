const fs = require('fs');
let code = fs.readFileSync('src/app/page.tsx', 'utf8');
code = code.replace(/\\`/g, '`');
fs.writeFileSync('src/app/page.tsx', code);
console.log('Fixed syntax escaping in page.tsx');
