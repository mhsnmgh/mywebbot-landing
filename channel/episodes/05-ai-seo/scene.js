// Episode 5 — SEO keyword + meta description by AI
function E5search(id,q){return '<div id="'+id+'" style="display:flex;align-items:center;gap:20px;background:#fff;border-radius:99px;padding:22px 36px;box-shadow:0 18px 34px -14px rgba(22,50,34,.35);width:860px;font-weight:700;font-size:42px"><svg width="46" height="46" viewBox="0 0 24 24"><circle cx="10" cy="10" r="7" fill="none" stroke="#4b6df0" stroke-width="3"/><path d="M15 15 L22 22" stroke="#4b6df0" stroke-width="3" stroke-linecap="round"/></svg><span class="q">'+q+'</span></div>'}
function E5res(i,title,url,me){return '<div class="a" id="rs'+i+'" style="width:860px;background:'+(me?'#e9fbe6':'#fff')+';border-radius:28px;padding:22px 34px;box-shadow:0 10px 22px -14px rgba(0,0,0,.3);'+(me?'border:4px solid #3cc164':'')+'"><div style="font-family:sans-serif;font-size:24px;color:#5b6b60;direction:ltr;text-align:right">'+url+'</div><div style="font-weight:900;font-size:36px;color:'+(me?'#1f6e3c':'#2b3fa8')+';margin-top:6px">'+title+'</div>'+(me?'<div style="font-size:28px;color:#3d4a42;margin-top:6px">ماگ سرامیکی دست‌ساز با لعاب براق؛ ارسال سریع به سراسر ایران</div>':'<div style="height:14px;width:80%;background:#e3e6e8;border-radius:7px;margin-top:12px"></div>')+'</div>'}
var E5_CHAT=[
 {who:"me",t:.9,y:330,style:"font-size:36px",html:"سئوی ماگ سرامیکی<br>رو درست کن 🔍"},
 {who:"bot",t:3.4,y:640,style:"font-size:28px;padding:20px 22px;line-height:1.7",html:"<b>✅ سئو آماده‌ست</b><br>🔑 کلمه کلیدی: ماگ دست‌ساز<br>📄 متا: ماگ دست‌ساز با لعاب براق…"}
];
EP={
 badge:"قسمت ۵",
 D:[2.9,7.3,5.9,3.3],
 scenes:[
  {from:0,
   html:'<div class="a head" id="h0"><em>صفحه‌ی اول</em> جستجو؟</div><div class="a" id="sb0"></div><div class="a" id="m0"></div><div class="a" id="pg0" style="font-weight:900;font-size:150px;color:#ff7a8a">؟</div>',
   build:function(){$("sb0").innerHTML=E5search("sbx","");mk("m0","m0","green","bag",380,{hat:true})},
   sfx:[[.3,"pop",.3],[.6,"pop",.2],[1.8,"pop",.3]],
   draw:function(u){
    var h=pop(u,.15,.6);set("h0",540,330,h[0],0,h[1]);
    var s=pop(u,.4,.6);set("sb0",540,620,s[0],0,s[1]);
    var Q="خرید ماگ سرامیکی";$("sbx").querySelector(".q").textContent=Q.slice(0,Math.floor(Q.length*seg(u,.8,2.0)))+(u%0.8<.4?"|":"");
    var m=pop(u,1.0,.7);set("m0",540,1150+Math.sin(u*3)*12,m[0],Math.sin(u*2)*4,m[1]);life($("m0"),u,0,false);
    var q=pop(u,1.8);set("pg0",820,960+Math.sin(u*3)*14,q[0],12,q[1]);
   }},
  chatScene(1,'کلمه کلیدی + <em>متای سئو</em>',E5_CHAT),
  {from:2,
   html:'<div class="a head" id="h2" style="font-size:84px">محصولت <em>بالاتر</em> میاد</div><div class="a" id="sb2"></div>'+
        E5res(0,"ماگ و لیوان | فروشگاه نمونه","shop-a.ir")+E5res(1,"لیوان سرامیکی ارزان","shop-b.ir")+E5res(2,"ماگ سرامیکی دست‌ساز | فروشگاه تو","yourshop.ir",1)+E5res(3,"خرید ماگ","shop-c.ir")+
        '<div class="a" id="up2" style="font-weight:900;font-size:120px;color:#2f9e57">⬆</div>'+
        '<div class="a chip" id="no2" style="font-size:42px">🙌 بدون افزونه، بدون دانش فنی</div>',
   build:function(){$("sb2").innerHTML=E5search("sbx2","خرید ماگ سرامیکی")},
   sfx:[[.6,"pop",.25],[1.6,"whoosh",.3],[2.6,"chime",.35],[2.6,"sparkle",.3],[3.6,"pop",.35]],
   draw:function(u){
    var h=pop(u,.15,.6);set("h2",540,250,h[0],0,h[1]);
    var s=pop(u,.2,.5);set("sb2",540,430,s[0]*.95,0,s[1]);
    // our result (index 2) climbs from slot 3 to slot 0
    var k=eio(seg(u,1.6,2.6)),slot=[0,1,2,3].map(function(i){return i===2?lerp(2,0,k):(i<2?i+k:i)});
    for(var i=0;i<4;i++){var a=pop(u,.5+i*.12,.45);set("rs"+i,540,640+slot[i]*250,a[0]*(i===2?1+.05*Math.sin(seg(u,2.6,3.4)*Math.PI):1),0,a[1]);}
    var up=seg(u,1.4,2.8);set("up2",980,lerp(1240,700,eo(up)),1,0,Math.sin(up*Math.PI));
    var n=pop(u,3.6,.6);set("no2",540,1720,n[0],-2,n[1]);
   }}
 ]
};
