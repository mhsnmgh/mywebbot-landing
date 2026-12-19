// Episode 14 — Yalda sale: change many prices with one message + a Yalda discount code
function E14pom(s){return '<svg width="'+s+'" height="'+s+'" viewBox="0 0 100 100"><path d="M40 12 L44 2 L50 9 L56 2 L60 12Z" fill="#a52c50"/><circle cx="50" cy="55" r="40" fill="#e8577e"/><circle cx="50" cy="55" r="40" fill="url(#pomg)"/><defs><radialGradient id="pomg" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="#ffb0c4" stop-opacity=".9"/><stop offset=".5" stop-color="#e8577e" stop-opacity="0"/><stop offset="1" stop-color="#7a1634" stop-opacity=".6"/></radialGradient></defs><ellipse cx="36" cy="40" rx="9" ry="5" fill="#fff" opacity=".6" transform="rotate(-30 36 40)"/></svg>'}
function E14melon(s){return '<svg width="'+s+'" height="'+(s*.62)+'" viewBox="0 0 100 62"><path d="M2 4 Q50 110 98 4Z" fill="#2f9e57"/><path d="M8 4 Q50 96 92 4Z" fill="#e9fbe6"/><path d="M12 4 Q50 88 88 4Z" fill="#ff5a6e"/>'+[[30,14],[45,22],[60,16],[50,34],[38,28],[66,28]].map(function(p){return '<ellipse cx="'+p[0]+'" cy="'+p[1]+'" rx="2.2" ry="3.4" fill="#163222"/>'}).join('')+'</svg>'}
function E14ticket(w){return '<svg width="'+w+'" height="'+(w*200/420)+'" viewBox="0 0 420 200"><path d="M24 0 H396 Q420 0 420 24 V70 Q392 70 392 100 Q392 130 420 130 V176 Q420 200 396 200 H24 Q0 200 0 176 V130 Q28 130 28 100 Q28 70 0 70 V24 Q0 0 24 0Z" fill="#a52c50"/><line x1="130" y1="20" x2="130" y2="180" stroke="#fff" stroke-width="5" stroke-dasharray="12 10"/><text x="66" y="122" text-anchor="middle" font-family="Kamand" font-weight="900" font-size="56" fill="#ffd25e">٪۲۰</text><text x="272" y="92" text-anchor="middle" font-family="Kamand" font-weight="900" font-size="46" fill="#fff">کد یلدایی</text><text x="272" y="150" text-anchor="middle" font-family="sans-serif" font-weight="800" font-size="40" fill="#fff" letter-spacing="4">YALDA</text></svg>'}
var E14_CHAT=[
 {who:"me",t:1.0,y:360,style:"font-size:34px;line-height:1.6",html:"انار دون‌شده: ۱۸۰ هزار<br>آجیل شب یلدا: ۴۵۰ هزار<br>شمع انار: ۹۵ هزار"},
 {who:"bot",t:3.4,y:640,style:"font-size:34px;padding:20px 26px",html:"✅ قیمت ۳ محصول به‌روز شد!"}
];
var E14chat=chatScene(1,'قیمت‌ها با <em>یه پیام</em>',E14_CHAT);
E14chat.html+='<div class="a" id="y1p">'+E14pom(170)+'</div>';
(function(d){E14chat.draw=function(u){d(u);var p=pop(u,.6,.6);set("y1p",920,1500+Math.sin(u*3)*14,p[0],Math.sin(u*2)*8,p[1]);}})(E14chat.draw);
E14chat.sfx.push([.6,"pop",.3]);
EP={
 badge:"قسمت ۱۴",
 D:[3.0,6.5,5.0,4.5],
 scenes:[
  {from:0,
   html:'<div class="a head" id="h0" style="font-size:110px">حراج <em>یلدا</em> 🍉</div>'+
        '<div class="a" id="y0n" style="width:900px;height:900px;border-radius:50%;background:radial-gradient(circle at 50% 40%,#3a2a6b,#1c1440);box-shadow:0 30px 60px -20px rgba(0,0,0,.4)"></div>'+
        '<div class="a" id="y0moon" style="width:170px;height:170px;border-radius:50%;background:#fff6d6;box-shadow:0 0 60px #ffd25e"></div>'+
        '<div class="a" id="m0"></div><div class="a" id="y0p">'+E14pom(220)+'</div><div class="a" id="y0w">'+E14melon(300)+'</div>'+
        '<div class="a chip" id="c0" style="font-size:42px">🕯 بلندترین شب، بهترین فرصت فروش</div>',
   build:function(){mk("m0","m0","green","bag",340,{hat:true})},
   sfx:[[.3,"pop",.3],[.7,"sparkle",.25],[1.0,"pop",.3],[1.3,"pop",.3],[2.1,"pop",.3]],
   draw:function(u){
    var h=pop(u,.15,.6);set("h0",540,260,h[0],0,h[1]);
    var n=pop(u,.3,.8);set("y0n",540,940,n[0],0,n[1]);
    var mo=pop(u,.7);set("y0moon",740,700,mo[0],0,mo[1]);
    var m=pop(u,.5,.7);set("m0",540,1000+Math.sin(u*3)*14,m[0],Math.sin(u*2)*4,m[1]);life($("m0"),u,0,u>1.5);
    var p=pop(u,1.0);set("y0p",260,1280+Math.sin(u*2.5)*12,p[0],-8+Math.sin(u*2)*6,p[1]);
    var w=pop(u,1.3);set("y0w",810,1300+Math.sin(u*2.2+1)*12,w[0],10,w[1]);
    var c=pop(u,2.1);set("c0",540,1600,c[0],-2,c[1]);
   }},
  E14chat,
  {from:2,
   html:'<div class="a head" id="h2" style="font-size:88px">کد تخفیف <em>یلدایی</em></div>'+
        '<div class="a" id="tk2"></div><div class="a" id="m2"></div><div class="a" id="y2w">'+E14melon(240)+'</div>'+
        '<div class="a chip" id="c2" style="font-size:44px">🛍 مشتری بیشتر، فروش بیشتر</div><div class="a" id="k2w"></div>',
   build:function(){$("tk2").innerHTML=E14ticket(700);mk("m2","m2","green","bag",320,{hat:true,wand:true});$("k2w").innerHTML=confetti("k14",36)},
   sfx:[[.3,"pop",.3],[.8,"pop",.35],[.9,"chime",.3],[.9,"sparkle",.3],[2.4,"pop",.3]],
   draw:function(u){
    var h=pop(u,.15,.6);set("h2",540,260,h[0],0,h[1]);
    var m=pop(u,.3,.7);set("m2",300,1200+Math.sin(u*3)*12,m[0],Math.sin(u*2)*4,m[1]);life($("m2"),u,1,u>.8&&u<2);
    var t=pop(u,.8,.7);set("tk2",540,700+Math.sin(u*2)*10,t[0]*(1+.03*Math.sin(u*6)),-3+Math.sin(u*1.5)*2,t[1]);
    burst("k14",540,700,u,.8,1.6,320);
    var w=pop(u,1.4);set("y2w",790,1250+Math.sin(u*2.4)*12,w[0],8,w[1]);
    var c=pop(u,2.4);set("c2",540,1620,c[0],-2,c[1]);
   }}
 ]
};
