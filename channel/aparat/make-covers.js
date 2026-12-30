// node aparat/make-covers.js   (from channel/, with `python3 -m http.server 8765` running there)
// 16:9 video covers for Aparat: aparat/covers/NN.jpg (1280x720)
const {chromium}=require('playwright');
const C=[['00','فروشیار','چیه؟','مدیریت فروشگاه ووکامرس از تلگرام و بله','#bff0c6','#2f9e57',112],
['01','افزودن محصول','با گوشی','ووکامرس، بدون پیشخوان وردپرس','#bff0c6','#2f9e57',82],
['02','تغییر گروهی','قیمت‌ها','محصولات ووکامرس، با اکسل یا یک پیام','#ffe9a8','#b97a00',92],
['03','ورود محصولات','با اکسل','همه یک‌جا، توی ووکامرس','#cfe0ff','#2f62c9',84],
['04','توضیح محصول','با هوش مصنوعی','برای فروشگاه ووکامرس','#e2d4ff','#5b32b8',76]];
(async()=>{
 const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:720}});
 for(const [n,a,h,s,bg,ac,fs] of C){
 await p.goto('http://127.0.0.1:8765/studio/index.html?ep=01-add-product&render=1');await p.waitForFunction(()=>window.__ready);
 await p.evaluate(async([a,h,s,bg,ac,fs])=>{
  document.documentElement.style.cssText=document.body.style.cssText='width:1280px;height:720px;margin:0';
  document.body.innerHTML=`<div dir="rtl" style="position:relative;width:1280px;height:720px;overflow:hidden;font-family:Kamand;background:radial-gradient(circle at 25% 40%,#fff,${bg} 75%)">
   <div style="position:absolute;left:35px;top:120px;width:430px;height:484px">${mascot('cv','green','bag',{hat:true,wand:true})}</div>
   <div style="position:absolute;right:70px;top:120px;height:340px;display:flex;flex-direction:column;justify-content:center;width:720px;font-weight:900;font-size:${fs}px;line-height:1.35;color:#14231a;white-space:nowrap"><span>${a}</span><span style="color:${ac}">${h}</span></div>
   <div style="position:absolute;right:70px;top:490px;background:#163222;color:#fff;font-weight:700;font-size:35px;line-height:1.5;padding:14px 32px;border-radius:26px;white-space:nowrap">${s}</div></div>`;
  await document.fonts.ready;},[a,h,s,bg,ac,fs]);
 await p.waitForTimeout(300);
 await p.screenshot({path:`aparat/covers/${n}.jpg`,type:'jpeg',quality:90});}
 await b.close();
})();
