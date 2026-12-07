// Episode 9 — start the free trial in 3 steps
EP={
 badge:"قسمت ۹",
 D:[3.5,6.5,6.0,4.5],
 onBale:function(svg){$("bl1").innerHTML=svg.replace(/id="bgBO"/,'id="bgE9"').replace(/url\(#bgBO\)/,"url(#bgE9)");var v=$("bl1").querySelector("svg");v.setAttribute("width","100%");v.setAttribute("height","100%")},
 scenes:[
  {from:0,
   html:'<div class="a head" id="h0">از کجا <em>شروع</em> کنم؟</div>'+
        '<div class="a" id="m0"></div>'+
        [0,1,2].map(function(i){return '<div class="a" id="q0'+i+'" style="font-size:'+(150-i*30)+'px;font-weight:900;color:'+["#ff7a8a","#8fb4ff","#eea01c"][i]+'">؟</div>'}).join('')+
        '<div class="a chip" id="c0">🤔 فروشیار رو امتحان کنم؟</div>',
   build:function(){mk("m0","m0","green","bag",440,{hat:true})},
   sfx:[[.3,"pop",.3],[.8,"pop",.25],[1.1,"pop",.25],[1.4,"pop",.25],[2.0,"pop",.3]],
   draw:function(u){
    var h=pop(u,.15,.6);set("h0",540,360,h[0],0,h[1]);
    var m=pop(u,.3,.7);set("m0",540,1020+Math.sin(u*3)*14,m[0],Math.sin(u*2)*4,m[1]);life($("m0"),u,0,false);
    var P=[[230,700],[860,760],[820,1260]];
    for(var i=0;i<3;i++){var q=pop(u,.8+i*.3);set("q0"+i,P[i][0],P[i][1]+Math.sin(u*3+i)*16,q[0],(i%2?12:-12)+Math.sin(u*2+i)*6,q[1]);}
    var c=pop(u,2.0);set("c0",540,1580,c[0],-2,c[1]);
   }},
  {from:1,
   html:'<div class="a head" id="h1">فقط <em>۳ قدم</em></div>'+
        [["▶️","بات رو استارت کن"],["🔗","سایتت رو وصل کن"],["📱","از گوشی مدیریت کن"]].map(function(s,i){
          return '<div class="a glass" id="sp9_'+i+'" style="width:880px;height:220px;display:flex;align-items:center;gap:30px;padding:0 44px">'+
           '<div style="flex:0 0 120px;height:120px;border-radius:36px;background:#163222;color:#ffd25e;font-weight:900;font-size:80px;display:grid;place-items:center">'+fa(i+1)+'</div>'+
           '<div style="font-weight:900;font-size:56px;white-space:nowrap">'+s[1]+'</div><div style="margin-right:auto;font-size:80px">'+s[0]+'</div></div>'+
           '<div class="a" id="ok'+i+'" style="width:84px;height:84px;border-radius:50%;background:#3cc164;color:#fff;font-weight:900;font-size:56px;display:grid;place-items:center;box-shadow:0 10px 20px -8px rgba(31,110,60,.6)">✓</div>'}).join('')+
        '<div class="a" id="tg1" style="width:130px;height:130px"></div><div class="a" id="bl1" style="width:130px;height:130px"></div>'+
        '<div class="a" id="m1"></div>',
   build:function(){$("tg1").innerHTML=TG_SVG.replace(/tgg/g,"tg91");mk("m1","m1","green","bag",260,{hat:true,wand:true})},
   sfx:[[.6,"pop",.35],[.9,"pop",.25],[1.1,"pop",.25],[2.5,"pop",.35],[4.3,"pop",.35],[5.3,"chime",.3]],
   draw:function(u){
    var D=EP.D[1],k=Math.max(1,D/6.5);
    var h=pop(u,.15,.6);set("h1",540,260,h[0],0,h[1]);
    var Y=[620,900,1180],T=[.5,2.4*k,4.2*k];
    for(var i=0;i<3;i++){var s=pop(u,T[i],.6);set("sp9_"+i,540,Y[i],s[0],0,s[1]);var o=pop(u,T[i]+.9,.4);set("ok"+i,120,Y[i]-90,o[0],0,o[1]);}
    var t=pop(u,.9),b=pop(u,1.1);set("tg1",400,1420+Math.sin(u*3)*10,t[0],0,t[1]);set("bl1",680,1420+Math.sin(u*3+1)*10,b[0],0,b[1]);
    var m=pop(u,T[2]+.6,.6);set("m1",540,1640+Math.sin(u*3)*10,m[0],Math.sin(u*2)*3,m[1]);life($("m1"),u,1,u>T[2]+.8);
   }},
  {from:2,
   html:'<div class="a head" id="h2" style="font-size:110px">۷ روز <em>رایگان</em></div>'+
        '<div class="a" id="gift2" style="font-size:330px">🎁</div><div class="a" id="m2"></div>'+
        '<div class="a chip" id="c2a" style="font-size:50px;background:#163222;color:#fff">🤖 ۱۰۰ توکن هوش مصنوعی هدیه</div>'+
        '<div class="a chip" id="c2b" style="font-size:46px">♾️ هیچ‌وقت منقضی نمی‌شن</div>'+
        '<div class="a chip" id="c2c" style="font-size:42px">✓ همه‌ی امکانات</div><div class="a" id="k2w"></div>',
   build:function(){mk("m2","m2","green","bag",300,{hat:true});$("k2w").innerHTML=confetti("k9",36)},
   sfx:[[.3,"pop",.3],[.7,"pop",.35],[1.4,"sparkle",.35],[1.6,"chime",.3],[2.6,"pop",.3],[3.8,"pop",.3]],
   draw:function(u){
    var D=EP.D[2],k=Math.max(1,D/6);
    var h=pop(u,.15,.6);set("h2",540,270,h[0],0,h[1]);
    var c3=pop(u,.7);set("c2c",540,470,c3[0],2,c3[1]);
    var g=pop(u,.6,.7);set("gift2",560,840+Math.sin(u*3)*14,g[0]*(1+.05*Math.sin(u*6)),Math.sin(u*2)*5,g[1]);
    var m=pop(u,1.0,.6);set("m2",860,1040+Math.sin(u*3)*10,m[0],Math.sin(u*2)*4,m[1]);life($("m2"),u,2,u>1.4);
    burst("k9",560,840,u,1.4,1.6,320);
    var a=pop(u,1.6*k);set("c2a",540,1320,a[0],-2,a[1]);
    var b=pop(u,3.4*k);set("c2b",540,1500,b[0],2,b[1]);
   }}
 ]
};
