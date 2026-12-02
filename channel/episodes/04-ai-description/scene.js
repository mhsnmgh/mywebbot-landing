// Episode 4 — product descriptions written by AI
var E4_CHAT=[
 {who:"me",t:.9,y:330,style:"font-size:36px",html:"برای ماگ سرامیکی<br>توضیح بنویس ✍️"},
 {who:"bot",t:3.2,y:600,style:"font-size:32px;padding:20px 24px;white-space:normal;width:470px",html:'✨ توضیح کوتاه و بلند نوشته شد!<div style="margin-top:12px;font-size:28px;color:#5b6b60;line-height:1.6">«ماگ سرامیکی دست‌ساز با لعاب براق؛ همراه گرم صبح‌هات…»</div>'}
];
EP={
 badge:"قسمت ۴",
 D:[5.4,6.4,6.8,3.1],
 scenes:[
  {from:0,
   html:'<div class="a head" id="h0">توضیح محصول؟ <em>بعداً!</em></div>'+
        '<div class="a glass" id="pg0" style="width:820px;padding:40px 50px"></div>'+
        '<div class="a" id="note0" style="width:330px;height:300px;background:#ffd25e;border-radius:10px;box-shadow:0 18px 30px -12px rgba(0,0,0,.35);font-weight:900;font-size:50px;line-height:1.4;display:grid;place-items:center;text-align:center;color:#8a5a00">بعداً<br>می‌نویسم!<br>😅</div>'+
        '<div class="a" id="m0"></div><div class="a chip" id="c0">📝 همیشه می‌مونه برای بعد</div>',
   build:function(){
    $("pg0").innerHTML='<div style="display:flex;gap:30px;align-items:center"><div style="width:200px;height:200px;border-radius:28px;background:#fff6d6;display:grid;place-items:center">'+mugSVG(150)+'</div><div><div style="font-weight:900;font-size:50px">ماگ سرامیکی</div><div style="font-weight:700;font-size:40px;color:#2f9e57;margin-top:8px">۲۸۰٬۰۰۰ تومان</div></div></div>'+
     '<div style="font-weight:700;font-size:36px;color:#9aa79e;margin-top:34px">توضیحات محصول</div><div id="emp0" style="margin-top:14px;height:150px;border:4px dashed #cfe3cf;border-radius:22px;display:grid;place-items:center;font-size:44px;color:#b9c7bd;font-weight:700">خالی…</div>';
    mk("m0","m0","green","bag",300,{hat:true});
   },
   sfx:[[.3,"pop",.3],[.6,"whoosh",.2],[2.0,"pop",.35],[3.6,"pop",.3]],
   draw:function(u){
    var h=pop(u,.2,.6);set("h0",540,330,h[0],0,h[1]);
    var g=eo(seg(u,.4,1.0));set("pg0",540,lerp(1100,860,g),1,0,g);
    $("emp0").style.opacity=.5+.5*Math.abs(Math.sin(u*3));
    var n=pop(u,2.0,.5);set("note0",780,1270+Math.sin(u*2)*8,n[0],8+Math.sin(u*3)*2,n[1]);
    var m=pop(u,1.4,.7);set("m0",270,1380+Math.sin(u*3)*12,m[0],Math.sin(u*2)*4,m[1]);life($("m0"),u,0,false);
    var c=pop(u,3.6);set("c0",540,1720,c[0],-2,c[1]);
   }},
  chatScene(1,'به <em>فروشیار</em> بگو',E4_CHAT),
  {from:2,
   html:'<div class="a head" id="h2" style="font-size:84px">نوشتن با <em>هوش مصنوعی</em></div>'+
        '<div class="a" id="m2"></div><div class="a" id="tr2"></div>'+
        '<div class="a glass" id="card2" style="width:900px;padding:40px 50px"></div>'+
        '<div class="a chip" id="ok2" style="font-size:44px;background:#163222;color:#fff">✓ روی صفحه‌ی محصول</div>',
   build:function(){
    mk("m2","m2","green","bag",300,{hat:true,wand:true});
    var tr="";for(var i=0;i<18;i++)tr+='<div class="a" id="t2'+i+'">'+sparkSVG(["#ffd25e","#a37bff","#fff","#56e6b4"][i%4],22+rnd(i+70)*22)+'</div>';$("tr2").innerHTML=tr;
    $("card2").innerHTML='<div style="display:flex;align-items:center;gap:16px;font-weight:900;font-size:46px">✨ ماگ سرامیکی دست‌ساز</div>'+
     '<div style="font-weight:700;font-size:32px;color:#2f9e57;margin-top:24px">توضیح کوتاه</div><div id="ty2a" style="font-weight:500;font-size:36px;line-height:1.6;min-height:58px"></div>'+
     '<div style="font-weight:700;font-size:32px;color:#2f9e57;margin-top:18px">توضیح بلند</div><div id="ty2b" style="font-weight:500;font-size:32px;line-height:1.7;color:#3d4a42;min-height:216px"></div>';
   },
   sfx:[[.8,"sparkle",.3],[4.2,"chime",.35],[5.0,"pop",.35]],
   draw:function(u){
    var h=pop(u,.15,.6);set("h2",540,250,h[0],0,h[1]);
    var m=pop(u,.2,.6);set("m2",250,560+Math.sin(u*2.5)*14,m[0],Math.sin(u*2)*4,m[1]);life($("m2"),u,2,u>.5&&u<4);
    for(var i=0;i<18;i++){var ph=((u*1.4+i/18)%1),act=seg(u,.6,.9)*(1-seg(u,4,4.4));set("t2"+i,lerp(360,540+(rnd(i)-.5)*700,ph),lerp(470,950,ph)+Math.sin(ph*6+i)*40,1-ph*.5,ph*300,act*Math.sin(ph*Math.PI));}
    var c=eo(seg(u,.4,1.0));set("card2",540,lerp(1500,1180,c),1,0,c);
    var A="ماگ سرامیکی دست‌ساز با لعاب براق؛ همراه گرم صبح‌هات.",B="این ماگ با دقت در کارگاه ساخته شده و رنگ و لعابش با شستشو کم نمی‌شه. ظرفیت ۳۵۰ میلی‌لیتر داره و برای قهوه، چای و هدیه دادن انتخابی بی‌نقصه.";
    var a=Math.floor(A.length*seg(u,.9,2.2)),b=Math.floor(B.length*seg(u,2.2,4.2));
    $("ty2a").textContent=A.slice(0,a)+(a<A.length&&u>.9?"▍":"");$("ty2b").textContent=B.slice(0,b)+(b<B.length&&u>2.2?"▍":"");
    var o=pop(u,5.0,.6);set("ok2",540,1720,o[0],0,o[1]);
   }}
 ]
};
