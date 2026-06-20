const fs = require('fs');
const path = require('path');

const panelFile = path.join(__dirname, 'js/components/calendarPanel.js');
let content = fs.readFileSync(panelFile, 'utf8');

// Replace escaped literals with actual backticks and interpolation
content = content.replace(/\\\$/g, '$');
content = content.replace(/\\\`/g, '\`');

fs.writeFileSync(panelFile, content);
console.log('Fixed interpolation escaping in calendarPanel.js');
