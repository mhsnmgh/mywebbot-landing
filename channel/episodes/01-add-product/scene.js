// Episode 1 — add a product with one message
// D = duration of each voice line (seconds), from vo.wav
EP={
 badge:"قسمت ۱",
 D:[3.239184,5.328979,7.079184,3.631028],
 scenes:[
  /* ---------- line 0: hook ---------- */
  {from:0,
   html:'<div class="a head" id="h0">محصول <em>جدید</em> داری؟</div>'+
        '<div class="a" id="m0"></div><div class="a" id="mug0"></div>'+
        '<div class="a" id="q0" style="font-size:130px;font-weight:900;color:#ff7a8a">؟</div>'+
        '<div class="a" id="plus0" style="width:150px;height:150px;border-radius:50%;background:#3cc164;color:#fff;font-weight:900;font-size:130px;line-height:150px;text-align:center;box-shadow:0 18px 30px -10px rgba(31,110,60,.6)">+</div>'+
        '<div class="a chip" id="c0">📦 افزودن محصول</div>',
   build:function(){mk("m0","m0","green","bag",460,{hat:true});$("mug0").innerHTML=mugSVG(230)},
   sfx:[[.3,"pop",.3],[1.1,"pop",.3],[1.7,"sparkle",.3]],
   draw:function(u){
    var h=pop(u,.2,.6);set("h0",540,380,h[0],0,h[1]);
    var m=pop(u,.3,.7);set("m0",470,1020+Math.sin(u*3)*14,m[0],Math.sin(u*2)*3,m[1]);life($("m0"),u,0,u>1&&u<2.4);
    var g=pop(u,1.1,.6);set("mug0",780,880+Math.sin(u*2.4+1)*20,g[0],8+Math.sin(u*2)*5,g[1]);
    var q=pop(u,.8);set("q0",250,700+Math.sin(u*3)*16,q[0],-12,q[1]);
    var p=pop(u,1.7,.5);set("plus0",860,720,p[0]*(1+.06*Math.sin(u*7)),u*30,p[1]);
    var c=pop(u,2.2);set("c0",540,1560,c[0],-2,c[1]);
   }},
  /* ---------- line 1: chat ---------- */
  {from:1,
   html:'<div class="a head" id="h1" style="font-size:84px">عکس + اسم + قیمت</div>'+
        '<div class="a" id="ph1" style="width:620px;height:1240px"></div>',
   build:function(){
    $("ph1").innerHTML=phoneSVG(620,1240,'<rect x="22" y="22" width="576" height="1196" rx="54" fill="#d9ead6"/>')+
     '<div style="position:absolute;left:22px;top:22px;width:576px;height:1196px;border-radius:54px;overflow:hidden">'+
      '<div style="height:150px;background:#fff;display:flex;align-items:center;gap:18px;padding:60px 30px 0;font-weight:900;font-size:40px;box-shadow:0 4px 10px -6px rgba(0,0,0,.2)"><span id="av1" style="width:84px;height:84px;display:inline-block"></span><div>فروشیار<div style="font-size:26px;color:#3cc164;font-weight:500">آنلاین</div></div></div>'+
      '<div class="a bubble me" id="cb1" style="padding:14px"><div style="width:330px;height:280px;border-radius:24px;background:#fff6d6;display:grid;place-items:center">'+mugSVG(210)+'</div></div>'+
      '<div class="a bubble me" id="cb2" style="font-size:38px">ماگ سرامیکی<br>قیمت: ۲۵۰ هزار تومان<br>موجودی: ۱۲ عدد</div>'+
      '<div class="a" id="ty1" style="background:#fff;border-radius:26px;padding:18px 26px;display:flex;gap:10px"><i class="td" style="width:16px;height:16px;border-radius:50%;background:#7fd88a"></i><i class="td" style="width:16px;height:16px;border-radius:50%;background:#7fd88a"></i><i class="td" style="width:16px;height:16px;border-radius:50%;background:#7fd88a"></i></div>'+
      '<div class="a bubble bot" id="cb3" style="font-size:32px;padding:20px 24px">✅ محصول به سایتت اضافه شد!<div style="margin-top:16px;text-align:center;font-weight:700;color:#2b8fd0;background:#eaf5fc;border-radius:18px;padding:10px">🔗 مشاهده در سایت</div></div>'+
     '</div>';
    mk("av1","av1","green","bag",84);
   },
   sfx:[[.9,"pop",.3],[1.9,"pop",.3],[3.6,"pop",.35],[3.7,"chime",.25]],
   draw:function(u){
    var h=pop(u,.15,.6);set("h1",540,250,h[0],0,h[1]);
    var ph=eo(seg(u,0,.7));set("ph1",540,lerp(2200,1140,ph),1,0,1);
    var a=pop(u,.9),b=pop(u,1.9),ty=seg(u,2.6,2.8)*(1-seg(u,3.4,3.5)),c=pop(u,3.6);
    var R=function(id){return 576-26-$(id).offsetWidth/2},Lf=function(id){return 26+$(id).offsetWidth/2};
    set("cb1",R("cb1"),380,a[0],0,a[1]);set("cb2",R("cb2"),665,b[0],0,b[1]);
    set("ty1",Lf("ty1"),830,1,0,ty);document.querySelectorAll("#ty1 .td").forEach(function(d,i){d.style.transform="translateY("+(Math.sin(u*12-i)*5)+"px)"});
    set("cb3",Lf("cb3"),880,c[0],0,c[1]);
   }},
  /* ---------- line 2: on the site ---------- */
  {from:2,
   html:'<div class="a head" id="h2" style="font-size:84px">چند ثانیه بعد،<br><em>روی سایته!</em></div>'+
        '<div class="a glass" id="site2" style="width:900px;overflow:hidden;padding:0"></div>'+
        '<div class="a" id="fly2"></div>'+
        '<div class="a" id="stamp2" style="font-weight:900;font-size:60px;color:#fff;background:#3cc164;border-radius:24px;padding:10px 34px;white-space:nowrap;box-shadow:0 14px 24px -10px rgba(31,110,60,.6)">✓ منتشر شد</div>'+
        '<div class="a" id="conf2"></div>'+
        '<div class="a chip" id="no2" style="font-size:46px"><span id="lap2" style="display:inline-block;width:90px;height:70px"></span>بدون پیشخوان وردپرس</div>'+
        '<div class="a" id="m2"></div>',
   build:function(){
    $("site2").innerHTML='<div style="height:84px;background:#fff;display:flex;align-items:center;gap:14px;padding:0 28px"><i style="width:20px;height:20px;border-radius:50%;background:#ff7a8a"></i><i style="width:20px;height:20px;border-radius:50%;background:#ffd25e"></i><i style="width:20px;height:20px;border-radius:50%;background:#7fd88a"></i><div style="flex:1;margin-right:20px;height:46px;border-radius:23px;background:#eef3ec;font-family:sans-serif;font-size:26px;line-height:46px;padding-left:22px;color:#5b6b60;direction:ltr">yourshop.ir/shop</div></div>'+
     '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:24px;padding:30px">'+[0,1,2,3,4].map(function(i){return '<div style="height:250px;border-radius:24px;background:'+["#fff6d6","#eaf1ff","#ffeef3","#e9fbe6","#fff6d6"][i]+';display:flex;flex-direction:column;justify-content:flex-end;padding:18px"><div style="height:16px;width:70%;background:#d6dfd6;border-radius:8px"></div><div style="height:16px;width:40%;margin-top:12px;background:#bff0c6;border-radius:8px"></div></div>'}).join('')+'<div style="height:250px;border-radius:24px;border:5px dashed #9fd7a9"></div></div>';
    $("fly2").innerHTML='<div style="width:262px;height:250px;border-radius:24px;background:#fff;box-shadow:0 20px 40px -10px rgba(31,110,60,.5);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;border:5px solid #3cc164">'+mugSVG(130)+'<div style="font-weight:900;font-size:32px">ماگ سرامیکی</div><div style="font-weight:700;font-size:30px;color:#2f9e57">۲۵۰٬۰۰۰ تومان</div></div>';
    $("conf2").innerHTML=confetti("k2",40);
    $("lap2").innerHTML='<svg viewBox="0 0 90 70" width="90" height="70"><rect x="12" y="4" width="66" height="44" rx="6" fill="#2c3338"/><rect x="17" y="9" width="56" height="34" rx="3" fill="#f0f0f1"/><path d="M2 52 H88 L82 62 H8Z" fill="#9aa1a7"/><path d="M20 8 L70 60 M70 8 L20 60" stroke="#ff4d6a" stroke-width="9" stroke-linecap="round"/></svg>';
    mk("m2","m2","green","bag",300,{hat:true,wand:true});
   },
   sfx:[[1.5,"whoosh",.25],[2.5,"pop",.4],[2.6,"chime",.35],[2.6,"sparkle",.3],[4.4,"pop",.35]],
   draw:function(u){
    var h=pop(u,.15,.6);set("h2",540,300,h[0],0,h[1]);
    var si=eo(seg(u,.2,.9));set("site2",540,lerp(1300,920,si),1,0,si);
    // card flies from below into the empty (last) slot: grid cell 6 → bottom-left of the grid in RTL
    var f=seg(u,1.4,2.5),fe=eio(f),tx=280,ty=1110;
    set("fly2",lerp(540,tx,fe),lerp(2050,ty,fe)-Math.sin(f*Math.PI)*260,lerp(.6,1,fe),lerp(-25,0,fe),f>0?1:0);
    var st=pop(u,2.5,.4);set("stamp2",700,690,st[0]*(1.6-.6*cl(st[0])),-8,st[1]);
    burst("k2",tx,ty,u,2.5,1.6,260);
    var m=pop(u,3.4,.6);set("m2",870,1580+Math.sin(u*3)*12,m[0],Math.sin(u*2)*4,m[1]);life($("m2"),u,1,u>3.6&&u<5);
    var n=pop(u,4.4,.6);set("no2",400,1610,n[0],-2,n[1]);
   }}
 ]
};
