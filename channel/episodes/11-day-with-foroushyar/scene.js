// Episode 11 — a working day with Foroushyar (Excel import, price change, discount code)
function E11ticket(w){return '<svg width="'+w+'" height="'+(w*200/420)+'" viewBox="0 0 420 200"><path d="M24 0 H396 Q420 0 420 24 V70 Q392 70 392 100 Q392 130 420 130 V176 Q420 200 396 200 H24 Q0 200 0 176 V130 Q28 130 28 100 Q28 70 0 70 V24 Q0 0 24 0Z" fill="#e8577e"/><line x1="130" y1="20" x2="130" y2="180" stroke="#fff" stroke-width="5" stroke-dasharray="12 10"/><text x="66" y="122" text-anchor="middle" font-family="Kamand" font-weight="900" font-size="56" fill="#fff">٪۱۵</text><text x="272" y="92" text-anchor="middle" font-family="Kamand" font-weight="900" font-size="46" fill="#fff">کد تخفیف</text><text x="272" y="150" text-anchor="middle" font-family="sans-serif" font-weight="800" font-size="36" fill="#fff" letter-spacing="3">NIGHT15</text></svg>'}
function E11xls(s){return '<svg width="'+s+'" height="'+s+'" viewBox="0 0 100 100"><rect x="14" y="6" width="72" height="88" rx="10" fill="#1f8a4c"/><rect x="24" y="22" width="52" height="58" rx="4" fill="#fff"/><path d="M24 41 H76 M24 60 H76 M45 22 V80" stroke="#1f8a4c" stroke-width="3"/><text x="50" y="104" text-anchor="middle" font-family="sans-serif" font-weight="900" font-size="0">x</text></svg>'}
function E11card(id,icon,when,body,res){return '<div class="a glass" id="'+id+'" style="width:900px;height:250px;display:flex;align-items:center;gap:30px;padding:0 40px">'+
 '<div style="flex:0 0 150px;text-align:center"><div style="font-size:90px;line-height:1">'+icon+'</div><div style="font-weight:900;font-size:44px">'+when+'</div></div>'+
 '<div style="flex:1;font-weight:700;font-size:40px;line-height:1.4">'+body+'<div style="color:#2f9e57;font-size:40px">'+res+'</div></div></div>'}
EP={
 badge:"قسمت ۱۱",
 D:[2.8,7.0,6.5,4.5],
 scenes:[
  {from:0,
   html:'<div class="a head" id="h0">یه روز با <em>فروشیار</em></div>'+
        '<div class="a" id="sun0" style="font-size:200px">☀️</div><div class="a" id="moon0" style="font-size:170px">🌙</div>'+
        '<div class="a" id="m0"></div><div class="a chip" id="c0">⏰ از صبح تا شب</div>',
   build:function(){mk("m0","m0","green","bag",440,{hat:true})},
   sfx:[[.3,"pop",.3],[.7,"pop",.3],[1.2,"pop",.3],[1.8,"pop",.3]],
   draw:function(u){
    var h=pop(u,.15,.6);set("h0",540,360,h[0],0,h[1]);
    var s=pop(u,.7),mo=pop(u,1.2);set("sun0",230,700+Math.sin(u*2)*12,s[0],u*20,s[1]);set("moon0",850,700+Math.sin(u*2+1)*12,mo[0],-10,mo[1]);
    var m=pop(u,.3,.7);set("m0",540,1060+Math.sin(u*3)*14,m[0],Math.sin(u*2)*4,m[1]);life($("m0"),u,0,u>.8&&u<2);
    var c=pop(u,1.8);set("c0",540,1600,c[0],-2,c[1]);
   }},
  {from:1,
   html:'<div class="a head" id="h1" style="font-size:84px">صبح تا <em>ظهر</em></div>'+
        E11card("cd1a","☀️","صبح",'<span id="xl1" style="display:inline-block;vertical-align:middle;width:70px;height:70px"></span> فایل اکسل محصولات','✓ ۲۴ محصول جدید روی سایت')+
        E11card("cd1b","🌤","ظهر",'💬 «قیمت‌ها ۱۰٪ بیشتر بشه»','✓ همه‌ی قیمت‌ها بِه‌روز شد')+
        '<div class="a" id="m1"></div><div class="a" id="pk1" style="font-size:120px">📦</div>',
   build:function(){$("xl1").innerHTML=E11xls(70);mk("m1","m1","green","bag",300,{hat:true,wand:true})},
   sfx:[[.5,"pop",.35],[1.6,"chime",.25],[3.8,"pop",.35],[4.9,"chime",.25]],
   draw:function(u){
    var D=EP.D[1],k=Math.max(1,D/7);
    var h=pop(u,.15,.6);set("h1",540,250,h[0],0,h[1]);
    var a=pop(u,.5,.6);set("cd1a",540,620,a[0],0,a[1]);
    var b=pop(u,3.6*k,.6);set("cd1b",540,940,b[0],0,b[1]);
    var m=pop(u,.9,.6);set("m1",540,1420+Math.sin(u*3)*12,m[0],Math.sin(u*2)*3,m[1]);life($("m1"),u,1,u>3.6*k&&u<4.8*k);
    var p=pop(u,1.6);set("pk1",820,1340+Math.sin(u*4)*16,p[0],10,p[1]);
   }},
  {from:2,
   html:'<div class="a head" id="h2" style="font-size:84px">شب، <em>کد تخفیف</em></div>'+
        '<div class="a" id="tk2"></div><div class="a" id="moon2" style="font-size:150px">🌙</div><div class="a" id="m2"></div>'+
        '<div class="a chip" id="c2" style="font-size:46px;background:#163222;color:#fff">📱 همه‌ش از توی گوشی</div>'+
        '<div class="a chip" id="c3" style="font-size:42px">💻 بدون نشستن پشت لپ‌تاپ</div><div class="a" id="k2w"></div>',
   build:function(){$("tk2").innerHTML=E11ticket(620);mk("m2","m2","green","bag",300,{hat:true});$("k2w").innerHTML=confetti("k11",36)},
   sfx:[[.4,"pop",.35],[.5,"sparkle",.3],[2.6,"pop",.35],[2.7,"chime",.3],[3.9,"pop",.3]],
   draw:function(u){
    var D=EP.D[2],k=Math.max(1,D/6.5);
    var h=pop(u,.15,.6);set("h2",540,250,h[0],0,h[1]);
    var mo=pop(u,.2);set("moon2",880,470+Math.sin(u*2)*10,mo[0],-10,mo[1]);
    var t=pop(u,.4,.7);set("tk2",540,700+Math.sin(u*2)*10,t[0],-4+Math.sin(u*1.5)*2,t[1]);
    var m=pop(u,.8,.6);set("m2",540,1110+Math.sin(u*3)*10,m[0],Math.sin(u*2)*4,m[1]);life($("m2"),u,2,u>2.6*k);
    burst("k11",540,1100,u,2.6*k,1.6,320);
    var c=pop(u,2.6*k);set("c2",540,1500,c[0],-2,c[1]);
    var d=pop(u,3.9*k);set("c3",540,1680,d[0],2,d[1]);
   }}
 ]
};
