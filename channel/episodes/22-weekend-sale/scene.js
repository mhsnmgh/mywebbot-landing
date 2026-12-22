// Episode 22 — quick weekend sale: lower some prices + create a discount code
function E22ticket(w){return '<svg width="'+w+'" height="'+(w*200/420)+'" viewBox="0 0 420 200"><path d="M24 0 H396 Q420 0 420 24 V70 Q392 70 392 100 Q392 130 420 130 V176 Q420 200 396 200 H24 Q0 200 0 176 V130 Q28 130 28 100 Q28 70 0 70 V24 Q0 0 24 0Z" fill="#4b6df0"/><line x1="130" y1="20" x2="130" y2="180" stroke="#fff" stroke-width="5" stroke-dasharray="12 10"/><text x="66" y="122" text-anchor="middle" font-family="Kamand" font-weight="900" font-size="56" fill="#ffd25e">٪۱۵</text><text x="272" y="92" text-anchor="middle" font-family="Kamand" font-weight="900" font-size="46" fill="#fff">کد آخر هفته</text><text x="272" y="150" text-anchor="middle" font-family="sans-serif" font-weight="800" font-size="40" fill="#fff" letter-spacing="4">WEEKEND</text></svg>'}
var E22_CHAT=[
 {who:"me",t:.8,y:380,style:"font-size:34px;line-height:1.6",html:"شال آبی: ۳۲۰ هزار<br>کیف چرمی: ۸۵۰ هزار<br>یه کد ۱۵٪ هم بساز"},
 {who:"bot",t:3.0,y:660,style:"font-size:32px;padding:18px 24px;line-height:1.6",html:"✅ قیمت ۲ محصول به‌روز شد<br>🎟 کد WEEKEND ساخته شد"}
];
var E22chat=chatScene(1,'یه <em>پیام</em> بفرست',E22_CHAT);
EP={
 badge:"قسمت ۲۲",
 D:[3.4,5.6,5.2,4.5],
 scenes:[
  {from:0,
   html:'<div class="a head" id="h0" style="font-size:96px">حراج <em>آخر هفته</em> 🛍</div>'+
        '<div class="a glass" id="w0c" style="width:560px;padding:20px;text-align:center"><div style="background:#e8577e;color:#fff;font-weight:900;font-size:40px;border-radius:24px;padding:8px">پنجشنبه و جمعه</div><div style="display:flex;justify-content:center;gap:24px;margin-top:20px;font-weight:900;font-size:80px"><span id="w0d0">۵</span><span id="w0d1" style="color:#2f9e57">۶</span><span id="w0d2" style="color:#2f9e57">۷</span></div></div>'+
        '<div class="a" id="m0"></div><div class="a" id="w0t" style="font-size:150px">⚡</div><div class="a chip" id="c0" style="font-size:46px">⏳ سریع و بی‌دردسر</div>',
   build:function(){mk("m0","m0","green","bag",320,{hat:true})},
   sfx:[[.3,"pop",.3],[.6,"pop",.3],[1.2,"pop",.3],[2.0,"pop",.3]],
   draw:function(u){
    var h=pop(u,.15,.6);set("h0",540,300,h[0],0,h[1]);
    var c=pop(u,.6,.7);set("w0c",540,720,c[0],-2,c[1]);
    var m=pop(u,1.0,.7);set("m0",320,1250+Math.sin(u*3)*12,m[0],Math.sin(u*2)*4,m[1]);life($("m0"),u,0,u>2);
    var t=pop(u,1.2);set("w0t",800,1180,t[0],Math.sin(u*10)*6,t[1]);
    var ch=pop(u,2.0);set("c0",620,1560,ch[0],-2,ch[1]);
   }},
  E22chat,
  {from:2,
   html:'<div class="a head" id="h2" style="font-size:90px">حراجت <em>آماده‌ست!</em></div>'+
        '<div class="a" id="tk2"></div><div class="a" id="m2"></div>'+
        [0,1,2].map(function(i){return '<div class="a" id="w2p'+i+'" style="font-size:90px">'+["📩","📱","🛒"][i]+'</div>'}).join('')+
        '<div class="a chip" id="c2" style="font-size:44px">📤 کد رو برای مشتری‌هات بفرست</div><div class="a" id="k2w"></div>',
   build:function(){$("tk2").innerHTML=E22ticket(680);mk("m2","m2","green","bag",300,{hat:true,wand:true});$("k2w").innerHTML=confetti("k22",34)},
   sfx:[[.3,"pop",.3],[.6,"pop",.35],[.7,"chime",.3],[.7,"sparkle",.3],[1.8,"whoosh",.25],[3.0,"pop",.3]],
   draw:function(u){
    var D=EP.D[2],k=Math.max(1,D/5.2);
    var h=pop(u,.15,.6);set("h2",540,260,h[0],0,h[1]);
    var t=pop(u,.6,.7);set("tk2",540,640+Math.sin(u*2)*10,t[0]*(1+.03*Math.sin(u*6)),-3,t[1]);burst("k22",540,640,u,.7,1.6,320);
    var m=pop(u,.9,.7);set("m2",280,1220+Math.sin(u*3)*12,m[0],Math.sin(u*2)*4,m[1]);life($("m2"),u,1,true);
    for(var i=0;i<3;i++){var f=eo(seg(u,(1.8+i*.3)*k,(2.6+i*.3)*k)),p=pop(u,(1.8+i*.3)*k);set("w2p"+i,lerp(420,560+i*170,f),lerp(1150,1050+i*90,f),p[0],0,p[1]);}
    var c=pop(u,3.0*k);set("c2",540,1560,c[0],-2,c[1]);
   }}
 ]
};
