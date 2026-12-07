// Episode 12 — before / after: WordPress dashboard vs one message
var E12_CHAT=[
 {who:"me",t:.5,y:400,style:"padding:14px",html:'<div style="width:300px;height:240px;border-radius:24px;background:#fff6d6;display:grid;place-items:center">'+mugSVG(180)+'</div>'},
 {who:"me",t:1.1,y:640,style:"font-size:36px",html:"ماگ سرامیکی، ۲۵۰ هزار تومان"},
 {who:"bot",t:2.0,y:820,style:"font-size:34px;padding:20px 26px",html:"✅ به سایتت اضافه شد!"}
];
var E12chat=chatScene(1,'با <em>فروشیار</em>؟',E12_CHAT);
E12chat.html+='<div class="a chip" id="tm1" style="font-size:50px;background:#163222;color:#fff">⚡ تمام!</div>';
(function(d){E12chat.draw=function(u){d(u);var s=pop(u,2.4,.5);set("tm1",540,1830,s[0],-3,s[1]);}})(E12chat.draw);
E12chat.sfx.push([2.4,"pop",.35]);
EP={
 badge:"قسمت ۱۲",
 D:[6.0,3.0,5.0,4.5],
 scenes:[
  {from:0,
   html:'<div class="a head" id="h0" style="font-size:84px">پیشخوان <em>وردپرس</em></div>'+
        '<div class="a glass" id="dash0" style="width:900px;height:900px;padding:30px;overflow:hidden">'+
         '<div style="display:flex;gap:10px;flex-wrap:wrap">'+["عمومی","موجودی","حمل","پیوند","ویژگی","پیشرفته","دسته","برچسب","گالری","سئو"].map(function(t,i){return '<span id="tb'+i+'" style="font-weight:700;font-size:30px;padding:10px 18px;border-radius:14px;background:#fff;box-shadow:0 4px 10px -6px rgba(0,0,0,.3);opacity:0">'+t+'</span>'}).join('')+'</div>'+
         [0,1,2,3,4,5].map(function(i){return '<div id="fd'+i+'" style="height:70px;border-radius:16px;background:#fff;margin-top:22px;border:3px solid #dfe6dd;opacity:0"></div>'}).join('')+
        '</div>'+
        '<div class="a" id="clk0" style="font-size:170px">⏰</div><div class="a" id="tired0" style="font-size:150px">😩</div>'+
        '<div class="a chip" id="c0" style="font-size:44px">۱۰ تب، کلی فیلد، کلی وقت</div>',
   sfx:[[.4,"pop",.3],[1.0,"pop",.2],[1.3,"pop",.2],[1.6,"pop",.2],[1.9,"pop",.2],[2.2,"pop",.2],[3.4,"pop",.3],[4.4,"pop",.3]],
   draw:function(u){
    var h=pop(u,.15,.6);set("h0",540,250,h[0],0,h[1]);
    var d=pop(u,.4,.7);set("dash0",540,860,d[0],-1.5,d[1]);
    for(var i=0;i<10;i++)$("tb"+i).style.opacity=cl((u-1.0-i*.15)*4);
    for(var i=0;i<6;i++)$("fd"+i).style.opacity=cl((u-2.0-i*.25)*4);
    var c=pop(u,3.4);set("clk0",880,1360,c[0],Math.sin(u*14)*12,c[1]);
    var t=pop(u,3.8);set("tired0",200,1380+Math.sin(u*3)*10,t[0],0,t[1]);
    var ch=pop(u,4.4);set("c0",540,1640,ch[0],-2,ch[1]);
   }},
  E12chat,
  {from:2,
   html:'<div class="a head" id="h2" style="font-size:84px">فروش <em>بیشتر</em></div>'+
        [0,1,2,3].map(function(i){return '<div class="a" id="br'+i+'" style="width:140px;border-radius:24px 24px 8px 8px;background:linear-gradient(180deg,#7fd88a,#2f9e57)"></div>'}).join('')+
        '<div class="a" id="ar2" style="font-size:150px">📈</div><div class="a" id="m2"></div>'+
        '<div class="a chip" id="c2" style="font-size:46px">⏱ وقتت آزاد شد</div><div class="a" id="k2w"></div>',
   build:function(){mk("m2","m2","green","bag",280,{hat:true,wand:true});$("k2w").innerHTML=confetti("k12",36)},
   sfx:[[.5,"pop",.25],[.8,"pop",.25],[1.1,"pop",.25],[1.4,"pop",.3],[1.8,"chime",.3],[1.8,"sparkle",.3],[2.8,"pop",.35]],
   draw:function(u){
    var h=pop(u,.15,.6);set("h2",540,250,h[0],0,h[1]);
    var H=[220,340,480,640];
    for(var i=0;i<4;i++){var g=eo(seg(u,.5+i*.3,1.1+i*.3)),hh=Math.max(1,H[i]*g),el=$("br"+i);el.style.height=hh+"px";set(el,270+i*180,1260-hh/2,1,0,g>0?1:0);}
    var a=pop(u,1.8);set("ar2",830,560+Math.sin(u*3)*12,a[0],0,a[1]);
    burst("k12",780,700,u,1.8,1.6,300);
    var m=pop(u,1.0,.6);set("m2",200,640+Math.sin(u*3)*10,m[0],Math.sin(u*2)*4,m[1]);life($("m2"),u,2,u>1.8);
    var c=pop(u,2.8);set("c2",540,1500,c[0],-2,c[1]);
   }}
 ]
};
