// Episode 24 — instead of hiring someone: Foroushyar works around the clock, costs much less
EP={
 badge:"قسمت ۲۴",
 D:[3.4,4.6,6.8,4.5],
 scenes:[
  {from:0,
   html:'<div class="a head" id="h0" style="font-size:96px">دنبال <em>استخدامی؟</em></div>'+
        '<div class="a glass" id="e0a" style="width:640px;padding:30px 40px;text-align:center"><div style="font-size:120px">🧑‍💼</div><div style="font-weight:900;font-size:50px">آگهی استخدام</div><div style="font-weight:500;font-size:36px;color:#3d4a42;margin-top:8px">مسئول سایت فروشگاه</div></div>'+
        '<div class="a" id="m0"></div>'+['💰 حقوق','📅 مرخصی','🎓 آموزش'].map(function(t,i){return '<div class="a chip" id="e0c'+i+'" style="font-size:42px">'+t+'</div>'}).join(''),
   build:function(){mk("m0","m0","green","bag",280)},
   sfx:[[.3,"pop",.3],[.6,"pop",.3],[1.4,"pop",.25],[1.8,"pop",.25],[2.2,"pop",.25]],
   draw:function(u){
    var h=pop(u,.15,.6);set("h0",540,300,h[0],0,h[1]);
    var a=pop(u,.6,.7);set("e0a",540,760,a[0],-2,a[1]);
    var m=pop(u,1.0,.7);set("m0",300,1360+Math.sin(u*3)*10,m[0],Math.sin(u*2)*3,m[1]);life($("m0"),u,0,false);
    for(var i=0;i<3;i++){var c=pop(u,1.4+i*.4);set("e0c"+i,760,1180+i*150,c[0],i%2?3:-3,c[1]);}
   }},
  {from:1,
   html:'<div class="a head" id="h1" style="font-size:96px"><em>شبانه‌روزی</em> آماده‌ست</div>'+
        '<div class="a" id="e1clk" style="width:420px;height:420px;border-radius:50%;background:#fff;border:14px solid #2f9e57;box-shadow:0 30px 50px -20px rgba(31,110,60,.4)"><div id="e1h" style="position:absolute;left:50%;top:50%;width:14px;height:130px;margin-left:-7px;margin-top:-130px;background:#163222;border-radius:7px;transform-origin:50% 100%"></div><div id="e1m" style="position:absolute;left:50%;top:50%;width:10px;height:170px;margin-left:-5px;margin-top:-170px;background:#3cc164;border-radius:5px;transform-origin:50% 100%"></div></div>'+
        '<div class="a" id="e1sun" style="font-size:120px">☀️</div><div class="a" id="e1moon" style="font-size:120px">🌙</div><div class="a" id="m1"></div>'+
        '<div class="a chip" id="c1a" style="font-size:44px">🏖 بدون مرخصی</div><div class="a chip" id="c1b" style="font-size:44px">💪 بدون خستگی</div>',
   build:function(){mk("m1","m1","green","bag",260,{hat:true})},
   sfx:[[.3,"pop",.3],[.6,"pop",.3],[2.2,"pop",.3],[3.0,"pop",.3]],
   draw:function(u){
    var D=EP.D[1],k=Math.max(1,D/4.6);
    var h=pop(u,.15,.6);set("h1",540,270,h[0],0,h[1]);
    var c=pop(u,.6,.7);set("e1clk",540,760,c[0],0,c[1]);
    $("e1m").style.transform="rotate("+(u*360)+"deg)";$("e1h").style.transform="rotate("+(u*30)+"deg)";
    var s=Math.sin(u*1.6);set("e1sun",540+Math.cos(u*1.6)*330,760-Math.abs(s)*0+s*330,c[0]*.9,0,c[1]);set("e1moon",540-Math.cos(u*1.6)*330,760-s*330,c[0]*.9,0,c[1]);
    var m=pop(u,1.0,.7);set("m1",540,1360+Math.sin(u*3)*10,m[0],Math.sin(u*2)*3,m[1]);life($("m1"),u,1,true);
    var a=pop(u,2.2*k),b=pop(u,3.0*k);set("c1a",300,1650,a[0],-3,a[1]);set("c1b",780,1650,b[0],3,b[1]);
   }},
  {from:2,
   html:'<div class="a head" id="h2" style="font-size:90px">هزینه‌ی <em>خیلی کمتر</em></div>'+
        ['📦 محصول','💸 قیمت','✍️ توضیحات','🎟 کد تخفیف'].map(function(t,i){return '<div class="a chip" id="e2c'+i+'" style="font-size:44px">'+t+'</div>'}).join('')+
        '<div class="a" id="e2b0" style="width:200px;border-radius:24px 24px 8px 8px;background:linear-gradient(180deg,#ffa9c0,#e8577e)"></div><div class="a" id="e2b1" style="width:200px;border-radius:24px 24px 8px 8px;background:linear-gradient(180deg,#7fd88a,#2f9e57)"></div>'+
        '<div class="a sub" id="e2l0" style="font-weight:900;font-size:42px">🧑‍💼 کارمند</div><div class="a sub" id="e2l1" style="font-weight:900;font-size:42px;color:#2f9e57">🛍 فروشیار</div><div class="a" id="m2"></div>',
   build:function(){mk("m2","m2","green","bag",220,{hat:true,wand:true})},
   sfx:[[.3,"pop",.3],[.6,"pop",.25],[.9,"pop",.25],[1.2,"pop",.25],[1.5,"pop",.25],[3.0,"pop",.3],[3.6,"pop",.3],[4.0,"chime",.3]],
   draw:function(u){
    var D=EP.D[2],k=Math.max(1,D/6.8);
    var h=pop(u,.15,.6);set("h2",540,260,h[0],0,h[1]);
    for(var i=0;i<4;i++){var p=pop(u,.6+i*.3);set("e2c"+i,i%2?760:320,480+Math.floor(i/2)*140,p[0],i%2?2:-2,p[1]);}
    var H=[620,170];for(var i=0;i<2;i++){var g=eo(seg(u,(3.0+i*.6)*k,(3.8+i*.6)*k)),hh=Math.max(1,H[i]*g);$("e2b"+i).style.height=hh+"px";set("e2b"+i,i?720:360,1540-hh/2,1,0,g>0?1:0);var l=pop(u,(3.0+i*.6)*k);set("e2l"+i,i?720:360,1610,l[0],0,l[1]);}
    var m=pop(u,4.0*k,.6);set("m2",720,1250+Math.sin(u*3)*10,m[0],Math.sin(u*2)*4,m[1]);life($("m2"),u,2,true);
   }}
 ]
};
