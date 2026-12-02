// usage (from channel/studio, with `python3 -m http.server 8765` running in channel/):
//   node render.js <episode> out.mp4 [fps]     -> silent video + <episode>/sfx.json
//   node render.js <episode> --stills t1,t2,... -> still_<t>.png
const {chromium}=require('playwright');const {spawn}=require('child_process');const fs=require('fs');
(async()=>{
 const [ep,out,arg]=process.argv.slice(2);
 const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920},deviceScaleFactor:1});
 p.on('pageerror',e=>console.error('PAGEERR',e.message));
 await p.goto(`http://127.0.0.1:8765/studio/index.html?ep=${ep}&render=1`);await p.waitForFunction(()=>window.__ready);
 const total=await p.evaluate(()=>window.TOTAL);
 fs.writeFileSync(`../episodes/${ep}/sfx.json`,JSON.stringify(await p.evaluate(()=>({total:window.TOTAL,L:L,D:EP.D,sfx:window.SFX}))));
 if(out==='--stills'){for(const t of arg.split(',')){await p.evaluate(t=>render(t),+t);await p.screenshot({path:`still_${t}.png`});}await b.close();return;}
 const fps=+(arg||30),n=Math.ceil(total*fps);console.log('total',total,'frames',n);
 const ff=spawn('ffmpeg',['-y','-f','image2pipe','-framerate',String(fps),'-c:v','mjpeg','-i','-','-c:v','libx264','-preset','medium','-crf','20','-pix_fmt','yuv420p',out],{stdio:['pipe','ignore','inherit']});
 for(let i=0;i<n;i++){await p.evaluate(t=>render(t),i/fps);const buf=await p.screenshot({type:'jpeg',quality:92});if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r));}
 ff.stdin.end();await new Promise(r=>ff.on('close',r));await b.close();
})();
