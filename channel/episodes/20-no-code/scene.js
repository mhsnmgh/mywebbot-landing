// Episode 20 — no coding needed: managing the shop is just chatting
var E20_CHAT=[
 {who:"me",t:.6,y:340,style:"font-size:36px",html:"سلام! قیمت شال آبی رو<br>بکن ۳۸۰ هزار 🙏"},
 {who:"bot",t:1.9,y:560,style:"font-size:34px;padding:20px 26px",html:"✅ انجام شد!"},
 {who:"me",t:2.9,y:730,style:"font-size:36px",html:"مرسی 😍"}
];
var E20chat=chatScene(1,'فقط <em>چت</em> کن',E20_CHAT);
E20chat.html+='<div class="a" id="n1e" style="font-size:150px">💬</div>';
(function(d){E20chat.draw=function(u){d(u);var e=pop(u,.4);set("n1e",900,1560+Math.sin(u*3)*14,e[0],-8,e[1]);}})(E20chat.draw);
EP={
 badge:"قسمت ۲۰",
 D:[3.6,4.8,5.0,4.5],
 scenes:[
  {from:0,
   html:'<div class="a head" id="h0" style="font-size:90px">باید <em>برنامه‌نویس</em> باشی؟</div>'+
        '<div class="a glass" id="n0c" style="padding:30px 40px;font-family:monospace;font-size:34px;line-height:1.6;direction:ltr;text-align:left;color:#4b6df0;white-space:pre">&lt;?php\nadd_action(\'init\', fn()=&gt;\n  wc_update_product(...)\n);\n// ???</div>'+
        '<div class="a" id="m0"></div><div class="a" id="n0q" style="font-size:150px;color:#e8577e;font-weight:900">؟</div>'+
        '<div class="a chip" id="c0" style="font-size:46px">🤯 کد؟ افزونه؟ پیشخوان؟</div>',
   build:function(){mk("m0","m0","green","bag",300)},
   sfx:[[.3,"pop",.3],[.6,"pop",.3],[1.4,"pop",.3],[2.2,"pop",.3]],
   draw:function(u){
    var h=pop(u,.15,.6);set("h0",540,300,h[0],0,h[1]);
    var c=pop(u,.6,.7);set("n0c",560,720,c[0],-2,c[1]);
    var m=pop(u,1.0,.7);set("m0",320,1250+Math.sin(u*6)*6,m[0],Math.sin(u*9)*3,m[1]);life($("m0"),u,0,false);
    var q=pop(u,1.4);set("n0q",620,1120+Math.sin(u*4)*16,q[0],Math.sin(u*3)*10,q[1]);
    var ch=pop(u,2.2);set("c0",600,1560,ch[0],-2,ch[1]);
   }},
  E20chat,
  {from:2,
   html:'<div class="a head" id="h2" style="font-size:90px">فقط یه <em>گفت‌وگو</em></div>'+
        ['💻 کد','🧩 افزونه‌ی پیچیده','🗂 پیشخوان شلوغ'].map(function(t,i){return '<div class="a chip" id="n2c'+i+'" style="font-size:48px;padding:22px 40px;position:absolute"><span style="text-decoration:line-through;text-decoration-color:#ff4d6a;text-decoration-thickness:6px">'+t+'</span></div>'}).join('')+
        '<div class="a" id="m2"></div><div class="a" id="k2w"></div>',
   build:function(){mk("m2","m2","green","bag",380,{hat:true,wand:true});$("k2w").innerHTML=confetti("k20",30)},
   sfx:[[.3,"pop",.3],[.8,"pop",.3],[1.4,"pop",.3],[2.0,"pop",.3],[2.8,"chime",.3],[2.8,"sparkle",.3]],
   draw:function(u){
    var D=EP.D[2],k=Math.max(1,D/5);
    var h=pop(u,.15,.6);set("h2",540,260,h[0],0,h[1]);
    for(var i=0;i<3;i++){var p=pop(u,(.8+i*.6)*k),f=seg(u,2.8*k,3.2*k);set("n2c"+i,540+(i%2?160:-140),520+i*170,p[0]*(1-.3*f),i%2?3:-3,p[1]*(1-.6*f));}
    var m=pop(u,2.6*k,.7);set("m2",540,1350+Math.sin(u*3)*12,m[0],Math.sin(u*2)*3,m[1]);life($("m2"),u,2,u>2.8*k);
    burst("k20",540,1250,u,2.8*k,1.6,320);
   }}
 ]
};
