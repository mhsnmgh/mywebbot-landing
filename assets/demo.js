/* Interactive Foroushyar demo: a simulated chat that runs entirely in the browser.
   Mounts into every element with [data-demo]. Nothing is sent anywhere. */
(function () {
  var css =
    '.dm{text-align:right;position:relative;width:100%;max-width:380px;margin:auto;height:620px;border-radius:44px;background:#163222;padding:10px;box-shadow:0 40px 80px rgba(20,50,30,.22),inset 0 0 0 2px #2c4a38}' +
    '.dm-in{position:relative;height:100%;border-radius:36px;overflow:hidden;display:flex;flex-direction:column;background:#d9ead6;background-image:radial-gradient(rgba(47,158,87,.10) 1.2px,transparent 1.3px);background-size:18px 18px}' +
    '.dm-top{display:flex;align-items:center;gap:10px;background:#fff;padding:14px 16px 10px;box-shadow:0 2px 8px rgba(0,0,0,.06);z-index:2}' +
    '.dm-av{width:40px;height:40px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#e9fbe6,#7fd88a 55%,#2f9e57);display:grid;place-items:center;font-size:20px;flex:0 0 auto}' +
    '.dm-top b{display:block;font-size:15px;line-height:1.3}.dm-top small{font-size:12px;color:#3cc164}' +
    '.dm-top .dm-tag{margin-inline-start:auto;font-size:11px;background:#fff6d6;color:#a8680a;border-radius:99px;padding:2px 10px;font-weight:700}' +
    '.dm-log{flex:1;overflow-y:auto;padding:14px 12px 8px;display:flex;flex-direction:column;gap:8px;scroll-behavior:smooth;overscroll-behavior:contain}' +
    '.dm-log::-webkit-scrollbar{width:0}' +
    '.dm-m{max-width:86%;padding:9px 13px;border-radius:18px;font-size:14px;line-height:1.75;box-shadow:0 1px 2px rgba(0,0,0,.08);animation:dm-pop .28s cubic-bezier(.2,.8,.2,1) both;white-space:pre-line;overflow-wrap:anywhere}' +
    '.dm-bot{align-self:flex-start;background:#fff;border-bottom-right-radius:6px}' +
    '.dm-me{align-self:flex-end;background:#e2f7cf;border-bottom-left-radius:6px}' +
    '.dm-m small{display:block;color:#64716a;font-size:12px}' +
    '.dm-kb{align-self:stretch;display:grid;grid-template-columns:1fr 1fr;gap:6px;animation:dm-pop .3s .05s cubic-bezier(.2,.8,.2,1) both}' +
    '.dm-kb button,.dm-chips button{font:inherit;cursor:pointer;border:0;transition:.15s}' +
    '.dm-kb button{background:rgba(255,255,255,.78);backdrop-filter:blur(4px);border-radius:12px;padding:8px 6px;font-size:13px;font-weight:700;color:#163222;box-shadow:0 1px 2px rgba(0,0,0,.08)}' +
    '.dm-kb button:hover{background:#fff}.dm-kb button.full{grid-column:1/-1}' +
    '.dm-kb a{grid-column:1/-1;text-align:center;background:#163222;color:#fff;border-radius:12px;padding:9px 6px;font-size:13.5px;font-weight:700}' +
    '.dm-kb[disabled]{opacity:.45;pointer-events:none}' +
    '.dm-typing{align-self:flex-start;background:#fff;border-radius:18px;padding:12px 14px;display:flex;gap:5px}' +
    '.dm-typing i{width:7px;height:7px;border-radius:50%;background:#7fd88a;animation:dm-bob 1s infinite}' +
    '.dm-typing i:nth-child(2){animation-delay:.15s}.dm-typing i:nth-child(3){animation-delay:.3s}' +
    '.dm-bar{background:#fff;padding:8px 10px 12px;display:flex;flex-direction:column;gap:8px;z-index:2}' +
    '.dm-chips{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none}.dm-chips::-webkit-scrollbar{display:none}' +
    '.dm-chips button{flex:0 0 auto;background:#e9fbe6;color:#1f6e3c;border-radius:99px;padding:6px 12px;font-size:13px;font-weight:700;white-space:nowrap}' +
    '.dm-chips button:hover{background:#bff0c6}' +
    '.dm-chips:empty{display:none}' +
    '.dm-form{display:flex;gap:8px}' +
    '.dm-form input{flex:1;min-width:0;font:inherit;font-size:14px;border:1px solid #dfe8e0;background:#f5f8f5;border-radius:99px;padding:8px 14px;outline:0}' +
    '.dm-form input:focus{border-color:#7fd88a;background:#fff}' +
    '.dm-form input:disabled{opacity:.6}' +
    '.dm-form button{width:40px;height:40px;flex:0 0 auto;border-radius:50%;border:0;background:#2f9e57;color:#fff;font-size:18px;cursor:pointer;display:grid;place-items:center}' +
    '.dm-form button:disabled{background:#c9d3cc;cursor:default}' +
    '.dm-file{display:flex;align-items:center;gap:10px}' +
    '.dm-file .ic{width:36px;height:42px;border-radius:7px;background:#1f6e3c;color:#fff;display:grid;place-items:center;font:900 16px sans-serif;flex:0 0 auto}' +
    '.dm-file b{direction:ltr;display:block;text-align:right;font-family:sans-serif;font-size:13px}' +
    '.dm-img{padding:5px}.dm-img svg{display:block;width:180px;height:150px;border-radius:14px}' +
    '.dm-card{padding:6px;width:230px}.dm-card svg{display:block;width:100%;height:120px;border-radius:13px}' +
    '.dm-card .t{padding:8px 6px 2px;font-weight:700}.dm-card .p{padding:0 6px 4px;color:#2f9e57;font-weight:900}' +
    '.dm-card .s{margin:2px 6px 4px;font-size:11.5px;color:#64716a}' +
    '.dm-prog{height:8px;border-radius:99px;background:#e6efe6;overflow:hidden;margin-top:8px}.dm-prog i{display:block;height:100%;width:0;background:linear-gradient(90deg,#3cc164,#2f9e57);border-radius:99px;transition:width 1.4s ease}' +
    '.dm-tbl{display:grid;grid-template-columns:auto auto auto;gap:3px 12px;font-size:13px;margin-top:6px}' +
    '.dm-tbl s{color:#9aa79e}.dm-tbl b{color:#2f9e57}' +
    '.dm-serp{background:#fff;border:1px solid #e6ebe7;border-radius:12px;padding:8px 10px;margin-top:8px;font-size:12.5px;line-height:1.6}' +
    '.dm-serp .u{color:#2f6e45;font-size:11px;direction:ltr;text-align:right}.dm-serp .h{color:#1a3fbf;font-size:14px;font-weight:700}' +
    '.dm-code{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:8px;border:2px dashed #7fd88a;border-radius:12px;padding:6px 10px;font:900 17px sans-serif;letter-spacing:1px;direction:ltr}' +
    '.dm-code button{font:700 12px Kamand,Vazirmatn,sans-serif;border:0;background:#e9fbe6;color:#1f6e3c;border-radius:8px;padding:4px 8px;cursor:pointer}' +
    '.dm-cmp{display:grid;grid-template-columns:auto 1fr;gap:4px 8px;align-items:center;font-size:12.5px;margin-top:8px}' +
    '.dm-cmp i{display:block;height:10px;border-radius:99px}' +
    '@keyframes dm-pop{from{opacity:0;transform:translateY(10px) scale(.96)}to{opacity:1;transform:none}}' +
    '@keyframes dm-bob{50%{transform:translateY(-4px);opacity:.6}}' +
    '@media(max-width:420px){.dm{height:580px;border-radius:38px;padding:8px}.dm-in{border-radius:31px}}' +
    '@media(prefers-reduced-motion:reduce){.dm-m,.dm-kb{animation:none}.dm-log{scroll-behavior:auto}}';

  var FA = "۰۱۲۳۴۵۶۷۸۹";
  function fa(s) { return String(s).replace(/\d/g, function (d) { return FA[d]; }); }
  function en(s) { return String(s).replace(/[۰-۹]/g, function (d) { return FA.indexOf(d); }).replace(/[٠-٩]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩".indexOf(d); }); }
  function money(n) { return fa(String(n).replace(/\B(?=(\d{3})+(?!\d))/g, "٬")); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  var MUG = '<svg viewBox="0 0 180 150"><rect width="180" height="150" fill="#fff6d6"/><circle cx="140" cy="30" r="40" fill="#ffd25e" opacity=".35"/>' +
    '<ellipse cx="88" cy="128" rx="48" ry="7" fill="#a8680a" opacity=".15"/>' +
    '<path d="M118 62 q26 0 26 22 t-26 22" fill="none" stroke="#2f9e57" stroke-width="10"/>' +
    '<path d="M48 44 h72 v66 q0 18 -18 18 h-36 q-18 0 -18 -18z" fill="#3cc164"/><path d="M48 44 h72 v10 h-72z" fill="#2f9e57"/>' +
    '<ellipse cx="66" cy="76" rx="6" ry="14" fill="#fff" opacity=".5"/>' +
    '<path d="M74 30 q6 -8 0 -16 M88 30 q6 -8 0 -16 M102 30 q6 -8 0 -16" fill="none" stroke="#a8680a" stroke-width="3" stroke-linecap="round" opacity=".45"/></svg>';

  var MENU = [
    ["addp", "➕ افزودن محصول"], ["price", "💸 تغییر گروهی قیمت"],
    ["excel", "📊 ورود با اکسل"], ["desc", "✍️ توضیح با هوش مصنوعی"],
    ["seo", "🔍 سئوی محصول"], ["off", "🎟 کد تخفیف"],
    ["webp", "🖼 تبدیل عکس به WebP", "full"]
  ];

  function Demo(root) {
    root.innerHTML =
      '<div class="dm" dir="rtl"><div class="dm-in">' +
      '<div class="dm-top"><div class="dm-av" aria-hidden="true">🛍</div><div><b>فروشیار</b><small>آنلاین</small></div><span class="dm-tag">نسخه‌ی دمو</span></div>' +
      '<div class="dm-log" role="log" aria-live="polite"></div>' +
      '<div class="dm-bar"><div class="dm-chips"></div>' +
      '<form class="dm-form"><input type="text" aria-label="پیام" placeholder="از دکمه‌ها استفاده کن…" disabled><button type="submit" aria-label="ارسال" disabled>➤</button></form></div>' +
      '</div></div>';
    this.log = root.querySelector(".dm-log");
    this.chips = root.querySelector(".dm-chips");
    this.input = root.querySelector("input");
    this.send = root.querySelector(".dm-form button");
    this.onText = null;
    this.busy = false;
    var self = this;
    root.querySelector(".dm-form").addEventListener("submit", function (e) {
      e.preventDefault();
      var v = self.input.value.trim();
      if (!v || !self.onText) return;
      self.input.value = "";
      var f = self.onText;
      self.ask(null);
      self.me(esc(v));
      f(v);
    });
    this.started = false;
    var start = function () { if (!self.started) { self.started = true; self.home(true); } };
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { io.disconnect(); start(); } }, { threshold: .25 });
      io.observe(root);
    } else start();
  }

  Demo.prototype = {
    scroll: function () { var l = this.log; requestAnimationFrame(function () { l.scrollTop = l.scrollHeight; }); },
    add: function (cls, html) {
      var d = document.createElement("div");
      d.className = cls; d.innerHTML = html;
      this.log.appendChild(d); this.scroll(); return d;
    },
    me: function (html, cls) { return this.add("dm-m dm-me" + (cls ? " " + cls : ""), html); },
    // bot message after a short "typing…" pause; resolves via callback
    bot: function (html, cb, wait, cls) {
      var self = this, t = this.add("dm-typing", "<i></i><i></i><i></i>");
      setTimeout(function () {
        t.remove();
        var el = self.add("dm-m dm-bot" + (cls ? " " + cls : ""), html);
        if (cb) cb(el);
      }, wait || 750);
    },
    kb: function (btns) {
      var self = this, d = this.add("dm-kb", "");
      btns.forEach(function (b) {
        if (b.href) {
          var a = document.createElement("a");
          a.href = b.href; a.textContent = b.label; a.setAttribute("data-start", "");
          d.appendChild(a); return;
        }
        var x = document.createElement("button");
        x.type = "button"; x.textContent = b.label; if (b.full) x.className = "full";
        x.addEventListener("click", function () {
          if (d.hasAttribute("disabled")) return;
          d.setAttribute("disabled", "");
          self.ask(null);
          b.go();
        });
        d.appendChild(x);
      });
      return d;
    },
    // reply chips under the chat + optional free text input
    ask: function (chips, onText, placeholder) {
      var self = this;
      this.chips.innerHTML = "";
      (chips || []).forEach(function (c) {
        var x = document.createElement("button");
        x.type = "button"; x.textContent = c.label;
        x.addEventListener("click", function () { self.ask(null); c.go(); });
        self.chips.appendChild(x);
      });
      this.onText = onText || null;
      this.input.disabled = this.send.disabled = !onText;
      this.input.placeholder = onText ? (placeholder || "پیامت رو بنویس…") : "از دکمه‌ها استفاده کن…";
      this.scroll();
    },
    home: function (first) {
      var self = this;
      var txt = first
        ? "سلام! 👋 من فروشیارم، مدیر فروشگاه ووکامرسی‌ات.\nاین یه نسخه‌ی آزمایشیه؛ یه کار رو انتخاب کن تا ببینی چطوری انجامش می‌دم 👇"
        : "یه کار دیگه رو امتحان کن 👇";
      this.bot(txt, function () {
        self.kb(MENU.map(function (m) {
          return { label: m[1], full: m[2], go: function () { self.me(m[1]); self[m[0]](); } };
        }));
      }, first ? 500 : 600);
    },
    done: function (txt) {
      var self = this;
      this.bot(txt || "دیدی؟ همین‌قدر ساده 😎\nتوی ربات واقعی، همه‌ی این کارها مستقیم روی سایت خودت انجام می‌شه.", function () {
        self.kb([
          { label: "🔁 یه کار دیگه رو امتحان کن", full: true, go: function () { self.home(); } },
          { label: "🚀 شروع ۷ روز رایگان", href: "https://t.me/mywebsiteirbot" }
        ]);
      }, 900);
    },

    /* ---- flows ---- */
    addp: function () {
      var self = this;
      this.bot("عالیه! عکس محصول رو بفرست 📸", function () {
        self.ask([{ label: "📸 فرستادن عکس نمونه", go: function () {
          self.me(MUG, "dm-img");
          self.bot("عکس رسید ✅\nحالا اسم و قیمتش رو بنویس.", function () {
            var fin = function (v) {
              var num = en(v).replace(/[٬,]/g, "").match(/\d+/);
              var name = v.replace(/[\d۰-۹٬,]+/g, "").replace(/(هزار|تومان|تومن|میلیون|قیمت|-|:|،)/g, " ").replace(/\s+/g, " ").trim() || "محصول جدید";
              var p = num ? +num[0] : 250;
              if (/میلیون/.test(v) && p < 1000) p *= 1000000;
              else if (p < 10000) p *= 1000;
              self.bot("در حال ساختن محصول روی سایت…", function () {
                self.bot(MUG + '<div class="t">' + esc(name.slice(0, 40)) + '</div><div class="p">' + money(p) + ' تومان</div><div class="s">🟢 منتشر شده روی سایت</div>', function () {
                  self.done("✅ محصول با عکس و قیمت روی سایتت ساخته شد!\nکل کار: چند ثانیه، بدون باز کردن پیشخوان وردپرس.");
                }, 1200, "dm-card");
              }, 600);
            };
            self.ask([{ label: "ماگ سرامیکی ۲۵۰ هزار تومان", go: function () { self.me("ماگ سرامیکی ۲۵۰ هزار تومان"); fin("ماگ سرامیکی ۲۵۰ هزار تومان"); } }],
              fin, "مثلاً: ماگ سرامیکی ۲۵۰ هزار");
          });
        } }]);
      });
    },
    price: function () {
      var self = this;
      this.bot("دو راه داری:\n📎 فایل اکسل قیمت‌ها رو بفرست\n💬 یا با یه پیام بگو چی عوض بشه", function () {
        var viaMsg = function (txt) {
          self.bot("پیدا کردم: ۳ ماگ توی فروشگاهت هست. قیمت‌ها رو به‌روز می‌کنم…", function () {
            self.bot('✅ قیمت‌ها روی سایت به‌روز شد:<div class="dm-tbl"><span>ماگ سرامیکی</span><s>' + money(250000) + '</s><b>' + money(280000) + '</b><span>ماگ حرارتی</span><s>' + money(310000) + '</s><b>' + money(280000) + '</b><span>ماگ دسته‌دار</span><s>' + money(240000) + '</s><b>' + money(280000) + '</b></div>', function () { self.done(); }, 1300);
          }, 700);
        };
        self.ask([
          { label: "📎 فرستادن prices.xlsx", go: function () {
            self.me('<div class="dm-file"><span class="ic">X</span><div><b>prices.xlsx</b><small>۴۸ محصول · ۱۲ کیلوبایت</small></div></div>');
            self.bot('در حال به‌روزرسانی قیمت‌ها…<div class="dm-prog"><i></i></div>', function (el) {
              setTimeout(function () { el.querySelector("i").style.width = "100%"; }, 50);
              setTimeout(function () { self.bot("✅ قیمت ۴۸ محصول یک‌جا به‌روز شد!\n<small>کار یه روز، توی کمتر از یه دقیقه ⚡</small>", function () { self.done(); }, 600); }, 1500);
            });
          } },
          { label: "💬 قیمت همه‌ی ماگ‌ها بشه ۲۸۰ هزار", go: function () { self.me("قیمت همه‌ی ماگ‌ها بشه ۲۸۰ هزار تومان"); viaMsg(); } }
        ]);
      });
    },
    excel: function () {
      var self = this;
      this.bot("لیست محصولات رو توی یه فایل اکسل بنویس (اسم، قیمت، موجودی…) و برام بفرست 📎", function () {
        self.ask([{ label: "📎 فرستادن products.xlsx", go: function () {
          self.me('<div class="dm-file"><span class="ic">X</span><div><b>products.xlsx</b><small>۲۴ ردیف · ۱۸ کیلوبایت</small></div></div>');
          self.bot('در حال ساختن محصولات روی سایت…<div class="dm-prog"><i></i></div><small class="dm-n">۰ از ۲۴</small>', function (el) {
            var n = 0, s = el.querySelector(".dm-n");
            setTimeout(function () { el.querySelector("i").style.width = "100%"; }, 50);
            var t = setInterval(function () { n += 2; s.textContent = fa(Math.min(n, 24)) + " از ۲۴"; if (n >= 24) clearInterval(t); }, 110);
            setTimeout(function () { self.bot("✅ ۲۴ محصول جدید یک‌جا روی سایتت ساخته شد!\n<small>بدون حتی یه کلیک توی پیشخوان</small>", function () { self.done(); }, 600); }, 1600);
          });
        } }]);
      });
    },
    nameStep: function (q, then) {
      var self = this;
      this.bot(q, function () {
        var go = function (v) { then(v.replace(/\s+/g, " ").trim().slice(0, 40)); };
        self.ask([
          { label: "شال پشمی دست‌باف", go: function () { self.me("شال پشمی دست‌باف"); go("شال پشمی دست‌باف"); } },
          { label: "کفش اسپرت مردانه", go: function () { self.me("کفش اسپرت مردانه"); go("کفش اسپرت مردانه"); } }
        ], go, "اسم یه محصول رو بنویس…");
      });
    },
    desc: function () {
      var self = this;
      this.nameStep("برای کدوم محصول توضیح بنویسم؟ اسمش رو بنویس ✍️", function (n) {
        var N = esc(n);
        self.bot("<b>✨ توضیح کوتاه:</b>\n" + N + "؛ انتخابی خوش‌سلیقه برای استفاده‌ی هرروزه، با کیفیت بالا و قیمت منصفانه.\n\n<b>📄 توضیح بلند:</b>\n" + N + " رو برای کسایی آماده کردیم که هم کیفیت براشون مهمه، هم ظاهر. جنس مرغوب و دوخت/ساخت دقیقش باعث می‌شه سال‌ها همراهت بمونه و انتخاب خوبی برای هدیه دادن هم باشه…", function () {
          self.kb([{ label: "✅ بذار روی صفحه‌ی محصول", full: true, go: function () {
            self.me("✅ بذار روی صفحه‌ی محصول");
            self.done("✅ توضیح کوتاه و بلند روی صفحه‌ی محصول قرار گرفت.\nچند ثانیه کار، به‌جای چند ساعت فکر کردن.");
          } }]);
        }, 1600);
      });
    },
    seo: function () {
      var self = this;
      this.nameStep("سئوی کدوم محصول رو بنویسم؟ 🔍", function (n) {
        var N = esc(n);
        self.bot("<b>🔑 کلمه کلیدی:</b> خرید " + N + "\n<b>📄 متای سئو:</b> خرید " + N + " با بهترین قیمت و ارسال سریع. مشخصات، عکس‌ها و نظر خریدارها رو ببین و آنلاین سفارش بده." +
          '<div class="dm-serp"><div class="u">yourshop.ir › product</div><div class="h">خرید ' + N + ' | فروشگاه شما</div>خرید ' + N + ' با بهترین قیمت و ارسال سریع. مشخصات، عکس‌ها و…</div>', function () {
          self.done("✅ کلمه کلیدی و متای سئو روی محصول ثبت شد.\nبالا همون چیزیه که مشتری توی نتایج گوگل می‌بینه 👆");
        }, 1600);
      });
    },
    off: function () {
      var self = this;
      this.bot("چند درصد تخفیف بدیم؟ 🎁", function () {
        var pick = function (p) {
          self.me(fa(p) + "٪");
          self.bot("تا کی معتبر باشه؟", function () {
            var fin = function (lab, code) {
              self.me(lab);
              self.bot('✅ کد تخفیف روی سایتت ساخته شد:<div class="dm-code"><span>' + code + '</span><button type="button">کپی</button></div><small>' + fa(p) + '٪ تخفیف · ' + lab + '</small>', function (el) {
                var b = el.querySelector("button");
                b.addEventListener("click", function () {
                  try { navigator.clipboard.writeText(code); } catch (e) {}
                  b.textContent = "کپی شد ✓";
                });
                self.done("حالا فقط کافیه کد رو برای مشتری‌هات بفرستی 🎉");
              }, 1000);
            };
            self.ask([
              { label: "تا شب یلدا 🍉", go: function () { fin("تا شب یلدا", "YALDA" + p); } },
              { label: "تا آخر هفته", go: function () { fin("تا آخر هفته", "WEEK" + p); } }
            ]);
          });
        };
        self.ask([10, 20, 30].map(function (p) { return { label: fa(p) + "٪", go: function () { pick(p); } }; }));
      });
    },
    webp: function () {
      var self = this;
      this.bot("عکس‌های محصول رو بفرست تا به WebP سبک تبدیلشون کنم 🖼", function () {
        self.ask([{ label: "🖼 فرستادن ۵ عکس محصول", go: function () {
          self.me('<div class="dm-file"><span class="ic" style="background:#4b6df0">🖼</span><div><b>5 photos · JPG</b><small>۱۸٫۴ مگابایت</small></div></div>');
          self.bot('در حال تبدیل…<div class="dm-prog"><i></i></div>', function (el) {
            setTimeout(function () { el.querySelector("i").style.width = "100%"; }, 50);
            setTimeout(function () {
              self.bot('✅ ۵ عکس به WebP تبدیل شد:<div class="dm-cmp"><span>قبل</span><i style="background:#ffa9c0;width:100%"></i><span></span><small>۱۸٫۴ مگابایت</small><span>بعد</span><i style="background:#3cc164;width:12%"></i><span></span><small>۲٫۱ مگابایت (۸۹٪ سبک‌تر)</small></div>', function () {
                self.done("کیفیت تقریباً همونه، ولی صفحه‌های فروشگاهت خیلی سریع‌تر باز می‌شن 🚀");
              }, 600);
            }, 1500);
          });
        } }]);
      });
    }
  };

  function init() {
    var nodes = document.querySelectorAll("[data-demo]");
    if (!nodes.length) return;
    var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
    for (var i = 0; i < nodes.length; i++) new Demo(nodes[i]);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
