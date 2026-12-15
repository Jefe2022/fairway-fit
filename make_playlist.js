// Lists every mp3 in music/ into music/index.json. Run: node make_playlist.js
const fs=require('fs'),path=require('path'),dir=path.join(__dirname,'music');
const files=fs.readdirSync(dir).filter(f=>/\.(mp3|m4a|wav|ogg)$/i.test(f)).sort();
fs.writeFileSync(path.join(dir,'index.json'),JSON.stringify(files,null,1));
console.log(files.length,'tracks:',files.join(', '));
