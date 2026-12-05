// 今日の1問の通知：はじめからオン／最初のタップで許可をたずねる／自分でオフにしたら そのまま
const {chromium}=require("playwright");const B=process.env.BASE||"http://127.0.0.1:8312/learnlab124";
let ok=0,ng=0;const t=(n,c,x)=>{c?ok++:(ng++,console.log("NG",n,x===undefined?"":JSON.stringify(x)))};
const STUB=(perm)=>`(function(){var p='${perm}';window.__ask=0;try{Object.defineProperty(Notification,'permission',{get:function(){return p},configurable:true});Notification.requestPermission=function(){window.__ask++;p='granted';return Promise.resolve('granted')}}catch(e){}})();`;
(async()=>{const b=await chromium.launch();
 {const ctx=await b.newContext({viewport:{width:420,height:800},serviceWorkers:"block"});await ctx.addInitScript(STUB("default"));
  const pg=await ctx.newPage();const errs=[];pg.on("pageerror",e=>errs.push(e.message));
  await pg.goto(B+"/daily.html",{waitUntil:"load"});await pg.waitForTimeout(1200);
  const s0=await pg.evaluate(()=>({ask:window.__ask,txt:document.getElementById("nState").textContent,cfg:localStorage.getItem("ll_dq_notify")}));
  t("最初は まだ たずねない／オンと表示（許可待ち）",s0.ask===0&&/オンです/.test(s0.txt),s0);
  await pg.mouse.click(200,400);await pg.waitForTimeout(800);
  const s1=await pg.evaluate(()=>({ask:window.__ask,txt:document.getElementById("nState").textContent,cfg:JSON.parse(localStorage.getItem("ll_dq_notify")||"{}")}));
  t("最初のタップで 1回 たずねる→許可→✅ オン",s1.ask===1&&/✅ オン/.test(s1.txt)&&s1.cfg.asked===true&&!s1.cfg.chosen,s1);
  await pg.mouse.click(210,410);await pg.waitForTimeout(300);
  t("2回目のタップでは たずねない",(await pg.evaluate(()=>window.__ask))===1);
  await pg.click("#nToggle");await pg.waitForTimeout(700);
  const s2=await pg.evaluate(()=>({txt:document.getElementById("nState").textContent,cfg:JSON.parse(localStorage.getItem("ll_dq_notify")||"{}")}));
  t("自分で オフにする→オフ（chosen）",/オフです/.test(s2.txt)&&s2.cfg.on===false&&s2.cfg.chosen===true,s2);
  await pg.reload({waitUntil:"load"});await pg.waitForTimeout(900);
  t("開きなおしても オフのまま",/オフです/.test(await pg.evaluate(()=>document.getElementById("nState").textContent)));
  t("JSエラーなし",errs.length===0,errs);await ctx.close();}
 {const ctx=await b.newContext({viewport:{width:420,height:800},serviceWorkers:"block"});await ctx.addInitScript(STUB("denied"));
  const pg=await ctx.newPage();await pg.goto(B+"/daily.html",{waitUntil:"load"});await pg.waitForTimeout(900);await pg.mouse.click(200,400);await pg.waitForTimeout(400);
  const d=await pg.evaluate(()=>({ask:window.__ask,txt:document.getElementById("nState").textContent}));
  t("禁止中は たずねず 案内を出す",d.ask===0&&/禁止/.test(d.txt),d);await ctx.close();}
 await b.close();console.log(ng?"NG "+ng:"OK ("+ok+")");process.exit(ng?1:0)})();
