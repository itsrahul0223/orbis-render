import {createRequire} from 'module'; const require=createRequire('/home/user/orbis-render/package.json');
const {bundle}=require('@remotion/bundler'); const {selectComposition,renderStill,openBrowser}=require('@remotion/renderer'); import fs from 'fs';
const S=JSON.parse(fs.readFileSync('src/ep16/timing.json')); const st=[...S.starts,S.total]; const only=process.argv[2]?process.argv[2].split(',').map(Number):st.slice(0,-1).map((_,i)=>i);
const b='/opt/pw-browsers/chromium'; const exe=fs.statSync(b).isDirectory()?undefined:b;
const serveUrl='/tmp/w/bun16'; const br=await openBrowser('chrome',{browserExecutable:exe}); const o={serveUrl,puppeteerInstance:br,browserExecutable:exe};
const c=await selectComposition({...o,id:'Ep16En'}); fs.mkdirSync((process.env.O||'/tmp/w/s16'),{recursive:true}); let q=[...only];
await Promise.all([0,1,2,3].map(async()=>{while(q.length){const i=q.shift(); const f=Math.floor((st[i]+(st[i+1]-st[i])*(+process.env.Q||0.82))*30); await renderStill({...o,composition:c,frame:f,output:`${process.env.O}/${String(i).padStart(3,'0')}.jpeg`,imageFormat:'jpeg',scale:0.25});}}));
if(!process.argv[2]){const t=await selectComposition({...o,id:'Ep16Thumb'}); await renderStill({...o,composition:t,output:(process.env.O||'/tmp/w/s16')+'/thumb.png'});} await br.close({silent:true}); process.exit(0)
