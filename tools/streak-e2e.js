// 連続学習＋祝日カレンダーの検査（使い方: 学習アプリのフォルダを http で出して BASE=http://127.0.0.1:ポート node tools/streak-e2e.js）
const {chromium}=require("playwright");const BASE=process.env.BASE||"http://127.0.0.1:8312/learnlab124";
let ok=0,ng=0;const t=(n,c,x)=>{c?ok++:(ng++,console.log("NG",n,x||""))};
const HOL={"2026-12-05":"テスト祝日","2026-11-03":"文化の日","2026-11-23":"勤労感謝の日","2027-01-01":"元日"};
(async()=>{const b=await chromium.launch();
const mk=async(lang,holOk=true,init)=>{const ctx=await b.newContext({viewport:{width:390,height:800},isMobile:true,hasTouch:true,serviceWorkers:"block"});
 await ctx.addInitScript(([l,i])=>{try{localStorage.setItem("are_lang",l);if(i)i.forEach(([k,v])=>{if(!localStorage.getItem("__init_"+k)){localStorage.setItem(k,v);localStorage.setItem("__init_"+k,"1")}})}catch(e){}},[lang,init||null]);
 await ctx.route("**/holidays-jp.github.io/**",r=>holOk?r.fulfill({status:200,contentType:"application/json",headers:{"access-control-allow-origin":"*"},body:JSON.stringify(Object.assign({},HOL,Object.fromEntries(Array.from({length:12},(_,i)=>["2025-0"+(i%9+1)+"-1"+(i%9),"x"+i]))))}):r.abort());
 const pg=await ctx.newPage();const errs=[];pg.on("pageerror",e=>errs.push(e.message));return {ctx,pg,errs};};
// 連続日数の計算
{const {ctx,pg,errs}=await mk("ja");await pg.goto(BASE+"/streak.html",{waitUntil:"load"});await pg.waitForTimeout(300);
 const c=await pg.evaluate(()=>{const f=LLStreak.calc;return {
  none:f([],"20261205"),
  today3:f(["20261203","20261204","20261205"],"20261205"),
  yesterday:f(["20261203","20261204"],"20261205"),
  gap:f(["20261201","20261202","20261204"],"20261205"),gap2:f(["20261201","20261202"],"20261205"),
  month:f(["20261129","20261130","20261201"],"20261201"),
  year:f(["20261230","20261231","20270101"],"20270101"),
  leap:f(["20280228","20280229","20280301"],"20280301"),
  best:f(["20261101","20261102","20261103","20261104","20261110","20261111"],"20261205")}});
 t("空は0日",c.none.cur===0&&c.none.best===0&&c.none.total===0,c.none);
 t("今日までの3日連続",c.today3.cur===3&&c.today3.doneToday,c.today3);
 t("今日がまだでも、きのうまでの連続は切れない",c.yesterday.cur===2&&!c.yesterday.doneToday,c.yesterday);
 t("きのうだけ学習：1日／2日以上あくと 0日にもどる",c.gap.cur===1&&c.gap2.cur===0,[c.gap,c.gap2]);
 t("月またぎ",c.month.cur===3,c.month);t("年またぎ",c.year.cur===3,c.year);t("うるう日",c.leap.cur===3,c.leap);
 t("さいこう記録",c.best.best===4&&c.best.cur===0,c.best);
 // mark：1日1回・重複しない・不正値を無視
 const m=await pg.evaluate(()=>{localStorage.setItem("ll_study_days",JSON.stringify(["bad","2026","20261201",5,null]));const a=LLStreak.mark("t"),b2=LLStreak.mark("t");return {a,b2,days:LLStreak.days()}});
 t("markは1日1回だけ・不正な値は無視",m.a===true&&m.b2===false&&m.days.filter(x=>x==="20261201").length===1&&!m.days.includes("bad")&&m.days.length===2,m);
 t("エラーなし",errs.length===0,errs);await ctx.close();}
// 今日の1問の記録も学習日に入る／イベントで学習日になる／45秒
{const {ctx,pg,errs}=await mk("ja");await pg.goto(BASE+"/daily.html",{waitUntil:"load"});await pg.waitForTimeout(600);
 t("カードが出る（0日・まだです）",await pg.evaluate(()=>{const s=document.getElementById("llStreakCard");return /連続学習/.test(s.innerText)&&/0 日/.test(s.innerText)&&/まだ/.test(s.innerText)}));
 await pg.evaluate(()=>document.dispatchEvent(new CustomEvent("ll:study",{detail:{why:"wordbook"}})));await pg.waitForTimeout(200);
 t("ll:study で学習日になり、カードが更新される",await pg.evaluate(()=>{const s=document.getElementById("llStreakCard").innerText;return /1 日/.test(s)&&/学習ずみ/.test(s)}));
 await pg.evaluate(()=>{const d=new Date(),p=n=>(n<10?"0":"")+n;const y=new Date(d.getTime()-86400000);localStorage.setItem("ll_dq_stat",JSON.stringify({last:y.getFullYear()+p(y.getMonth()+1)+p(y.getDate()),streak:1,ok:1,total:1}));LLStreak.paint()});
 t("今日の1問の記録（きのう）も連続に入る＝2日",await pg.evaluate(()=>/2 日/.test(document.getElementById("llStreakCard").innerText)));
 t("カレンダーへのリンク",await pg.evaluate(()=>!!document.querySelector('#llStreakCard a[href="streak.html"]')));
 t("エラーなし",errs.length===0,errs);await ctx.close();}
{const {ctx,pg,errs}=await mk("ja");await pg.clock.install();await pg.goto(BASE+"/home.html",{waitUntil:"load"});await pg.waitForTimeout(300);
 await pg.clock.runFor(30000);const a=await pg.evaluate(()=>LLStreak.days().length);await pg.clock.runFor(20000);const b2=await pg.evaluate(()=>LLStreak.days().length);
 t("45秒ひらいて はじめて学習日になる（30秒:"+a+" → 50秒:"+b2+"）",a===0&&b2===1);await ctx.close();}
// カレンダー（祝日あり・なし／4言語）
for(const [lang,w] of [["ja","祝日"],["en","Holiday"],["zh","节假日"],["ko","공휴일"]]){
 const {ctx,pg,errs}=await mk(lang,true,[["ll_study_days",JSON.stringify(["20261203","20261204","20261205"])]]);await pg.goto(BASE+"/streak.html",{waitUntil:"load"});await pg.waitForTimeout(900);
 const r=await pg.evaluate(()=>({cells:document.querySelectorAll("#cal [data-day]").length,hol:[...document.querySelectorAll("#cal [data-holiday]")].map(e=>e.dataset.holiday),txt:document.getElementById("cal").innerText.replace(/\s+/g," ")}));
 t(lang+"：12月は31日・祝日（テスト祝日）が色づく・今日（学習ずみ）は⭐",r.cells===31&&r.hol.includes("テスト祝日"),r);
 t(lang+"：連続3日と祝日ボーナス1個",/3/.test(r.txt)&&/1/.test(r.txt)&&/⭐/.test(r.txt),r.txt.slice(0,200));
 if(lang==="ja"){await pg.screenshot({path:"/tmp/vxs/streak_ja.png"});
  await pg.click("button:has-text('次の月')");await pg.waitForTimeout(500);
  t("次の月（2027年1月）：31日・元日",await pg.evaluate(()=>document.querySelectorAll("#cal [data-day]").length===31&&[...document.querySelectorAll("#cal [data-holiday]")].some(e=>e.dataset.holiday==="元日")));
  await pg.click("button:has-text('前の月')");await pg.click("button:has-text('前の月')");await pg.waitForTimeout(500);
  t("前の月（2026年11月）：30日・文化の日",await pg.evaluate(()=>document.querySelectorAll("#cal [data-day]").length===30&&[...document.querySelectorAll("#cal [data-holiday]")].some(e=>e.dataset.holiday==="文化の日")));
  await pg.click('#cal [data-holiday="文化の日"]');t("祝日をタップすると名前が出る",await pg.evaluate(()=>/文化の日/.test(document.getElementById("cal").innerText)));}
 t(lang+"：エラーなし",errs.length===0,errs);await ctx.close();}
// 祝日APIが読めなくても内蔵の表で出る
{const {ctx,pg,errs}=await mk("ja",false);await pg.goto(BASE+"/streak.html",{waitUntil:"load"});await pg.waitForTimeout(900);
 await pg.evaluate(()=>LLStreak.renderCalendar(document.getElementById("cal"),2026,10));await pg.waitForTimeout(500);
 t("祝日APIが読めなくても 内蔵の表で 祝日が出る（11月：文化の日・勤労感謝の日）",await pg.evaluate(()=>{const h=[...document.querySelectorAll("#cal [data-holiday]")].map(e=>e.dataset.holiday);return h.includes("文化の日")&&h.includes("勤労感謝の日")}));
 t("エラーなし",errs.length===0,errs);await ctx.close();}
console.log(ng?"NG "+ng+" / OK "+ok:"OK ("+ok+")");await b.close();})();
