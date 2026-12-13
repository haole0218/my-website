const fs = require('node:fs');
fs.mkdirSync('www', {recursive:true});
for (const f of ['index.html','music-icon.png']) fs.copyFileSync(f,'www/'+f);
