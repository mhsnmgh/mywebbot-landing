// Episode 3 — bulk product import from an Excel file
var XL_ICON='<svg width="70" height="82" viewBox="0 0 85 100"><path d="M8 0 H58 L85 27 V92 Q85 100 77 100 H8 Q0 100 0 92 V8 Q0 0 8 0Z" fill="#1f6e3c"/><path d="M58 0 V20 Q58 27 65 27 H85Z" fill="#7fd88a"/><text x="42" y="74" text-anchor="middle" font-family="sans-serif" font-weight="900" font-size="38" fill="#fff">X</text></svg>';
var E3_ITEMS=[["ماگ سرامیکی","۲۸۰٬۰۰۰","#ffeef3"],["تی‌شرت نخی","۴۵۰٬۰۰۰","#eaf1ff"],["کتاب داستان","۱۹۵٬۰۰۰","#fff6d6"],["کفش اسپرت","۱٬۳۵۰٬۰۰۰","#e9fbe6"],["عطر گل‌یاس","۹۹۰٬۰۰۰","#ffeef3"],["کیف چرمی","۹۴۰٬۰۰۰","#fff6d6"],["شال پشمی","۳۹۰٬۰۰۰","#eaf1ff"],["کلاه بافتنی","۲۲۰٬۰۰۰","#e9fbe6"],["دفترچه","۸۵٬۰۰۰","#fff6d6"]];
var E3_CHAT=[
 {who:"me",t:1.0,y:330,style:"display:flex;align-items:center;gap:18px",html:XL_ICON+'<div><div style="font-family:sans-serif;font-weight:700;direction:ltr;text-align:right">products.xlsx</div><div style="font-size:26px;color:#5b6b60">۳۰ محصول · ۱۸ کیلوبایت</div></div>'},
 {who:"bot",t:3.0,y:560,style:"font-size:32px;padding:20px 24px",html:'✅ ۳۰ محصول ساخته شد!<div style="margin-top:14px;text-align:center;font-weight:700;color:#2b8fd0;background:#eaf5fc;border-radius:18px;padding:10px">🔗 مشاهده در سایت</div>'}
];
EP={
 badge:"قسمت ۳",
 D:[4,5,7,3.2],
 scenes:[
  /* ---------- line 0: hook — a pile of boxes ---------- */
  {from:0,
   html:'<div class="a head" id="h0">ده‌ها <em>محصول جدید</em>؟</div>'+
        [0,1,2,3,4,5,6,7,8].map(function(i){return '<div class="a" id="bx'+i+'"></div>'}).join('')+
        '<div class="a" id="m0"></div>'+
        '<div class="a chip" id="c0">😩 یکی‌یکی وارد کنم؟</div>',
   build:function(){
    for(var i=0;i<9;i++)$("bx"+i).innerHTML='<svg width="170" height="150" viewBox="0 0 170 150"><rect x="5" y="20" width="160" height="125" rx="14" fill="'+["#e8c49a","#dcb282","#f0d2ad"][i%3]+'"/><rect x="5" y="20" width="160" height="34" rx="12" fill="#c9995f"/><rect x="72" y="20" width="26" height="125" fill="#fff" opacity=".5"/><text x="85" y="118" text-anchor="middle" font-family="Kamand" font-weight="900" font-size="40" fill="#8a5a24" opacity=".7">'+fa(i+1)+'</text></svg>';
    mk("m0","m0","green","bag",340,{hat:true});
   },
   sfx:[[.3,"pop",.3],[.8,"pop",.2],[1.1,"pop",.2],[1.4,"pop",.2],[1.7,"pop",.2],[2.0,"pop",.2],[3.0,"pop",.3]],
   draw:function(u){
    var h=pop(u,.2,.6);set("h0",540,330,h[0],0,h[1]);
    // boxes drop into a pyramid on the right
    var P=[[560,1430],[730,1430],[900,1430],[645,1290],[815,1290],[730,1150],[560,1150],[900,1150],[730,1010]];
    for(var i=0;i<9;i++){var a=.6+i*.25,f=seg(u,a,a+.45),b=back(f);set("bx"+i,P[i][0]+Math.sin(u*2+i)*3,lerp(500,P[i][1],Math.min(b,1.02)),1,(i%2?4:-4)*(1-f)+Math.sin(u*3+i)*1.5,f>0?1:0);}
    var m=pop(u,.5,.7);set("m0",250,1300+Math.sin(u*3)*12,m[0],Math.sin(u*7)*3,m[1]);life($("m0"),u,0,false);
    var c=pop(u,3.0);set("c0",540,1680,c[0],-2,c[1]);
   }},
  /* ---------- line 1: send one Excel file ---------- */
  chatScene(1,'فقط یه فایل <em>اکسل</em>',E3_CHAT),
  /* ---------- line 2: sheet rows become products on the site ---------- */
  {from:2,
   html:'<div class="a head" id="h2" style="font-size:84px">همه <em>یک‌جا</em> روی سایت</div>'+
        '<div class="a glass" id="sheet2" style="width:900px;overflow:hidden;padding:0"></div>'+
        '<div class="a glass" id="site2" style="width:900px;overflow:hidden;padding:0"></div>'+
        '<div class="a" id="cnt2" style="font-weight:900;font-size:56px;color:#fff;background:#2f9e57;border-radius:28px;padding:10px 34px;white-space:nowrap;box-shadow:0 16px 28px -10px rgba(31,110,60,.6)"></div>'+
        '<div class="a chip" id="no2" style="font-size:42px">🙅 بدون حتی یه کلیک توی پیشخوان</div><div class="a" id="k2w"></div>',
   build:function(){
    var s='<div style="height:84px;background:linear-gradient(90deg,#1f6e3c,#2f9e57);color:#fff;display:flex;align-items:center;justify-content:space-between;padding:0 36px;font-weight:900;font-size:38px"><span>📊 products.xlsx</span><span style="font-size:30px;opacity:.85">۳۰ ردیف</span></div>';
    E3_ITEMS.slice(0,4).forEach(function(it,i){s+='<div id="r'+i+'" style="display:flex;justify-content:space-between;align-items:center;height:68px;padding:0 36px;font-size:36px;font-weight:700;border-bottom:2px solid #e3eee2"><span>'+it[0]+'</span><span style="font-weight:900;color:#2f9e57">'+it[1]+'</span></div>'});
    $("sheet2").innerHTML=s;
    var g='<div style="height:70px;background:#fff;display:flex;align-items:center;gap:12px;padding:0 24px"><i style="width:18px;height:18px;border-radius:50%;background:#ff7a8a"></i><i style="width:18px;height:18px;border-radius:50%;background:#ffd25e"></i><i style="width:18px;height:18px;border-radius:50%;background:#7fd88a"></i><div style="flex:1;margin-right:16px;height:40px;border-radius:20px;background:#eef3ec;font-family:sans-serif;font-size:24px;line-height:40px;padding-left:20px;color:#5b6b60;direction:ltr">yourshop.ir/shop</div></div><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:18px;padding:22px">';
    E3_ITEMS.forEach(function(it,i){g+='<div id="pc'+i+'" style="height:190px;border-radius:20px;background:'+it[2]+';display:flex;flex-direction:column;align-items:center;justify-content:flex-end;padding:14px;border:4px solid #3cc164"><div style="font-size:60px;line-height:1;margin-bottom:auto;margin-top:14px">'+["☕","👕","📘","👟","🌸","👜","🧣","🧢","📒"][i]+'</div><div style="font-weight:900;font-size:28px">'+it[0]+'</div><div style="font-weight:700;font-size:24px;color:#2f9e57">'+it[1]+'</div></div>'});
    $("site2").innerHTML=g+'</div>';
    $("k2w").innerHTML=confetti("k3",36);
   },
   sfx:[[1.2,"pop",.2],[1.5,"pop",.2],[1.8,"pop",.2],[2.1,"pop",.2],[2.4,"pop",.2],[2.7,"pop",.2],[3.0,"pop",.2],[3.3,"pop",.2],[3.6,"pop",.2],[4.0,"chime",.35],[4.0,"sparkle",.3],[5.0,"pop",.35]],
   draw:function(u){
    var h=pop(u,.15,.6);set("h2",540,250,h[0],0,h[1]);
    var a=eo(seg(u,.2,.8));set("sheet2",540,lerp(300,560,a),.9,0,a);
    for(var i=0;i<4;i++){var r=seg(u,1.0+i*.6,1.3+i*.6);$("r"+i).style.background="rgba(191,240,198,"+(Math.sin(r*Math.PI)*.9)+")";}
    var b=eo(seg(u,.5,1.1));set("site2",540,lerp(1700,1210,b),1,0,b);
    for(var i=0;i<9;i++){var p=pop(u,1.2+i*.3,.45);$("pc"+i).style.transform="scale("+p[0]+")";$("pc"+i).style.opacity=p[1];}
    var n=Math.round(30*eo(seg(u,1.2,4.0))),c=pop(u,1.2,.5);$("cnt2").textContent="✓ "+fa(n)+" محصول ساخته شد";
    set("cnt2",540,1700,c[0]*(n===30?1+.05*Math.sin(u*8)*(1-seg(u,4.2,5)):1),-2,c[1]);
    burst("k3",540,1210,u,4.0,1.6,320);
    var d=pop(u,5.0,.6);set("no2",540,1820,d[0],0,d[1]);
   }}
 ]
};
