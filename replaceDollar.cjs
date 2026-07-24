const fs = require('fs');
const path = require('path');

function replaceDollar(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  content = content.replace(/DollarSign/g, 'IndianRupee');
  content = content.replace(/\$(?!\{)/g, '₹');
  fs.writeFileSync(filePath, content, 'utf8');
}

function processDir(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      processDir(fullPath);
    } else if (fullPath.endsWith('.tsx') || fullPath.endsWith('.ts')) {
      replaceDollar(fullPath);
    }
  }
}

processDir('c:/Users/admin/3D Objects/kasho/kasho/src');
console.log('Dollar sign replaced successfully.');
