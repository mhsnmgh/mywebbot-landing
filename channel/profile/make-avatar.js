// node profile/make-avatar.js   (from channel/, with `python3 -m http.server 8765` running there)
// Draws the channel avatar (Foroushyar with the wizard hat) using the studio's mascot() → profile/avatar.jpg
const {chromium}=require('playwright');
(async()=>{
 const b=await chromium.launch();const p=await b.newPage({viewport:{width:1024,height:1024}});
 await p.goto('http://127.0.0.1:8765/studio/index.html?ep=01-add-product&render=1');await p.waitForFunction(()=>window.__ready);
 await p.evaluate(()=>{
  document.documentElement.style.cssText=document.body.style.cssText='width:1024px;height:1024px;background:#fff';
  document.body.innerHTML='<div style="position:relative;width:1024px;height:1024px;overflow:hidden;background:radial-gradient(circle at 35% 30%,#e9fbe6,#bff0c6 45%,#7fd88a)">'+
   '<div style="position:absolute;width:520px;height:520px;left:-120px;top:-140px;border-radius:50%;background:#ffd25e;filter:blur(70px);opacity:.6"></div>'+
   '<div style="position:absolute;width:480px;height:480px;right:-140px;bottom:-120px;border-radius:50%;background:#a37bff;filter:blur(80px);opacity:.35"></div>'+
   '<div style="position:absolute;left:212px;top:170px;width:600px;height:675px">'+mascot('av','green','bag',{hat:true,wand:true})+'</div></div>';
 });
 await p.screenshot({path:'profile/avatar.jpg',type:'jpeg',quality:92});await b.close();
})();
