/* 305 英語段考複習 — 句子產生器：輸入文法關鍵字，從例句庫隨機產生 10 句（5 基礎＋3 國三＋2 新聞） */
'use strict';
const GEN_GROUPS = [
  ['時態', ['simple-present', 'present-cont', 'simple-past', 'past-cont', 'future', 'pp', 'used-to']],
  ['助動詞與句型', ['modal', 'imperative', 'there-be', 'freq', 'exclaim', 'tag']],
  ['比較、不定詞與動名詞', ['comparative', 'superlative', 'as-as', 'too-enough-so', 'to-v', 'gerund']],
  ['動詞用法與被動', ['linking', 'perception-causative', 'ditransitive', 'spend-take-cost', 'passive', 'participle-adj']],
  ['連接詞（逐一）', ['until', 'because-so', 'although', 'when-while', 'before-after', 'as-soon-as', 'if-cond', 'paired']],
  ['連接詞與名詞子句（總覽）', ['coord', 'subord', 'if-time', 'that-clause', 'indirect-q', 'whether-if', 'wh-to-v']],
  ['關係子句與後位修飾', ['rel-subj', 'rel-obj', 'whose', 'pp-modifier']]
];
const genTopic = id => (typeof SENT !== 'undefined' ? SENT : []).find(t => t.id === id);
const genNorm = s => String(s || '').toLowerCase().replace(/[\s　.,，。、／/()（）'’"「」+\-~～…]/g, '');
function genMatch(input) {
  const q = genNorm(input);
  if (!q) return [];
  const scored = (typeof SENT !== 'undefined' ? SENT : []).map(t => {
    let best = 0;
    [t.name, t.id, ...(t.aliases || [])].forEach(a => {
      const n = genNorm(a);
      if (!n) return;
      if (n === q) best = Math.max(best, 100);
      else if (n.includes(q) && q.length >= 2) best = Math.max(best, 60 + Math.min(20, q.length * 2));
      else if (q.includes(n) && n.length >= 2) best = Math.max(best, 50 + Math.min(20, n.length * 2));
    });
    return { t, s: best };
  }).filter(x => x.s > 0).sort((a, b) => b.s - a.s);
  return scored;
}
const genColor = s => esc(s).replace(/\{([123]):([^{}]*)\}/g, '<span class="k$1">$2</span>').replace(/\n/g, '<br>');
const genPlain = s => String(s).replace(/\{\d:([^{}]*)\}/g, '$1');

function genView(id) {
  stopTimer();
  const T = typeof SENT !== 'undefined' ? SENT : [];
  const chips = GEN_GROUPS.map(([g, ids]) => {
    const list = ids.map(genTopic).filter(Boolean);
    return list.length ? `<div class="gen-grp"><div class="gen-gl">${g}</div><div class="gen-chips">${list.map(t => `<a class="gchip ${t.id === id ? 'on' : ''}" href="#/gen/${t.id}">${esc(t.name)}</a>`).join('')}</div></div>` : '';
  }).join('');
  app.innerHTML = `<div class="crumb"><a href="#/">← 回首頁</a></div>
  <div class="card frame">
    <h2 style="margin:0;font-size:24px">🧪 句子產生器</h2>
    <p class="muted" style="margin:4px 0 12px">輸入文法關鍵字，產生 10 個例句：1–5 用國一、國二單字，6–8 用國三單字，9–10 是新聞裡的真實句子。重點字用顏色標出，並附中文翻譯。</p>
    <form id="gf" class="gen-form" autocomplete="off">
      <input class="field" id="gq" placeholder="例如：完成式、被動、which、比較級、too to" value="">
      <button class="btn gold" type="submit">產生例句</button>
    </form>
    <div id="gmsg"></div>
  </div>
  <div id="gres"></div>
  <details class="card gen-all" ${id ? '' : 'open'}><summary>所有文法主題（${T.length}）</summary>${chips}</details>`;
  $('#gf').onsubmit = e => {
    e.preventDefault();
    const v = $('#gq').value.trim();
    if (!v) { $('#gmsg').innerHTML = '<p class="bad" style="margin:8px 0 0">先輸入一個文法關鍵字。</p>'; return; }
    const m = genMatch(v);
    if (!m.length) { $('#gmsg').innerHTML = `<p class="bad" style="margin:8px 0 0">找不到「${esc(v)}」，試試別的說法，或從下面的主題直接點選。</p>`; $('.gen-all').open = true; return; }
    if (m[0].t.id === id) genRender(m[0].t); else location.hash = '#/gen/' + m[0].t.id;
    const others = m.slice(1, 4).filter(x => x.s >= m[0].s - 10);
    if (others.length) setTimeout(() => { const g = $('#gmsg'); if (g) g.innerHTML = `<p class="muted" style="margin:8px 0 0">也可能是：${others.map(x => `<a class="gchip" href="#/gen/${x.t.id}">${esc(x.t.name)}</a>`).join(' ')}</p>`; }, 30);
  };
  $('#gq').oninput = () => { $('#gmsg').innerHTML = ''; };
  const t = id && genTopic(id);
  if (t) { $('#gq').value = t.name; genRender(t); }
  else if (id) $('#gmsg').innerHTML = '<p class="bad">找不到這個主題。</p>';
}
function genRender(t) {
  const pick = (a, n) => shuffle(a || []).slice(0, n);
  const sets = [['基礎句', '國一、國二單字', pick(t.basic, 5)], ['進階句', '國三單字', pick(t.b5, 3)], ['新聞實例', '國際新聞的真實句子', pick(t.news, 2)]];
  let no = 0;
  const legend = (t.legend || []).map(l => `<span class="glg k${l.c}">${esc(l.label)}</span>`).join('');
  $('#gres').innerHTML = `<div class="card">
    <div class="gen-head"><h3 style="margin:0;font-size:20px">${esc(t.name)}</h3><button class="btn sm" id="again">🔄 換一組例句</button></div>
    <div class="gen-legend">${legend}</div>
    ${sets.map(([h, sub, list]) => list.length ? `<div class="gen-sec"><div class="gen-sh">${h}<small>${sub}</small></div>
      <ol class="gen-list" start="${no + 1}">${list.map(x => { no++; return `<li>
        <div class="gen-en">${genColor(x.en)} <button class="say" data-say="${esc(genPlain(x.en))}" aria-label="朗讀">🔊</button></div>
        <div class="gen-zh">${genColor(x.zh)}</div>
        ${x.url ? `<div class="gen-src">📰 ${esc(x.outlet)}${x.date ? '・' + esc(x.date) : ''}　<a href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.title || '原文')} ↗</a></div>` : ''}
      </li>`; }).join('')}</ol></div>` : '').join('')}
  </div>`;
  $('#again').onclick = () => genRender(t);
  track({ t: 'play', u: 'ALL', g: 'gen', m: 'solo', k: t.id, n: 0, r: 0 });
}
