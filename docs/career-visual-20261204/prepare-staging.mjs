import fs from 'node:fs';import path from 'node:path';import {load} from 'cheerio';
const snapshot='D:/50.GitHub/50.Rosarium/review-artifacts/release-candidate-20261204/site-r1';
const target=path.join(snapshot,'reviews/career-visual-20261204-r2');if(fs.existsSync(target))throw Error('Existing review preserved');
const $=load(fs.readFileSync('dist/career/index.html','utf8'));
$('meta[name="robots"]').remove();$('head').append('<meta name="robots" content="noindex,nofollow">');
$('script[data-analytics-init],script[src*="googletagmanager.com"]').remove();
fs.mkdirSync(target,{recursive:true});fs.writeFileSync(path.join(target,'index.html'),$.html());
for(const name of fs.readdirSync('dist/_astro')){const dst=path.join(snapshot,'_astro',name);if(!fs.existsSync(dst))fs.cpSync(path.join('dist/_astro',name),dst,{recursive:true});}
console.log('https://nullcontroller.tail8bbb3b.ts.net:8453/reviews/career-visual-20261204-r2/');
for(const file of fs.readdirSync('public/diagrams/editorial').filter(n=>n.startsWith('career-'))){const dst=path.join(snapshot,'diagrams/editorial',file);fs.copyFileSync(path.join('public/diagrams/editorial',file),dst);}
