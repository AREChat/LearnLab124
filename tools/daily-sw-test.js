const fs=require('fs'),vm=require('vm');
const store={};const shown=[];let listeners={};
const daily=JSON.parse(fs.readFileSync(require('path').join(__dirname,'..','static','data','daily.json'),'utf8'));
class Resp{constructor(b){this.b=b}async json(){return JSON.parse(this.b)}}
const self={registration:{scope:'https://x.test/LearnLab124/',showNotification:async(t,o)=>{shown.push([t,o])}},addEventListener:(n,f)=>{listeners[n]=f},
 clients:{matchAll:async()=>[],openWindow:async(u)=>{self.opened=u}},Notification:{permission:'granted'}};
const ctx={self,caches:{open:async()=>({put:async(k,r)=>{store[k]=r.b},match:async k=>store[k]?new Resp(store[k]):undefined})},
 Response:class{constructor(b){this.b=b}},fetch:async()=>({json:async()=>daily}),URL,Date,Math,JSON,Promise,Notification:self.Notification,console};
vm.createContext(ctx);vm.runInContext(fs.readFileSync(require('path').join(__dirname,'..','sw-daily.js'),'utf8'),ctx);
let ok=0,ng=0;const t=(n,c)=>{c?ok++:(ng++,console.log('NG',n))};
const ev=(d)=>({data:d,tag:d&&d.tag,waitUntil:p=>{ev.p=p}});
(async()=>{
 const send=async d=>{const e=ev(d);listeners.message(e);await ev.p};
 const tick=async()=>{const e={tag:'daily-quiz',waitUntil:p=>{tick.p=p}};listeners.periodicsync(e);await tick.p};
 await tick(); t('設定が無ければ出さない',shown.length===0);
 await send({type:'DAILY_SET',on:true,hour:0,last:''}); await tick(); t('オン・時刻すぎ→1回出る',shown.length===1&&shown[0][0].includes('今日の1問'));
 await tick(); t('同じ日は2回出さない',shown.length===1);
 t('本文に問題文',shown[0][1].body.includes(daily.items[Math.floor(Date.UTC(new Date().getFullYear(),new Date().getMonth(),new Date().getDate())/86400000)%daily.items.length].q.slice(0,10)));
 await send({type:'DAILY_SET',on:false,hour:0,last:''}); await tick(); t('オフなら出さない',shown.length===1);
 await send({type:'DAILY_SET',on:true,hour:23,last:''}); 
 const real=Date; // 時刻前
 if(new Date().getHours()<23){await tick(); t('まだ時刻前なら出さない',shown.length===1);}
 self.Notification.permission='denied'; await send({type:'DAILY_SET',on:true,hour:0,last:''}); await tick(); t('許可が無ければ出さない',shown.length===1);
 const nc={notification:{tag:'daily-quiz',data:{url:'daily.html'},close(){}},waitUntil:p=>{nc.p=p}}; listeners.notificationclick(nc); await nc.p; t('通知を押すと daily.html',self.opened==='https://x.test/LearnLab124/daily.html');
 const other={notification:{tag:'x',data:{},close(){}},waitUntil(){throw 1}}; listeners.notificationclick(other); t('他の通知は無視',true);
 console.log('OK',ok,'NG',ng);
})();
