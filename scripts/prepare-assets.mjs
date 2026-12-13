import { linkedIn } from '../src/lib/profile.js';
import fs from 'node:fs';
fs.mkdirSync('public',{recursive:true});
// The original media remain in assets to preserve Git history and URLs.
fs.rmSync('public/assets',{recursive:true,force:true});
fs.cpSync('assets','public/assets',{recursive:true,filter:source=>!/^site\.[a-f0-9]+\.(css|js)$/.test(source.split('/').pop())});
for(const [source,destination] of [['assets/icons/favicon.svg','public/favicon.svg'],['assets/icons/favicon.ico','public/favicon.ico'],['assets/icons/apple-touch-icon.png','public/apple-touch-icon.png']])fs.copyFileSync(source,destination);
for(const file of ['Shubham-Shinde-Resume.html','about.html','about-v2.html','about-v3.html','approach.html','google3a7a23031d48f7ff.html'])fs.copyFileSync(file,'public/'+file);
fs.mkdirSync('public/approach',{recursive:true});
fs.copyFileSync('approach/index.html','public/approach/index.html');

fs.cpSync('experiments','public/experiments',{recursive:true});

// Keep the identity in standalone exports in sync without changing embedded assets.
for (const slug of ['dither-boil', 'happy-diwali-3d']) {
  const path = 'public/experiments/' + slug + '/index.html';
  const original = fs.readFileSync(path, 'utf8');
  const updated = original.replaceAll('"https://www.linkedin.com/in/shubhamshinde"', JSON.stringify(linkedIn));
  if (updated !== original) fs.writeFileSync(path, updated);
}
