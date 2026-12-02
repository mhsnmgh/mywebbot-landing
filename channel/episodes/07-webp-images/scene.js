// Episode 7 — convert product photos to WebP
var E7_CHAT=[
 {who:"me",t:.8,y:350,style:"padding:14px",html:'<div style="width:300px;height:250px;border-radius:22px;background:#fff6d6;display:grid;place-items:center;position:relative">'+mugSVG(190)+'<div style="position:absolute;bottom:10px;left:12px;font-family:sans-serif;font-weight:700;font-size:22px;background:rgba(0,0,0,.55);color:#fff;border-radius:10px;padding:2px 10px;direction:ltr">JPG · 2.4 MB</div></div>'},
 {who:"bot",t:2.9,y:640,style:"font-size:30px;padding:20px 24px;line-height:1.7",html:'⚡ تبدیل شد به WebP<br><span style="color:#9aa79e;text-decoration:line-through">۲٫۴ مگابایت</span> ← <b style="color:#2f9e57">۲۴۰ کیلوبایت</b>'}
];
EP={
 badge:"قسمت ۷",
 D:[3.3,5,7.7,3.3],
 scenes:[
  {from:0,
   html:'<div class="a head" id="h0">سایتت <em>کُنده</em>؟</div>'+
        '<div class="a glass" id="br0" style="width:860px;height:640px;overflow:hidden;padding:0"></div>'+
        '<div class="a" id="sp0"></div><div class="a" id="tt0" style="font-size:150px">🐢</div>'+
        '<div class="a chip" id="c0" style="font-size:44px">🏋️ عکس‌های ۵ مگابایتی!</div>',
   build:function(){
    $("br0").innerHTML='<div style="height:70px;background:#fff;display:flex;align-items:center;gap:12px;padding:0 24px"><i style="width:18px;height:18px;border-radius:50%;background:#ff7a8a"></i><i style="width:18px;height:18px;border-radius:50%;background:#ffd25e"></i><i style="width:18px;height:18px;border-radius:50%;background:#7fd88a"></i><div style="flex:1;margin-right:16px;height:40px;border-radius:20px;background:#eef3ec;font-family:sans-serif;font-size:24px;line-height:40px;padding-left:20px;color:#5b6b60;direction:ltr">yourshop.ir</div></div>'+
     '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:20px;padding:26px">'+[0,1,2,3,4,5].map(function(i){return '<div id="ld'+i+'" style="height:230px;border-radius:20px;background:#e3e6e8;overflow:hidden;position:relative"><div class="fill" style="position:absolute;left:0;right:0;top:0;background:'+["#ffeef3","#eaf1ff","#fff6d6","#e9fbe6","#ffeef3","#fff6d6"][i]+'"></div></div>'}).join('')+'</div>';
    $("sp0").innerHTML='<svg width="160" height="160" viewBox="0 0 100 100"><circle cx="50" cy="50" r="38" fill="none" stroke="#e3e6e8" stroke-width="12"/><path d="M50 12 A38 38 0 0 1 88 50" fill="none" stroke="#ff7a8a" stroke-width="12" stroke-linecap="round"/></svg>';
   },
   sfx:[[.3,"pop",.3],[1.4,"pop",.3],[2.2,"pop",.3]],
   draw:function(u){
    var h=pop(u,.2,.6);set("h0",540,330,h[0],0,h[1]);
    var b=eo(seg(u,.3,.9));set("br0",540,lerp(1100,900,b),1,0,b);
    for(var i=0;i<6;i++){$("ld"+i).querySelector(".fill").style.height=(cl((u-.8-i*.15)*.12)*100)+"%";}
    set("sp0",540,900,1,u*200,seg(u,.7,1));
    var t=pop(u,1.4);set("tt0",220,1430+Math.sin(u*2)*6,t[0],0,t[1]);
    var c=pop(u,2.2);set("c0",620,1430,c[0],-2,c[1]);
   }},
  chatScene(1,'به <em>WebP</em> تبدیلش کن',E7_CHAT),
  {from:2,
   html:'<div class="a head" id="h2" style="font-size:84px"><em>سبک‌تر</em> و سریع‌تر</div>'+
        '<div class="a" id="g2"></div>'+
        '<div class="a glass" id="sz2" style="width:860px;padding:34px 44px"></div>'+
        '<div class="a" id="m2"></div><div class="a chip" id="ok2" style="font-size:42px">🚀 سایت سریع‌تر، گوگل راضی‌تر</div>',
   build:function(){
    $("g2").innerHTML='<svg width="620" height="380" viewBox="0 0 200 120"><path d="M20 100 A80 80 0 0 1 180 100" fill="none" stroke="#e3e6e8" stroke-width="18" stroke-linecap="round"/><path d="M20 100 A80 80 0 0 1 60 31" fill="none" stroke="#ff7a8a" stroke-width="18" stroke-linecap="round"/><path d="M60 31 A80 80 0 0 1 140 31" fill="none" stroke="#ffd25e" stroke-width="18"/><path d="M140 31 A80 80 0 0 1 180 100" fill="none" stroke="#3cc164" stroke-width="18" stroke-linecap="round"/><g id="nd2"><path d="M100 100 L100 32" stroke="#163222" stroke-width="7" stroke-linecap="round"/></g><circle cx="100" cy="100" r="11" fill="#163222"/><text x="100" y="80" text-anchor="middle" font-family="Kamand" font-weight="900" font-size="15" fill="#163222" id="gt2"></text></svg>';
    $("sz2").innerHTML='<div style="display:flex;justify-content:space-between;font-weight:900;font-size:40px"><span>حجم عکس</span><span id="kb2" style="color:#2f9e57"></span></div><div style="height:40px;border-radius:20px;background:#e3e6e8;margin-top:20px;overflow:hidden"><div id="bar2" style="height:100%;border-radius:20px;background:linear-gradient(90deg,#3cc164,#ffd25e,#ff7a8a)"></div></div>';
    mk("m2","m2","green","bag",280,{hat:true,wand:true});
   },
   sfx:[[.8,"whoosh",.3],[2.4,"chime",.35],[2.4,"sparkle",.3],[4.8,"pop",.35]],
   draw:function(u){
    var h=pop(u,.15,.6);set("h2",540,250,h[0],0,h[1]);
    var g=pop(u,.2,.6);set("g2",540,640,g[0],0,g[1]);
    var k=eio(seg(u,.8,2.4)),ang=lerp(-70,70,k)+Math.sin(u*9)*1.5*k;$("nd2").setAttribute("transform","rotate("+ang+" 100 100)");$("gt2").textContent=k<.5?"کُند 🐢":"سریع ⚡";
    var s=pop(u,.6,.6);set("sz2",540,1080,s[0],0,s[1]);
    var kb=Math.round(lerp(2400,240,k));$("bar2").style.width=lerp(100,10,k)+"%";$("kb2").textContent=kb>=1000?fa((kb/1000).toFixed(1)).replace(".","٫")+" مگابایت":fa(kb)+" کیلوبایت";
    var m=pop(u,2.4,.6);set("m2",540,1420+Math.sin(u*3)*12,m[0],Math.sin(u*2)*4,m[1]);life($("m2"),u,1,u>2.6&&u<4.5);
    var o=pop(u,4.8,.6);set("ok2",540,1720,o[0],-2,o[1]);
   }}
 ]
};
