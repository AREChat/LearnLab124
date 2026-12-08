// ========================================
// セキュリティ対策スクリプト
// 全HTMLファイルで読み込んで使用
// ========================================
(function() {   // 開発者ツールを開いたら ウイルス画面へ（protect.js と同じ見張り。二重には動かない）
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
})();

(function() {
    'use strict';
    const siteRoot = document.currentScript ? new URL('../', document.currentScript.src) : new URL('./', location.href);
    
    // F12キー、開発者ツール、ソース表示無効化
    document.addEventListener('keydown', function(e) {
        // F12キー
        if (e.key === 'F12' || e.key === 'F7' || e.key === 'ContextMenu' || (e.shiftKey && e.key === 'F10') ||
            // Ctrl+Shift+S (名前をつけて保存の別の形)
            ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 's') ||
            // Ctrl+Shift+I, Ctrl+Shift+J, Ctrl+Shift+C (開発者ツール)
            (e.ctrlKey && e.shiftKey && ['I', 'J', 'C'].includes(e.key.toUpperCase())) ||
            // Cmd+Option+I, Cmd+Option+J, Cmd+Option+C (Mac)
            (e.metaKey && e.altKey && ['I', 'J', 'C'].includes(e.key.toUpperCase())) ||
            // Ctrl+U, Cmd+U (ソース表示)
            (e.ctrlKey && e.key.toLowerCase() === 'u') ||
            (e.metaKey && e.key.toLowerCase() === 'u') ||
            // Ctrl+S, Cmd+S (ページ保存)
            ((e.ctrlKey || e.metaKey) && !e.shiftKey && e.key.toLowerCase() === 's')) {
            e.preventDefault();
            (window.__secAlert=window.__secAlert||function(m){var n=Date.now();if(n-(window.__secAlertAt||0)<1500)return;window.__secAlertAt=n;alert(m);})('⚠️ 開発者ツールの使用は禁止されています。利用規約違反です。');
            return false;
        }
    });

    // ファイルのドロップ（ページが別のファイルに切りかわるのを防ぐ）
    ['dragover', 'drop'].forEach(function(t) {
        window.addEventListener(t, function(e) {
            var dt = e.dataTransfer;
            if (dt && dt.types && Array.prototype.indexOf.call(dt.types, 'Files') >= 0) {
                e.preventDefault();
                try { dt.dropEffect = 'none'; } catch (_e) {}
            }
        }, true);
    });

    // 右クリック無効化
    document.addEventListener('contextmenu', function(e) {
        e.preventDefault();
        (window.__secAlert=window.__secAlert||function(m){var n=Date.now();if(n-(window.__secAlertAt||0)<1500)return;window.__secAlertAt=n;alert(m);})('⚠️ 右クリックは無効化されています。');
        return false;
    });

    // コピー・切り取り防止
    document.addEventListener('copy', function(e) {
        e.preventDefault();
        return false;
    });

    document.addEventListener('cut', function(e) {
        e.preventDefault();
        return false;
    });

    // 画像・動画のドラッグ保存を止める
    document.addEventListener('dragstart', function(e) {
        const t = e.target;
        if (t && (t.tagName === 'IMG' || t.tagName === 'VIDEO' || t.tagName === 'CANVAS')) e.preventDefault();
    }, true);

    // 選択防止（オプション：必要に応じてコメント解除）
    /*
    document.addEventListener('selectstart', function(e) {
        e.preventDefault();
        return false;
    });
    */

    // デバッグ検出（開発者ツールが開かれているかチェック）
    const detectDevTools = function() {
        // ブラウザの拡大（110%など）や、タブレットの画面の変化では、幅の差と高さの差が「そろって」大きくなる。
        // 開発者ツールを横に出したときは幅の差だけ、下に出したときは高さの差だけが大きい。そろって大きいときは警告しない。
        const dw = window.outerWidth - window.innerWidth;
        const dh = window.outerHeight - window.innerHeight;
        const widthThreshold = dw > 260 && dh < 175;
        const heightThreshold = dh > 300 && dw < 100;
        
        if ((widthThreshold || heightThreshold) && window.outerWidth > 0 && window.outerHeight > 0) {
            alert('⚠️ 開発者ツールの使用を検出しました。利用規約違反です。');
            // 必要に応じて、ページをリロードまたは別ページへリダイレクト
            // window.location.href = 'about:blank';
        }
    };

    // 定期的に開発者ツールの使用をチェック
    setInterval(detectDevTools, 1000);

    console.log('%c⛔ 警告', 'color: red; font-size: 50px; font-weight: bold;');
    console.log('%c開発者ツールの使用は禁止されています。', 'color: red; font-size: 20px;');
    console.log('%cこのサイトのソースコードの閲覧・改変・複製は利用規約違反です。', 'color: red; font-size: 16px;');
    console.log('%c違反者は法的措置の対象となります。', 'color: red; font-size: 16px;');

    // 利用規約の同意ゲートは廃止しました（最初の画面は home.html に統一）。

})();
