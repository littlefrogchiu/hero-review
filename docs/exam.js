/* 305 英語複習 — 會考複習：單字、文法、閱讀、聽力（題庫在 exam/*.json，用到才載入） */
'use strict';
const EX_BASE = 'exam/', EX_V = '4';
const EX = { idx: null, data: {} };
const EX_TIME = { xvoc: 10, xtheme: 25, xpoly: 25, xphrase: 25, xgram: 30, xread: 0, xlisten: 0, xfinal: 0 };   // 每題秒數，0＝不限時
const EX_FILE = { xvoc: 'voc', xtheme: 'theme', xpoly: 'poly', xphrase: 'phrase', xgram: 'gram', xlisten: 'listen', xfinal: 'final' };
const EX_WHERE = { xfinal: 'XZ', xvoc: 'XV', xtheme: 'XV', xpoly: 'XV', xphrase: 'XV', xgram: 'XG', xread: 'XR', xlisten: 'XL' };
const EX_LEVEL = { b: '基本 1200 字', a: '進階 800 字', ab: '全部混合' };
const EX_GAMES = {
  xfinal:  { lv: 'l2', lvT: '段考總複習', ic: '📝', name: '段考總複習', en: 'Term review', time: 0, desc: '課次段考卷，一次一個大題，作答完再對答案。' },
  xvoc:    { lv: 'l1', lvT: '會考單字', ic: '🔤', name: '英翻中', en: 'Word list', time: 10, desc: '看英文選中文，三選一。每次隨機 20 字，會先出你還沒練過的字。' },
  xtheme:  { lv: 'l1', lvT: '會考單字', ic: '🗂️', name: '主題式單字', en: 'Words by topic', time: 25, desc: '依主題分類的單字選擇題，選出最適合句意的字。' },
  xpoly:   { lv: 'l1', lvT: '會考單字', ic: '🔀', name: '一字多義', en: 'Multiple meanings', time: 25, desc: '同一個字有不同意思，看句子選出正確的用法。' },
  xphrase: { lv: 'l1', lvT: '會考單字', ic: '🔗', name: '片語', en: 'Phrases', time: 25, desc: '常見片語與片語動詞。' },
  xgram:   { lv: 'l2', lvT: '會考文法', ic: '✏️', name: '會考文法', en: 'Grammar', time: 30, desc: '文法選擇題，每題 30 秒。' },
  xread:   { lv: 'l3', lvT: '會考閱讀', ic: '📖', name: '會考閱讀', en: 'Reading', time: 0, desc: '不限時，答完可看詳解與中文翻譯。' },
  xlisten: { lv: 'l4', lvT: '會考聽力', ic: '🎧', name: '會考聽力', en: 'Listening', time: 0, desc: '一個大題一個音檔，整個大題作答完再對答案。' }
};

/* ---------- 載入 ---------- */
function exFetch(name) {
  if (EX.data[name]) return Promise.resolve(EX.data[name]);
  return fetch(`${EX_BASE}data/${name}.json?v=${EX_V}`).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); }).then(d => (EX.data[name] = d));
}
function exReady(uid) {
  const g = exGameOf(uid);
  return Promise.all([exFetch('index').then(d => { EX.idx = d; }), g ? exFetch(g === 'xread' ? 'read' + uid.split('_')[1] : EX_FILE[g]) : null]);
}
let exTok = 0;
function exLoad(uid, then) {
  const tok = ++exTok, h = location.hash;
  app.innerHTML = '<div class="card center"><p class="muted">題目載入中…</p></div>';
  exReady(uid).then(() => { if (tok === exTok && location.hash === h) then(); })
    .catch(() => { if (tok === exTok) app.innerHTML = '<div class="card center stack"><b>題目載入失敗</b><p class="muted" style="margin:0">請檢查網路後再試一次。</p><button class="btn gold" onclick="route()">重新載入</button></div>'; });
}

