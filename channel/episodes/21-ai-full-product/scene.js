// Episode 21 — send photo + name, AI writes short/long description, keywords and SEO meta
var E21_CHAT=[
 {who:"me",t:.6,y:360,style:"padding:14px",html:'<div style="width:300px;height:220px;border-radius:24px;background:#fff6d6;display:grid;place-items:center">'+mugSVG(160)+'</div>'},
 {who:"me",t:1.3,y:580,style:"font-size:36px",html:"ماگ سرامیکی صورتی"},
 {who:"bot",t:2.6,y:830,style:"font-size:30px;padding:18px 24px;line-height:1.7",html:"✍️ توضیح کوتاه و بلند ✅<br>🔑 کلمه‌ی کلیدی ✅<br>🔎 متای سئو ✅"}
];
var E21chat=chatScene(0,'یه <em>عکس</em>، یه <em>اسم</em>',E21_CHAT);
EP={
 badge:"قسمت ۲۱",
 D:[3.6,7.4,3.6,4.5],
 scenes:[
  E21chat,
  {from:1,
   html:'<div class="a head" id="h1" style="font-size:76px"><em>هوش مصنوعی</em> می‌نویسه</div><div class="a" id="m1"></div>'+
        '<div class="a glass" id="a1d" style="width:840px;padding:26px 36px"><div style="font-weight:900;font-size:40px;color:#2f9e57">✍️ توضیح محصول</div><div id="a1t" style="font-weight:500;font-size:34px;line-height:1.6;margin-top:8px;white-space:normal"></div></div>'+
        '<div class="a glass" id="a1k" style="padding:22px 34px;font-size:36px;font-weight:700"><span style="color:#2f9e57;font-weight:900">🔑 کلمه‌ی کلیدی:</span> ماگ سرامیکی</div>'+
        '<div class="a glass" id="a1m" style="width:840px;padding:22px 34px"><div style="font-weight:900;font-size:36px;color:#4b6df0">🔎 متای سئو</div><div style="font-size:30px;margin-top:6px;white-space:normal;color:#3d4a42">خرید ماگ سرامیکی صورتی با طراحی خاص؛ هدیه‌ای شیک برای عزیزانت.</div></div>',
   build:function(){mk("m1","m1","green","bag",240,{hat:true,wand:true})},
   sfx:[[.3,"pop",.3],[.7,"pop",.3],[.8,"sparkle",.25],[3.2,"pop",.3],[4.8,"pop",.3],[5.0,"chime",.3]],
   draw:function(u){
    var D=EP.D[1],k=Math.max(1,D/7.4);
    var h=pop(u,.15,.6);set("h1",540,250,h[0],0,h[1]);
    var d=pop(u,.7,.6);set("a1d",540,560,d[0],0,d[1]);
    var T="ماگ سرامیکی صورتی با لعاب براق و دسته‌ی راحت؛ مناسب قهوه و چای و یه هدیه‌ی شیک.",n=Math.floor(T.length*cl((u-1.0)/(2.0*k)));$("a1t").textContent=T.slice(0,n);
    var kk=pop(u,3.2*k);set("a1k",540,860,kk[0],-1.5,kk[1]);
    var m=pop(u,4.8*k);set("a1m",540,1100,m[0],0,m[1]);
    var ms=pop(u,.3,.7);set("m1",540,1500+Math.sin(u*3)*12,ms[0],Math.sin(u*2)*4,ms[1]);life($("m1"),u,1,true);
   }},
  {from:2,
   html:'<div class="a head" id="h2" style="font-size:90px">آماده‌ی <em>گوگل!</em></div>'+
        '<div class="a glass" id="a2g" style="width:860px;padding:30px 40px"><div style="font-family:sans-serif;font-size:26px;color:#3d4a42;direction:ltr;text-align:left">mywebbot.ir › shop</div><div style="font-weight:900;font-size:44px;color:#2b3fa8;margin:6px 0">خرید ماگ سرامیکی صورتی</div><div style="font-size:30px;color:#3d4a42;white-space:normal">ماگ سرامیکی صورتی با طراحی خاص؛ هدیه‌ای شیک برای عزیزانت.</div></div>'+
        '<div class="a" id="a2r" style="font-size:140px">🚀</div><div class="a chip" id="c2" style="font-size:48px">⏱ فقط چند ثانیه</div><div class="a" id="k2w"></div>',
   build:function(){$("k2w").innerHTML=confetti("k21",32)},
   sfx:[[.3,"pop",.3],[.6,"pop",.3],[.7,"chime",.3],[1.2,"pop",.3],[2.0,"pop",.35]],
   draw:function(u){
    var h=pop(u,.15,.6);set("h2",540,300,h[0],0,h[1]);
    var g=pop(u,.6,.7);set("a2g",540,720,g[0],-1.5,g[1]);burst("k21",540,720,u,.7,1.6,320);
    var r=pop(u,1.2);set("a2r",820,lerp(1300,1150,seg(u,1.2,3))+Math.sin(u*6)*8,r[0],-20,r[1]);
    var c=pop(u,2.0);set("c2",480,1400,c[0],-2,c[1]);
   }}
 ]
};
