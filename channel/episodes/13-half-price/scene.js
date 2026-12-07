// Episode 13 — 7-day trial + MYWEB 50% code, everything in one subscription
function E13ticket(w){return '<svg width="'+w+'" height="'+(w*200/420)+'" viewBox="0 0 420 200"><path d="M24 0 H396 Q420 0 420 24 V70 Q392 70 392 100 Q392 130 420 130 V176 Q420 200 396 200 H24 Q0 200 0 176 V130 Q28 130 28 100 Q28 70 0 70 V24 Q0 0 24 0Z" fill="#2f9e57"/><line x1="130" y1="20" x2="130" y2="180" stroke="#fff" stroke-width="5" stroke-dasharray="12 10"/><text x="66" y="122" text-anchor="middle" font-family="Kamand" font-weight="900" font-size="56" fill="#ffd25e">٪۵۰</text><text x="272" y="92" text-anchor="middle" font-family="Kamand" font-weight="900" font-size="46" fill="#fff">کد تخفیف</text><text x="272" y="150" text-anchor="middle" font-family="sans-serif" font-weight="800" font-size="40" fill="#fff" letter-spacing="4">MYWEB</text></svg>'}
EP={
 badge:"قسمت ۱۳",
 D:[3.0,7.0,5.5,4.5],
 scenes:[
  {from:0,
   html:'<div class="a head" id="h0">هنوز <em>شروع</em> نکردی؟</div>'+
        '<div class="a" id="m0"></div><div class="a" id="hg0" style="font-size:170px">⏳</div>'+
        '<div class="a chip" id="c0">🛒 فروشگاهت منتظره</div>',
   build:function(){mk("m0","m0","green","bag",460,{hat:true})},
   sfx:[[.3,"pop",.3],[.9,"pop",.3],[1.7,"pop",.3]],
   draw:function(u){
    var h=pop(u,.15,.6);set("h0",540,360,h[0],0,h[1]);
    var m=pop(u,.3,.7);set("m0",500,1040+Math.sin(u*3)*14,m[0],Math.sin(u*2)*4,m[1]);life($("m0"),u,0,u>.7);
    var g=pop(u,.9);set("hg0",860,720,g[0],Math.sin(u*2)*20+u*30,g[1]);
    var c=pop(u,1.7);set("c0",540,1600,c[0],-2,c[1]);
   }},
  {from:1,
   html:'<div class="a head" id="h1">الان <em>وقتشه!</em></div>'+
        '<div class="a glass" id="tr1" style="padding:30px 60px;text-align:center"><div style="font-weight:900;font-size:110px;color:#2f9e57;line-height:1.2">۷ روز رایگان</div><div style="font-weight:700;font-size:42px">همه‌ی امکانات، بدون پرداخت</div></div>'+
        '<div class="a" id="ar1" style="font-size:90px">⬇️</div>'+
        '<div class="a chip" id="c1" style="font-size:44px">😍 راضی بودی؟</div>'+
        '<div class="a" id="tk1"></div><div class="a" id="k1w"></div>',
   build:function(){$("tk1").innerHTML=E13ticket(640);$("k1w").innerHTML=confetti("k13",36)},
   sfx:[[.5,"pop",.35],[.6,"sparkle",.3],[2.6,"pop",.3],[3.6,"pop",.35],[3.7,"chime",.3]],
   draw:function(u){
    var D=EP.D[1],k=Math.max(1,D/7);
    var h=pop(u,.15,.6);set("h1",540,260,h[0],0,h[1]);
    var t=pop(u,.5,.7);set("tr1",540,580,t[0],-1.5,t[1]);
    var a=pop(u,2.3*k);set("ar1",540,830+Math.sin(u*5)*12,a[0],0,a[1]);
    var c=pop(u,2.6*k);set("c1",540,980,c[0],-2,c[1]);
    var tk=pop(u,3.6*k,.7);set("tk1",540,1330+Math.sin(u*2)*10,tk[0]*(1+.03*Math.sin(u*6)),-3+Math.sin(u*1.5)*2,tk[1]);
    burst("k13",540,1330,u,3.6*k,1.6,320);
   }},
  {from:2,
   html:'<div class="a head" id="h2" style="font-size:84px">همه‌چیز در <em>یه اشتراک</em></div><div class="a" id="m2"></div>'+
        ["📦 محصول","💸 قیمت","📊 اکسل","✍️ هوش مصنوعی","🎟 کد تخفیف","🖼 WebP"].map(function(t,i){return '<div class="a chip" id="f2'+i+'" style="font-size:38px">'+t+'</div>'}).join(''),
   build:function(){mk("m2","m2","green","bag",380,{hat:true,wand:true})},
   sfx:[[.3,"pop",.3],[.9,"pop",.25],[1.3,"pop",.25],[1.7,"pop",.25],[2.1,"pop",.25],[2.5,"pop",.25],[2.9,"pop",.25],[3.2,"chime",.3]],
   draw:function(u){
    var h=pop(u,.15,.6);set("h2",540,260,h[0],0,h[1]);
    var m=pop(u,.3,.7);set("m2",540,1000+Math.sin(u*3)*12,m[0],Math.sin(u*2)*3,m[1]);life($("m2"),u,2,u>3.2);
    for(var i=0;i<6;i++){var a=i*Math.PI/3-Math.PI/2+u*.25,p=pop(u,.9+i*.4);set("f2"+i,540+Math.cos(a)*290,1000+Math.sin(a)*480,p[0],Math.sin(u*2+i)*4,p[1]);}
   }}
 ]
};
