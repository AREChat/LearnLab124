// 基本情報 特訓サイト（fe-quest/）を、速く開く形に作りなおす。データや app.js を直したら、かならず実行する:
//   node tools/build-fe-quest.js
// ・data/*.js js/app.js ... → fe-quest/dist/core.js（最初に読む。1ファイルに まとめて 小さくする）
// ・data/qb*.js js/pseudo.js → fe-quest/dist/b.js（科目B。開いたときだけ読む）
// ・css/style.css → index.html に埋め込む（先に文字が出る）
// ・fe-quest/sw.js も作りなおす（ハッシュつきの dist は「控え先」、index.html は「ネット先・3秒で控え」）
// 圧縮には terser を使う（npm i terser。なければ 圧縮なしで まとめるだけ）
const fs = require("fs"), path = require("path"), crypto = require("crypto");
const root = path.join(__dirname, "..", "fe-quest");
const R = (f) => fs.readFileSync(path.join(root, f), "utf8");
const hash = (s) => crypto.createHash("sha1").update(s).digest("hex").slice(0, 8);
let terser = null;
try { terser = require(require.resolve("terser", {paths: [process.cwd(), __dirname, "/tmp/fe/perf", "/usr/lib/node_modules", "/usr/local/lib/node_modules"]})); } catch (_e) { console.warn("terser が見つかりません。圧縮なしでまとめます"); }

const CORE = ["data/qa1.js","data/qa2.js","data/qa3.js","data/qa4.js","data/qa5.js","data/qa6.js","data/qa7.js","data/qa8.js","data/qfix.js","data/qfix2.js","data/gen.js","data/textbook.js","js/app.js"];
const BJS = ["data/qb.js","data/qb2.js","data/qb3.js","js/pseudo.js"];

async function bundle(files, name) {
  const src = files.map((f) => "/* ==== " + f + " ==== */\n" + R(f)).join("\n;\n");
  let out = src;
  if (terser) {
    const r = await terser.minify(src, {compress: {passes: 1}, mangle: false, format: {ascii_only: false, comments: false}});
    if (r.error) throw r.error;
    out = r.code;
  }
  fs.mkdirSync(path.join(root, "dist"), {recursive: true});
  fs.writeFileSync(path.join(root, "dist", name), out, "utf8");
  return {name, h: hash(out), bytes: Buffer.byteLength(out)};
}
function minCss(c) {
  return c.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\s+/g, " ").replace(/\s*([{};:,>])\s*/g, "$1").replace(/;}/g, "}").trim();
}
(async () => {
  const core = await bundle(CORE, "core.js"), b = await bundle(BJS, "b.js");
  const css = minCss(R("css/style.css"));
  const bUrl = "dist/b.js?v=" + b.h, coreUrl = "dist/core.js?v=" + core.h;
  let html = R("index.template.html");
  html = html.replace("<!--BUILD:CSS-->", "<style>" + css + "</style>");
  html = html.replace("<!--BUILD:JS-->", '<script>window.FEQ_B="' + bUrl + '"</script>\n<script charset="utf-8" defer src="' + coreUrl + '"></script>');
  fs.writeFileSync(path.join(root, "index.html"), html, "utf8");

  const voice = fs.readdirSync(path.join(root, "voice")).filter((f) => /\.mp3$/.test(f)).sort().map((f) => "voice/" + f);
  const pre = ["./", "index.html", coreUrl, bUrl, "manifest.webmanifest", "icon-192.png", "icon-512.png"].concat(voice);
  const ver = hash(html + core.h + b.h);
  const sw = `// 自動で作られます（node tools/build-fe-quest.js）。直接は 直さないでください。
const C='feq-v10-${ver}';
const PRE=${JSON.stringify(pre)};
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>Promise.all(PRE.map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x.indexOf('feq-')===0).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
const T=ms=>new Promise((_,r)=>setTimeout(()=>r(new Error('timeout')),ms));
self.addEventListener('fetch',e=>{
  const q=e.request;if(q.method!=='GET')return;const u=new URL(q.url);if(u.origin!==location.origin)return;
  const page=q.mode==='navigate'||/\\/(index\\.html)?$/.test(u.pathname);
  if(page){ // 画面は、ネット優先（3秒まって だめなら 控え）→ 更新がすぐ届く
    e.respondWith((async()=>{const hit=await caches.match(q,{ignoreSearch:true});
      try{const r=await (hit?Promise.race([fetch(q),T(3000)]):fetch(q));if(r&&r.status===200){const cp=r.clone();caches.open(C).then(c=>c.put(q,cp))}return r}
      catch(err){if(hit)return hit;throw err}})());return}
  // dist（ハッシュつき）・音・画像は、控え先（速い）。なければ ネットから取って 控える
  e.respondWith(caches.match(q).then(hit=>hit||fetch(q).then(r=>{if(r&&r.status===200&&r.type==='basic'){const cp=r.clone();caches.open(C).then(c=>c.put(q,cp))}return r})));
});
`;
  fs.writeFileSync(path.join(root, "sw.js"), sw, "utf8");
  const kb = (n) => Math.round(n / 1024) + "KB";
  console.log("core.js", kb(core.bytes), "b.js", kb(b.bytes), "index.html", kb(Buffer.byteLength(html)), "版", ver);
})();