/* ---------- 練習編號 → 名稱、返回位置 ---------- */
const EX_PRE = { xv: 'xvoc', xt: 'xtheme', xp: 'xpoly', xf: 'xphrase', xg: 'xgram', xr: 'xread', xl: 'xlisten', xz: 'xfinal' };
const exGameOf = uid => uid ? EX_PRE[String(uid).split('_')[0]] : null;
const exVocN = lv => { const c = EX.idx.voc, sum = k => Object.values(c[k]).reduce((a, b) => a + b, 0); return lv === 'ab' ? sum('b') + sum('a') : sum(lv); };
function exGramSet(id) { for (const c of EX.idx.gram) { const s = c.sets.find(x => x.id === id); if (s) return { c, s }; } return null; }
function exUnit(uid) {
  const g = exGameOf(uid); if (!g || !EX.idx) return null;
  const p = uid.split('_'), u = { id: uid, ex: g, ls: [] };
  if (g === 'xvoc') { u.back = '#/exam/voc/en'; if (!EX_LEVEL[p[1]]) return null; u.title = '英翻中・' + EX_LEVEL[p[1]]; u.sub = '會考單字'; }
  if (g === 'xtheme') { u.back = '#/exam/voc/theme'; const s = EX.idx.theme.find(x => x.id === p[1]); if (!s) return null; u.title = s.t; u.sub = '主題式單字・第 ' + p[1].slice(1) + ' 回'; }
  if (g === 'xpoly') { u.back = '#/exam/voc/poly'; u.title = '一字多義・第 ' + p[1].slice(1) + ' 回'; u.sub = '會考單字'; }
  if (g === 'xphrase') { u.back = '#/exam/voc/phrase'; u.title = '片語・第 ' + p[1].slice(1) + ' 回'; u.sub = '會考單字'; }
  if (g === 'xgram') { const r = exGramSet(p[1]); if (!r) return null; u.back = '#/exam/gram/' + r.c.id; u.title = r.s.t === '會考實戰卷' ? r.c.t : r.s.t; u.sub = r.s.src; }
  if (g === 'xfinal') { const r = EX.idx.final.find(x => x.id === +p[1]); if (!r) return null; u.back = '#/exam/final'; u.title = `第 ${r.id} 回・${r.t}`; u.sub = '段考總複習'; }
  if (g === 'xread') { const r = EX.idx.read.find(x => x.id === +p[1]); if (!r) return null; u.back = '#/exam/read'; u.title = `第 ${r.id} 回・${p[2] === 's' ? '單題' : '題組'}`; u.sub = '會考閱讀 ' + r.lv; }
  if (g === 'xlisten') { u.back = '#/exam/listen'; u.title = (p[1][0] === 'k' ? '會考實戰卷・第 ' : '仿會考試卷・第 ') + p[1].slice(1) + ' 回'; u.sub = '會考聽力'; }
  return u;
}

/* ---------- 出題 ---------- */
const exSenses = s => s.split('；').map(x => x.replace(/[的地]$/, '')).filter(Boolean);
const exPos = z => (z.match(/^[a-z]+\./) || [''])[0];
function exVocQ(x, pool) {
  const mine = exSenses(x[2]), clash = y => y[0] === x[0] || exSenses(y[2]).some(a => mine.some(b => a === b || (a.length > 1 && b.includes(a)) || (b.length > 1 && a.includes(b))));
  const same = shuffle(pool.filter(y => exPos(y[1]) === exPos(x[1]) && y[2].length <= 24)), rest = shuffle(pool), o = [x[2]];
  for (const y of same.concat(rest)) { if (o.length >= 3) break; if (!clash(y) && !o.includes(y[2])) o.push(y[2]); }
  const oo = shuffle(o);
  return { kind: 'vocab', ex: 'xvoc', w: { en: x[0], pos: '', zh: x[1], ex: '' }, o: oo, a: oo.indexOf(x[2]) };
}
function exMcq(g, uid, q, extra) { return Object.assign({ kind: 'mcq', ex: g, id: uid + '-' + q.n, n: q.n, q: q.q, o: q.o, a: q.a }, q.x ? { x: q.x } : {}, q.g ? { g: q.g } : {}, q.img ? { img: q.img, wh: q.wh } : {}, extra || {}); }
function exBuild(u) {
  const g = u.ex, p = u.id.split('_'), D = EX.data;
  if (g === 'xvoc') {
    const all = p[1] === 'ab' ? D.voc.b.concat(D.voc.a) : D.voc[p[1]], list = all;
    let seen = store.get('seen_' + u.id, []); let fresh = list.filter(x => !seen.includes(x[0]));
    if (!fresh.length) { store.set('seen_' + u.id, []); seen = []; fresh = list; }
    let pick20 = shuffle(fresh).slice(0, 20);
    if (pick20.length < 20) pick20 = pick20.concat(shuffle(list.filter(x => !pick20.includes(x))).slice(0, 20 - pick20.length));
    return pick20.map(x => exVocQ(x, all));
  }
  if (g === 'xread') {
    const R = D['read' + p[1]];
    if (p[2] === 's') return R.s.map(q => exMcq(g, 'xr_' + p[1], q));
    return R.g.flatMap(gr => gr.qs.map(q => exMcq(g, 'xr_' + p[1], q, { p: { k: gr.k, img: gr.img, wh: gr.wh, z: gr.z } })));
  }
  if (g === 'xfinal') return D.final.find(s => s.id === +p[1]).secs.flatMap((s, si) => s.qs.map(q => {
    const id = `${u.id}-${si + 1}_${q.n}`, gr = s.gs && s.gs[q.gi];
    const base = q.k ? { kind: q.k, ex: g, n: q.n, q: q.q, h: q.h, ans: q.ans, alt: q.alt, w: s.w } : exMcq(g, u.id, q, gr ? { p: { k: gr.k, img: gr.img, wh: gr.wh } } : {});
    return Object.assign(base, { id, sec: si + 1, st: s.t });
  }));
  if (g === 'xlisten') return D.listen.find(s => s.id === p[1]).qs.map(q => exMcq(g, u.id, q, { au: p[1] + '_' + q.sec, sec: q.sec, t: q.t, s: q.s }));
  if (g === 'xgram') return shuffle(D.gram.flatMap(c => c.sets).find(s => s.id === p[1]).qs.map(q => exMcq(g, u.id, q)));
  return shuffle(D[EX_FILE[g]].find(s => s.id === p[1]).qs.map(q => exMcq(g, u.id, q)));
}
function exMarkSeen(q, uid) { if (q.ex === 'xvoc' && /^xv_/.test(uid)) { const k = 'seen_' + uid, s = store.get(k, []); if (!s.includes(q.w.en)) { s.push(q.w.en); store.set(k, s); } } }

