"use strict";
// 右クリック・開発者ツールのキーを止める（「うっかり開く」を防ぐための抑止です）
// ・security.js を読みこまない画面（ログイン前の画面、ゲームなど）で使います。画面にはメッセージを出しません。
// ・本当の安全は、Neon 側のルール（RLS）で守っています。
(function () {
    // ===== 開発者モード対策：管理者・家族「以外」は、F12・検証（Ctrl+Shift+I/J/C）・開発者ツールを開いた瞬間に ウイルス画面（virus-dev.html）へ =====
    //  管理者・家族かどうかは、チャット画面が この端末に書く are_dev_exempt（"1"）で見分けます（同じ サイトの ほかの画面・ゲームでも 同じ）。
    //  ログインしていない・区分が わからない人は「それ以外」として あつかいます。
    (function () {
        var KEY = "are_dev_exempt", gone = false, me = document.currentScript && document.currentScript.src;
        function exempt() { try { return localStorage.getItem(KEY) === "1"; } catch (_e) { return false; } }
        function go(why) {
            if (gone || exempt()) return;
            if (/virus-dev\.html$/.test(location.pathname)) return;
            gone = true;
            try { sessionStorage.setItem("are_dev_back", location.href); } catch (_e) { /* 何もしない */ }
            var u; try { u = new URL("virus-dev.html", me || location.href).href; } catch (_e) { u = "virus-dev.html"; }
            try { location.replace(u + "?why=" + encodeURIComponent(why)); } catch (_e) { location.href = u; }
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
