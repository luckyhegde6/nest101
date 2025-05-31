const fs = require('fs');
const path = require('path');

function fixLineEndings(dir) {
  const files = fs.readdirSync(dir);
  
  files.forEach(file => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    
    if (stat.isDirectory()) {
      fixLineEndings(filePath);
    } else if (file.endsWith('.ts')) {
      let content = fs.readFileSync(filePath, 'utf8');
      content = content.replace(/\r\n/g, '\n');
      fs.writeFileSync(filePath, content, 'utf8');
      console.log(`Fixed line endings in ${filePath}`);
    }
  });
}

fixLineEndings(path.join(__dirname, 'src')); 