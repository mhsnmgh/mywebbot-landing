// Episode 18 — supplier raised prices: send the new list in Excel, all prices update at once
function E18xl(w){var r="";for(var i=0;i<5;i++)r+='<rect x="10" y="'+(40+i*34)+'" width="180" height="30" fill="'+(i%2?"#fff":"#e9fbe6")+'"/><rect x="18" y="'+(50+i*34)+'" width="90" height="10" rx="5" fill="#9fb8a6"/><rect x="128" y="'+(50+i*34)+'" width="52" height="10" rx="5" fill="#2f9e57"/>';
 return '<svg width="'+w+'" height="'+(w*1.12)+'" viewBox="0 0 200 224"><rect width="200" height="224" rx="18" fill="#fff"/><rect width="200" height="34" rx="18" fill="#1f7a45"/><rect y="18" width="200" height="16" fill="#1f7a45"/><text x="100" y="25" text-anchor="middle" font-family="sans-serif" font-weight="800" font-size="16" fill="#fff">prices.xlsx</text>'+r+'<line x1="118" y1="40" x2="118" y2="210" stroke="#cfdccf" stroke-width="2"/></svg>'}
var E18_CHAT=[
 {who:"me",t:.8,y:390,style:"padding:14px",html:'<div style="display:flex;align-items:center;gap:16px;font-size:32px;font-weight:700"><div style="width:90px;height:100px">'+E18xl(90)+'</div>قیمت‌های جدید.xlsx</div>'},
 {who:"bot",t:2.6,y:600,style:"font-size:34px;padding:20px 26px",html:"✅ قیمت ۴۸ محصول به‌روز شد!"}
];
var E18chat=chatScene(1,'با <em>اکسل</em> بفرست',E18_CHAT);
EP={
 badge:"قسمت ۱۸",
 D:[3.0,5.2,6.0,4.5],
 scenes:[
  {from:0,
   html:'<div class="a head" id="h0" style="font-size:94px">قیمت‌ها <em>باز</em> رفت بالا؟</div>'+
        '<div class="a glass" id="r0" style="padding:30px 50px;text-align:center"><div style="font-weight:700;font-size:40px;color:#3d4a42">لیست قیمت تأمین‌کننده</div><div style="font-weight:900;font-size:70px;color:#e8577e" id="r0v">۲۰۰ هزار</div></div>'+
        [0,1,2].map(function(i){return '<div class="a" id="r0a'+i+'" style="font-size:90px">🔺</div>'}).join('')+
        '<div class="a" id="m0"></div><div class="a chip" id="c0" style="font-size:44px">😰 دوباره باید همه رو عوض کنی؟</div>',
   build:function(){mk("m0","m0","green","bag",300)},
   sfx:[[.3,"pop",.3],[.6,"pop",.3],[1.0,"pop",.25],[1.3,"pop",.25],[1.6,"pop",.25],[2.1,"pop",.3]],
   draw:function(u){
    var h=pop(u,.15,.6);set("h0",540,300,h[0],0,h[1]);
    var r=pop(u,.6,.7);set("r0",540,640,r[0],-1.5,r[1]);
    var v=Math.round(lerp(200,260,eo(seg(u,1.0,2.2))));$("r0v").textContent=fa(v)+" هزار";
    for(var i=0;i<3;i++){var a=pop(u,1.0+i*.3);set("r0a"+i,820,900-i*110-((u*120)%60),a[0]*.8,0,a[1]);}
    var m=pop(u,.9,.7);set("m0",330,1200+Math.sin(u*6)*6,m[0],Math.sin(u*9)*3,m[1]);life($("m0"),u,0,false);
    var c=pop(u,2.1);set("c0",540,1560,c[0],-2,c[1]);
   }},
  E18chat,
  {from:2,
   html:'<div class="a head" id="h2" style="font-size:88px">همه <em>یک‌جا</em> به‌روز!</div>'+
        [0,1,2,3].map(function(i){return '<div class="a glass" id="r2c'+i+'" style="width:420px;height:330px;padding:24px;text-align:center"><div style="width:200px;height:150px;margin:0 auto 10px;border-radius:24px;background:'+["#fff6d6","#ffeef3","#eaf1ff","#e9fbe6"][i]+';display:grid;place-items:center;font-size:90px">'+["☕","👜","🎧","🪴"][i]+'</div><div style="font-weight:700;font-size:40px;position:relative;height:56px"><span id="r2o'+i+'" style="position:absolute;inset:0;color:#9aa69f;text-decoration:line-through">'+["۲۰۰","۴۵۰","۸۰۰","۱۲۰"][i]+' هزار</span><span id="r2n'+i+'" style="position:absolute;inset:0;color:#2f9e57;font-weight:900">'+["۲۶۰","۵۲۰","۹۴۰","۱۵۰"][i]+' هزار ✅</span></div></div>'}).join('')+
        '<div class="a chip" id="c2" style="font-size:44px">🛡 بدون ضرر، بدون دردسر</div><div class="a" id="k2w"></div>',
   build:function(){$("k2w").innerHTML=confetti("k18",32)},
   sfx:[[.3,"pop",.3],[.5,"pop",.25],[.7,"pop",.25],[.9,"pop",.25],[1.1,"pop",.25],[1.8,"chime",.3],[1.8,"sparkle",.3],[3.2,"pop",.3]],
   draw:function(u){
    var h=pop(u,.15,.6);set("h2",540,260,h[0],0,h[1]);
    for(var i=0;i<4;i++){var p=pop(u,.5+i*.2),f=seg(u,1.6+i*.12,1.9+i*.12);set("r2c"+i,i%2?770:310,i<2?620:1020,p[0],i%2?2:-2,p[1]);$("r2o"+i).style.opacity=1-f;$("r2n"+i).style.opacity=f;$("r2n"+i).style.transform="translateY("+(1-f)*30+"px)";}
    burst("k18",540,820,u,1.8,1.6,320);
    var c=pop(u,3.2);set("c2",540,1450,c[0],-2,c[1]);
   }}
 ]
};
