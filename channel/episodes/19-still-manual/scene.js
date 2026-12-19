// Episode 19 — still doing it by hand? hand it all to Foroushyar, in Telegram or Bale
EP={
 badge:"قسمت ۱۹",
 D:[2.8,5.6,5.2,4.5],
 onBale:function(svg){$("u2b").innerHTML=svg.replace(/id="bgBO"/,'id="bgE19"').replace(/url\(#bgBO\)/,"url(#bgE19)");var v=$("u2b").querySelector("svg");v.setAttribute("width","100%");v.setAttribute("height","100%")},
 scenes:[
  {from:0,
   html:'<div class="a head" id="h0" style="font-size:100px">هنوز <em>دستی</em>؟</div>'+
        [0,1,2,3,4].map(function(i){return '<div class="a" id="u0p'+i+'" style="width:300px;height:380px;border-radius:18px;background:#fff;box-shadow:0 10px 20px -10px rgba(0,0,0,.35);border:3px solid #dfe6dd"></div>'}).join('')+
        '<div class="a" id="m0"></div><div class="a" id="u0t" style="font-size:150px">😩</div><div class="a" id="u0c" style="font-size:150px">⏰</div>',
   build:function(){mk("m0","m0","green","bag",300)},
   sfx:[[.3,"pop",.3],[.6,"pop",.2],[.8,"pop",.2],[1.0,"pop",.2],[1.2,"pop",.2],[1.4,"pop",.2],[1.8,"pop",.3]],
   draw:function(u){
    var h=pop(u,.15,.6);set("h0",540,300,h[0],0,h[1]);
    for(var i=0;i<5;i++){var p=pop(u,.6+i*.2);set("u0p"+i,560+(rnd(i)-.5)*80,1000-i*40,p[0],(rnd(i+4)-.5)*24,p[1]);}
    var m=pop(u,.4,.7);set("m0",280,1430+Math.sin(u*3)*8,m[0],Math.sin(u*2)*3,m[1]);life($("m0"),u,0,false);
    var t=pop(u,1.8);set("u0t",800,1450,t[0],0,t[1]);
    var c=pop(u,1.4);set("u0c",840,620,c[0],Math.sin(u*14)*12,c[1]);
   }},
  {from:1,
   html:'<div class="a head" id="h1" style="font-size:96px">این کارها <em>وقت‌گیرن</em></div>'+
        ['📦 اضافه کردن محصول','💸 تغییر قیمت','✍️ نوشتن توضیحات','🎟 ساختن کد تخفیف'].map(function(t,i){return '<div class="a glass" id="u1r'+i+'" style="width:820px;padding:26px 40px;display:flex;justify-content:space-between;align-items:center;font-weight:700;font-size:52px"><span>'+t+'</span><span id="u1x'+i+'" style="position:relative;width:70px;height:70px;font-size:60px"><b id="u1a'+i+'" style="position:absolute;inset:0">❌</b><b id="u1b'+i+'" style="position:absolute;inset:0;opacity:0">✅</b></span></div>'}).join(''),
   sfx:[[.6,"pop",.3],[1.6,"pop",.3],[2.6,"pop",.3],[3.6,"pop",.3],[4.6,"chime",.3]],
   draw:function(u){
    var D=EP.D[1],k=Math.max(1,D/5.6);
    var h=pop(u,.15,.6);set("h1",540,280,h[0],0,h[1]);
    for(var i=0;i<4;i++){var p=pop(u,(.6+i)*k);set("u1r"+i,540,560+i*230,p[0],0,p[1]);var f=seg(u,4.6*k+i*.12,4.8*k+i*.12);$("u1a"+i).style.opacity=1-f;$("u1b"+i).style.opacity=f;$("u1b"+i).style.transform="scale("+(1+.4*Math.sin(f*Math.PI))+")";}
   }},
  {from:2,
   html:'<div class="a head" id="h2" style="font-size:90px">بسپرش به <em>فروشیار</em></div><div class="a" id="m2"></div>'+
        '<div class="a" id="u2t" style="width:200px;height:200px"></div><div class="a" id="u2b" style="width:200px;height:200px;filter:drop-shadow(0 14px 18px rgba(0,0,0,.25))"></div>'+
        '<div class="a chip" id="c2" style="font-size:46px">💬 فقط با یه پیام</div><div class="a" id="k2w"></div>',
   build:function(){mk("m2","m2","green","bag",420,{hat:true,wand:true});$("u2t").innerHTML=TG_SVG.replace(/tgg/g,"tg19");$("k2w").innerHTML=confetti("k19",30)},
   sfx:[[.3,"pop",.3],[.4,"sparkle",.3],[1.4,"pop",.35],[1.7,"pop",.35],[2.6,"pop",.3]],
   draw:function(u){
    var h=pop(u,.15,.6);set("h2",540,260,h[0],0,h[1]);
    var m=pop(u,.3,.7);set("m2",540,860+Math.sin(u*3)*12,m[0],Math.sin(u*2)*3,m[1]);life($("m2"),u,2,true);
    burst("k19",540,800,u,.4,1.6,300);
    var t=pop(u,1.4),b=pop(u,1.7);set("u2t",380,1320+Math.sin(u*3)*10,t[0],-4,t[1]);set("u2b",700,1320+Math.sin(u*3+1)*10,b[0],4,b[1]);
    var c=pop(u,2.6);set("c2",540,1600,c[0],-2,c[1]);
   }}
 ]
};
