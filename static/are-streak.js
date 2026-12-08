/* LearnLab「連続学習 ＋ 祝日カレンダー」
 *  ・学習した日を この端末（localStorage "ll_study_days"）に 記録 → 「○日 連続」と カレンダー。外へは 送りません。
 *  ・学習した日 ＝ ①「今日の1問」にこたえた ②単語帳に入れた・復習した ③学習ページを 45秒 ひらいていた ④ LLStreak.mark() が 呼ばれた
 *  ・日本の祝日：holidays-jp（holidays-jp.github.io/api/v1/date.json・キー不要の静的JSON）。30日 キャッシュ。読めないときは 内蔵の表（2026〜2027）。
 *  ・祝日に 学習すると「⭐ 祝日ボーナス」が たまる（回数だけの おまけ）。
 *  ・4言語（are_lang）。ページに <div id="llStreakCard"></div> があれば、そこに 小さなカードを 出す。
 *  ・つかい方：<script src="static/are-streak.js" defer></script>   カレンダーは streak.html
 */
(function(){
  "use strict";
  if(window.LLStreak) return;
  function lang(){ try{ var l = localStorage.getItem("are_lang"); if(/^(ja|en|zh|ko)$/.test(l)) return l; }catch(_e){} return "ja"; }
  var TX = {
    streak: {ja: "🔥 連続学習", en: "🔥 Study streak", zh: "🔥 连续学习", ko: "🔥 연속 학습"},
    days: {ja: "{0} 日", en: "{0} day(s)", zh: "{0} 天", ko: "{0}일"},
    best: {ja: "さいこう {0} 日", en: "Best {0}", zh: "最长 {0} 天", ko: "최고 {0}일"},
    today: {ja: "きょうは 学習ずみ ✓", en: "Studied today ✓", zh: "今天已学习 ✓", ko: "오늘 학습 완료 ✓"},
    notyet: {ja: "きょうは まだ です。1つ やってみよう！", en: "Not yet today. Try one!", zh: "今天还没学。来做一题吧！", ko: "오늘은 아직이에요. 하나 해 볼까요?"},
    cal: {ja: "📅 カレンダーを見る", en: "📅 Calendar", zh: "📅 查看日历", ko: "📅 달력 보기"},
    holiday: {ja: "🎌 祝日", en: "🎌 Holiday", zh: "🎌 节假日", ko: "🎌 공휴일"},
    holidayNow: {ja: "🎌 きょうは 祝日（{0}）！ 学習すると ⭐ ボーナス", en: "🎌 Holiday today ({0})! Study to earn a ⭐ bonus", zh: "🎌 今天是节假日（{0}）！学习可得 ⭐ 奖励", ko: "🎌 오늘은 공휴일({0})! 학습하면 ⭐ 보너스"},
    bonus: {ja: "⭐ 祝日ボーナス {0} 個", en: "⭐ Holiday bonus: {0}", zh: "⭐ 节假日奖励：{0} 个", ko: "⭐ 공휴일 보너스 {0}개"},
    total: {ja: "学習した日：ぜんぶで {0} 日", en: "Days studied: {0}", zh: "学习天数：共 {0} 天", ko: "학습한 날: 총 {0}일"},
    wd: {ja: ["日", "月", "火", "水", "木", "金", "土"], en: ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"], zh: ["日", "一", "二", "三", "四", "五", "六"], ko: ["일", "월", "화", "수", "목", "금", "토"]},
    prev: {ja: "◀ 前の月", en: "◀ Prev", zh: "◀ 上月", ko: "◀ 이전"},
    next: {ja: "次の月 ▶", en: "Next ▶", zh: "下月 ▶", ko: "다음 ▶"},
    legend: {ja: "🟢 学習した日　🔴 祝日　⭐ 祝日に学習", en: "🟢 studied　🔴 holiday　⭐ studied on a holiday", zh: "🟢 学习日　🔴 节假日　⭐ 节假日学习", ko: "🟢 학습한 날　🔴 공휴일　⭐ 공휴일에 학습"},
    ym: {ja: "{0}年{1}月", en: "{1}/{0}", zh: "{0}年{1}月", ko: "{0}년 {1}월"}
  };
  function tx(k){ var o = TX[k], l = lang(), s = o ? (o[l] || o.en || o.ja) : k, a = arguments; if(typeof s !== "string") return s; for(var i = 1; i < a.length; i++) s = s.split("{" + (i - 1) + "}").join(String(a[i])); return s; }
  function ls(k, v){ try{ if(v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); }catch(_e){} return null; }
  function jget(k, d){ try{ var o = JSON.parse(ls(k) || "null"); return o == null ? d : o; }catch(_e){ return d; } }
  function el(tag, css, text){ var e = document.createElement(tag); if(css) e.style.cssText = css; if(text != null) e.textContent = text; return e; }
  function pad(n){ return (n < 10 ? "0" : "") + n; }
  function ymd(d){ return d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate()); }
  function parse(s){ return new Date(+s.slice(0, 4), +s.slice(4, 6) - 1, +s.slice(6, 8)); }

  // ---------- 学習した日 ----------
  var KEY = "ll_study_days";
  function days(){
    var a = jget(KEY, []); if(!Array.isArray(a)) a = [];
    // 「今日の1問」の記録（ll_dq_stat.last）も 学習日に ふくめる
    var dq = jget("ll_dq_stat", null); if(dq && /^\d{8}$/.test(String(dq.last || "")) && a.indexOf(dq.last) < 0) a.push(dq.last);
    var o = {}; a.forEach(function(x){ if(/^\d{8}$/.test(String(x))) o[x] = 1; });
    return Object.keys(o).sort();
  }
  function mark(why){
    var t = ymd(new Date()), a = jget(KEY, []); if(!Array.isArray(a)) a = [];
    if(a.indexOf(t) >= 0) return false;
    a.push(t); a.sort(); if(a.length > 800) a = a.slice(-800);
    ls(KEY, JSON.stringify(a));
    try{ document.dispatchEvent(new CustomEvent("ll:streak", {detail: {day: t, why: why || ""}})); }catch(_e){}
    paintCard();
    return true;
  }
  function calc(list, todayStr){
    var set = {}; list.forEach(function(x){ set[x] = 1; });
    var d = parse(todayStr), cur = 0;
    if(!set[todayStr]) d.setDate(d.getDate() - 1);          // きょうが まだでも、きのうまでの れんぞくは 切れない
    while(set[ymd(d)]){ cur++; d.setDate(d.getDate() - 1); }
    var best = 0, run = 0, prev = null;
    list.forEach(function(x){
      var p = prev ? parse(prev) : null, c = parse(x);
      run = (p && Math.round((c - p) / 86400000) === 1) ? run + 1 : 1; if(run > best) best = run; prev = x;
    });
    return {cur: cur, best: best, total: list.length, doneToday: !!set[todayStr]};
  }

  // ---------- 祝日 ----------
  var FALLBACK = {"20260101": "元日", "20260112": "成人の日", "20260211": "建国記念の日", "20260223": "天皇誕生日", "20260320": "春分の日", "20260429": "昭和の日", "20260503": "憲法記念日", "20260504": "みどりの日", "20260505": "こどもの日", "20260506": "休日", "20260720": "海の日", "20260811": "山の日", "20260921": "敬老の日", "20260922": "休日", "20260923": "秋分の日", "20261012": "スポーツの日", "20261103": "文化の日", "20261123": "勤労感謝の日",
    "20270101": "元日", "20270111": "成人の日", "20270211": "建国記念の日", "20270223": "天皇誕生日", "20270321": "春分の日", "20270322": "休日", "20270429": "昭和の日", "20270503": "憲法記念日", "20270504": "みどりの日", "20270505": "こどもの日", "20270719": "海の日", "20270811": "山の日", "20270920": "敬老の日", "20270923": "秋分の日", "20271011": "スポーツの日", "20271103": "文化の日", "20271123": "勤労感謝の日"};
  var HOL = null, holCbs = [];
  function holidays(cb){
    if(HOL){ cb(HOL); return; }
    var c = jget("ll_holidays", null);
    if(c && c.t && Date.now() - c.t < 30 * 86400000 && c.d){ HOL = c.d; cb(HOL); return; }
    holCbs.push(cb); if(holCbs.length > 1) return;
    var finish = function(d){ HOL = d; holCbs.splice(0).forEach(function(f){ try{ f(HOL); }catch(_e){} }); };
    try{
      fetch("https://holidays-jp.github.io/api/v1/date.json", {cache: "force-cache"}).then(function(r){ if(!r.ok) throw new Error("http"); return r.json(); }).then(function(j){
        var o = {}; Object.keys(j || {}).forEach(function(k){ o[k.replace(/-/g, "")] = String(j[k]).slice(0, 20); });
        if(Object.keys(o).length < 10) throw new Error("small");
        ls("ll_holidays", JSON.stringify({t: Date.now(), d: o})); finish(o);
      }).catch(function(){ finish((c && c.d) || FALLBACK); });
    }catch(_e){ finish((c && c.d) || FALLBACK); }
  }
  function bonusCount(list, hol){ return list.filter(function(x){ return !!hol[x]; }).length; }

  // ---------- 小さなカード（#llStreakCard） ----------
  function paintCard(){
    var box = document.getElementById("llStreakCard"); if(!box) return;
    var list = days(), s = calc(list, ymd(new Date()));
    box.textContent = ""; box.setAttribute("data-i18n-skip", "");
    var top = el("div", "display:flex;justify-content:space-between;align-items:baseline;gap:8px;flex-wrap:wrap");
    top.appendChild(el("b", "font-size:16px", tx("streak") + "  " + tx("days", s.cur)));
    top.appendChild(el("span", "font-size:12.5px;opacity:.8", tx("best", s.best)));
    box.appendChild(top);
    box.appendChild(el("div", "font-size:13px;margin-top:2px;color:" + (s.doneToday ? "#2e7d32" : "inherit"), s.doneToday ? tx("today") : tx("notyet")));
    var hl = el("div", "font-size:13px;margin-top:2px"); box.appendChild(hl);
    holidays(function(h){
      var t = ymd(new Date());
      if(h[t]) hl.textContent = tx("holidayNow", h[t]);
      var b = bonusCount(days(), h); if(b > 0) hl.textContent = (hl.textContent ? hl.textContent + "　" : "") + tx("bonus", b);
    });
    var a = el("a", "display:inline-block;margin-top:6px;font-weight:700;color:inherit", tx("cal")); a.href = "streak.html"; box.appendChild(a);
  }

  // ---------- カレンダー ----------
  function renderCalendar(box, y, m){
    var now = new Date(); if(y == null){ y = now.getFullYear(); m = now.getMonth(); }
    box.textContent = ""; box.setAttribute("data-i18n-skip", "");
    var list = days(), set = {}; list.forEach(function(x){ set[x] = 1; });
    var nav = el("div", "display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"); box.appendChild(nav);
    function nb(label, dm){ var b = el("button", "border:0;border-radius:999px;background:#e0f2f0;color:#0e5a56;font:700 13px system-ui,sans-serif;padding:8px 12px;cursor:pointer;touch-action:manipulation", label); b.type = "button"; b.addEventListener("click", function(){ var d = new Date(y, m + dm, 1); renderCalendar(box, d.getFullYear(), d.getMonth()); }); return b; }
    nav.appendChild(nb(tx("prev"), -1)); nav.appendChild(el("b", "font-size:17px", tx("ym", y, m + 1))); nav.appendChild(nb(tx("next"), 1));
    var grid = el("div", "display:grid;grid-template-columns:repeat(7,1fr);gap:4px;text-align:center"); box.appendChild(grid);
    tx("wd").forEach(function(w, i){ grid.appendChild(el("div", "font-size:12px;font-weight:700;opacity:.75;color:" + (i === 0 ? "#c62828" : i === 6 ? "#1565c0" : "inherit"), w)); });
    var first = new Date(y, m, 1).getDay(), dim = new Date(y, m + 1, 0).getDate(), todayStr = ymd(now);
    for(var i = 0; i < first; i++) grid.appendChild(el("div"));
    var cells = {};
    for(var d = 1; d <= dim; d++){
      var key = y + pad(m + 1) + pad(d), dow = (first + d - 1) % 7;
      var c = el("div", "min-height:44px;border-radius:10px;padding:3px 0;font-weight:700;position:relative;border:2px solid " + (key === todayStr ? "#0e5a56" : "transparent") + ";background:" + (set[key] ? "#c8ecd0" : "transparent") + ";color:" + (set[key] ? "#14532d" : dow === 0 ? "#c62828" : dow === 6 ? "#1565c0" : "inherit"));
      c.appendChild(el("div", "", String(d))); c.setAttribute("data-day", key);
      grid.appendChild(c); cells[key] = c;
    }
    var note = el("div", "min-height:1.6em;margin-top:8px;font-size:13px"); box.appendChild(note);
    box.appendChild(el("div", "font-size:12px;opacity:.8;margin-top:4px", tx("legend")));
    var s = calc(list, todayStr);
    box.appendChild(el("div", "margin-top:8px;font-weight:700", tx("streak") + "  " + tx("days", s.cur) + "　（" + tx("best", s.best) + "）"));
    box.appendChild(el("div", "font-size:13px;opacity:.85", tx("total", s.total)));
    holidays(function(h){
      Object.keys(cells).forEach(function(k){
        if(!h[k]) return; var c = cells[k]; c.setAttribute("data-holiday", h[k]);
        if(!set[k]) c.style.color = "#c62828";
        c.appendChild(el("div", "font-size:10px;line-height:1", set[k] ? "⭐" : "🎌"));
        c.style.cursor = "pointer"; c.addEventListener("click", function(){ note.textContent = tx("holiday") + "：" + h[k] + " (" + k.slice(0, 4) + "-" + k.slice(4, 6) + "-" + k.slice(6, 8) + ")"; });
      });
      var b = bonusCount(days(), h); if(b > 0) box.appendChild(el("div", "font-size:13px", tx("bonus", b)));
      if(h[todayStr]) note.textContent = tx("holidayNow", h[todayStr]);
    });
  }

  // ---------- 自動で 学習日にする ----------
  document.addEventListener("ll:study", function(e){ mark(e && e.detail && e.detail.why); });
  // 学習ページを ひらいて 45秒（画面が 見えているあいだだけ数える）
  (function(){
    if(/streak\.html|wordbook\.html/.test(location.pathname) && false) return;
    var seen = 0, last = Date.now(), done = false;
    setInterval(function(){
      var now = Date.now(); if(!document.hidden) seen += Math.min(now - last, 2000); last = now;
      if(!done && seen >= 45000){ done = true; mark("visit"); }
    }, 1000);
  })();
  // 「今日の1問」にこたえたら（localStorage の ll_dq_stat が かわる）
  window.addEventListener("storage", function(e){ if(e.key === "ll_dq_stat") paintCard(); });
  function ready(fn){ if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", fn, {once: true}); else fn(); }
  ready(paintCard);
  window.LLStreak = {mark: mark, days: days, calc: calc, renderCalendar: renderCalendar, holidays: holidays, paint: paintCard, _fallback: FALLBACK};
})();
