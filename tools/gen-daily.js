#!/usr/bin/env node
/* 「今日の1問」の問題集（static/data/daily.json）を、クイズの問題（static/js/q/）から つくる。
 *   ・4つの選択肢が ぜんぶあり、答えが a〜d の記号の もの だけ。画像や図が ないと 解けない問題・コード付きの 長い問題は 外す。
 *   ・Python / SQL / WEB から 同じ数ずつ。決まった順（同じ入力なら 同じ結果）。
 *   使い方：node tools/gen-daily.js   （クイズの問題を 直したときに 流し直す）*/
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm"), crypto = require("crypto");
const root = path.join(__dirname, "..");
const qdir = path.join(root, "static/js/q");
const PER = 130;
const BAD = /画像|図|写真|スクリーンショット|下の|上の|以下のコード|次のコード|右の|左の|\n|```|\[\s*\]|＿|____/;
const groups = {Python: [], SQL: [], WEB: []};
for(const f of fs.readdirSync(qdir).sort()){
  if(!/\.js$/.test(f)) continue;
  const name = f.replace(/\.js$/, ""), g = name.split("_")[0];
  if(!groups[g]) continue;
  const ctx = {}; vm.createContext(ctx);
  try{ vm.runInContext(fs.readFileSync(path.join(qdir, f), "utf8") + "\n;this.__d=" + name + ";", ctx); }catch(e){ console.error("読めません", f, e.message); continue; }
  for(const q of ctx.__d || []){
    const ch = [q.choice_a, q.choice_b, q.choice_c, q.choice_d];
    if(!ch.every(c => typeof c === "string" && c.trim() && c.length <= 60)) continue;
    if(new Set(ch.map(c => c.trim())).size !== 4) continue;
    const ans = "abcd".indexOf(String(q.correct_answer || "").toLowerCase());
    if(ans < 0 || String(q.correct_answer).length !== 1) continue;
    const t = String(q.question_text || "").trim();
    if(t.length < 8 || t.length > 90 || BAD.test(t) || ch.some(c => BAD.test(c))) continue;
    if(/(はい|いいえ|正しい|誤り|○|×)/.test(ch.join("|")) && ch.filter(c => /^(はい|いいえ|正しい|誤り|○|×)$/.test(c.trim())).length) continue;
    const e = String(q.explanation || "").replace(/\s+/g, " ").trim().slice(0, 170);
    groups[g].push({q: t.replace(/`/g, ""), c: ch.map(c => c.trim().replace(/`/g, "")), a: ans, e: e.replace(/`/g, ""), k: g});
  }
}
const hash = s => crypto.createHash("sha1").update(s).digest("hex");
const seen = new Set(), pool = [];
for(const g of Object.keys(groups)){
  const list = groups[g].filter(x => { if(seen.has(x.q)) return false; seen.add(x.q); return true; }).sort((a, b) => hash(a.q) < hash(b.q) ? -1 : 1).slice(0, PER);
  pool.push(list);
}
const out = [];
for(let i = 0; i < PER; i++) for(const l of pool) if(l[i]) out.push(l[i]);
const v = hash(JSON.stringify(out)).slice(0, 8);
fs.writeFileSync(path.join(root, "static/data/daily.json"), JSON.stringify({v, items: out}) + "\n");
console.log("今日の1問：" + out.length + " 問（Python " + pool[0].length + " / SQL " + pool[1].length + " / WEB " + pool[2].length + "）版 " + v);
