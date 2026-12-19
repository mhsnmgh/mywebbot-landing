// Episode 17 — three mistakes that hold an online shop back (heavy images, no description/SEO, one-by-one prices)
function E17num(n,c){return '<div style="width:170px;height:170px;border-radius:50%;background:'+c+';color:#fff;font-weight:900;font-size:110px;display:grid;place-items:center;box-shadow:0 18px 30px -12px rgba(0,0,0,.35)">'+n+'</div>'}
function E17mistake(k,num,col,title,bad,good){return {from:k,
  html:'<div class="a" id="q'+k+'n">'+E17num(num,col)+'</div><div class="a head" id="q'+k+'h" style="font-size:80px">'+title+'</div>'+
       '<div class="a glass" id="q'+k+'b" style="padding:30px 46px;font-weight:700;font-size:48px;white-space:nowrap">❌ '+bad+'</div>'+
       '<div class="a" id="q'+k+'a" style="font-size:100px">⬇️</div>'+
       '<div class="a glass" id="q'+k+'g" style="padding:30px 46px;font-weight:900;font-size:50px;white-space:nowrap;background:#e9fbe6;color:#1f6e3c">✅ '+good+'</div><div class="a" id="q'+k+'m"></div>',
  build:function(){mk("q"+k+"m","q"+k+"m","green","bag",260,{hat:true,wand:true})},
  sfx:[[.2,"pop",.35],[.5,"pop",.3],[1.0,"pop",.3],[2.6,"pop",.3],[2.8,"chime",.3]],
  draw:function(u){var D=EP.D[k],kk=Math.max(1,D/5.6);
   var n=pop(u,.2,.6);set("q"+k+"n",540,330,n[0],Math.sin(u*2)*5,n[1]);
   var h=pop(u,.5,.6);set("q"+k+"h",540,560,h[0],0,h[1]);
   var b=pop(u,1.0);set("q"+k+"b",540,800,b[0],-1.5,b[1]*(1-.45*seg(u,2.6*kk,3*kk)));
   var a=pop(u,2.3*kk);set("q"+k+"a",540,990+Math.sin(u*5)*12,a[0],0,a[1]);
   var g=pop(u,2.6*kk,.7);set("q"+k+"g",540,1180,g[0]*(1+.02*Math.sin(u*5)),1.5,g[1]);
   var m=pop(u,2.6*kk,.7);set("q"+k+"m",540,1530+Math.sin(u*3)*12,m[0],Math.sin(u*2)*4,m[1]);life($("q"+k+"m"),u,k,u>2.6*kk);
  }};}
EP={
 badge:"قسمت ۱۷",
 D:[3.4,5.6,5.6,5.6,4.5],
 scenes:[
  {from:0,
   html:'<div class="a head" id="h0" style="font-size:100px"><em>۳ اشتباه</em> رایج</div><div class="a sub" id="s0" style="font-size:54px">که فروشگاه آنلاینت رو عقب نگه می‌داره</div>'+
        '<div class="a" id="m0"></div><div class="a" id="w0" style="font-size:180px">⚠️</div>'+
        [0,1,2].map(function(i){return '<div class="a" id="q0d'+i+'">'+E17num(["۱","۲","۳"][i],["#e8577e","#eea01c","#4b6df0"][i])+'</div>'}).join(''),
   build:function(){mk("m0","m0","green","bag",320,{hat:true})},
   sfx:[[.3,"pop",.3],[.7,"pop",.3],[1.2,"pop",.35],[1.6,"pop",.25],[1.9,"pop",.25],[2.2,"pop",.25]],
   draw:function(u){
    var h=pop(u,.15,.6);set("h0",540,300,h[0],0,h[1]);
    var s=pop(u,.5);set("s0",540,430,s[0],0,s[1]);
    var w=pop(u,1.2);set("w0",820,800,w[0],Math.sin(u*8)*8,w[1]);
    var m=pop(u,.7,.7);set("m0",300,860+Math.sin(u*3)*12,m[0],Math.sin(u*2)*4,m[1]);life($("m0"),u,0,false);
    for(var i=0;i<3;i++){var d=pop(u,1.6+i*.3);set("q0d"+i,240+i*300,1400+Math.sin(u*3+i)*14,d[0]*.9,0,d[1]);}
   }},
  E17mistake(1,"۱","#e8577e","عکس‌های <em>سنگین</em>","🐢 سایت کند","تبدیل به WebP"),
  E17mistake(2,"۲","#eea01c","محصولِ <em>بی‌توضیح</em>","📄 صفحه‌ی خالی","توضیح و سئو با هوش مصنوعی"),
  E17mistake(3,"۳","#4b6df0","قیمت‌ها <em>دونه‌دونه</em>","⏰ ساعت‌ها وقت","همه یک‌جا با فروشیار")
 ]
};
