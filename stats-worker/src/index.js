// 305 英語段考複習 — 匿名使用統計（Cloudflare Worker + D1）
// POST /e        記錄一筆事件（網站造訪或一場練習），不收姓名、不存 IP
// GET  /         統計儀表板（需輸入密碼）
// GET  /api/stats 儀表板資料（Authorization: Bearer <DASH_KEY>）

const ORIGINS = ['https://littlefrogchiu.github.io', 'http://localhost:8774', 'http://127.0.0.1:8774'];
const UNITS = ['L1', 'L2', 'R1', 'L3', 'L4', 'R2', 'L5', 'L6', 'R3', 'ALL', 'EXAM', 'FINAL', 'BOOK'];
const GAMES = ['vocab', 'grammar', 'fix', 'news', 'order', 'passage', 'verb', 'poly', 'book', 'gen', 'xvoc', 'xtheme', 'xpoly', 'xphrase', 'xgram', 'xread', 'xlisten', 'xfinal'];
const MODES = ['solo', 'book', 'host', 'guest', 'local', 'stage'];

const cors = origin => ({
  'Access-Control-Allow-Origin': ORIGINS.includes(origin) ? origin : ORIGINS[0],
  'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type,Authorization',
  'Vary': 'Origin'
});
const json = (data, origin, status = 200) => new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json; charset=utf-8', ...cors(origin) } });
const pick = (v, list) => list.includes(v) ? v : null;
const int = (v, max) => { const n = Math.round(Number(v)); return Number.isFinite(n) && n >= 0 ? Math.min(n, max) : 0; };
const twDay = ms => new Date(ms + 8 * 3600e3).toISOString().slice(0, 10);   // 台灣時間的日期
function device(ua) {
  ua = ua || '';
  if (/iPad|Tablet|Android(?!.*Mobile)/i.test(ua) || (/Macintosh/.test(ua) && /Mobile/.test(ua))) return 'tablet';
  if (/Mobi|iPhone|Android/i.test(ua)) return 'phone';
  return 'desktop';
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url), origin = req.headers.get('Origin') || '';
    if (req.method === 'OPTIONS') return new Response(null, { headers: cors(origin) });

    if (url.pathname === '/e' && req.method === 'POST') {
      if (origin && !ORIGINS.includes(origin)) return new Response('forbidden', { status: 403 });
      let d;
      try { d = JSON.parse((await req.text()).slice(0, 2000)); } catch (e) { return new Response('bad', { status: 400 }); }
      const t = d.t === 'visit' ? 'visit' : d.t === 'play' ? 'play' : null;
      if (!t) return new Response('bad', { status: 400 });
      const did = typeof d.did === 'string' && /^[a-z0-9]{8,24}$/.test(d.did) ? d.did : null;
      const now = Date.now();
      const k = typeof d.k === 'string' && /^[a-z][a-z0-9_-]{1,30}$/.test(d.k) ? d.k : null;
      await env.DB.prepare('INSERT INTO ev (ts, day, t, did, dev, u, g, m, n, r, sc, k) VALUES (?,?,?,?,?,?,?,?,?,?,?,?)')
        .bind(now, twDay(now), t, did, device(req.headers.get('User-Agent')),
          pick(d.u, UNITS), pick(d.g, GAMES), pick(d.m, MODES), int(d.n, 500), int(d.r, 500), int(d.sc, 100000), k)
        .run();
      return new Response(null, { status: 204, headers: cors(origin) });
    }

    if (url.pathname === '/api/stats') {
      const auth = req.headers.get('Authorization') || '';
      if (!env.DASH_KEY || auth !== 'Bearer ' + env.DASH_KEY) return json({ error: 'unauthorized' }, origin, 401);
      const days = Math.min(int(url.searchParams.get('days') || 30, 365) || 30, 365);
      const since = twDay(Date.now() - (days - 1) * 86400e3);
      const q = (sql, ...b) => env.DB.prepare(sql).bind(...b).all().then(r => r.results);
      const [total, daily, byGame, byMode, byDev, hours, gen] = await Promise.all([
        q(`SELECT
             SUM(t='visit') visits, COUNT(DISTINCT CASE WHEN t='visit' THEN did END) devices,
             SUM(t='play' AND COALESCE(g,'')<>'gen') plays, SUM(CASE WHEN t='play' THEN n ELSE 0 END) answered, SUM(CASE WHEN t='play' THEN r ELSE 0 END) correct
           FROM ev WHERE day >= ?`, since),
        q(`SELECT day, SUM(t='visit') visits, COUNT(DISTINCT CASE WHEN t='visit' THEN did END) devices, SUM(t='play' AND COALESCE(g,'')<>'gen') plays, SUM(CASE WHEN t='play' THEN n ELSE 0 END) answered
           FROM ev WHERE day >= ? GROUP BY day ORDER BY day`, since),
        q(`SELECT u, g, COUNT(*) plays, SUM(n) answered, SUM(r) correct, COUNT(DISTINCT did) devices
           FROM ev WHERE t='play' AND COALESCE(g,'')<>'gen' AND day >= ? GROUP BY u, g`, since),
        q(`SELECT m, COUNT(*) plays FROM ev WHERE t='play' AND COALESCE(g,'')<>'gen' AND day >= ? GROUP BY m`, since),
        q(`SELECT dev, COUNT(DISTINCT did) devices FROM ev WHERE t='visit' AND day >= ? GROUP BY dev`, since),
        q(`SELECT CAST(((ts / 3600000) + 8) % 24 AS INTEGER) h, COUNT(*) c FROM ev WHERE t='play' AND g<>'gen' AND day >= ? GROUP BY h`, since),
        q(`SELECT k, COUNT(*) c, COUNT(DISTINCT did) devices FROM ev WHERE g='gen' AND day >= ? GROUP BY k ORDER BY c DESC LIMIT 40`, since)
      ]);
      return json({ days, since, total: total[0], daily, byGame, byMode, byDev, hours, gen }, origin);
    }

    if (url.pathname === '/' || url.pathname === '/dash') {
      return new Response(DASH_HTML, { headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' } });
    }
    return new Response('not found', { status: 404 });
  }
};

