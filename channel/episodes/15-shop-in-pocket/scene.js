// Episode 15 — manage the shop from your phone, anywhere
function E15laptop(w){return '<svg width="'+w+'" height="'+(w*.66)+'" viewBox="0 0 150 99"><rect x="20" y="4" width="110" height="74" rx="8" fill="#163222"/><rect x="26" y="10" width="98" height="62" rx="4" fill="#dfe6dd"/><rect x="34" y="20" width="50" height="7" rx="3" fill="#8fb4ff"/><rect x="34" y="33" width="80" height="5" rx="2.5" fill="#fff"/><rect x="34" y="43" width="70" height="5" rx="2.5" fill="#fff"/><rect x="34" y="53" width="76" height="5" rx="2.5" fill="#fff"/><path d="M4 82 H146 L138 95 H12Z" fill="#3d4a42"/></svg>'}
var E15_CHAT=[
 {who:"me",t:.6,y:390,style:"padding:14px",html:'<div style="width:300px;height:230px;border-radius:24px;background:#fff6d6;display:grid;place-items:center">'+mugSVG(170)+'</div>'},
 {who:"me",t:1.3,y:620,style:"font-size:36px",html:"ماگ صورتی، ۲۲۰ هزار تومان"},
 {who:"bot",t:2.4,y:790,style:"font-size:34px;padding:20px 26px",html:"✅ محصول به سایتت اضافه شد!"}
];
var E15chat=chatScene(2,'فروشگاهت <em>توی جیبته</em>',E15_CHAT);
E15chat.html+='<div class="a chip" id="p2c" style="font-size:46px;background:#163222;color:#fff">📱 هر جا، هر وقت</div>';
(function(d){E15chat.draw=function(u){d(u);var s=pop(u,3.2,.5);set("p2c",540,1830,s[0],-3,s[1]);}})(E15chat.draw);
E15chat.sfx.push([3.2,"pop",.35]);
EP={
 badge:"قسمت ۱۵",
 D:[3.6,6.4,4.6,4.5],
 scenes:[
  {from:0,
   html:'<div class="a head" id="h0" style="font-size:96px">پشت <em>لپ‌تاپ</em>؟</div>'+
        '<div class="a" id="p0l">'+E15laptop(620)+'</div><div class="a" id="p0x" style="font-size:300px;color:#ff4d6a;font-weight:900">✕</div>'+
        '<div class="a" id="m0"></div><div class="a chip" id="c0" style="font-size:46px">🙅 دیگه لازم نیست!</div>',
   build:function(){mk("m0","m0","green","bag",300,{hat:true})},
   sfx:[[.3,"pop",.3],[.6,"pop",.3],[1.6,"pop",.4],[2.3,"pop",.3]],
   draw:function(u){
    var h=pop(u,.15,.6);set("h0",540,300,h[0],0,h[1]);
    var l=pop(u,.6,.7);set("p0l",540,780,l[0]*(1-.08*seg(u,1.6,2)),0,l[1]*(1-.5*seg(u,1.6,2)));
    var x=pop(u,1.6,.4);set("p0x",540,760,x[0],0,x[1]);
    var m=pop(u,1.1,.7);set("m0",320,1330+Math.sin(u*3)*12,m[0],Math.sin(u*2)*4,m[1]);life($("m0"),u,0,u>2.3);
    var c=pop(u,2.3);set("c0",680,1560,c[0],-2,c[1]);
   }},
  {from:1,
   html:'<div class="a head" id="h1" style="font-size:96px"><em>هر جا</em> که هستی</div>'+
        ['🚕 توی تاکسی','🥖 صف نونوایی','🎉 توی مهمونی'].map(function(t,i){return '<div class="a chip" id="p1c'+i+'" style="font-size:50px;padding:24px 44px">'+t+'</div>'}).join('')+
        '<div class="a" id="p1ph" style="width:300px;height:560px"></div><div class="a" id="p1cam" style="font-size:120px">📸</div><div class="a" id="p1fl" style="width:300px;height:560px;border-radius:40px;background:#fff"></div><div class="a" id="m1"></div>',
   build:function(){$("p1ph").innerHTML=phoneSVG(300,560,'<rect x="14" y="14" width="272" height="532" rx="30" fill="#fff6d6"/><g transform="translate(60 160)">'+mugSVG(180).replace(/<svg /,'<svg x="0" y="0" ')+'</g>');mk("m1","m1","green","bag",240,{hat:true})},
   sfx:[[.3,"pop",.3],[.8,"pop",.3],[1.8,"pop",.3],[2.8,"pop",.3],[3.8,"pop",.35],[4.4,"chime",.3]],
   draw:function(u){
    var D=EP.D[1],k=Math.max(1,D/6.4);
    var h=pop(u,.15,.6);set("h1",540,260,h[0],0,h[1]);
    var X=[[300,500],[760,680],[330,860]];
    for(var i=0;i<3;i++){var c=pop(u,(.8+i)*k);set("p1c"+i,X[i][0],X[i][1]+Math.sin(u*2+i)*8,c[0],i%2?3:-3,c[1]);}
    var p=pop(u,3.8*k,.7);set("p1ph",640,1340,p[0],-6,p[1]);
    var cm=pop(u,4.0*k);set("p1cam",860,1130,cm[0],10,cm[1]);
    var f=seg(u,4.4*k,4.4*k+.12)*(1-seg(u,4.55*k,4.9*k));set("p1fl",640,1340,1,-6,f*.9);
    var m=pop(u,3.6*k,.6);set("m1",250,1450+Math.sin(u*3)*10,m[0],Math.sin(u*2)*4,m[1]);life($("m1"),u,2,u>4.4*k);
   }},
  E15chat
 ]
};
