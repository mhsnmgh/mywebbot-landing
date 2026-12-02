// Episode 8 — works in Telegram and Bale
var E8_CHAT=[
 {who:"me",t:1.0,y:330,style:"font-size:36px",html:"قیمت ماگ سرامیکی<br>بشه ۲۹۰ هزار تومان"},
 {who:"bot",t:3.4,y:580,style:"font-size:34px;padding:20px 26px",html:"✅ قیمت به‌روز شد!"}
];
var E8chat=chatScene(1,'توی <em>بله</em> هم هست',E8_CHAT);
// add a big Bale logo next to the phone
E8chat.html+='<div class="a" id="bl1" style="width:200px;height:200px;filter:drop-shadow(0 14px 18px rgba(0,0,0,.25))"></div><div class="a chip" id="sm1" style="font-size:40px">همون امکانات، همون اشتراک</div>';
(function(d){E8chat.draw=function(u){d(u);var b=pop(u,.5,.6);set("bl1",930,420+Math.sin(u*3)*14,b[0],Math.sin(u*2)*6,b[1]);var s=pop(u,4.4,.6);set("sm1",540,1810,s[0],-2,s[1]);}})(E8chat.draw);
E8chat.sfx.push([.5,"pop",.35],[4.4,"pop",.3]);
EP={
 badge:"قسمت ۸",
 D:[3.2,5.7,6.8,3.4],
 onBale:function(svg){["bl1","bl2"].forEach(function(id,i){$(id).innerHTML=svg.replace(/id="bgBO"/,'id="bgE'+i+'"').replace(/url\(#bgBO\)/,"url(#bgE"+i+")");var v=$(id).querySelector("svg");v.setAttribute("width","100%");v.setAttribute("height","100%")})},
 scenes:[
  {from:0,
   html:'<div class="a head" id="h0">تلگرام <em>قطعه</em>؟</div>'+
        '<div class="a" id="tg0" style="width:300px;height:300px"></div><div class="a" id="x0" style="font-size:200px;color:#ff4d6a;font-weight:900">✕</div>'+
        '<div class="a" id="wf0" style="font-size:110px">📶</div><div class="a" id="m0"></div>'+
        '<div class="a chip" id="c0" style="font-size:44px">😟 فیلترشکن نداری؟</div>',
   build:function(){$("tg0").innerHTML=TG_SVG.replace(/tgg/g,"tg8");mk("m0","m0","green","bag",320,{hat:true})},
   sfx:[[.4,"pop",.3],[1.0,"pop",.4],[2.0,"pop",.3]],
   draw:function(u){
    var h=pop(u,.15,.6);set("h0",540,330,h[0],0,h[1]);
    var t=pop(u,.4,.6);set("tg0",540,780,t[0]*(1-.05*seg(u,1,1.3)),Math.sin(u*20)*3*seg(u,1,1.6)*(1-seg(u,1.6,2)),t[1]*(1-.4*seg(u,1,1.4)));
    var x=pop(u,1.0,.4);set("x0",540,780,x[0]*1.1,0,x[1]);
    var w=pop(u,1.4);set("wf0",830,1050,w[0],0,w[1]*(.4+.6*Math.abs(Math.sin(u*4))));
    var m=pop(u,1.2,.7);set("m0",300,1270+Math.sin(u*3)*10,m[0],Math.sin(u*2)*3,m[1]);life($("m0"),u,0,false);
    var c=pop(u,2.0);set("c0",620,1560,c[0],-2,c[1]);
   }},
  E8chat,
  {from:2,
   html:'<div class="a head" id="h2" style="font-size:84px">هر جا که <em>بخوای</em></div>'+
        '<div class="a" id="m2"></div><div class="a" id="tg2" style="width:210px;height:210px"></div><div class="a" id="bl2" style="width:210px;height:210px"></div>'+
        '<div class="a" id="pk2" style="font-size:140px">📱</div>'+
        '<div class="a chip" id="c2a">✓ تلگرام</div><div class="a chip" id="c2b">✓ بله</div>'+
        '<div class="a chip" id="ok2" style="font-size:44px;background:#163222;color:#fff">💼 فروشگاهت همیشه توی جیبته</div><div class="a" id="k2w"></div>',
   build:function(){$("tg2").innerHTML=TG_SVG.replace(/tgg/g,"tg82");mk("m2","m2","green","bag",420,{hat:true,wand:true});$("k2w").innerHTML=confetti("k8",36)},
   sfx:[[.4,"pop",.3],[1.0,"pop",.3],[1.3,"pop",.3],[2.2,"pop",.3],[2.6,"pop",.3],[3.6,"chime",.35],[3.6,"sparkle",.3]],
   draw:function(u){
    var h=pop(u,.15,.6);set("h2",540,250,h[0],0,h[1]);
    var m=pop(u,.3,.7);set("m2",540,900+Math.sin(u*3)*14,m[0],Math.sin(u*2)*3,m[1]);life($("m2"),u,2,u>3.5);
    var a=u*1.1,o=seg(u,1.0,1.6);
    set("tg2",540+Math.cos(a)*360,900+Math.sin(a)*170,back(o),0,cl(o*3));
    set("bl2",540+Math.cos(a+Math.PI)*360,900+Math.sin(a+Math.PI)*170,back(seg(u,1.3,1.9)),0,cl(seg(u,1.3,1.9)*3));
    var c1=pop(u,2.2),c2=pop(u,2.6);set("c2a",330,1400,c1[0],-3,c1[1]);set("c2b",750,1400,c2[0],3,c2[1]);
    burst("k8",540,900,u,3.6,1.6,320);
    var ok=pop(u,3.6,.6);set("ok2",540,1620,ok[0],0,ok[1]);set("pk2",540,1620,0,0,0);
   }}
 ]
};
