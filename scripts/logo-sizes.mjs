import {chromium} from '/home/claude/.npm-global/lib/node_modules/playwright/index.mjs';
import fs from 'fs';
const home=JSON.parse(fs.readFileSync('src/content/pages-json/home.json','utf8'));
let items;(function walk(o){if(Array.isArray(o))o.forEach(walk);else if(o&&typeof o==='object'){if(o.type==='logos')items=o.items;Object.values(o).forEach(walk)}})(home);
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});const p=await b.newPage();await p.goto('http://localhost:4399/');
const A=+process.argv[2]||3300, G=+process.argv[3]||0.35;
for(const it of items){
  const m=await p.evaluate(async(src)=>{const im=new Image();im.src=src;await im.decode();let W=im.naturalWidth||300,H=im.naturalHeight||150;const k=600/W;const c=document.createElement('canvas');c.width=600;c.height=Math.max(1,Math.round(H*k));const x=c.getContext('2d');x.drawImage(im,0,0,c.width,c.height);const d=x.getImageData(0,0,c.width,c.height).data;let x0=1e9,y0=1e9,x1=-1,y1=-1,n=0;for(let y=0;y<c.height;y++)for(let i=0;i<c.width;i++){const o=(y*c.width+i)*4;if(d[o+3]>60&&!(d[o]>240&&d[o+1]>240&&d[o+2]>240)){n++;if(i<x0)x0=i;if(i>x1)x1=i;if(y<y0)y0=y;if(y>y1)y1=y}}const iw=x1-x0+1,ih=y1-y0+1;return {r:c.width/c.height,fw:iw/c.width,fh:ih/c.height,ir:iw/ih,cov:n/(iw*ih)}},it.src);
  // target: ink box area A, corrected for how heavy the artwork is
  const f=Math.pow(0.33/m.cov,G);let iw=Math.sqrt(A*m.ir)*f,ih=iw/m.ir;
  const cap=Math.min(1,150/iw,34/ih);iw*=cap;ih*=cap;
  it.w=Math.round(iw/m.fw);
  console.log(it.name.padEnd(26),'ink',Math.round(iw)+'x'+Math.round(ih),'cov',m.cov.toFixed(2),'w',it.w);
}
fs.writeFileSync('src/content/pages-json/home.json',JSON.stringify(home,null,2)+'\n');await b.close();
