// Episode 10 — edit a product (new photo, fixed name) with one message
function E10card(id,hue,name,strike){return '<div class="a glass" id="'+id+'" style="width:560px;padding:30px;text-align:center">'+
 '<div style="height:330px;border-radius:30px;background:#fff6d6;display:grid;place-items:center;filter:hue-rotate('+hue+'deg)">'+mugSVG(260)+'</div>'+
 '<div style="font-weight:900;font-size:50px;margin-top:22px;'+(strike?'color:#e8577e;text-decoration:line-through wavy #e8577e':'')+'">'+name+'</div>'+
 '<div style="font-weight:700;font-size:40px;color:#2f9e57;margin-top:6px">۲۵۰ هزار تومان</div></div>'}
var E10_CHAT=[
 {who:"me",t:.9,y:420,style:"padding:14px",html:'<div style="width:300px;height:250px;border-radius:24px;background:#fff6d6;display:grid;place-items:center;filter:hue-rotate(150deg)">'+mugSVG(190)+'</div>'},
 {who:"me",t:2.0,y:700,style:"font-size:34px",html:"عکس «ماک سرامیکی» رو<br>با این عوض کن، اسمش هم<br>بشه «ماگ سرامیکی»"},
 {who:"bot",t:4.3,y:930,style:"font-size:34px;padding:20px 26px",html:"✅ محصول ویرایش شد!"}
];
var E10chat=chatScene(1,'به <em>فروشیار</em> بگو',E10_CHAT);
EP={
 badge:"قسمت ۱۰",
 D:[3.2,6.5,4.0,4.5],
 scenes:[
  {from:0,
   html:'<div class="a head" id="h0">یه <em>تغییر</em> کوچیک؟</div>'+E10card("pc0",0,"ماک سرامیکی",true)+
        '<div class="a" id="pen0" style="font-size:150px">✏️</div><div class="a" id="cam0" style="font-size:140px">📸</div>'+
        '<div class="a chip" id="c0">😬 اسم اشتباه، عکس قدیمی</div>',
   sfx:[[.4,"pop",.3],[1.0,"pop",.3],[1.4,"pop",.3],[2.0,"pop",.3]],
   draw:function(u){
    var h=pop(u,.15,.6);set("h0",540,330,h[0],0,h[1]);
    var p=pop(u,.4,.7);set("pc0",540,950,p[0],-2+Math.sin(u*2)*1.5,p[1]);
    var a=pop(u,1.0);set("pen0",860,640+Math.sin(u*4)*16,a[0],-20+Math.sin(u*5)*10,a[1]);
    var b=pop(u,1.4);set("cam0",220,1200+Math.sin(u*3)*14,b[0],10,b[1]);
    var c=pop(u,2.0);set("c0",540,1600,c[0],-2,c[1]);
   }},
  E10chat,
  {from:2,
   html:'<div class="a head" id="h2" style="font-size:84px">روی سایتت <em>بِه‌روزه</em></div>'+E10card("pc2a",0,"ماک سرامیکی",true)+E10card("pc2b",150,"ماگ سرامیکی",false)+
        '<div class="a" id="m2"></div><div class="a chip" id="ok2" style="font-size:46px;background:#163222;color:#fff">✨ به همین سادگی!</div><div class="a" id="k2w"></div>',
   build:function(){mk("m2","m2","green","bag",280,{hat:true,wand:true});$("k2w").innerHTML=confetti("k10",36)},
   sfx:[[.3,"pop",.3],[1.0,"whoosh",.3],[1.3,"sparkle",.35],[1.4,"chime",.3],[2.4,"pop",.35]],
   draw:function(u){
    var h=pop(u,.15,.6);set("h2",540,250,h[0],0,h[1]);
    var f=seg(u,1.0,1.5),a=pop(u,.3,.6);
    set("pc2a",540,900,a[0]*(1-.15*f),-2,a[1]*(1-f));
    var b=back(seg(u,1.1,1.7));set("pc2b",540,900,b,2*Math.sin(u*2),cl(seg(u,1.1,1.7)*3));
    burst("k10",540,900,u,1.3,1.6,340);
    var m=pop(u,.6,.6);set("m2",880,1300+Math.sin(u*3)*10,m[0],Math.sin(u*2)*4,m[1]);life($("m2"),u,2,u>1.2&&u<2.6);
    var o=pop(u,2.4,.6);set("ok2",540,1620,o[0],-2,o[1]);
   }}
 ]
};
