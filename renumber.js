const fs = require('fs');

const filePath = 'src/data/appeals.ts';

let content = fs.readFileSync(filePath, 'utf8');

let counter = 190;

content = content.replace(/"CaseID": \d+,/g, (match) => {
  return `"CaseID": ${counter++},`;
});

fs.writeFileSync(filePath, content);

console.log('Renumbering complete');