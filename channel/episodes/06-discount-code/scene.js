// Episode 6 — discount code (Yalda)
function E6ticket(code,w){return '<svg width="'+w+'" height="'+(w*200/420)+'" viewBox="0 0 420 200"><path d="M24 0 H396 Q420 0 420 24 V70 Q392 70 392 100 Q392 130 420 130 V176 Q420 200 396 200 H24 Q0 200 0 176 V130 Q28 130 28 100 Q28 70 0 70 V24 Q0 0 24 0Z" fill="#e8577e"/><line x1="130" y1="20" x2="130" y2="180" stroke="#fff" stroke-width="5" stroke-dasharray="12 10"/><text x="66" y="122" text-anchor="middle" font-family="Kamand" font-weight="900" font-size="56" fill="#fff">٪۲۰</text><text x="272" y="92" text-anchor="middle" font-family="Kamand" font-weight="900" font-size="46" fill="#fff">کد تخفیف</text><text x="272" y="150" text-anchor="middle" font-family="sans-serif" font-weight="800" font-size="36" fill="#fff" letter-spacing="3">'+code+'</text></svg>'}
var E6_CHAT=[
 {who:"me",t:.6,y:330,style:"font-size:36px",html:"یه کد ۲۰٪ تخفیف<br>برای یلدا بساز 🍉"},
 {who:"bot",t:2.1,y:600,style:"padding:16px",html:'<div style="font-size:30px;margin-bottom:10px">✅ کد تخفیف ساخته شد!</div>'+E6ticket("YALDA20",380)}
];
EP={
 badge:"قسمت ۶",
 D:[4,2.7,7.2,3.3],
 scenes:[
  {from:0,
   html:'<div class="a head" id="h0">تخفیف <em>شب یلدا</em>؟</div>'+
        '<div class="a" id="moon0" style="width:300px;height:300px;border-radius:50%;background:radial-gradient(circle at 40% 35%,#fff6d6,#ffd25e);box-shadow:0 0 120px 30px rgba(255,210,94,.6)"></div>'+
        ['🍉','🍎','🌰','🕯️','📜'].map(function(e,i){return '<div class="a" id="y0'+i+'" style="font-size:'+(130-i*8)+'px">'+e+'</div>'}).join('')+
        '<div class="a" id="m0"></div><div class="a chip" id="c0">🎁 یه هدیه برای مشتری‌ها</div>',
   build:function(){mk("m0","m0","green","bag",360,{hat:true})},
   sfx:[[.3,"pop",.3],[.9,"sparkle",.3],[1.2,"pop",.2],[1.5,"pop",.2],[1.8,"pop",.2],[2.1,"pop",.2],[2.8,"pop",.3]],
   draw:function(u){
    var h=pop(u,.2,.6);set("h0",540,330,h[0],0,h[1]);
    var mo=pop(u,.4,.8);set("moon0",800,640,mo[0],0,mo[1]);
    var P=[[260,1500],[820,1480],[160,1180],[920,1160],[540,1600]];
    for(var i=0;i<5;i++){var p=pop(u,1.2+i*.3);set("y0"+i,P[i][0],P[i][1]+Math.sin(u*2.5+i)*14,p[0],Math.sin(u*2+i)*8,p[1]);}
    var m=pop(u,.6,.7);set("m0",540,1130+Math.sin(u*3)*12,m[0],Math.sin(u*2)*4,m[1]);life($("m0"),u,0,u>1&&u<2.5);
    var c=pop(u,2.8);set("c0",540,1780,c[0],-2,c[1]);
   }},
  chatScene(1,'به <em>فروشیار</em> بگو',E6_CHAT),
  {from:2,
   html:'<div class="a head" id="h2" style="font-size:84px">همون لحظه <em>آماده‌ست</em></div>'+
        '<div class="a" id="tk2"></div><div class="a" id="m2"></div>'+
        [0,1,2].map(function(i){return '<div class="a" id="cu'+i+'"></div><div class="a" id="ft'+i+'"></div>'}).join('')+
        '<div class="a chip" id="ok2" style="font-size:42px">📤 آماده‌ی فرستادن برای مشتری‌ها</div><div class="a" id="k2w"></div>',
   build:function(){
    $("tk2").innerHTML=E6ticket("YALDA20",620);mk("m2","m2","green","bag",280,{hat:true,wand:true});
    var cols=["blue","pink","amber"];
    for(var i=0;i<3;i++){$("cu"+i).innerHTML='<div style="width:230px;height:230px;border-radius:50%;background:#fff;box-shadow:0 16px 30px -14px rgba(0,0,0,.35);display:grid;place-items:center;font-size:120px">'+["🙋‍♀️","🙋‍♂️","🧑‍💼"][i]+'</div>';$("ft"+i).innerHTML=E6ticket("YALDA20",150);}
    $("k2w").innerHTML=confetti("k6",36);
   },
   sfx:[[.5,"pop",.35],[.6,"sparkle",.3],[2.0,"whoosh",.25],[2.6,"pop",.25],[2.9,"pop",.25],[3.2,"pop",.25],[3.4,"chime",.35],[4.6,"pop",.35]],
   draw:function(u){
    var h=pop(u,.15,.6);set("h2",540,250,h[0],0,h[1]);
    var t=pop(u,.5,.7);set("tk2",540,640+Math.sin(u*2)*10,t[0],-4+Math.sin(u*1.5)*2,t[1]);
    var m=pop(u,1.0,.6);set("m2",880,900+Math.sin(u*3)*12,m[0],Math.sin(u*2)*4,m[1]);life($("m2"),u,1,u>1.2&&u<3);
    var C=[[220,1360],[540,1420],[860,1360]];
    for(var i=0;i<3;i++){var c=pop(u,1.4+i*.2);set("cu"+i,C[i][0],C[i][1]+Math.sin(u*2+i)*10,c[0],0,c[1]);
      var f=seg(u,2.0+i*.3,2.7+i*.3),fe=eio(f);set("ft"+i,lerp(540,C[i][0]+70,fe),lerp(700,C[i][1]-110,fe)-Math.sin(f*Math.PI)*200,lerp(.4,1,fe),lerp(0,-12,fe),f>0?1:0);}
    burst("k6",540,1380,u,3.4,1.6,320);
    var o=pop(u,4.6,.6);set("ok2",540,1720,o[0],-2,o[1]);
   }}
 ]
};
