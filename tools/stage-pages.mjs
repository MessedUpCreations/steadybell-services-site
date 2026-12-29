// Run from the repository root. Never copy a server handler into a static build.
import {mkdir,cp,readFile,writeFile} from 'node:fs/promises';
const out='pages-review';
await mkdir(out);
for(const name of ['assets','404.html','styles.css','script.js','privacy.html','terms.html']){
  await cp(name,out+'/'+name,{recursive:true});
}
const html=await readFile('index.html','utf8');
const review=html.replace(/<form class="contact-form"[\s\S]*?<\/form>/,
  '<div class="contact-form"><h2>Preview only</h2><p>Contact submission is disabled during migration testing.</p></div>');
if(review===html||review.includes('<form'))throw Error('Unexpected form markup');
await writeFile(out+'/index.html',review);
await writeFile(out+'/robots.txt','User-agent: *\nDisallow: /\n');
const config=JSON.parse(await readFile('vercel.json','utf8'));
const headers=config.headers[0].headers.map(({key,value})=>'  '+key+': '+value);
await writeFile(out+'/_headers',['/*','  X-Robots-Tag: noindex',...headers,''].join('\n'));
