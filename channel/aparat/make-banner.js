// node aparat/make-banner.js   (from channel/, with `python3 -m http.server 8765` running there)
// Aparat channel banner: aparat/banner.jpg (2200x245, 9:1; the public page shows only the middle ~165px, so keep content inside it). aparat/avatar.jpg is a tighter crop of profile/avatar.jpg.
const {chromium}=require('playwright');
(async()=>{
 const b=await chromium.launch();const p=await b.newPage({viewport:{width:2200,height:245}});
 await p.goto('http://127.0.0.1:8765/studio/index.html?ep=01-add-product&render=1');await p.waitForFunction(()=>window.__ready);
 await p.evaluate(async()=>{
  document.documentElement.style.cssText=document.body.style.cssText='width:2200px;height:245px;background:#fff;margin:0';
  const blob=(c,x,y,s,o)=>`<div style="position:absolute;width:${s}px;height:${s}px;left:${x}px;top:${y}px;border-radius:50%;background:${c};filter:blur(70px);opacity:${o}"></div>`;
  const chip=(t,x,y,r)=>`<div style="position:absolute;left:${x}px;top:${y}px;transform:rotate(${r}deg);background:#fff;color:#14231a;font-weight:700;font-size:24px;line-height:1.5;padding:6px 20px;border-radius:18px;box-shadow:0 8px 22px rgba(20,50,30,.13);white-space:nowrap">${t}</div>`;
  document.body.innerHTML='<div dir="rtl" style="position:relative;width:2200px;height:245px;overflow:hidden;font-family:Kamand;background:linear-gradient(100deg,#bff0c6,#e9fbe6 45%,#c9f3cd)">'+
   blob('#ffd25e',-80,-160,420,.6)+blob('#a37bff',1850,40,420,.25)+blob('#7fd88a',900,120,500,.4)+
   '<div style="position:absolute;left:0;right:0;top:47px;text-align:center;font-weight:900;font-size:54px;line-height:1.35;color:#14231a">فروشگاهت رو با <span style="color:#2f9e57">یه پیام</span> مدیریت کن</div>'+
   '<div style="position:absolute;left:0;right:0;top:134px;text-align:center;font-weight:500;font-size:28px;line-height:1.6;color:#3d5145">فروشیار، دستیار هوشمند وردپرس و ووکامرس &nbsp;•&nbsp; ۷ روز رایگان &nbsp;•&nbsp; <span dir="ltr" style="font-weight:700">mywebbot.ir</span></div>'+
   chip('افزودن محصول',1700,56,3)+chip('تغییر گروهی قیمت',1680,130,-3)+chip('توضیح با هوش مصنوعی',195,56,-3)+chip('ساخت کد تخفیف',265,130,3)+
   '</div>';
  await document.fonts.ready;
 });
 await p.waitForTimeout(400);
 await p.screenshot({path:'aparat/banner.jpg',type:'jpeg',quality:90});await b.close();
})();
