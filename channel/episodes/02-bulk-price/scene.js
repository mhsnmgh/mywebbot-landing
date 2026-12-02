// Episode 2 — bulk price update (Excel file or one message)
EP={
 badge:"قسمت ۲",
 D:[4.91102,6.530612,8.045714,3.474286],
 scenes:[
  /* ---------- line 0: hook ---------- */
  {from:0,
   html:'<style>.tag{font-weight:900;font-size:44px;color:#163222;background:#fff;border-radius:18px;padding:12px 26px 12px 40px;white-space:nowrap;box-shadow:0 14px 26px -12px rgba(22,50,34,.4)}.tag:before{content:"";position:absolute;left:14px;top:50%;width:14px;height:14px;margin-top:-7px;border-radius:50%;background:#eef3ec}</style>'+
        '<div class="a head" id="h0">قیمت‌ها <em>عوض شد!</em></div>'+
        '<div class="a" id="chart0"></div>'+
        '<div class="a" id="m0"></div>'+
        '<div class="a tag" id="t0a">۲۵۰٬۰۰۰ ؟</div><div class="a tag" id="t0b">۴۲۰٬۰۰۰ ؟</div><div class="a tag" id="t0c">۱٬۲۰۰٬۰۰۰ ؟</div>'+
        '<div class="a chip" id="c0">😰 ۴۸ محصول، یکی‌یکی؟</div>',
   build:function(){
    mk("m0","m0","green","bag",380,{hat:true});
    $("chart0").innerHTML='<svg width="760" height="460" viewBox="0 0 760 460"><rect width="760" height="460" rx="40" fill="#fff" opacity=".8"/>'+
     [0,1,2,3].map(function(i){return '<line x1="60" x2="700" y1="'+(90+i*90)+'" y2="'+(90+i*90)+'" stroke="#e3eee2" stroke-width="4"/>'}).join('')+
     '<path id="cl0" d="M60 380 L170 340 L280 360 L390 260 L500 280 L610 150 L700 70" fill="none" stroke="#ff4d6a" stroke-width="14" stroke-linecap="round" stroke-linejoin="round" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="1"/>'+
     '<path id="ca0" d="M664 60 L712 62 L700 108" fill="none" stroke="#ff4d6a" stroke-width="14" stroke-linecap="round" stroke-linejoin="round" opacity="0"/></svg>';
   },
   sfx:[[.3,"pop",.3],[.8,"whoosh",.25],[2.0,"pop",.3],[2.4,"pop",.3],[2.8,"pop",.3],[3.6,"pop",.3]],
   draw:function(u){
    var h=pop(u,.2,.6);set("h0",540,330,h[0],0,h[1]);
    var c=eo(seg(u,.3,.8));set("chart0",540,lerp(900,760,c),1,0,c);
    $("cl0").setAttribute("stroke-dashoffset",1-eio(seg(u,.8,2.0)));$("ca0").setAttribute("opacity",seg(u,1.9,2.1));
    var m=pop(u,1.0,.7);set("m0",300,1360+Math.sin(u*3)*14,m[0],Math.sin(u*6)*4,m[1]);life($("m0"),u,0,false);
    [["t0a",760,1180,2.0,-6],["t0b",820,1350,2.4,5],["t0c",740,1520,2.8,-3]].forEach(function(x){var p=pop(u,x[3]);set(x[0],x[1]+Math.sin(u*4+x[3])*8,x[2],p[0],x[4]+Math.sin(u*5+x[3])*3,p[1])});
    var cc=pop(u,3.6);set("c0",540,1740,cc[0],-2,cc[1]);
   }},
  /* ---------- line 1: excel or a message ---------- */
  {from:1,
   html:'<div class="a head" id="h1" style="font-size:84px">یه <em>اکسل</em>، یا یه <em>پیام</em></div>'+
        '<div class="a" id="ph1" style="width:620px;height:1240px"></div>',
   build:function(){
    var xl='<svg width="70" height="82" viewBox="0 0 85 100"><path d="M8 0 H58 L85 27 V92 Q85 100 77 100 H8 Q0 100 0 92 V8 Q0 0 8 0Z" fill="#1f6e3c"/><path d="M58 0 V20 Q58 27 65 27 H85Z" fill="#7fd88a"/><text x="42" y="74" text-anchor="middle" font-family="sans-serif" font-weight="900" font-size="38" fill="#fff">X</text></svg>';
    $("ph1").innerHTML=phoneSVG(620,1240,'<rect x="22" y="22" width="576" height="1196" rx="54" fill="#d9ead6"/>')+
     '<div style="position:absolute;left:22px;top:22px;width:576px;height:1196px;border-radius:54px;overflow:hidden">'+
      '<div style="height:150px;background:#fff;display:flex;align-items:center;gap:18px;padding:60px 30px 0;font-weight:900;font-size:40px;box-shadow:0 4px 10px -6px rgba(0,0,0,.2)"><span id="av1" style="width:84px;height:84px;display:inline-block"></span><div>فروشیار<div style="font-size:26px;color:#3cc164;font-weight:500">آنلاین</div></div></div>'+
      '<div class="a bubble me" id="cb1" style="display:flex;align-items:center;gap:18px;font-size:34px">'+xl+'<div><div style="font-family:sans-serif;font-weight:700;direction:ltr;text-align:right">prices.xlsx</div><div style="font-size:26px;color:#5b6b60">۴۸ محصول · ۱۲ کیلوبایت</div></div></div>'+
      '<div class="a" id="or1" style="font-weight:900;font-size:34px;color:#5b6b60;background:#fff;border-radius:99px;padding:6px 26px">یا</div>'+
      '<div class="a bubble me" id="cb2" style="font-size:36px">قیمت همه‌ی ماگ‌ها بشه<br>۲۸۰ هزار تومان</div>'+
      '<div class="a" id="ty1" style="background:#fff;border-radius:26px;padding:18px 26px;display:flex;gap:10px"><i class="td" style="width:16px;height:16px;border-radius:50%;background:#7fd88a"></i><i class="td" style="width:16px;height:16px;border-radius:50%;background:#7fd88a"></i><i class="td" style="width:16px;height:16px;border-radius:50%;background:#7fd88a"></i></div>'+
      '<div class="a bubble bot" id="cb3" style="font-size:32px;padding:20px 24px">✅ قیمت‌ها به‌روز شد!<div style="margin-top:10px;font-size:28px;color:#5b6b60">۴۸ محصول · کمتر از ۱ دقیقه</div></div>'+
     '</div>';
    mk("av1","av1","green","bag",84);
   },
   sfx:[[1.0,"pop",.3],[2.0,"pop",.25],[2.7,"pop",.3],[4.6,"pop",.35],[4.7,"chime",.25]],
   draw:function(u){
    var h=pop(u,.15,.6);set("h1",540,250,h[0],0,h[1]);
    var ph=eo(seg(u,0,.7));set("ph1",540,lerp(2200,1140,ph),1,0,1);
    var R=function(id){return 576-26-$(id).offsetWidth/2},Lf=function(id){return 26+$(id).offsetWidth/2};
    var a=pop(u,1.0),o=pop(u,2.0,.4),b=pop(u,2.7),ty=seg(u,3.7,3.9)*(1-seg(u,4.5,4.6)),c=pop(u,4.6);
    set("cb1",R("cb1"),300,a[0],0,a[1]);set("or1",288,430,o[0],0,o[1]);set("cb2",R("cb2"),560,b[0],0,b[1]);
    set("ty1",Lf("ty1"),760,1,0,ty);document.querySelectorAll("#ty1 .td").forEach(function(d,i){d.style.transform="translateY("+(Math.sin(u*12-i)*5)+"px)"});
    set("cb3",Lf("cb3"),780,c[0],0,c[1]);
   }},
  /* ---------- line 2: all prices flip ---------- */
  {from:2,
   html:'<style>.row{display:flex;align-items:center;justify-content:space-between;height:96px;padding:0 44px;font-size:44px;font-weight:700;border-bottom:2px solid #e3eee2;position:relative}'+
        '.row .p{font-weight:900;position:relative;width:280px;height:64px;overflow:hidden;text-align:left}.row .p span{position:absolute;left:0;top:0;line-height:64px;white-space:nowrap}'+
        '.row .old{color:#9aa79e}.row .new{color:#2f9e57}.row .hl{position:absolute;inset:4px 10px;border-radius:18px;background:#bff0c6;z-index:0}.row > *{z-index:1}</style>'+
        '<div class="a head" id="h2" style="font-size:84px">همه <em>یک‌جا</em> به‌روز شد</div>'+
        '<div class="a glass" id="sh2" style="width:920px;overflow:hidden;padding-bottom:10px"></div>'+
        '<div class="a" id="cnt2" style="font-weight:900;font-size:64px;color:#fff;background:#2f9e57;border-radius:28px;padding:12px 38px;white-space:nowrap;box-shadow:0 16px 28px -10px rgba(31,110,60,.6)"></div>'+
        '<div class="a chip" id="day2" style="font-size:46px">🗓️ کار یه روز ← ⚡ چند دقیقه</div>'+
        '<div class="a" id="m2"></div><div class="a" id="k2w"></div>',
   build:function(){
    var items=[["ماگ سرامیکی","۲۵۰٬۰۰۰","۲۸۰٬۰۰۰"],["تی‌شرت نخی","۴۲۰٬۰۰۰","۴۵۰٬۰۰۰"],["کتاب داستان","۱۸۰٬۰۰۰","۱۹۵٬۰۰۰"],["کفش اسپرت","۱٬۲۰۰٬۰۰۰","۱٬۳۵۰٬۰۰۰"],["عطر گل‌یاس","۹۵۰٬۰۰۰","۹۹۰٬۰۰۰"],["کیف چرمی","۸۹۰٬۰۰۰","۹۴۰٬۰۰۰"],["شال پشمی","۳۶۰٬۰۰۰","۳۹۰٬۰۰۰"]];
    var s='<div style="height:104px;background:linear-gradient(90deg,#2f9e57,#3cc164);color:#fff;display:flex;align-items:center;justify-content:space-between;padding:0 44px;font-weight:900;font-size:46px"><span>🛒 محصولات سایت</span><span style="font-size:34px;opacity:.9">قیمت (تومان)</span></div>';
    items.forEach(function(it,i){s+='<div class="row"><div class="hl" id="hl'+i+'"></div><span>'+it[0]+'</span><div class="p"><span class="old" id="po'+i+'">'+it[1]+'</span><span class="new" id="pn'+i+'">'+it[2]+'</span></div><span id="ck'+i+'" style="position:absolute;right:-4px;font-size:42px;color:#2f9e57;font-weight:900">✓</span></div>'});
    $("sh2").innerHTML=s;
    mk("m2","m2","green","bag",300,{hat:true,wand:true});
    $("k2w").innerHTML=confetti("k2",36);
   },
   sfx:[[1.0,"pop",.22],[1.4,"pop",.22],[1.8,"pop",.22],[2.2,"pop",.22],[2.6,"pop",.22],[3.0,"pop",.22],[3.4,"pop",.22],[4.0,"chime",.35],[4.0,"sparkle",.3],[5.4,"pop",.35]],
   draw:function(u){
    var h=pop(u,.15,.6);set("h2",540,260,h[0],0,h[1]);
    var sh=eo(seg(u,.2,.9));set("sh2",540,lerp(1250,860,sh),1,0,sh);
    var n=0;
    for(var i=0;i<7;i++){var a=1.0+i*.4,c=seg(u,a,a+.35);if(c>=1)n++;
     $("po"+i).style.transform="translateY("+(-c*64)+"px)";$("po"+i).style.opacity=1-c;
     $("pn"+i).style.transform="translateY("+((1-c)*64)+"px)";$("pn"+i).style.opacity=c;
     $("hl"+i).style.opacity=Math.sin(c*Math.PI)*.9+(c>=1?.25:0);
     var k=pop(u,a+.3,.35);$("ck"+i).style.transform="scale("+k[0]+")";$("ck"+i).style.opacity=k[1];}
    var tot=Math.round(48*eo(seg(u,1.0,4.0)));
    var ct=pop(u,1.0,.5);$("cnt2").textContent="✓ "+fa(tot)+" از ۴۸ محصول";set("cnt2",540,1430,ct[0]*(tot===48?1+.06*Math.sin(u*8)*(1-seg(u,4.2,5)):1),-2,ct[1]);
    burst("k2",540,1430,u,4.0,1.6,300);
    var m=pop(u,4.6,.6);set("m2",880,1640+Math.sin(u*3)*12,m[0],Math.sin(u*2)*4,m[1]);life($("m2"),u,1,u>4.8&&u<6.5);
    var d=pop(u,5.4,.6);set("day2",440,1660,d[0],-2,d[1]);
   }}
 ]
};
