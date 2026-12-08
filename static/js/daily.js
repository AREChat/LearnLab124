/* 今日の1問：毎日 1問。問題は static/data/daily.json（クイズの問題から 作った小さな集まり）。
 * 記録は この端末の中だけ（ll_dq_*）。通知は 端末の中で 予約する（サーバーは つかわない）。 */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var LS = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) { /* 保存できなくても 続ける */ } }
  };
  var data = null, today = new Date(), extra = 0;
  function ymd(d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function dayNo(d) { return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000); }
  var TODAY = ymd(today);
  function jget(k, d) { try { var o = JSON.parse(LS.get(k) || 'null'); return o == null ? d : o; } catch (e) { return d; } }

  function stats() {
    var st = jget('ll_dq_stat', {last: '', streak: 0, ok: 0, total: 0, ans: null});
    // きのう こたえていなければ れんぞくは 0（表示だけ。今日の分は まだ）
    if (st.last && st.last !== TODAY) {
      var y = new Date(today.getTime() - 86400000);
      if (st.last !== ymd(y)) st.streak = 0;
    }
    return st;
  }
  function paintStats() {
    var st = stats();
    $('sStreak').textContent = st.streak; $('sOk').textContent = st.ok; $('sTotal').textContent = st.total;
  }

  function item(offset) { return data.items[(dayNo(today) + offset) % data.items.length]; }

  function show(q, counted) {
    var box = $('qcard'); box.textContent = '';
    var tag = document.createElement('span'); tag.className = 'tag'; tag.textContent = q.k + (counted ? '・今日の1問' : '・もう1問'); box.appendChild(tag);
    var h = document.createElement('div'); h.className = 'q'; h.textContent = q.q; box.appendChild(h);
    var st = stats(), answered = counted && st.last === TODAY ? st.ans : null;
    var btns = [];
    q.c.forEach(function (t, i) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'ch'; b.textContent = 'ABCD'.charAt(i) + '．' + t; b.setAttribute('data-i', i);
      b.addEventListener('click', function () { choose(i); });
      btns.push(b); box.appendChild(b);
    });
    var res = document.createElement('div'); res.className = 'res'; res.id = 'res'; box.appendChild(res);
    var exp = document.createElement('div'); exp.className = 'exp'; exp.id = 'exp'; exp.hidden = true; box.appendChild(exp);
    var row = document.createElement('div'); row.style.marginTop = '10px';
    var more = document.createElement('button'); more.type = 'button'; more.className = 'sub2'; more.id = 'more'; more.textContent = '🔁 もう1問'; more.hidden = true;
    more.addEventListener('click', function () { extra++; show(item(extra * 37 + 11), false); });
    row.appendChild(more); box.appendChild(row);

    function finish(i) {
      btns.forEach(function (b, k) { b.disabled = true; if (k === q.a) b.classList.add('ok'); else if (k === i) b.classList.add('ng'); });
      res.textContent = i === q.a ? '⭕ 正解！' : '❌ 残念… 正解は ' + 'ABCD'.charAt(q.a) + ' です';
      if (q.e) { exp.hidden = false; exp.textContent = q.e; }
      more.hidden = false;
    }
    function choose(i) {
      if (counted) {
        var s = stats();
        if (s.last !== TODAY) {
          s.streak = (s.last && s.last === ymd(new Date(today.getTime() - 86400000))) ? s.streak + 1 : 1;
          s.last = TODAY; s.total++; if (i === q.a) s.ok++; s.ans = i;
          LS.set('ll_dq_stat', JSON.stringify(s)); paintStats();
        }
      }
      finish(i);
    }
    if (answered !== null && answered !== undefined) finish(answered);
  }

  // ---------- 通知 ----------
  // サービスワーカーが まだ登録されていなければ（はじめて開いたとき）、ここで 登録して 待つ
  function swReg(create) {
    if (!('serviceWorker' in navigator)) return Promise.resolve(null);
    return navigator.serviceWorker.getRegistration().then(function (r) {
      if (r || !create) return r || null;
      return navigator.serviceWorker.register('sw.js', {scope: './', updateViaCache: 'none'}).then(function () { return navigator.serviceWorker.ready; });
    }).catch(function () { return null; });
  }
  // ★ 通知は はじめから オン（自分で オフにした人 = chosen は そのまま）。許可は 最初に 画面を タップしたときに 1回 たずねる
  function nset() { var s = jget('ll_dq_notify', {hour: 8, last: ''}); if (!s.chosen) s.on = true; return s; }
  function postSw(reg, s) { try { var w = (reg && (reg.active || reg.waiting || reg.installing)); if (w) w.postMessage({type: 'DAILY_SET', on: s.on, hour: s.hour, last: s.last || ''}); } catch (e) { /* 続ける */ } }
  var timer = 0;
  function schedule(reg, s) {
    clearTimeout(timer);
    if (!s.on || !reg || !('Notification' in window) || Notification.permission !== 'granted') return;
    var now = new Date(), at = new Date(now.getFullYear(), now.getMonth(), now.getDate(), s.hour, 0, 5);
    if (now > at) { if (s.last === TODAY) at = new Date(at.getTime() + 86400000); else return; }   // きょうの時刻を すぎていて、まだ 出していない → 今は 出さない（このページが すでに 出ている）
    var ms = at.getTime() - now.getTime(); if (ms > 2147000000) return;
    timer = setTimeout(function () {
      var q = item(0);
      reg.showNotification('🧠 今日の1問', {body: (q.q.length > 110 ? q.q.slice(0, 108) + '…' : q.q) + '\n（タップして こたえる）', tag: 'daily-quiz', icon: 'icon-192.png', badge: 'icon-192.png', data: {url: 'daily.html'}}).catch(function () {});
      s.last = ymd(new Date()); LS.set('ll_dq_notify', JSON.stringify(s)); postSw(reg, s);
    }, ms);
  }
  function paintNotif() {
    var s = nset(), st = $('nState'), btn = $('nToggle'), supported = ('Notification' in window) && ('serviceWorker' in navigator);
    $('nHour').value = String(s.hour);
    if (!supported) { st.textContent = 'この ブラウザでは 通知を 使えません。'; btn.disabled = true; return; }
    var perm = Notification.permission;
    if (perm === 'denied') { st.textContent = '通知が ブラウザで 禁止されています。ブラウザの せっていで 許可すると 使えます。'; btn.disabled = true; return; }
    var on = s.on && perm === 'granted';
    st.textContent = on ? '✅ オン（' + s.hour + '時以降に 1日1回）' : (s.on && perm === 'default' ? '🔔 オンです（通知の許可を 待っています。下のボタンで 許可してください）' : 'いまは オフです。');
    btn.textContent = on ? '通知を オフにする' : '通知を オンにする';
  }
  function armSw(s) {
    swReg(true).then(function (reg) {
      if (!reg) return;
      postSw(reg, s);
      try { if (reg.periodicSync) reg.periodicSync.register('daily-quiz', {minInterval: 6 * 3600 * 1000}).catch(function () {}); } catch (e) { /* 続ける */ }
      schedule(reg, s);
    });
  }
  function initNotif() {
    var sel = $('nHour'); for (var h = 5; h <= 22; h++) { var o = document.createElement('option'); o.value = String(h); o.textContent = h + '時'; sel.appendChild(o); }
    paintNotif();
    var s0 = nset();
    if (s0.on) swReg(true).then(function (reg) { schedule(reg, nset()); postSw(reg, nset()); });
    sel.addEventListener('change', function () {
      var s = nset(); s.hour = Number(sel.value) || 8; LS.set('ll_dq_notify', JSON.stringify(s)); paintNotif();
      if (s.on) swReg(true).then(function (reg) { postSw(reg, s); schedule(reg, s); });
    });
    $('nToggle').addEventListener('click', function () {
      var s = nset();
      if (s.on && Notification.permission === 'granted') {
        s.on = false; s.chosen = true; LS.set('ll_dq_notify', JSON.stringify(s)); paintNotif();
        swReg(false).then(function (reg) { if (!reg) return; postSw(reg, s); schedule(reg, s); try { if (reg.periodicSync) reg.periodicSync.unregister('daily-quiz').catch(function () {}); } catch (e) { /* 続ける */ } });
        return;
      }
      Notification.requestPermission().then(function (p) {
        if (p !== 'granted') { paintNotif(); return; }
        s.on = true; s.chosen = true; s.hour = Number(sel.value) || 8; LS.set('ll_dq_notify', JSON.stringify(s)); paintNotif();
        armSw(s);
      });
    });
    // はじめから オン：まだ 許可を たずねていなければ、最初に 画面を タップしたときに 1回 たずねる（ブラウザの決まりで、タップなしには たずねられない）
    if (!s0.chosen && !s0.asked && Notification.permission === 'default') {
      var ask = function () {
        document.removeEventListener('click', ask, true); document.removeEventListener('keydown', ask, true);
        var s = nset(); s.asked = true; LS.set('ll_dq_notify', JSON.stringify(s));
        try {
          Notification.requestPermission().then(function (p) { if (p === 'granted') { var s2 = nset(); s2.hour = Number(sel.value) || s2.hour || 8; LS.set('ll_dq_notify', JSON.stringify(s2)); armSw(s2); } paintNotif(); });
        } catch (e) { /* 続ける */ }
      };
      document.addEventListener('click', ask, true); document.addEventListener('keydown', ask, true);
    }
  }

  $('date').textContent = today.getFullYear() + '年' + (today.getMonth() + 1) + '月' + today.getDate() + '日';
  paintStats(); initNotif();
  fetch('static/data/daily.json').then(function (r) { if (!r.ok) throw new Error('http'); return r.json(); }).then(function (d) {
    data = d; show(item(0), true);
  }).catch(function () { $('qcard').textContent = '問題を 読みこめませんでした。ネットを 確認して、もう一度 ひらいてください。'; });
  window.__dq = {item: function (o) { return data ? item(o) : null; }, ymd: ymd};
})();
