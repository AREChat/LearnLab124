/* LearnLab「ことば辞書」― 英単語を 選ぶ（スマホは 長押し）と「📖」が出て、おすと 意味・発音・例文の ポップアップ。
 *  ・「＋ 単語帳」で マイ単語帳（この端末の localStorage。wordbook.html で 見る・復習する）にためる。
 *  ・辞書：Free Dictionary API（api.dictionaryapi.dev・キー不要）／つづりの候補：Datamuse（api.datamuse.com）／
 *    ことばの訳：MyMemory（api.mymemory.translated.net。ja・zh・ko のとき）。同じ単語は 端末に キャッシュして 通信を ふやさない。
 *  ・調べるのは 英単語（アルファベットだけ・30文字まで）。選んだ文字や 調べた単語は 外へ 送らない（辞書の問い合わせに 単語だけ）。
 *  ・4言語（are_lang）。クイズの答え合わせ画面でも つかえる。選べない場所は data-nodict を つける。
 *  ・つかい方：<script src="static/are-dict.js" defer></script>
 */
(function(){
  "use strict";
  if(window.LLDict) return;
  function lang(){ try{ var l = localStorage.getItem("are_lang"); if(/^(ja|en|zh|ko)$/.test(l)) return l; }catch(_e){} return "ja"; }
  var TX = {
    look: {ja: "📖 しらべる", en: "📖 Look up", zh: "📖 查词", ko: "📖 찾기"},
    loading: {ja: "しらべています…", en: "Looking up…", zh: "查询中…", ko: "찾는 중…"},
    nf: {ja: "辞書に 見つかりませんでした。", en: "Not found in the dictionary.", zh: "词典中没有找到。", ko: "사전에서 찾지 못했어요."},
    maybe: {ja: "もしかして：", en: "Did you mean: ", zh: "你是不是想找：", ko: "혹시: "},
    net: {ja: "つながりませんでした。ネットを 確認してください。", en: "Could not connect. Please check your network.", zh: "连接失败。请检查网络。", ko: "연결하지 못했어요. 네트워크를 확인해 주세요."},
    add: {ja: "＋ 単語帳に入れる", en: "＋ Add to word book", zh: "＋ 加入单词本", ko: "＋ 단어장에 추가"},
    added: {ja: "✓ 単語帳に 入っています", en: "✓ In your word book", zh: "✓ 已在单词本中", ko: "✓ 단어장에 있어요"},
    book: {ja: "📒 単語帳", en: "📒 Word book", zh: "📒 单词本", ko: "📒 단어장"},
    say: {ja: "🔊 発音", en: "🔊 Listen", zh: "🔊 发音", ko: "🔊 발음"},
    close: {ja: "閉じる", en: "Close", zh: "关闭", ko: "닫기"},
    meaning: {ja: "意味", en: "Meaning", zh: "释义", ko: "뜻"},
    ex: {ja: "例文", en: "Example", zh: "例句", ko: "예문"},
    full: {ja: "単語帳が いっぱいです（500語まで）。", en: "Your word book is full (500 words).", zh: "单词本已满（最多 500 个）。", ko: "단어장이 가득 찼어요 (최대 500개)."}
  };
  function tx(k){ var o = TX[k], l = lang(); return o ? (o[l] || o.en || o.ja) : k; }
  function ls(k, v){ try{ if(v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); }catch(_e){} return null; }
  function jget(k, d){ try{ var o = JSON.parse(ls(k) || "null"); return o == null ? d : o; }catch(_e){ return d; } }
  function el(tag, css, text){ var e = document.createElement(tag); if(css) e.style.cssText = css; if(text != null) e.textContent = text; return e; }
  var WORD = /^[A-Za-z][A-Za-z'\-]{1,29}$/;

  // ---------- 単語帳 ----------
  function book(){ var b = jget("ll_wordbook", []); return Array.isArray(b) ? b : []; }
  function inBook(w){ w = w.toLowerCase(); return book().some(function(x){ return x.w === w; }); }
  function addBook(info){
    var b = book(), w = info.w.toLowerCase();
    if(b.some(function(x){ return x.w === w; })) return "dup";
    if(b.length >= 500) return "full";
    b.unshift({w: w, ph: info.ph || "", tr: info.tr || "", def: info.def || "", ex: info.ex || "", lang: lang(), t: Date.now(), known: 0, n: 0});
    ls("ll_wordbook", JSON.stringify(b)); try{ document.dispatchEvent(new CustomEvent("ll:study", {detail: {why: "wordbook"}})); }catch(_e){}
    return "ok";
  }

  // ---------- 調べる（キャッシュつき） ----------
  var CACHE_KEY = "ll_dict_cache", CACHE_MAX = 200;
  function cacheGet(k){ var c = jget(CACHE_KEY, {}); return c[k] || null; }
  function cachePut(k, v){
    var c = jget(CACHE_KEY, {}); c[k] = {v: v, t: Date.now()};
    var keys = Object.keys(c); if(keys.length > CACHE_MAX){ keys.sort(function(a, b){ return c[a].t - c[b].t; }).slice(0, keys.length - CACHE_MAX).forEach(function(x){ delete c[x]; }); }
    ls(CACHE_KEY, JSON.stringify(c));
  }
  function getJSON(url){ return fetch(url, {cache: "force-cache"}).then(function(r){ if(!r.ok && r.status !== 404) throw new Error("http" + r.status); return r.status === 404 ? null : r.json(); }); }
  function trLang(){ var l = lang(); return l === "ja" ? "ja" : l === "zh" ? "zh-CN" : l === "ko" ? "ko" : ""; }
  function lookup(word){
    var w = word.toLowerCase(), tl = trLang(), key = w + "|" + tl, hit = cacheGet(key);
    if(hit) return Promise.resolve(hit.v);
    var dict = getJSON("https://api.dictionaryapi.dev/api/v2/entries/en/" + encodeURIComponent(w));
    var trans = tl ? fetch("https://api.mymemory.translated.net/get?q=" + encodeURIComponent(w) + "&langpair=en|" + tl).then(function(r){ return r.ok ? r.json() : null; }).then(function(j){ var s = j && j.responseData && j.responseData.translatedText; return s && s.toLowerCase() !== w ? String(s).slice(0, 80) : ""; }).catch(function(){ return ""; }) : Promise.resolve("");
    return Promise.all([dict, trans]).then(function(a){
      var d = a[0], out = {w: w, found: false, ph: "", audio: "", means: [], ex: "", tr: a[1] || ""};
      if(d && d.length){
        var e = d[0]; out.found = true; out.ph = e.phonetic || ((e.phonetics || []).filter(function(p){ return p.text; })[0] || {}).text || "";
        out.audio = ((e.phonetics || []).filter(function(p){ return p.audio; })[0] || {}).audio || "";
        (e.meanings || []).slice(0, 3).forEach(function(m){ var df = (m.definitions || [])[0]; if(df){ out.means.push({pos: m.partOfSpeech || "", def: String(df.definition || "").slice(0, 160)}); if(!out.ex && df.example) out.ex = String(df.example).slice(0, 160); } });
      }
      if(out.found || out.tr){ cachePut(key, out); }
      return out;
    });
  }
  function suggest(word){ return getJSON("https://api.datamuse.com/words?sp=" + encodeURIComponent(word) + "&max=4").then(function(a){ return (a || []).map(function(x){ return x.word; }).filter(function(x){ return x.toLowerCase() !== word.toLowerCase() && WORD.test(x); }).slice(0, 3); }).catch(function(){ return []; }); }

  // ---------- 画面 ----------
  var fab = null, sheet = null;
  function closeSheet(){ if(sheet){ sheet.remove(); sheet = null; } }
  function hideFab(){ if(fab){ fab.remove(); fab = null; } }
  function speak(w, audio){
    try{ if(audio){ var a = new Audio(audio); a.play().catch(function(){ tts(w); }); return; } }catch(_e){}
    tts(w);
  }
  function tts(w){ try{ var u = new SpeechSynthesisUtterance(w); u.lang = "en-US"; speechSynthesis.cancel(); speechSynthesis.speak(u); }catch(_e){} }
  function open(word){
    hideFab(); closeSheet();
    sheet = el("div", "position:fixed;left:0;right:0;bottom:0;z-index:2147483300;display:flex;justify-content:center;padding:0 8px max(8px,env(safe-area-inset-bottom));box-sizing:border-box;pointer-events:none");
    sheet.id = "llDictSheet"; sheet.setAttribute("data-i18n-skip", ""); sheet.setAttribute("data-nodict", "");
    var card = el("div", "pointer-events:auto;background:#fff;color:#12302e;border:2px solid #0e5a56;border-radius:16px 16px 12px 12px;max-width:520px;width:100%;max-height:70vh;overflow:auto;padding:14px;box-sizing:border-box;font:500 14px/1.6 system-ui,-apple-system,'Hiragino Kaku Gothic ProN','Yu Gothic',sans-serif;box-shadow:0 -6px 30px rgba(0,0,0,.35)");
    sheet.appendChild(card); document.body.appendChild(sheet);
    var head = el("div", "display:flex;justify-content:space-between;align-items:flex-start;gap:8px"); card.appendChild(head);
    var title = el("div", "font:900 22px/1.3 system-ui,sans-serif;word-break:break-all", word); head.appendChild(title);
    var x = el("button", "border:0;background:transparent;font-size:22px;cursor:pointer;color:#12302e;padding:0 6px", "✕"); x.type = "button"; x.setAttribute("aria-label", tx("close")); x.addEventListener("click", closeSheet); head.appendChild(x);
    var body = el("div", "margin-top:6px", tx("loading")); card.appendChild(body);
    lookup(word).then(function(r){
      body.textContent = "";
      if(r.ph) title.textContent = word + "  " + r.ph;
      if(r.tr){ body.appendChild(el("div", "font:800 18px/1.5 system-ui,sans-serif;color:#0e5a56;margin-bottom:4px", r.tr)); }
      if(!r.found){
        body.appendChild(el("div", "color:#7a3b00", tx("nf")));
        suggest(word).then(function(list){
          if(!list.length) return;
          var d = el("div", "margin-top:6px"); d.appendChild(document.createTextNode(tx("maybe")));
          list.forEach(function(s){ var a = el("button", "border:1px solid #0e5a56;background:#fff;color:#0e5a56;border-radius:999px;padding:4px 12px;margin:2px 4px 2px 0;font:700 14px system-ui,sans-serif;cursor:pointer", s); a.type = "button"; a.addEventListener("click", function(){ open(s); }); d.appendChild(a); });
          body.appendChild(d);
        });
      }
      r.means.forEach(function(m){ var p = el("div", "margin:4px 0"); p.appendChild(el("b", "color:#0e5a56", m.pos + "  ")); p.appendChild(document.createTextNode(m.def)); body.appendChild(p); });
      if(r.ex){ var e = el("div", "margin:6px 0;padding:6px 10px;background:#eef7f6;border-radius:8px;font-style:italic"); e.appendChild(el("b", "font-style:normal", tx("ex") + "：")); e.appendChild(document.createTextNode(r.ex)); body.appendChild(e); }
      var row = el("div", "display:flex;gap:8px;flex-wrap:wrap;margin-top:10px"); card.appendChild(row);
      function b(label, fn, ghost){ var y = el("button", "border:0;border-radius:999px;padding:9px 14px;font:800 14px system-ui,sans-serif;cursor:pointer;touch-action:manipulation;color:" + (ghost ? "#0e5a56" : "#fff") + ";background:" + (ghost ? "#e0f2f0" : "#0e5a56"), label); y.type = "button"; y.addEventListener("click", fn); row.appendChild(y); return y; }
      b(tx("say"), function(){ speak(word, r.audio); }, true);
      if(r.found || r.tr){
        var ab = b(inBook(word) ? tx("added") : tx("add"), function(){
          var s = addBook({w: word, ph: r.ph, tr: r.tr, def: r.means[0] ? r.means[0].def : "", ex: r.ex});
          ab.textContent = s === "full" ? tx("full") : tx("added");
        });
      }
      b(tx("book"), function(){ location.href = "wordbook.html"; }, true);
    }).catch(function(){ body.textContent = tx("net"); });
  }

  // 選んだ英単語の そばに「📖 しらべる」を出す（調べるのは おしたときだけ）
  var selTimer = 0;
  function onSel(){
    clearTimeout(selTimer);
    selTimer = setTimeout(function(){
      var s = window.getSelection && window.getSelection();
      if(!s || s.isCollapsed || !s.rangeCount){ hideFab(); return; }
      var t = String(s.toString() || "").trim();
      if(!WORD.test(t)){ hideFab(); return; }
      var n = s.anchorNode && (s.anchorNode.nodeType === 1 ? s.anchorNode : s.anchorNode.parentElement);
      if(n && n.closest && n.closest("input,textarea,[data-nodict],[contenteditable=true],#llDictSheet")){ hideFab(); return; }
      var r = s.getRangeAt(0).getBoundingClientRect(); if(!r || (!r.width && !r.height)){ hideFab(); return; }
      hideFab();
      fab = el("button", "position:fixed;z-index:2147483200;background:#0e5a56;color:#fff;border:2px solid #fff;border-radius:999px;padding:8px 14px;font:800 14px system-ui,sans-serif;box-shadow:0 4px 14px rgba(0,0,0,.4);cursor:pointer;touch-action:manipulation", tx("look"));
      fab.type = "button"; fab.id = "llDictFab"; fab.setAttribute("data-i18n-skip", ""); fab.setAttribute("data-nodict", "");
      var top = r.bottom + 10; if(top > innerHeight - 60) top = Math.max(8, r.top - 54);
      fab.style.top = top + "px"; fab.style.left = Math.max(8, Math.min(innerWidth - 130, r.left)) + "px";
      fab.addEventListener("mousedown", function(e){ e.preventDefault(); });
      fab.addEventListener("click", function(){ open(t); });
      document.body.appendChild(fab);
    }, 450);
  }
  document.addEventListener("selectionchange", onSel);
  window.addEventListener("scroll", function(){ if(fab) hideFab(); }, {passive: true});
  window.LLDict = {open: open, lookup: lookup, book: book, addBook: addBook, _word: WORD};
})();