const DASH_HTML = `<!doctype html><html lang="zh-Hant"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex"><title>305 英語複習・使用統計</title>
<style>
:root{--bg:#17191E;--card:#1F2228;--bg2:#1C1F25;--ink:#ECEDEE;--muted:#9097A1;--line:#2F333B;--acc:#5DCAA5;--accd:#1E3A33;--blue:#7FA6FF;--red:#F0848C}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font-family:"Noto Sans TC","Microsoft JhengHei",system-ui,sans-serif;line-height:1.6}
.wrap{max-width:1000px;margin:0 auto;padding:16px}h1{font-size:24px;margin:8px 0 2px}h2{font-size:17px;margin:24px 0 8px}
.muted{color:var(--muted);font-size:13px}.card{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:14px;margin:10px 0}
.kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px}.kpi{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:12px}
.kpi b{display:block;font-size:28px}.kpi span{color:var(--muted);font-size:13px}
table{width:100%;border-collapse:collapse;font-size:14px}th,td{padding:6px 8px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap}th{color:var(--muted);font-weight:600}
td.num{text-align:right;font-variant-numeric:tabular-nums}.bar{height:8px;border-radius:9px;background:var(--acc);min-width:2px}
.chart{display:flex;align-items:flex-end;gap:3px;height:140px;padding-top:6px}.chart div{flex:1;background:var(--acc);border-radius:3px 3px 0 0;min-height:1px;position:relative}
.chart div:hover::after{content:attr(data-t);position:absolute;bottom:100%;left:50%;transform:translateX(-50%);background:#000;color:#fff;font-size:12px;padding:2px 6px;border-radius:6px;white-space:nowrap}
.axis{display:flex;justify-content:space-between;color:var(--muted);font-size:12px}
input,select,button{font:inherit;color:var(--ink);background:var(--bg2);border:1px solid var(--line);border-radius:8px;padding:8px 10px}button{cursor:pointer;background:var(--acc);color:#04342C;border:none;font-weight:700}
.scroll{overflow-x:auto}.acc{color:var(--acc)}.bad{color:var(--red)}
</style></head><body><div class="wrap">
<h1>305 英語段考 / 會考複習・使用統計</h1><div class="muted">匿名統計：不含姓名與 IP。「裝置」以瀏覽器為單位（一台平板＝一個裝置）。時間為台灣時間。</div>
<div id="login" class="card" style="display:none"><p>請輸入儀表板密碼</p><input id="key" type="password" style="width:260px"> <button id="go">查看</button> <span id="err" class="bad"></span></div>
<div id="main" style="display:none">
 <div style="margin:12px 0">期間 <select id="days"><option value="7">最近 7 天</option><option value="30" selected>最近 30 天</option><option value="90">最近 90 天</option><option value="365">最近一年</option></select>
  <button id="out" style="background:var(--bg2);color:var(--muted);border:1px solid var(--line);margin-left:8px">登出</button></div>
 <div class="kpis" id="kpis"></div>
 <h2>每日使用</h2><div class="card"><div class="muted" id="legend"></div><div class="chart" id="chart"></div><div class="axis" id="axis"></div></div>
 <h2>各單元、各遊戲</h2><div class="card scroll"><table id="games"></table></div>
 <h2>句子產生器：最常查的文法主題</h2><div class="card scroll"><table id="gen"></table></div>
 <h2>玩法</h2><div class="card scroll"><table id="modes"></table></div>
 <h2>裝置類型與練習時段</h2><div class="card scroll"><table id="devs"></table><div style="margin-top:12px" class="muted">每小時完成的練習場次</div><div class="chart" id="hours" style="height:90px"></div><div class="axis"><span>0 時</span><span>6</span><span>12</span><span>18</span><span>23 時</span></div></div>
</div></div>
<script>
const UN={L1:'Lesson 1',L2:'Lesson 2',R1:'Review 1',L3:'Lesson 3',L4:'Lesson 4',R2:'Review 2',L5:'Lesson 5',L6:'Lesson 6',R3:'Review 3',ALL:'共通練習',EXAM:'會考複習',FINAL:'段考總複習',BOOK:'錯題本'};
const UO=Object.keys(UN);
const GN={vocab:'單字速選',grammar:'文法選擇',fix:'文法糾錯',news:'新聞句解讀',order:'句子重組',passage:'課文排序',verb:'不規則動詞三態',poly:'一字多義',book:'錯題練習',xvoc:'單字・英翻中',xtheme:'單字・主題式',xpoly:'單字・一字多義',xphrase:'單字・片語',xgram:'文法',xread:'閱讀',xlisten:'聽力',xfinal:'課次段考卷'};
const GO=Object.keys(GN);
const MN={solo:'單人練習',book:'錯題練習',host:'連線對戰（房主）',guest:'連線對戰（加入者）',local:'同機對戰・上下分割',stage:'同機對戰・並排'};
const DN={tablet:'平板',phone:'手機',desktop:'電腦'};
const $=s=>document.querySelector(s); const pct=(a,b)=>b?Math.round(a/b*100)+'%':'—'; const fmt=n=>(n||0).toLocaleString();
let KEY=''; try{KEY=localStorage.getItem('dashkey')||''}catch(e){}
async function load(){
  const r=await fetch('/api/stats?days='+$('#days').value,{headers:{Authorization:'Bearer '+KEY}});
  if(r.status===401){try{localStorage.removeItem('dashkey')}catch(e){} $('#main').style.display='none';$('#login').style.display='';$('#err').textContent=KEY?'密碼錯誤':'';return}
  const d=await r.json(); try{localStorage.setItem('dashkey',KEY)}catch(e){}
  $('#login').style.display='none';$('#main').style.display='';
  const t=d.total||{};
  $('#kpis').innerHTML=[['網站造訪',fmt(t.visits)],['使用裝置',fmt(t.devices)],['完成練習／對戰',fmt(t.plays)],['作答題數',fmt(t.answered)],['整體正確率',pct(t.correct,t.answered)]].map(x=>'<div class="kpi"><b>'+x[1]+'</b><span>'+x[0]+'</span></div>').join('');
  const days=[];for(let i=d.days-1;i>=0;i--){days.push(new Date(Date.now()+8*3600e3-i*86400e3).toISOString().slice(0,10))}
  const map={};(d.daily||[]).forEach(x=>map[x.day]=x); const mx=Math.max(1,...days.map(x=>(map[x]||{}).visits||0));
  $('#legend').textContent='柱高＝每日造訪次數（滑鼠移到柱上看當天的造訪、裝置數、完成場次）';
  $('#chart').innerHTML=days.map(x=>{const v=map[x]||{};return '<div style="height:'+((v.visits||0)/mx*100)+'%" data-t="'+x.slice(5)+'：造訪 '+(v.visits||0)+'・裝置 '+(v.devices||0)+'・完成 '+(v.plays||0)+' 場"></div>'}).join('');
  $('#axis').innerHTML='<span>'+days[0].slice(5)+'</span><span>'+days[days.length-1].slice(5)+'</span>';
  const rows=(d.byGame||[]).sort((a,b)=>UO.indexOf(a.u)-UO.indexOf(b.u)||GO.indexOf(a.g)-GO.indexOf(b.g)); const mp=Math.max(1,...rows.map(x=>x.plays));
  $('#games').innerHTML='<tr><th>單元</th><th>遊戲</th><th>場次</th><th></th><th>裝置數</th><th>作答題數</th><th>正確率</th></tr>'+(rows.length?rows.map(x=>'<tr><td>'+(UN[x.u]||x.u||'—')+'</td><td>'+(GN[x.g]||x.g||'—')+'</td><td class="num">'+x.plays+'</td><td style="width:30%"><div class="bar" style="width:'+(x.plays/mp*100)+'%"></div></td><td class="num">'+x.devices+'</td><td class="num">'+fmt(x.answered)+'</td><td class="num">'+pct(x.correct,x.answered)+'</td></tr>').join(''):'<tr><td colspan="7" class="muted">這段期間還沒有資料</td></tr>');
  const KN={'simple-present':'現在簡單式','present-cont':'現在進行式','simple-past':'過去簡單式','past-cont':'過去進行式',future:'未來式',pp:'現在完成式','used-to':'used to',modal:'助動詞',imperative:'祈使句','there-be':'There is / are',freq:'頻率副詞',exclaim:'感嘆句',tag:'附加問句',comparative:'比較級',superlative:'最高級','as-as':'as … as','too-enough-so':'too / enough / so…that','to-v':'不定詞 to V',gerund:'動名詞',linking:'連綴動詞','perception-causative':'感官與使役動詞',ditransitive:'授與動詞','spend-take-cost':'spend / take / cost',passive:'被動語態','participle-adj':'分詞形容詞',coord:'對等連接詞',subord:'從屬連接詞','if-time':'條件與時間子句','that-clause':'that 名詞子句','indirect-q':'間接問句','whether-if':'whether / if','wh-to-v':'wh- + to V','rel-subj':'關代主格','rel-obj':'關代受格',whose:'whose','pp-modifier':'介片後位修飾',until:'until','because-so':'because / so',although:'although / though','when-while':'when / while','before-after':'before / after','as-soon-as':'as soon as','if-cond':'if 條件句',paired:'成對連接詞'};
  const gn=d.gen||[]; $('#gen').innerHTML='<tr><th>文法主題</th><th>查詢次數</th><th>裝置數</th></tr>'+(gn.length?gn.map(x=>'<tr><td>'+(KN[x.k]||x.k||'—')+'</td><td class="num">'+x.c+'</td><td class="num">'+x.devices+'</td></tr>').join(''):'<tr><td colspan="3" class="muted">還沒有資料</td></tr>');
  const ms=d.byMode||[]; $('#modes').innerHTML='<tr><th>玩法</th><th>場次</th></tr>'+(ms.length?ms.sort((a,b)=>b.plays-a.plays).map(x=>'<tr><td>'+(MN[x.m]||x.m||'—')+'</td><td class="num">'+x.plays+'</td></tr>').join(''):'<tr><td colspan="2" class="muted">還沒有資料</td></tr>');
  $('#devs').innerHTML='<tr><th>裝置類型</th><th>裝置數</th></tr>'+(d.byDev||[]).map(x=>'<tr><td>'+(DN[x.dev]||x.dev)+'</td><td class="num">'+x.devices+'</td></tr>').join('');
  const hm={};(d.hours||[]).forEach(x=>hm[x.h]=x.c);const hx=Math.max(1,...Object.values(hm));
  $('#hours').innerHTML=Array.from({length:24},(_,h)=>'<div style="height:'+((hm[h]||0)/hx*100)+'%" data-t="'+h+' 時：'+(hm[h]||0)+' 場"></div>').join('');
}
$('#go').onclick=()=>{KEY=$('#key').value.trim();load()}; $('#key').onkeydown=e=>{if(e.key==='Enter')$('#go').click()};
$('#days').onchange=load; $('#out').onclick=()=>{try{localStorage.removeItem('dashkey')}catch(e){}KEY='';location.reload()};
if(KEY)load();else $('#login').style.display='';
</script></body></html>`;