/* ---------- 題目畫面 ---------- */
const exImg = (name, wh, cls, alt) => `<button class="eximg ${cls || ''}" data-zoom="${EX_BASE}img/${name}.webp" aria-label="放大圖片"><img src="${EX_BASE}img/${name}.webp?v=${EX_V}" width="${wh[0]}" height="${wh[1]}" alt="${alt || '題目圖片'}"></button>`;
const exU = h => h.replace(/⟦(.*?)⟧/g, '<u>$1</u>');
const exStem = s => exU(esc(s)).replace(/_{3,}/g, '<span class="blank"></span>');
function exHead(q) {
  let h = '';
  if (q.au) h += `<div class="exau"><button class="btn gold" id="auPlay">▶ 播放</button><div class="aubar"><i></i></div><span class="autime"></span><button class="btn sm" id="auSlow" aria-pressed="false">0.8 倍速</button></div>`;
  if (q.img) h += exImg(q.img, q.wh, q.wh[0] < 360 && !q.au ? 'sm' : '');
  if (q.q) h += `<div class="stem">${exStem(q.q)}</div>`;
  else if (!q.img && !q.au) h += `<div class="stem">文章中第 <b class="acc">${q.n}</b> 格應填入哪一個？</div>`;
  if (q.g) h += `<div class="exgl">📘 ${esc(q.g)}</div>`;
  return h;
}
const exLetters = q => q.o.every(o => !o);
function exOpts(q) { return exLetters(q) ? `<div class="opts letters">${q.o.map((o, k) => `<button data-k="${k}"><b>${L[k]}</b></button>`).join('')}</div>` : null; }
function exInfo(q) {
  let h = '';
  if (exLetters(q)) h += `正解 <b class="acc">(${L[q.a]})</b>　`;
  if (q.s) h += `<div class="script">${esc(q.s)}<div style="margin-top:4px"><button class="btn sm" id="auAgain" data-again>▶ 再聽一次</button></div></div>`;
  if (q.x) h += `<div class="exx">${esc(q.x)}</div>`;
  if (q.p && q.p.z) h += `<details class="exz"><summary>看文章中文翻譯</summary><div>${esc(q.p.z)}</div></details>`;
  return h;
}
function exSummary(q) {
  const ans = q.o[q.a] ? `<b class="ok">${esc(q.o[q.a])}</b>` : `<b class="ok">(${L[q.a]})</b>`;
  const src = exUnit(q.id.split('-')[0] + (q.ex === 'xread' ? (q.p ? '_g' : '_s') : ''));
  const where = `${GAMES[q.ex].name}${src ? '・' + src.title : ''}・${q.st ? q.st + ' ' : ''}第 ${q.n} 題`;
  const part = (q.o[q.a] || '').split(/\s*;\s*/), nb = (q.q.match(/_{3,}/g) || []).length; let bi = 0;
  const body = nb && (part.length === 1 || part.length === nb) && q.o[q.a] ? esc(q.q).replace(/_{3,}/g, () => part.length === 1 ? ans : `<b class="ok">${esc(part[bi++])}</b>`).replace(/\n/g, ' ') : `${q.q ? esc(q.q).replace(/\n/g, ' ') : q.s ? '（聽力）' + esc(q.s.split('\n').pop()) : '（看圖或文章作答）'}　→ ${ans}`;
  return `${exU(body)}<div class="zz">${esc(where)}${q.x ? '<br>' + esc(q.x) : ''}</div>`;
}
/* 音檔：一個大題一個檔，q.t 是這一題在檔案裡的起訖秒數 */
let exA = null, exSlow = false;
const exAuSrc = au => `${EX_BASE}audio/${au}.mp3?v=${EX_V}`;
const exMMSS = s => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
function exStop() { if (exA) { const a = exA; exA = null; a.ontimeupdate = a.onended = a.onerror = a.onplay = a.onpause = a.onloadedmetadata = null; a.pause(); } }
function exSeek(a, t) { if (a.readyState >= 1) a.currentTime = t; else a.addEventListener('loadedmetadata', () => { a.currentTime = t; }, { once: true }); }
/* 播放器：range 有值時只播那一段；onTime(秒) 讓整個大題的畫面標出正在播的題號 */
function exPlayer(el, au, range, auto, onTime) {
  exStop();
  const a = exA = new Audio(exAuSrc(au)), b = el.querySelector('#auPlay'), bar = el.querySelector('.aubar'), fill = bar.firstElementChild, slow = el.querySelector('#auSlow'), lab = el.querySelector('.autime');
  let fin = false;
  const from = () => range ? range[0] : 0, to = () => range ? range[1] : a.duration || 0;
  const paint = () => { slow.classList.toggle('on', exSlow); slow.setAttribute('aria-pressed', exSlow); a.playbackRate = a.defaultPlaybackRate = exSlow ? .8 : 1; };
  const time = () => { const d = to() - from(), t = Math.max(0, a.currentTime - from()); if (d > 0) fill.style.width = (fin ? 100 : Math.min(100, t / d * 100)) + '%'; if (lab && d > 0) lab.textContent = exMMSS(fin ? d : t) + ' / ' + exMMSS(d); };
  const end = () => { fin = true; a.pause(); b.textContent = '▶ 重播'; time(); if (onTime) onTime(-1); };
  a.onloadedmetadata = time;
  a.onplay = () => { b.textContent = '⏸ 暫停'; }; a.onpause = () => { if (!fin) b.textContent = '▶ 繼續'; }; a.onended = end;
  a.ontimeupdate = () => { if (range && a.currentTime >= range[1] && !fin) return end(); time(); if (onTime && !fin) onTime(a.currentTime); };
  a.onerror = () => { b.textContent = '⚠ 載入失敗，點此重試'; };
  const play = () => { if (fin) { fin = false; exSeek(a, from()); } a.play().catch(() => {}); };
  b.onclick = () => { if (a.error) a.load(); if (a.paused) play(); else a.pause(); };
  slow.onclick = () => { exSlow = !exSlow; paint(); };
  bar.onclick = e => { const r = bar.getBoundingClientRect(), d = to() - from(); if (!(d > 0)) return; fin = false; exSeek(a, from() + (e.clientX - r.left) / r.width * d); };
  if (range) exSeek(a, range[0]);
  paint(); if (auto) a.play().catch(() => { b.textContent = '▶ 播放'; });
}
function exAudio(el, q) { exPlayer(el, q.au, q.t, true); }
/* 答完後重聽某一題 */
function exReplay(q, btn) {
  const same = exA && exA._q === q.id && !exA.paused; exStop();
  document.querySelectorAll('[data-again]').forEach(x => { x.textContent = '▶ 再聽一次'; });
  if (same) return;
  const a = exA = new Audio(exAuSrc(q.au)), done = () => { a.pause(); if (btn) btn.textContent = '▶ 再聽一次'; };
  a._q = q.id; a.playbackRate = exSlow ? .8 : 1; exSeek(a, q.t[0]);
  a.ontimeupdate = () => { if (a.currentTime >= q.t[1]) done(); }; a.onended = done;
  if (btn) btn.textContent = '⏸ 停止';
  a.play().catch(done);
}

