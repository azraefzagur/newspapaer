const fs = require('fs');
const path = require('path');

const appJsPath = path.join(__dirname, 'js/app.js');
let content = fs.readFileSync(appJsPath, 'utf8');

const templatePath = path.join(__dirname, 'fix_cards_template.txt');
const newRenderFn = fs.readFileSync(templatePath, 'utf8');

const startIndex = content.indexOf('function renderArticleCardHtml(article) {');
const endIndex = content.indexOf('/* ============================', startIndex);

if (startIndex !== -1 && endIndex !== -1) {
  content = content.substring(0, startIndex) + newRenderFn + '\n' + content.substring(endIndex);
  fs.writeFileSync(appJsPath, content);
  console.log('Successfully replaced in app.js');
} else {
  console.log('Failed to find replace bounds in app.js');
}
