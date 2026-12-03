import fs from'node:fs';import{load}from'cheerio';
const records=[];
for(const name of ['scope','monthly-input','monthly-backup'])for(const theme of ['light','dark']){
 const file=`public/diagrams/asset-management-app-a-architecture/${name}-${theme}.svg`,$=load(fs.readFileSync(file,'utf8'),{xmlMode:true});
 $('text').each((_,node)=>{const t=$(node),y=Number(t.attr('y'));let next;
  if([86,206,326,446].includes(y)){next={y:y-4,'font-size':22};}
  if([115,235,355,475].includes(y)){next={y:y+3,'font-size':20};}
  if(next){records.push({file,text:t.text(),before:{y,'font-size':Number(t.attr('font-size'))},after:next,reason:'Separate primary labels and supporting labels within the existing semantic node'});t.attr(next);}
 });fs.writeFileSync(file,$.xml());
}
for(const theme of ['light','dark']){const file=`public/diagrams/math-phase-two/policy-clip-${theme}.svg`,$=load(fs.readFileSync(file,'utf8'),{xmlMode:true});
 $('text').each((_,node)=>{const t=$(node),y=Number(t.attr('y'));let next;if(y===245)next={y:235};if(y===260)next={y:270,'font-size':20};if(next){records.push({file,text:t.text(),before:{y,'font-size':Number(t.attr('font-size'))},after:next,reason:'Separate the first plot axis labels from the second plot heading; plot coordinates and values unchanged'});t.attr(next);}});fs.writeFileSync(file,$.xml());}
fs.writeFileSync('docs/visual-editorial/label-spacing-changes.json',JSON.stringify(records,null,2)+'\n');console.log({adjustedLabels:records.length});
