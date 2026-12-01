/* Start-trial popup: any element with [data-start] opens a picker for Telegram / Bale.
   Shared by the landing page and the blog. Without JS, the element's own href still works. */
(function () {
  var TG = "https://t.me/mywebsiteirbot";
  var BALE = "https://ble.ir/mywebbot";

  var css =
    '.sp-ov{position:fixed;inset:0;z-index:100;display:none;align-items:center;justify-content:center;padding:16px;background:rgba(20,35,26,.38);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px)}' +
    '.sp-ov.on{display:flex;animation:sp-fade .2s ease-out}' +
    '.sp-box{position:relative;width:100%;max-width:420px;background:rgba(255,255,255,.92);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);border:1px solid #fff;border-radius:30px;padding:30px 24px 22px;box-shadow:0 30px 80px rgba(20,50,30,.25);text-align:center;font-family:Kamand,Vazirmatn,Tahoma,sans-serif;color:#14231a;direction:rtl;animation:sp-up .28s cubic-bezier(.2,.8,.2,1)}' +
    '.sp-x{position:absolute;top:14px;left:14px;width:34px;height:34px;border-radius:12px;border:0;background:#f1f5f2;color:#64716a;font-size:20px;line-height:1;cursor:pointer}' +
    '.sp-x:hover{background:#e6ebe7;color:#14231a}' +
    '.sp-pill{display:inline-flex;align-items:center;gap:7px;background:#fff;border-radius:99px;padding:4px 13px;font-size:13px;font-weight:700;color:#2f9e57;box-shadow:0 3px 10px rgba(0,0,0,.05)}' +
    '.sp-pill i{width:7px;height:7px;border-radius:50%;background:#3cc164;box-shadow:0 0 0 4px rgba(60,193,100,.18)}' +
    '.sp-box h3{font-size:23px;font-weight:900;line-height:1.5;margin:14px 0 6px}' +
    '.sp-box p{font-size:14.5px;color:#64716a;line-height:1.9;margin:0 0 20px}' +
    '.sp-b{position:relative;overflow:hidden;display:flex;align-items:center;gap:14px;width:100%;padding:14px 16px;border-radius:20px;color:#fff;text-decoration:none;text-align:right;transition:transform .2s,box-shadow .2s;margin-bottom:10px}' +
    '.sp-b:hover{transform:translateY(-2px)}' +
    '.sp-b .ic{flex:0 0 46px;height:46px;border-radius:15px;background:rgba(255,255,255,.22);display:grid;place-items:center}' +
    '.sp-b .ic svg{width:26px;height:26px}' +
    '.sp-b b{display:block;font-size:17px;font-weight:900;line-height:1.4}' +
    '.sp-b small{display:block;font-size:12.5px;opacity:.85;line-height:1.5}' +
    '.sp-b .ar{margin-inline-start:auto;font-size:20px;opacity:.9}' +
    '.sp-tg{background:linear-gradient(135deg,#37b6f2,#229ed9);box-shadow:0 12px 28px rgba(34,158,217,.38);animation:sp-glow 2.6s ease-in-out infinite}' +
    '.sp-tg::after{content:"";position:absolute;top:0;bottom:0;width:60%;left:-70%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.55),transparent);transform:skewX(-20deg);animation:sp-shine 2.6s ease-in-out infinite}' +
    '.sp-bale{background:linear-gradient(135deg,#2fd0a4,#12a985);box-shadow:0 8px 20px rgba(18,169,133,.22)}' +
    '.sp-note{font-size:12.5px;color:#64716a;margin-top:8px}' +
    '@keyframes sp-shine{0%,55%{left:-70%}100%{left:130%}}' +
    '@keyframes sp-glow{0%,100%{box-shadow:0 12px 28px rgba(34,158,217,.38),0 0 0 0 rgba(55,182,242,.0)}50%{box-shadow:0 12px 28px rgba(34,158,217,.38),0 0 0 6px rgba(55,182,242,.18)}}' +
    '@keyframes sp-fade{from{opacity:0}to{opacity:1}}' +
    '@keyframes sp-up{from{opacity:0;transform:translateY(16px) scale(.97)}to{opacity:1;transform:none}}' +
    '@media(prefers-reduced-motion:reduce){.sp-tg,.sp-tg::after,.sp-ov.on,.sp-box{animation:none}}';

  var tgIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#fff" d="M9.78 18.65l.28-4.23 7.68-6.92c.34-.31-.07-.46-.52-.19L7.74 13.3 3.64 12c-.88-.25-.89-.86.2-1.3l15.97-6.16c.73-.33 1.43.18 1.15 1.3l-2.72 12.81c-.19.91-.74 1.13-1.5.71L12.6 16.3l-1.99 1.93c-.23.23-.42.42-.83.42z"/></svg>';
  var baleIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#fff" d="M12 3C7 3 3 6.6 3 11c0 2.3 1.1 4.4 2.9 5.8L5.2 20.4c-.1.5.4.8.8.6l3.6-1.9c.8.2 1.6.3 2.4.3 5 0 9-3.6 9-8s-4-8.4-9-8.4z"/><path fill="none" stroke="#12a985" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M8.5 11.3l2.4 2.3 4.6-4.6"/></svg>';

  var ov, lastFocus;
  function build() {
    var st = document.createElement("style");
    st.textContent = css;
    document.head.appendChild(st);
    ov = document.createElement("div");
    ov.className = "sp-ov";
    ov.innerHTML =
      '<div class="sp-box" role="dialog" aria-modal="true" aria-labelledby="sp-t">' +
      '<button class="sp-x" type="button" aria-label="بستن">×</button>' +
      '<span class="sp-pill"><i></i>۷ روز رایگان</span>' +
      '<h3 id="sp-t">فروشیار رو کجا شروع کنیم؟</h3>' +
      '<p>امکانات فروشیار توی تلگرام و بله دقیقاً یکیه و اشتراکت توی هر دو کار می‌کنه. هر کدوم برات راحت‌تره، همون رو انتخاب کن.</p>' +
      '<a class="sp-b sp-tg" href="' + TG + '" target="_blank" rel="noopener"><span class="ic">' + tgIcon + '</span><span><b>شروع در تلگرام</b><small>۷ روز رایگان، همه‌ی امکانات</small></span><span class="ar">←</span></a>' +
      '<a class="sp-b sp-bale" href="' + BALE + '" target="_blank" rel="noopener"><span class="ic">' + baleIcon + '</span><span><b>شروع در بله</b><small>۷ روز رایگان، همه‌ی امکانات</small></span><span class="ar">←</span></a>' +
      '<div class="sp-note">بعد از ۷ روز اگه راضی بودی، اشتراک رو می‌خری.</div>' +
      "</div>";
    document.body.appendChild(ov);
    ov.addEventListener("click", function (e) {
      if (e.target === ov || e.target.closest(".sp-x")) close();
    });
    ov.querySelectorAll(".sp-b").forEach(function (a) { a.addEventListener("click", close); });
  }
  function open() {
    if (!ov) build();
    lastFocus = document.activeElement;
    ov.classList.add("on");
    document.documentElement.style.overflow = "hidden";
    ov.querySelector(".sp-tg").focus();
  }
  function close() {
    if (!ov) return;
    ov.classList.remove("on");
    document.documentElement.style.overflow = "";
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  document.addEventListener("click", function (e) {
    var t = e.target.closest && e.target.closest("[data-start]");
    if (!t) return;
    e.preventDefault();
    open();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && ov && ov.classList.contains("on")) close();
  });
  window.openStartPopup = open;
})();