/* ---------- 聽力：一個大題一個畫面 ---------- */
const EX_SEC = [['第一大題', '辨識句意', '聽句子，選出符合描述的圖片。'], ['第二大題', '基本問答', '聽問句或敘述，選出最適合的回應。'], ['第三大題', '言談理解', '聽對話或短文，選出問題最適合的答案。']];
function exListenRun() { G.sec = 1; exListenSec(); }
function exListenSec() {
  const game = G, sec = G.sec, qs = G.qs.filter(q => q.sec === sec), pick = {}, S = EX_SEC[sec - 1];
  if (!qs.length) return soloResult();
  exStop(); document.body.classList.add('wide');
  app.innerHTML = `${soloHud()}
  <div class="lsteps">${EX_SEC.map((x, i) => `<span class="${i + 1 === sec ? 'on' : i + 1 < sec ? 'done' : ''}">${i + 1 < sec ? '✓ ' : ''}${x[1]}</span>`).join('')}</div>
  <div class="lbar"><div class="lbar-t"><b>${S[0]}・${S[1]}</b><small>第 ${qs[0].n}–${qs[qs.length - 1].n} 題　${S[2]}</small></div>
    <div class="exau"><button class="btn gold" id="auPlay">▶ 播放</button><div class="aubar" title="點一下可跳到該位置"><i></i></div><span class="autime">0:00</span><button class="btn sm" id="auSlow" aria-pressed="false">0.8 倍速</button></div></div>
  <div class="lqs sec${sec}">${qs.map(q => `<section class="lq" data-n="${q.n}"><div class="lq-h"><b>${q.n}.</b><span class="now">播放中</span><span class="mk"></span></div>
    ${q.img ? exImg(q.img, q.wh, q.wh[1] > q.wh[0] * 1.3 ? 'tall' : '', '第 ' + q.n + ' 題圖片') : ''}${q.q ? `<div class="stem">${exStem(q.q)}</div>` : ''}
    ${exOpts(q) || `<div class="opts">${q.o.map((o, k) => `<button data-k="${k}"><b>${L[k]}</b><span class="en">${esc(o)}</span></button>`).join('')}</div>`}<div class="lfb"></div></section>`).join('')}</div>
  <div class="lend"><p class="muted" id="lmsg" role="status"></p><button class="btn gold" id="lsub">對答案</button></div>`;
  scrollTo(0, 0);
  const card = n => app.querySelector(`.lq[data-n="${n}"]`), msg = $('#lmsg'), sub = $('#lsub');
  const left = () => qs.filter(q => pick[q.n] == null), say = () => { const l = left(); msg.textContent = l.length ? `已作答 ${qs.length - l.length} / ${qs.length} 題` : '全部作答完畢，可以對答案了。'; };
  say(); $('#quit').onclick = () => soloResult();
  exPlayer(app, qs[0].au, null, false, t => { let cur = null; if (t >= 0) qs.forEach(q => { if (t >= q.t[0] - 1) cur = q.n; }); app.querySelectorAll('.lq').forEach(c => c.classList.toggle('cur', +c.dataset.n === cur)); });
  let warned = false, done = false;
  qs.forEach(q => card(q.n).querySelectorAll('.opts button').forEach(b => { b.onclick = () => {
    if (done) return; pick[q.n] = +b.dataset.k; warned = false;
    card(q.n).querySelectorAll('.opts button').forEach(x => { x.classList.toggle('sel', x === b); x.setAttribute('aria-pressed', x === b); }); say();
  }; }));
  sub.onclick = () => {
    if (G !== game) return;
    if (done) { G.sec++; return G.sec > 3 ? soloResult() : exListenSec(); }
    const l = left();
    if (l.length && !warned) { warned = true; msg.innerHTML = `<b class="bad">第 ${l.map(q => q.n).join('、')} 題還沒作答。</b>要直接對答案，請再按一次。`; return; }
    done = true; exStop(); let ok = 0;
    qs.forEach(q => {
      const c = card(q.n), k = pick[q.n], right = k === q.a;
      G.done++;
      if (right) { ok++; G.right++; G.streak++; G.best = Math.max(G.best, G.streak); G.score += 100; } else { G.streak = 0; G.wrong.push(q); Book.add(q, G.uid); }
      c.classList.remove('cur'); c.classList.add(right ? 'right' : 'wrong');
      c.querySelector('.mk').innerHTML = right ? '<b class="ok">✔ 答對</b>' : `<b class="bad">✘ ${k == null ? '未作答' : '答錯'}</b>　正解 <b class="acc">(${L[q.a]})</b>`;
      c.querySelectorAll('.opts button').forEach((b, i) => { b.disabled = true; b.classList.remove('sel'); if (i === q.a) b.classList.add('right'); else if (i === k) b.classList.add('wrong'); });
      c.querySelector('.lfb').innerHTML = `<div class="script">${esc(q.s)}<div style="margin-top:4px"><button class="btn sm" data-again>▶ 再聽一次</button></div></div>${q.x ? `<div class="exx">${esc(q.x)}</div>` : ''}`;
      const ag = c.querySelector('[data-again]'); ag.onclick = () => exReplay(q, ag);
    });
    beep(ok === qs.length || ok / qs.length >= .6);
    app.querySelector('.hud').outerHTML = soloHud(); $('#quit').onclick = () => soloResult();
    app.querySelector('.lbar').innerHTML = `<div class="lbar-t"><b>${S[0]}・${S[1]}　答對 <span class="acc">${ok} / ${qs.length}</span></b><small>每題下方有錄音稿，可以再聽一次。${ok < qs.length ? '答錯的題目已加入錯題本。' : ''}</small></div>`;
    msg.textContent = ''; sub.textContent = sec < 3 ? `下一大題：${EX_SEC[sec][1]} →` : '看結果 →';
    scrollTo(0, 0);
  };
}
/* ---------- 填空與改寫（段考總複習）：kind 'fill' 填空、'sent' 寫整句 ---------- */
const isTyped = q => q.kind === 'fill' || q.kind === 'sent';
const PF_ATTR = 'type="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" lang="en"';
const pfNorm = s => s.toLowerCase().replace(/[’‘`´]/g, "'").replace(/\bcan't\b/g, 'can not').replace(/\bcannot\b/g, 'can not').replace(/\bwon't\b/g, 'will not').replace(/n't\b/g, ' not').replace(/\bi'm\b/g, 'i am').replace(/'re\b/g, ' are').replace(/'ve\b/g, ' have')
  .replace(/o'clock/g, 'oclock').replace(/\b([ap])\.\s?m\b\.?/g, '$1m').replace(/(\d)([ap]m)\b/g, '$1 $2').replace(/(\d),(\d)/g, '$1$2').replace(/[^a-z0-9' ×]+/g, ' ').replace(/\s+/g, ' ').trim();
function pfBody(q) {
  if (q.kind === 'sent') return `<div class="stem">${exStem(q.q)}</div><div class="pfh">✎ ${esc(q.h)}</div><textarea class="field pfs" rows="2" autocomplete="off" autocapitalize="sentences" autocorrect="off" spellcheck="false" lang="en" aria-label="寫出完整句子"></textarea>`;
  let i = 0;
  const parts = esc(q.q).split('____').map((t, k, a) => k === a.length - 1 ? t : t + (q.h ? `<span class="pfw">${esc(q.h[0])}<input class="pfi" ${PF_ATTR} aria-label="${esc(q.h[0])} 開頭、${esc(q.h[1])} 結尾的單字">${esc(q.h[1])}</span>` : `<input class="pfi" ${PF_ATTR} aria-label="第 ${++i} 格">`));
  return `<div class="stem pf">${parts.join('')}</div>`;
}
const pfVals = el => [...el.querySelectorAll('.pfi, .pfs')].map(x => x.value.trim());
function pfBind(el, last) {   // Enter 跳下一格
  const f = [...el.querySelectorAll('.pfi, .pfs')];
  f.forEach((x, i) => { x.onkeydown = e => { if (e.key !== 'Enter' || e.isComposing) return; e.preventDefault(); if (f[i + 1]) f[i + 1].focus(); else if (last) last(); else x.blur(); }; });
}
function pfGrade(q, v) {
  if (q.kind === 'sent') { const ok = q.alt.some(a => pfNorm(a) === pfNorm(v[0] || '')); return { ok, each: [ok] }; }
  const each = q.ans.map((alts, i) => {
    const x = pfNorm((v[i] || '').replace(/^[xX╳✕]$/, '×')); if (!x) return false;
    return alts.some(a => pfNorm(a) === x || (q.h && pfNorm(a.slice(q.h[0].length, a.length - q.h[1].length)) === x));   // 只填缺少的字母也算對
  });
  return { ok: each.every(Boolean), each };
}
function pfMark(el, q, r) { el.querySelectorAll('.pfi, .pfs').forEach((x, i) => { x.disabled = true; x.classList.add(r.each[i] ? 'right' : 'wrong'); }); }
function pfFull(q) { let i = 0; return esc(q.q).replace(/____/g, () => `<b class="ok">${esc(q.ans[i++].join(' / '))}</b>`).replace(/\n/g, '<br>'); }
const pfAnswer = q => `<div class="pfa">${q.kind === 'sent' ? `<b class="ok">${esc(q.ans)}</b>` : pfFull(q)}</div>`;
function pfSummary(q) {
  const u = exUnit(q.id.split('-')[0]);
  return `${q.kind === 'sent' ? `${exStem(q.q)}（${esc(q.h)}）<br>→ <b class="ok">${esc(q.ans)}</b>` : pfFull(q)}<div class="zz">段考總複習${u ? '・' + esc(u.title) : ''}・${esc(q.st)} 第 ${q.n} 題</div>`;
}

/* ---------- 段考總複習：一個大題一個畫面 ---------- */
function exPaperRun() { G.sec = 1; exPaperSec(); }
function exPaperSec() {
  const game = G, D = EX.data.final.find(s => s.id === +G.uid.split('_')[1]).secs, sec = G.sec, S = D[sec - 1], qs = G.qs.filter(q => q.sec === sec), pick = {};
  if (!qs.length) return soloResult();
  exStop(); document.body.classList.toggle('wide', true);
  const N = '一二三四五六七八', title = `${N[sec - 1]}、${S.t}`;
  const cardH = q => `<section class="lq" data-n="${q.n}"><div class="lq-h"><b>${q.n}.</b><span class="mk"></span></div>
    ${isTyped(q) ? pfBody(q) : `${q.q ? `<div class="stem">${exStem(q.q)}</div>` : ''}${q.g ? `<div class="exgl">📘 ${esc(q.g)}</div>` : ''}<div class="opts">${q.o.map((o, k) => `<button data-k="${k}"><b>${L[k]}</b><span class="en">${esc(o)}</span></button>`).join('')}</div>`}<div class="lfb"></div></section>`;
  const tip = S.s === '字彙' ? '可以只填缺少的字母，也可以填整個單字。' : /關係代名詞/.test(S.t) ? '關係代名詞可以省略時，也可以填 ×。' : S.s === '克漏字' || S.s === '閱讀' ? '點文章可以放大。' : '';
  app.innerHTML = `${soloHud()}
  <div class="lsteps scroll">${D.map((x, i) => `<span class="${i + 1 === sec ? 'on' : i + 1 < sec ? 'done' : ''}">${i + 1 < sec ? '✓ ' : ''}${esc(x.s)}</span>`).join('')}</div>
  <div class="lbar plain"><div class="lbar-t"><b>${esc(title)}</b><small>共 ${qs.length} 題　${tip}</small></div>${S.w ? `<div class="pfbank">${S.w.split(' ').map(w => `<span class="chip">${esc(w)}</span>`).join('')}</div>` : ''}</div>
  ${S.gs ? S.gs.map((g, gi) => `<div class="pgrp"><div class="exp">${exImg(g.img, g.wh, 'pass', S.s + '文章 ' + g.k)}</div><div class="lqs">${qs.filter((q, i) => S.qs[i].gi === gi).map(cardH).join('')}</div></div>`).join('') : `<div class="lqs sec2">${qs.map(cardH).join('')}</div>`}
  <div class="lend"><p class="muted" id="lmsg" role="status"></p><button class="btn gold" id="lsub">對答案</button></div>`;
  scrollTo(0, 0);
  const st = app.querySelector('.lsteps .on'); st.parentNode.scrollLeft = st.offsetLeft - 40;
  const card = n => app.querySelector(`.lq[data-n="${n}"]`), msg = $('#lmsg'), sub = $('#lsub');
  const has = q => isTyped(q) ? pfVals(card(q.n)).every(Boolean) : pick[q.n] != null, left = () => qs.filter(q => !has(q));
  const say = () => { const l = left(); msg.textContent = l.length ? `已作答 ${qs.length - l.length} / ${qs.length} 題` : '全部作答完畢，可以對答案了。'; };
  let warned = false, done = false;
  say(); $('#quit').onclick = () => soloResult(); pfBind(app);
  app.querySelectorAll('.pfi, .pfs').forEach(x => { x.oninput = () => { warned = false; say(); }; });
  qs.forEach(q => card(q.n).querySelectorAll('.opts button').forEach(b => { b.onclick = () => {
    if (done) return; pick[q.n] = +b.dataset.k; warned = false;
    card(q.n).querySelectorAll('.opts button').forEach(x => { x.classList.toggle('sel', x === b); x.setAttribute('aria-pressed', x === b); }); say();
  }; }));
  sub.onclick = () => {
    if (G !== game) return;
    if (done) { G.sec++; return G.sec > D.length ? soloResult() : exPaperSec(); }
    const l = left();
    if (l.length && !warned) { warned = true; msg.innerHTML = `<b class="bad">第 ${l.map(q => q.n).join('、')} 題還沒作答完。</b>要直接對答案，請再按一次。`; return; }
    done = true; let ok = 0;
    const head = () => { app.querySelector('.hud').outerHTML = soloHud(); $('#quit').onclick = () => soloResult(); app.querySelector('.lbar-t').innerHTML = `<b>${esc(title)}　答對 <span class="acc">${ok} / ${qs.length}</span></b><small>${ok < qs.length ? '答錯的題目已加入錯題本。' : '全部答對！'}</small>`; };
    qs.forEach(q => {
      const c = card(q.n), k = pick[q.n], r = isTyped(q) ? pfGrade(q, pfVals(c)) : { ok: k === q.a }, blank = isTyped(q) ? !pfVals(c).some(Boolean) : k == null;
      G.done++;
      if (r.ok) { ok++; G.right++; G.streak++; G.best = Math.max(G.best, G.streak); G.score += 100; } else { G.streak = 0; G.wrong.push(q); Book.add(q, G.uid); }
      const paint = good => { c.classList.toggle('right', good); c.classList.toggle('wrong', !good); c.querySelector('.mk').innerHTML = good ? '<b class="ok">✔ 答對</b>' : `<b class="bad">✘ ${blank ? '未作答' : '答錯'}</b>${isTyped(q) ? '' : `　正解 <b class="acc">(${L[q.a]})</b>`}`; };
      paint(r.ok);
      if (!isTyped(q)) { c.querySelectorAll('.opts button').forEach((b, i) => { b.disabled = true; b.classList.remove('sel'); if (i === q.a) b.classList.add('right'); else if (i === k) b.classList.add('wrong'); }); return; }
      pfMark(c, q, r);
      if (r.ok && q.kind === 'fill') return;
      c.querySelector('.lfb').innerHTML = `<div class="script">${pfAnswer(q)}</div>${q.kind === 'sent' && !r.ok && !blank ? '<button class="btn sm" data-self>我寫的意思和文法也對，改成答對</button>' : ''}`;
      const self = c.querySelector('[data-self]');
      if (self) self.onclick = () => { if (G !== game || G.ended) return; ok++; G.right++; G.score += 100; G.wrong = G.wrong.filter(x => x !== q); Book.remove(qid(q)); self.remove(); paint(true); c.querySelector('.pfs').classList.replace('wrong', 'right'); head(); updateBookBadge(); };
    });
    beep(ok / qs.length >= .6); head();
    msg.textContent = ''; sub.textContent = sec < D.length ? `下一大題：${D[sec].s} →` : '看結果 →';
    scrollTo(0, 0);
  };
}
/* 圖片放大 */
document.addEventListener('click', e => {
  const z = e.target.closest('[data-zoom]');
  if (z) { const d = document.createElement('div'); d.className = 'zoom'; d.innerHTML = `<button class="btn" aria-label="關閉">✕ 關閉</button><img src="${z.dataset.zoom}" alt="放大的題目圖片">`; d.onclick = ev => { if (ev.target.tagName !== 'IMG') d.remove(); }; document.body.appendChild(d); }
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') { const z = $('.zoom'); if (z) z.remove(); } });

/* ---------- 分類頁 ---------- */
const exBest = (uid, g) => { const b = store.get(bestKey(uid, g), null); return b ? `<span class="best">${starStr(b.stars)}</span>` : ''; };
function exTile(uid, t, sub, n) {
  const g = exGameOf(uid), direct = g === 'xread' || g === 'xlisten' || g === 'xfinal';
  return `<a class="extile" href="#/${direct ? 'solo' : 'play'}/${uid}/${g}"><b>${esc(t)}</b>${sub ? `<small>${esc(sub)}</small>` : ''}<span class="exmeta"><span>${n}</span>${exBest(uid, g)}</span></a>`;
}
const exSec = (h, small, body) => `<div class="sec"><h2>${h}</h2><small>${small || ''}</small></div>${body}`;
const exCrumb = (a, t) => `<div class="crumb"><a href="${a}">← ${t}</a></div>`;
const exCard = (href, lv, ic, t, en, d, m) => `<a class="mission ${lv}" href="${href}"><div class="lv"><span class="ic">${ic}</span>${en}</div><h3>${t}</h3><p>${d}</p><div class="meta">${m.map(x => `<span class="chip">${x}</span>`).join('')}</div></a>`;
function exHomeSection() {
  return `<div class="missions four">
    ${exCard('#/exam/voc', 'l1', '🔤', '單字', 'Vocabulary', '英翻中、主題式、一字多義、片語', ['2,056 字', '650 題'])}
    ${exCard('#/exam/gram', 'l2', '✏️', '文法', 'Grammar', '時態、代名詞、關係代名詞等 11 類，附解析', ['1,045 題'])}
    ${exCard('#/exam/read', 'l3', '📖', '閱讀', 'Reading', '依冊別 B1–B2 到 B1–B6，附詳解與中文翻譯', ['12 回', '480 題'])}
    ${exCard('#/exam/listen', 'l4', '🎧', '聽力', 'Listening', '一回三個大題，一個大題一個音檔，答完看錄音稿', ['14 回', '286 題'])}</div>`;
}
function exView(cat, sub) {
  if (!cat) { location.hash = '#/'; return; }
  exLoad(null, () => {
    const I = EX.idx; let h = '';
    if (cat === 'voc' && !sub) h = exCrumb('#/', '回首頁') + exSec('會考複習・單字', '選一種練習方式', `<div class="missions four">
      ${exCard('#/exam/voc/en', 'l1', '🔤', '英翻中', 'Word list', '基本 1200 字＋進階 800 字，隨機出題', ['⏱ 10 秒/題', '2,056 字'])}
      ${exCard('#/exam/voc/theme', 'l2', '🗂️', '主題式', 'By topic', '人物、健康、飲食、學校、交通等主題', ['⏱ 25 秒/題', '20 回'])}
      ${exCard('#/exam/voc/poly', 'l3', '🔀', '一字多義', 'Multiple meanings', '同一個字在不同句子裡的意思', ['⏱ 25 秒/題', '4 回'])}
      ${exCard('#/exam/voc/phrase', 'l4', '🔗', '片語', 'Phrases', '常見片語與片語動詞', ['⏱ 25 秒/題', '2 回'])}</div>`);
    else if (cat === 'voc') {
      h = exCrumb('#/exam/voc', '會考單字');
      if (sub === 'en') h += exSec('英翻中', '每次隨機 20 字，先出還沒練過的', `<div class="extiles wide">${Object.keys(EX_LEVEL).map(lv => exTile('xv_' + lv, EX_LEVEL[lv], '', `已練 ${store.get('seen_xv_' + lv, []).length} / ${exVocN(lv)} 字`)).join('')}</div>`);
      else if (sub === 'theme') h += exSec('主題式單字', '20 回，每回 25 題', `<div class="extiles wide">${I.theme.map((s, i) => exTile('xt_' + s.id, s.t, '第 ' + (i + 1) + ' 回', '25 題')).join('')}</div>`);
      else if (sub === 'poly') h += exSec('一字多義', '每回 25 題', `<div class="extiles">${[1, 2, 3, 4].map(i => exTile('xp_p' + i, '第 ' + i + ' 回', '', '25 題')).join('')}</div>`);
      else h += exSec('片語', '每回 25 題', `<div class="extiles">${[1, 2].map(i => exTile('xf_f' + i, '第 ' + i + ' 回', '', '25 題')).join('')}</div>`);
    } else if (cat === 'gram' && !sub) h = exCrumb('#/', '回首頁') + exSec('會考複習・文法', '選一個文法主題', `<div class="extiles wide">${I.gram.map(c => `<a class="extile" href="#/exam/gram/${c.id}"><b>${esc(c.t)}</b><small>${esc(c.sets.map(s => s.t === '會考實戰卷' ? s.t : s.t).join('、'))}</small><span class="exmeta"><span>${c.sets.reduce((a, s) => a + s.n, 0)} 題</span></span></a>`).join('')}</div>`);
    else if (cat === 'gram') {
      const c = I.gram.find(x => x.id === sub); if (!c) { location.hash = '#/exam/gram'; return; }
      h = exCrumb('#/exam/gram', '會考文法') + exSec(c.t, '⏱ 30 秒/題', `<div class="extiles wide">${c.sets.map(s => exTile('xg_' + s.id, s.t, s.t === '會考實戰卷' ? '附解析' : (s.src + (s.sub ? '・' + s.sub : '')), s.n + ' 題')).join('')}</div>`);
    } else if (cat === 'read') {
      const lvs = [...new Set(I.read.map(r => r.lv))];
      h = exCrumb('#/', '回首頁') + lvs.map(lv => exSec('閱讀 ' + lv.replace('-', '–'), `第 ${lv[1]} 冊到第 ${lv.slice(-1)} 冊範圍`, `<div class="extiles wide">${I.read.filter(r => r.lv === lv).map(r => exTile(`xr_${r.id}_s`, `第 ${r.id} 回・單題`, '單句與短對話', r.s + ' 題') + exTile(`xr_${r.id}_g`, `第 ${r.id} 回・題組`, r.g + ' 篇文章', r.gq + ' 題')).join('')}</div>`)).join('');
    } else if (cat === 'final') {
      h = exCrumb('#/', '回首頁') + [...new Set(I.final.map(r => r.t))].map(t => { const m = t.match(/^Review (\d)/), rs = I.final.filter(r => r.t === t); return exSec(t, m ? `涵蓋 Lesson ${m[1] * 2 - 1}–${m[1] * 2}` : '', `<div class="extiles two">${rs.map(r => exTile('xz_' + r.id, '第 ' + r.id + ' 回', r.s.join('、'), r.n + ' 題')).join('')}</div>`); }).join('');
    } else if (cat === 'listen') {
      const f = k => I.listen.filter(s => s.id[0] === k).map(s => exTile('xl_' + s.id, '第 ' + s.id.slice(1) + ' 回', '三個大題', s.n + ' 題')).join('');
      h = exCrumb('#/', '回首頁') + exSec('會考實戰卷・聽力', '辨識句意、基本問答、言談理解', `<div class="extiles">${f('k')}</div>`) + exSec('仿會考聽力試卷', '附中文解析', `<div class="extiles">${f('h')}</div>`);
    } else { location.hash = '#/'; return; }
    app.innerHTML = h;
  });
}
