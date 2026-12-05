"use strict";
// ===== 今日の1問（毎日の通知）=====  sw.js から importScripts で 読みこむ
// ・通知の せってい（オン・何時から）は、ブラウザの 保存庫（Cache）に 1つだけ 置く（サービスワーカーは localStorage を 読めないため）
// ・ホーム画面に 入れた アプリ（Chrome・Edge など）では、「定期の 同期（periodicsync）」で 1日に 1回、通知を 出す。時刻は ブラウザの 都合で 少し ずれる
// ・サーバー（Supabase など）は つかわない。問題は static/data/daily.json（端末の 中の 控え）から えらぶ
const DQ_CACHE = "ll-daily";
const dqYmd = (d) => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
async function dqGet(){
  try{ const c = await caches.open(DQ_CACHE), r = await c.match("settings"); if(r){ const o = await r.json(); if(o && typeof o === "object") return o; } }catch(_e){}
  return {on: false, hour: 8, last: ""};
}
async function dqSet(s){
  const c = await caches.open(DQ_CACHE);
  await c.put("settings", new Response(JSON.stringify({on: !!s.on, hour: Math.max(0, Math.min(23, Number(s.hour) | 0)), last: String(s.last || "")}), {headers: {"Content-Type": "application/json"}}));
}
function dqIndex(now, n){ return Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000) % n; }
async function dqPick(now){
  const res = await fetch(new URL("static/data/daily.json", self.registration.scope).href);
  const d = await res.json(); if(!d || !d.items || !d.items.length) return null;
  return d.items[dqIndex(now, d.items.length)];
}
async function dqTick(){
  const s = await dqGet(); if(!s.on) return;
  if(!self.Notification || Notification.permission !== "granted") return;
  const now = new Date(); if(now.getHours() < s.hour) return;
  const today = dqYmd(now); if(s.last === today) return;
  const q = await dqPick(now); if(!q) return;
  await self.registration.showNotification("🧠 今日の1問", {
    body: (q.q.length > 110 ? q.q.slice(0, 108) + "…" : q.q) + "\n（タップして こたえる）", tag: "daily-quiz", icon: "icon-192.png", badge: "icon-192.png", data: {url: "daily.html"}
  });
  s.last = today; await dqSet(s);
}
self.addEventListener("message", (event) => {
  const m = event.data; if(!m || typeof m !== "object") return;
  if(m.type === "DAILY_SET") event.waitUntil(dqSet(m));
});
self.addEventListener("periodicsync", (event) => { if(event.tag === "daily-quiz") event.waitUntil(dqTick()); });
self.addEventListener("notificationclick", (event) => {
  if(event.notification.tag !== "daily-quiz") return;
  event.notification.close();
  const target = new URL((event.notification.data && event.notification.data.url) || "daily.html", self.registration.scope).href;
  event.waitUntil(self.clients.matchAll({type: "window", includeUncontrolled: true}).then((list) => {
    for(const c of list){ if(c.url.split("?")[0].split("#")[0] === target && "focus" in c) return c.focus(); }
    return self.clients.openWindow(target);
  }));
});
