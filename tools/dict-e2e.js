// ことば辞書＋単語帳の検査（使い方: 学習アプリのフォルダを http で出して BASE=http://127.0.0.1:ポート node tools/dict-e2e.js）
const {chromium}=require("playwright");const BASE=process.env.BASE||"http://127.0.0.1:8312/learnlab124";
let ok=0,ng=0;const t=(n,c,x)=>{c?ok++:(ng++,console.log("NG",n,x||""))};
const DICT={word:"apple",phonetic:"/ˈæp.əl/",phonetics:[{text:"/ˈæp.əl/",audio:""}],meanings:[{partOfSpeech:"noun",definitions:[{definition:"A common, round fruit.",example:"She ate an apple."}]}]};
(async()=>{const b=await chromium.launch();
const mk=async(lang)=>{const ctx=await b.newContext({viewport:{width:390,height:800},isMobile:true,hasTouch:true,serviceWorkers:"block"});
 await ctx.addInitScript(l=>{try{localStorage.setItem("are_lang",l)}catch(e){}},lang);
 const calls={dict:0,mm:0,dm:0};
 await ctx.route("**/api.dictionaryapi.dev/**",r=>{calls.dict++;const u=r.request().url();if(/entries\/en\/apple$/.test(u))r.fulfill({status:200,contentType:"application/json",headers:{"access-control-allow-origin":"*"},body:JSON.stringify([DICT])});else r.fulfill({status:404,contentType:"application/json",headers:{"access-control-allow-origin":"*"},body:JSON.stringify({title:"No Definitions Found"})})});
 await ctx.route("**/api.mymemory.translated.net/**",r=>{calls.mm++;const q=new URL(r.request().url()).searchParams;r.fulfill({status:200,contentType:"application/json",headers:{"access-control-allow-origin":"*"},body:JSON.stringify({responseData:{translatedText:q.get("langpair").endsWith("ja")?"りんご":q.get("langpair").endsWith("zh-CN")?"苹果":"사과"}})})});
 await ctx.route("**/api.datamuse.com/**",r=>{calls.dm++;r.fulfill({status:200,contentType:"application/json",headers:{"access-control-allow-origin":"*"},body:JSON.stringify([{word:"apple"},{word:"apply"}])})});
 const pg=await ctx.newPage();const errs=[];pg.on("pageerror",e=>errs.push(e.message));return {ctx,pg,errs,calls};};
const sel=async(pg,text)=>{await pg.evaluate((tx)=>{let d=document.getElementById("t");if(!d){d=document.createElement("p");d.id="t";d.style.cssText="margin:40px 20px;font-size:20px";document.body.prepend(d)}d.innerHTML="<span id='w'>"+tx+"</span> and more";const r=document.createRange();r.selectNodeContents(document.getElementById("w"));const s=getSelection();s.removeAllRanges();s.addRange(r);},text);await pg.waitForTimeout(800)};
for(const [lang,trw] of [["ja","りんご"],["zh","苹果"],["ko","사과"],["en",""]]){
 const {ctx,pg,errs,calls}=await mk(lang);await pg.goto(BASE+"/daily.html",{waitUntil:"load"});await pg.waitForTimeout(600);
 await sel(pg,"apple");
 t(lang+"：英単語を選ぶと📖が出る",await pg.evaluate(()=>!!document.getElementById("llDictFab")));
 t(lang+"：選んだだけでは 通信しない",calls.dict===0&&calls.mm===0);
 await pg.click("#llDictFab");await pg.waitForTimeout(900);
 const txt=await pg.evaluate(()=>document.getElementById("llDictSheet")?document.getElementById("llDictSheet").innerText.replace(/\s+/g," "):"");
 t(lang+"：意味・発音記号・例文が出る",/apple/.test(txt)&&/ˈæp.əl/.test(txt)&&/round fruit/.test(txt)&&/She ate an apple/.test(txt),txt.slice(0,200));
 if(trw)t(lang+"：訳が出る（"+trw+"）",txt.includes(trw),txt.slice(0,120)); else t("en：訳は取りに行かない",calls.mm===0);
 if(lang==="ja")await pg.screenshot({path:"/tmp/vxs/dict_ja.png"});
 // 追加
 const addBtn=await pg.evaluateHandle(()=>[...document.querySelectorAll("#llDictSheet button")].find(b=>/＋/.test(b.textContent)));
 await addBtn.asElement().click();await pg.waitForTimeout(200);
 const bk=await pg.evaluate(()=>JSON.parse(localStorage.getItem("ll_wordbook")||"[]"));
 t(lang+"：単語帳に入る",bk.length===1&&bk[0].w==="apple"&&bk[0].tr===trw&&bk[0].known===0,bk);
 // もう一度（キャッシュ）
 const c0=calls.dict+calls.mm;await pg.evaluate(()=>LLDict.open("apple"));await pg.waitForTimeout(500);
 t(lang+"：同じ単語は キャッシュ（通信しない）",calls.dict+calls.mm===c0);
 t(lang+"：入っているときは「入っています」",await pg.evaluate(()=>/✓/.test(document.getElementById("llDictSheet").innerText)));
 t(lang+"：エラーなし",errs.length===0,errs);await ctx.close();}
// 英単語でないもの・入力欄
{const {ctx,pg,errs}=await mk("ja");await pg.goto(BASE+"/daily.html",{waitUntil:"load"});await pg.waitForTimeout(500);
 await sel(pg,"りんご");t("日本語を選んでも出ない",await pg.evaluate(()=>!document.getElementById("llDictFab")));
 await sel(pg,"hello world");t("2語以上は出ない",await pg.evaluate(()=>!document.getElementById("llDictFab")));
 await sel(pg,"a1b2");t("英字以外が混じると出ない",await pg.evaluate(()=>!document.getElementById("llDictFab")));
 await pg.evaluate(()=>{const i=document.createElement("input");i.id="inp";i.value="apple";document.body.prepend(i);i.focus();i.select()});await pg.waitForTimeout(700);
 t("入力欄の中では出ない",await pg.evaluate(()=>!document.getElementById("llDictFab")));
 // 見つからない → もしかして
 await sel(pg,"appel");await pg.click("#llDictFab");await pg.waitForTimeout(900);
 const nf=await pg.evaluate(()=>document.getElementById("llDictSheet").innerText.replace(/\s+/g," "));
 t("見つからないとき：案内と候補",/見つかりませんでした/.test(nf)&&/もしかして/.test(nf)&&/apple/.test(nf),nf);
 await ctx.close();}
// 通信エラー
{const {ctx,pg,errs}=await mk("ja");await ctx.unroute("**/api.dictionaryapi.dev/**");await ctx.route("**/api.dictionaryapi.dev/**",r=>r.abort());await ctx.unroute("**/api.mymemory.translated.net/**");await ctx.route("**/api.mymemory.translated.net/**",r=>r.abort());
 await pg.goto(BASE+"/daily.html",{waitUntil:"load"});await pg.waitForTimeout(500);await sel(pg,"banana");await pg.click("#llDictFab");await pg.waitForTimeout(900);
 t("通信エラー：案内が出る（クラッシュしない）",await pg.evaluate(()=>/つながりませんでした/.test(document.getElementById("llDictSheet").innerText))&&errs.length===0,errs);await ctx.close();}
// 単語帳ページ
for(const lang of ["ja","en","zh","ko"]){
 const {ctx,pg,errs}=await mk(lang);await ctx.addInitScript(()=>{if(!localStorage.getItem("ll_wordbook"))localStorage.setItem("ll_wordbook",JSON.stringify([{w:"apple",ph:"/ˈæp.əl/",tr:"りんご",def:"A fruit.",ex:"She ate an apple.",lang:"ja",t:2,known:0,n:0},{w:"book",ph:"",tr:"本",def:"",ex:"",lang:"ja",t:1,known:1,n:1}]))});
 await pg.goto(BASE+"/wordbook.html",{waitUntil:"load"});await pg.waitForTimeout(400);
 let txt=await pg.evaluate(()=>document.body.innerText.replace(/\s+/g," "));
 t(lang+"：単語帳の一覧（2語・1語おぼえた）",/apple/.test(txt)&&/book/.test(txt)&&(lang==="ja"?/2 語（おぼえた 1 語）/.test(txt):lang==="en"?/2 words \(1 learned\)/.test(txt):lang==="zh"?/2 个单词/.test(txt):/2개/.test(txt)),txt.slice(0,160));
 if(lang==="ja"){
  await pg.click("button:has-text('復習する')");await pg.waitForTimeout(200);
  t("復習：おぼえていない単語から出る",await pg.evaluate(()=>/apple/.test(document.querySelector(".big").textContent)&&!/りんご/.test(document.body.innerText)));
  await pg.click("button:has-text('こたえを 見る')");await pg.waitForTimeout(150);
  t("答えを見ると訳が出る",await pg.evaluate(()=>/りんご/.test(document.body.innerText)));
  await pg.click("button:has-text('おぼえた！')");await pg.waitForTimeout(200);
  t("おぼえた → 保存され、終わりの案内",await pg.evaluate(()=>JSON.parse(localStorage.getItem("ll_wordbook")).every(x=>x.known===1)&&/もうありません/.test(document.body.innerText)));
  await pg.click("button:has-text('一覧にもどる')");await pg.waitForTimeout(150);
  pg.once("dialog",d=>d.accept());await pg.click("button.x");await pg.waitForTimeout(200);
  t("消す",await pg.evaluate(()=>JSON.parse(localStorage.getItem("ll_wordbook")).length===1));
 }
 t(lang+"：エラーなし",errs.length===0,errs);await ctx.close();}
console.log(ng?"NG "+ng+" / OK "+ok:"OK ("+ok+")");await b.close();})();
