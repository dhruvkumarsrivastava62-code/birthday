// Chalao:  node make-photos.js   (ya update-photos.bat pe double-click)
const fs = require('fs'), dir = 'assets/photos';
const files = fs.readdirSync(dir)
  .filter(f => /\.(jpe?g|png|webp|avif|gif)$/i.test(f))
  .sort((a, b) => a.localeCompare(b, undefined, {numeric: true}));
fs.writeFileSync('photos.js', 'window.PHOTOS = ' + JSON.stringify(files.map(f => dir + '/' + encodeURI(f)), null, 1) + ';\n');
console.log(files.length + ' photos mil gayi -> photos.js ban gaya');
