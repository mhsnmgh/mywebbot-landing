// Episode 25 — a day-by-day plan for the 7-day free trial
var E25_DAYS=[["۱","🔌 وصل کردن سایت + اکسل"],["۲","💸 مرتب کردن قیمت‌ها"],["۳","✍️ توضیح با هوش مصنوعی"],["۴","🔎 سئوی محصول‌ها"],["۵","🖼 سبک کردن عکس‌ها (WebP)"],["۶","📦 اضافه کردن محصول جدید"],["۷","🎟 کد تخفیف آخر هفته"]];
function E25row(i){var d=E25_DAYS[i];return '<div class="a glass" id="d25r'+i+'" style="width:880px;padding:16px 26px;display:flex;align-items:center;gap:22px;font-weight:700;font-size:38px;border-radius:30px;white-space:nowrap"><span style="flex:none;width:84px;height:84px;border-radius:50%;background:#2f9e57;color:#fff;display:grid;place-items:center;font-weight:900;font-size:46px">'+d[0]+'</span><span>روز '+d[0]+': '+d[1]+'</span></div>'}
EP={
 badge:"قسمت ۲۵",
 D:[4.2,6.4,6.4,4.5],
 scenes:[
  {from:0,
   html:'<div class="a head" id="h0" style="font-size:100px"><em>۷ روز</em> رایگان</div><div class="a sub" id="s0" style="font-size:54px">بهترین استفاده رو ازش بکن!</div>'+
        '<div class="a glass" id="d0cal" style="width:640px;padding:24px;text-align:center"><div style="background:#2f9e57;color:#fff;font-weight:900;font-size:44px;border-radius:22px;padding:8px">برنامه‌ی هفته</div><div style="display:grid;grid-template-columns:repeat(7,1fr);gap:10px;margin-top:20px">'+[1,2,3,4,5,6,7].map(function(i){return '<div id="d0c'+i+'" style="aspect-ratio:1;border-radius:16px;background:#e9fbe6;display:grid;place-items:center;font-weight:900;font-size:40px;color:#1f6e3c">'+fa(i)+'</div>'}).join('')+'</div></div>'+
        '<div class="a" id="m0"></div>',
   build:function(){mk("m0","m0","green","bag",340,{hat:true})},
   sfx:[[.3,"pop",.3],[.6,"pop",.3],[.9,"pop",.3],[1.4,"pop",.2],[1.6,"pop",.2],[1.8,"pop",.2],[2.0,"pop",.2],[2.2,"pop",.2],[2.4,"pop",.2],[2.6,"pop",.2]],
   draw:function(u){
    var h=pop(u,.15,.6);set("h0",540,290,h[0],0,h[1]);
    var s=pop(u,.6);set("s0",540,420,s[0],0,s[1]);
    var c=pop(u,.9,.7);set("d0cal",540,760,c[0],-2,c[1]);
    for(var i=1;i<=7;i++){var on=seg(u,1.2+i*.2,1.4+i*.2);$("d0c"+i).style.background=on?"#ffd25e":"#e9fbe6";$("d0c"+i).style.transform="scale("+(1+.15*Math.sin(on*Math.PI))+")";}
    var m=pop(u,1.2,.7);set("m0",540,1360+Math.sin(u*3)*12,m[0],Math.sin(u*2)*4,m[1]);life($("m0"),u,0,true);
   }},
  {from:1,
   html:'<div class="a head" id="h1" style="font-size:86px">روزهای <em>اول</em></div>'+E25row(0)+E25row(1)+'<div class="a" id="m1"></div>',
   build:function(){mk("m1","m1","green","bag",300,{hat:true,wand:true})},
   sfx:[[.3,"pop",.3],[.7,"pop",.35],[3.6,"pop",.35]],
   draw:function(u){
    var D=EP.D[1],k=Math.max(1,D/6.4);
    var h=pop(u,.15,.6);set("h1",540,280,h[0],0,h[1]);
    var a=pop(u,.7,.6);set("d25r0",540,560,a[0],0,a[1]);
    var b=pop(u,3.6*k,.6);set("d25r1",540,740,b[0],0,b[1]);
    var m=pop(u,.4,.7);set("m1",540,1300+Math.sin(u*3)*12,m[0],Math.sin(u*2)*4,m[1]);life($("m1"),u,1,u>3.6*k);
   }},
  {from:2,
   html:'<div class="a head" id="h2" style="font-size:86px">تا <em>آخر هفته</em></div>'+E25row(2).replace(/d25r2/,'d25s2')+E25row(3).replace(/d25r3/,'d25s3')+E25row(4).replace(/d25r4/,'d25s4')+E25row(5).replace(/d25r5/,'d25s5')+E25row(6).replace(/d25r6/,'d25s6')+'<div class="a" id="k2w"></div>',
   build:function(){$("k2w").innerHTML=confetti("k25",34)},
   sfx:[[.3,"pop",.3],[.7,"pop",.3],[1.7,"pop",.3],[2.7,"pop",.3],[3.7,"pop",.3],[4.6,"pop",.35],[4.7,"chime",.3],[4.7,"sparkle",.3]],
   draw:function(u){
    var D=EP.D[2],k=Math.max(1,D/6.4);
    var h=pop(u,.15,.6);set("h2",540,280,h[0],0,h[1]);
    var T=[.7,1.7,2.7,3.7,4.6];
    for(var i=2;i<7;i++){var p=pop(u,T[i-2]*k,.6);set("d25s"+i,540,520+(i-2)*200,p[0],0,p[1]);}
    burst("k25",540,1320,u,4.7*k,1.6,320);
   }}
 ]
};
