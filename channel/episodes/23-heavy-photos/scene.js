// Episode 23 — a 3 MB product photo makes customers leave; Foroushyar converts images to WebP
function E23photo(w,label,col){return '<div style="width:'+w+'px;border-radius:30px;background:#fff;padding:18px;box-shadow:0 20px 40px -16px rgba(0,0,0,.35)"><div style="height:'+(w*.7)+'px;border-radius:20px;background:#fff6d6;display:grid;place-items:center">'+mugSVG(w*.45)+'</div><div style="margin-top:12px;text-align:center;font-family:sans-serif;font-weight:800;font-size:'+(w*.1)+'px;color:'+col+';direction:ltr">'+label+'</div></div>'}
EP={
 badge:"قسمت ۲۳",
 D:[2.6,5.0,6.6,4.5],
 scenes:[
  {from:0,
   html:'<div class="a head" id="h0" style="font-size:100px">عکست <em>۳ مگه؟</em></div>'+
        '<div class="a" id="p0">'+E23photo(460,"3.2 MB","#e8577e")+'</div><div class="a" id="p0w" style="font-size:150px">🏋️</div><div class="a" id="m0"></div>',
   build:function(){mk("m0","m0","green","bag",280)},
   sfx:[[.3,"pop",.3],[.6,"pop",.35],[1.2,"pop",.3]],
   draw:function(u){
    var h=pop(u,.15,.6);set("h0",540,300,h[0],0,h[1]);
    var p=pop(u,.6,.7);set("p0",540,880+Math.max(0,Math.sin(u*3))*20,p[0],Math.sin(u*2)*2,p[1]);
    var w=pop(u,1.2);set("p0w",850,640,w[0],0,w[1]);
    var m=pop(u,1.0,.7);set("m0",250,1420+Math.sin(u*6)*5,m[0],Math.sin(u*8)*3,m[1]);life($("m0"),u,0,false);
   }},
  {from:1,
   html:'<div class="a head" id="h1" style="font-size:90px">مشتری <em>منتظر نمی‌مونه</em></div>'+
        '<div class="a glass" id="p1b" style="width:780px;height:980px;padding:30px"><div style="height:50px;border-radius:25px;background:#eef3ec;font-family:sans-serif;font-size:26px;line-height:50px;padding:0 24px;direction:ltr;color:#3d4a42">yourshop.ir</div><div style="margin-top:30px;height:60px;border-radius:30px;background:#dfe6dd;overflow:hidden"><div id="p1bar" style="height:100%;width:0;background:linear-gradient(90deg,#ffa9c0,#e8577e)"></div></div><div id="p1sp" style="font-size:160px;text-align:center;margin-top:80px">⏳</div></div>'+
        '<div class="a" id="p1c" style="font-size:150px">🏃</div><div class="a chip" id="c1" style="font-size:44px">👋 رفت سراغ یه سایت دیگه</div>',
   sfx:[[.3,"pop",.3],[.6,"pop",.3],[2.6,"whoosh",.3],[3.0,"pop",.3]],
   draw:function(u){
    var D=EP.D[1],k=Math.max(1,D/5);
    var h=pop(u,.15,.6);set("h1",540,260,h[0],0,h[1]);
    var b=pop(u,.6,.7);set("p1b",540,900,b[0],0,b[1]);
    $("p1bar").style.width=(12+20*eo(seg(u,.8,4))+3*Math.sin(u*3))+"%";$("p1sp").style.transform="rotate("+(u*120)+"deg)";
    var r=seg(u,2.6*k,3.6*k);set("p1c",lerp(760,1300,eo(r)),1360,r>0?1:0,0,r>0?1-seg(r,.8,1):0);
    var c=pop(u,3.0*k);set("c1",540,1620,c[0],-2,c[1]);
   }},
  {from:2,
   html:'<div class="a head" id="h2" style="font-size:90px">تبدیل به <em>WebP</em></div>'+
        '<div class="a" id="p2a">'+E23photo(380,"3.2 MB","#e8577e")+'</div><div class="a" id="p2r" style="font-size:110px">⬅️</div><div class="a" id="p2b">'+E23photo(380,"WebP · 280 KB","#2f9e57")+'</div>'+
        '<div class="a" id="m2"></div><div class="a chip" id="c2" style="font-size:46px">⚡ همون کیفیت، حجم خیلی کمتر</div><div class="a" id="k2w"></div>',
   build:function(){mk("m2","m2","green","bag",300,{hat:true,wand:true});$("k2w").innerHTML=confetti("k23",30)},
   sfx:[[.3,"pop",.3],[.7,"pop",.3],[1.3,"whoosh",.3],[1.8,"pop",.35],[1.9,"chime",.3],[1.9,"sparkle",.3],[3.0,"pop",.3]],
   draw:function(u){
    var D=EP.D[2],k=Math.max(1,D/6.6);
    var h=pop(u,.15,.6);set("h2",540,260,h[0],0,h[1]);
    var a=pop(u,.7);set("p2a",800,720,a[0]*.9,3,a[1]*(1-.4*seg(u,1.8,2.2)));
    var r=pop(u,1.3);set("p2r",540,720+Math.sin(u*5)*8,r[0],0,r[1]);
    var b=pop(u,1.8,.7);set("p2b",280,720,b[0],-3,b[1]);burst("k23",280,720,u,1.9,1.6,280);
    var m=pop(u,2.2,.7);set("m2",540,1250+Math.sin(u*3)*12,m[0],Math.sin(u*2)*4,m[1]);life($("m2"),u,1,true);
    var c=pop(u,3.0*k);set("c2",540,1580,c[0],-2,c[1]);
   }}
 ]
};
