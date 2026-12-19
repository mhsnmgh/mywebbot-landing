// Episode 16 — 100 free AI tokens that never expire
function E16gift(s,open){var lid=open?'translate(-10 -46) rotate(-18 50 30)':'';return '<svg width="'+s+'" height="'+s+'" viewBox="0 0 100 100" style="overflow:visible"><rect x="14" y="42" width="72" height="54" rx="6" fill="#e8577e"/><rect x="44" y="42" width="12" height="54" fill="#ffd25e"/><g class="lid" style="transform-origin:50px 40px"><rect x="8" y="28" width="84" height="18" rx="5" fill="#ff7a8a"/><rect x="44" y="28" width="12" height="18" fill="#ffd25e"/><path d="M50 28 Q30 6 24 20 Q22 30 50 28 Q78 30 76 20 Q70 6 50 28Z" fill="#ffd25e" stroke="#eea01c" stroke-width="2"/></g></svg>'}
EP={
 badge:"قسمت ۱۶",
 D:[2.6,5.2,5.8,4.5],
 scenes:[
  {from:0,
   html:'<div class="a head" id="h0" style="font-size:100px">یه <em>هدیه</em> برات داریم!</div>'+
        '<div class="a" id="g0">'+E16gift(460)+'</div><div class="a" id="m0"></div>'+
        '<div class="a chip" id="c0" style="font-size:46px">🎁 از طرف فروشیار</div>',
   build:function(){mk("m0","m0","green","bag",300,{hat:true})},
   sfx:[[.3,"pop",.3],[.6,"pop",.35],[1.5,"pop",.3]],
   draw:function(u){
    var h=pop(u,.15,.6);set("h0",540,300,h[0],0,h[1]);
    var g=pop(u,.6,.7),sh=Math.sin(u*18)*4*seg(u,1.2,1.5);set("g0",560,900,g[0],sh,g[1]);
    var m=pop(u,.9,.7);set("m0",250,1350+Math.sin(u*3)*12,m[0],Math.sin(u*2)*4,m[1]);life($("m0"),u,0,true);
    var c=pop(u,1.5);set("c0",660,1520,c[0],-2,c[1]);
   }},
  {from:1,
   html:'<div class="a" id="g1">'+E16gift(420)+'</div><div class="a" id="g1r"></div>'+
        '<div class="a glass" id="tk1" style="padding:34px 70px;text-align:center"><div style="font-weight:900;font-size:150px;color:#2f9e57;line-height:1.1">۱۰۰</div><div style="font-weight:900;font-size:60px">توکن هوش مصنوعی</div></div>'+
        '<div class="a chip" id="c1a" style="font-size:50px">🎉 رایگان</div><div class="a chip" id="c1b" style="font-size:50px">♾ هیچ‌وقت منقضی نمی‌شه</div><div class="a" id="k1w"></div>',
   build:function(){$("k1w").innerHTML=confetti("k16",40);$("g1r").innerHTML='<svg width="900" height="900" viewBox="-100 -100 200 200">'+(function(){var s="";for(var i=0;i<12;i++){var a=i*Math.PI/6;s+='<path d="M0 0 L'+(Math.cos(a-.1)*100)+' '+(Math.sin(a-.1)*100)+' L'+(Math.cos(a+.1)*100)+' '+(Math.sin(a+.1)*100)+'Z" fill="#ffd25e" opacity=".5"/>'}return s})()+'</svg>'},
   sfx:[[.2,"pop",.3],[.6,"sparkle",.35],[.7,"chime",.3],[2.4,"pop",.3],[3.4,"pop",.35]],
   draw:function(u){
    var D=EP.D[1],k=Math.max(1,D/5.2);
    var g=pop(u,0,.4);set("g1",540,1300,g[0],0,g[1]);
    var lid=$("g1").querySelector(".lid");lid.style.transform="translate("+(-30*eo(seg(u,.5,.9)))+"px,"+(-60*eo(seg(u,.5,.9)))+"px) rotate("+(-25*eo(seg(u,.5,.9)))+"deg)";
    var r=seg(u,.6,1.2);set("g1r",540,800,eo(r),u*15,r*.9);
    var t=pop(u,.7,.8);set("tk1",540,lerp(1200,640,eo(seg(u,.7,1.4))),t[0]*(1+.02*Math.sin(u*5)),-2,t[1]);
    burst("k16",540,700,u,.7,1.6,320);
    var a=pop(u,2.4*k);set("c1a",300,1000,a[0],-4,a[1]);
    var b=pop(u,3.4*k);set("c1b",620,1650,b[0],2,b[1]);
   }},
  {from:2,
   html:'<div class="a head" id="h2" style="font-size:88px">باهاش <em>چی کار کنی؟</em></div><div class="a" id="m2"></div>'+
        ['✍️ توضیح جذاب محصول','🔑 کلمه‌ی کلیدی','🔎 متای سئو'].map(function(t,i){return '<div class="a chip" id="f2'+i+'" style="font-size:48px;padding:24px 42px">'+t+'</div>'}).join(''),
   build:function(){mk("m2","m2","green","bag",380,{hat:true,wand:true})},
   sfx:[[.3,"pop",.3],[1.0,"pop",.3],[2.0,"pop",.3],[3.0,"pop",.3],[3.2,"chime",.3]],
   draw:function(u){
    var D=EP.D[2],k=Math.max(1,D/5.8);
    var h=pop(u,.15,.6);set("h2",540,260,h[0],0,h[1]);
    var m=pop(u,.3,.7);set("m2",540,1350+Math.sin(u*3)*12,m[0],Math.sin(u*2)*3,m[1]);life($("m2"),u,2,u>3);
    for(var i=0;i<3;i++){var p=pop(u,(1+i)*k);set("f2"+i,540+(i%2?120:-120),560+i*190+Math.sin(u*2+i)*8,p[0],i%2?2:-2,p[1]);}
   }}
 ]
};
