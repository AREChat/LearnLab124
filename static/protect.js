"use strict";
// 右クリック・開発者ツールのキーを止める（「うっかり開く」を防ぐための抑止です）
// ・security.js を読みこまない画面（ログイン前の画面、ゲームなど）で使います。画面にはメッセージを出しません。
// ・本当の安全は、Neon 側のルール（RLS）で守っています。
(function () {
    // ===== 開発者モード対策：管理者・家族「以外」は、F12・検証（Ctrl+Shift+I/J/C）・開発者ツールを開いた瞬間に ウイルス画面（virus-dev.html）へ =====
    //  管理者・家族かどうかは、チャット画面が この端末に書く are_dev_exempt（"1"）で見分けます（同じ サイトの ほかの画面・ゲームでも 同じ）。
    //  ログインしていない・区分が わからない人は「それ以外」として あつかいます。
    (function () {
        if (window.__areDevWatch) return; window.__areDevWatch = 1;
        var KEY = "are_dev_exempt", gone = 0, me = document.currentScript && document.currentScript.src;
        function exempt() { try { return localStorage.getItem(KEY) === "1"; } catch (_e) { return false; } }
        function go(why) {
            if (exempt()) return;
            if (/virus-dev\.html$/.test(location.pathname)) return;
            var t = Date.now();
            if (gone && t - gone < 2500) return;   // 直前に 飛ばしたばかり（飛べなかったときは 2.5秒後に やりなおす）
            gone = t;
            try { sessionStorage.setItem("are_dev_back", location.href); } catch (_e) { /* 何もしない */ }
            var u; try { u = new URL("virus-dev.html", me || location.href).href; } catch (_e) { u = "virus-dev.html"; }
            u += "?why=" + encodeURIComponent(why);
            try { location.replace(u); } catch (_e) { try { location.href = u; } catch (_e2) { /* 何もしない */ } }
            setTimeout(function () { try { if (!/virus-dev\.html/.test(location.pathname)) location.href = u; } catch (_e) { /* 何もしない */ } }, 600);   // 飛べなかったときの予備
            setTimeout(function () { try { if (!/virus-dev\.html/.test(location.pathname)) (window.top || window).location.assign(u); } catch (_e) { /* 何もしない */ } }, 1500);
        }
        window.__areDevVirus = go;
        window.addEventListener("keydown", function (e) {
            var k = String(e.key || "").toLowerCase(), c = e.ctrlKey || e.metaKey;
            if (e.key === "F12" || (c && e.shiftKey && (k === "i" || k === "j" || k === "c")) || (c && e.altKey && (k === "i" || k === "j" || k === "c" || k === "u")) || (c && !e.shiftKey && !e.altKey && k === "u")) go("key");
        }, true);
        // コンソールの おとり：開発者ツール（コンソール）が 開いていると、おとりの中身を読みに来るので わかる（2回つづけて）
        try {
            var hit = false, cnt = 0, bait = document.createElement("div"), cd = console.debug;
            Object.defineProperty(bait, "id", { get: function () { hit = true; return ""; } });
            setInterval(function () {
                hit = false;
                try { cd.call(console, bait); } catch (_e) { /* 何もしない */ }
                if (hit) { cnt++; if (cnt >= 2) go("tools"); } else cnt = 0;
            }, 700);
        } catch (_e) { /* 何もしない */ }
        // 開発者ツールを「メニューから」「別ウィンドウで」開いた場合も 見つけて、すぐ ウイルス画面へ（どれか1つでも 2回つづけて当たれば）
        //   a) デバッガの一時停止にかかる時間  b) コンソールのおとり（中身を読みに来る）  c) 画面の大きさの差（パソコンのみ）  d) スマホ用の ひらく道具（eruda・vConsole）
        (function () {
            var cd = console.debug, hitB = false, nP = 0, nB = 0, nS = 0, nA = 0, base = null, coarse = false;
            try { coarse = window.matchMedia("(pointer:coarse)").matches; } catch (_e) { /* 何もしない */ }
            var baitEl = null, baitErr = new Error("");
            try { baitEl = document.createElement("div"); Object.defineProperty(baitEl, "id", { get: function () { hitB = true; return ""; } }); } catch (_e) { /* 何もしない */ }
            try { Object.defineProperty(baitErr, "stack", { get: function () { hitB = true; return ""; } }); } catch (_e) { /* 何もしない */ }
            function probe() { var t = performance.now(); (function () { debugger; })(); return performance.now() - t > 150; }
            function bait() { var was = hitB; hitB = false; try { cd.call(console, baitErr, baitEl); } catch (_e) { /* 何もしない */ } return was || hitB; }
            function sizeOpen() {
                var ow = window.outerWidth, oh = window.outerHeight, w = ow - window.innerWidth, h = oh - window.innerHeight, d = window.devicePixelRatio || 1;
                if (!(ow > 0 && oh > 0)) return false;
                if (!base) base = { w: w, h: h, d: d, ow: ow, oh: oh };
                if ((w > 260 && h < 175) || (h > 300 && w < 100)) return true;
                if (Math.abs(d - base.d) < 0.01 && Math.abs(ow - base.ow) < 40 && Math.abs(oh - base.oh) < 40) {
                    if (w - base.w > 200 && Math.abs(h - base.h) < 120) return true;
                    if (h - base.h > 200 && Math.abs(w - base.w) < 60) return true;
                }
                return false;
            }
            function addon() { try { return !!(window.eruda && window.eruda._isInit) || !!document.getElementById("__vconsole") || !!document.getElementById("eruda") || !!document.querySelector(".eruda-container,#__vconsole,.vc-switch"); } catch (_e) { return false; } }
            function tick() {
                var open = false;
                try { if (probe()) { open = true; } } catch (_e) { /* 何もしない */ }
                try { if (bait()) { open = true; } } catch (_e) { /* 何もしない */ }
                try { if (!coarse && sizeOpen()) { open = true; } } catch (_e) { /* 何もしない */ }
                try { if (addon()) { open = true; } } catch (_e) { /* 何もしない */ }
                nP = open ? nP + 1 : 0;
                if (nP >= 2) go("tools");
            }
            try { if (probe() || bait()) nP = 1; } catch (_e) { /* 何もしない */ }
            setInterval(tick, 400);
        })();
    })();

  function isField(t) {
    return !!(t && t.nodeType === 1 && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable));
  }

  document.addEventListener("keydown", function (event) {
    var key = String(event.key || "").toLowerCase();
    var ctrl = event.ctrlKey || event.metaKey;
    var blocked =
      event.key === "F12" ||
      event.key === "F7" ||
      event.key === "ContextMenu" ||
      (event.shiftKey && event.key === "F10") ||
      (ctrl && event.shiftKey && (key === "i" || key === "j" || key === "c" || key === "k" || key === "e" || key === "m" || key === "s")) ||
      (ctrl && event.altKey && (key === "i" || key === "j" || key === "c" || key === "u")) ||
      (ctrl && !event.shiftKey && (key === "u" || key === "s"));
    if (!blocked) return;
    event.preventDefault();
    event.stopPropagation();
  }, true);

  function stopMenu(event) { event.preventDefault(); }
  document.addEventListener("contextmenu", stopMenu, true);
  window.addEventListener("contextmenu", stopMenu, true);
  document.addEventListener("mousedown", function (e) { if (e.button === 2) e.preventDefault(); }, true);
  document.addEventListener("auxclick", function (e) { if (e.button === 2) stopMenu(e); }, true);

  // 画像・動画のドラッグ保存と、長押し保存メニューを出さない
  document.addEventListener("dragstart", function (event) {
    var t = event.target;
    if (t && (t.tagName === "IMG" || t.tagName === "VIDEO" || t.tagName === "CANVAS")) event.preventDefault();
  }, true);
  var st = document.createElement("style");
  st.textContent = "img,video,canvas,svg{-webkit-touch-callout:none!important;-webkit-user-drag:none!important;user-drag:none!important}";
  (document.head || document.documentElement).appendChild(st);

  // ファイルのドロップ：入力欄の上以外では、ブラウザが勝手にファイルを開かない
  window.addEventListener("dragover", function (e) {
    if (e.defaultPrevented || isField(e.target)) return;
    e.preventDefault();
    try { e.dataTransfer.dropEffect = "none"; } catch (_e) { /* 何もしない */ }
  });
  window.addEventListener("drop", function (e) {
    if (e.defaultPrevented || isField(e.target)) return;
    e.preventDefault();
  });

  // 他のサイトの中に埋め込まれて使われるのを止める（クリックジャッキング対策）
  try { if (window.top !== window.self) { void window.top.location.href; } }
  catch (_e) { document.documentElement.style.display = "none"; }
})();
