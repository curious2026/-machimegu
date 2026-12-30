// ============================================================
//  街巡 HP の見た目の部品（★v74・2026-12-26 ともき「可愛くてセンスあって、もっとページを次々開きたくなるHPに」）
//   ・どのページも「駅名標」から始まる。左右を押すと、となり（終点・となりの街・となりの県・次のランキング）へ進める
//   ・目玉は「街なみ」：駅を路線の順に並べ、街力の高さのビルを建てる。押すとその駅へ
//   ・計算の説明とデータ元は、一覧の下（v73 の決まり）
//  server.js から init(使う道具) を呼んで使う。line_info.json＝路線の色と、駅の並び順（アプリと同じ）
// ============================================================
const fs = require('fs');
const path = require('path');

let LINE_INFO = {};
try { LINE_INFO = JSON.parse(fs.readFileSync(path.join(__dirname, 'line_info.json'), 'utf8')); console.log(`[v74] 路線の色と並び: ${Object.keys(LINE_INFO).length}路線`); }
catch (e) { console.warn('[v74] line_info.json を使えない（色は灰、並びは街力順）:', e.message); }

const GREY = '#6E8CA5';
const lineColor = (l) => (LINE_INFO[l] || {}).c || GREY;
const _rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const _lum = (h) => { const [r, g, b] = _rgb(h).map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const mix = (h, w, t) => '#' + _rgb(h).map((v, i) => Math.round(v + (_rgb(w)[i] - v) * t).toString(16).padStart(2, '0')).join('');
const inkOn = (h) => (_lum(h) > 0.38 ? '#1F2A44' : '#FFFFFF');
// 路線の色から、そのページの色を作る（薄い下地・蛍光ペン・文字に使える濃さ）
const _hs = (h) => { const [r, g, b] = _rgb(h).map((v) => v / 255), x = Math.max(r, g, b), d = x - Math.min(r, g, b); const u = !d ? 0 : x === r ? ((g - b) / d + 6) % 6 : x === g ? (b - r) / d + 2 : (r - g) / d + 4; return { h: u * 60, s: x ? d / x : 0, v: x }; };
function themeVars(c) {
  const q = _hs(c);
  // 灰色や黒の路線：帯は路線の色のまま、文字と蛍光ペンだけ青にする（灰色の文字は「押せない」ように見える）
  if (q.s < 0.2 || q.v < 0.2) return `--c:${c};--ct:${inkOn(c)};--cd:#26698F;--cm:#3F8DB8;--c1:#EDF5FA;--c3:#C6E0F0`;
  const to = q.h > 38 && q.h < 74 ? '#A34E00' : '#1F2A44';   // 黄色は、にごったオリーブ色にせず、こげた琥珀色へ
  let d = c; for (let i = 0; i < 14 && _lum(d) > 0.17; i++) d = mix(d, to, 0.14);
  let m = c; for (let i = 0; i < 14 && _lum(m) > 0.40; i++) m = mix(m, to, 0.08);   // 丸い矢印の色。白い矢印が見える明るさまで
  return `--c:${c};--ct:${inkOn(c)};--cd:${d};--cm:${m};--c1:${mix(c, '#FFFFFF', 0.86)};--c3:${mix(c, '#FFFFFF', 0.62)}`;
}
const hashOf = (s) => { let h = 7; for (const ch of String(s)) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return h; };

const OPS = ['東京メトロ', '都営', 'Osaka Metro', '名古屋市営', '札幌市営', '仙台市営', '横浜市営', '京都市営', '神戸市営', '福岡市地下鉄', '札幌市電', '函館市電', '熊本市電', '鹿児島市電', '東急', '京急', '京王', '小田急', '西武', '東武', '京成', '相鉄', '近鉄', '阪急', '阪神', '京阪', '南海', '名鉄', '西鉄', '伊予鉄', '広電', 'とさでん', '静鉄', 'ことでん', '富山地鉄', '長崎電軌', '神鉄', '嵐電', '岡電', '阪堺', '土佐くろしお', '平成筑豊', '叡山電鉄', '山陽電鉄', '伊豆箱根', '近江鉄道', '四日市あすなろう', '関東鉄道', '豊橋鉄道', '大井川鐵道', '長野電鉄', '一畑電車', '熊本電鉄', '北鉄', '和歌山電鐵', '小湊鐵道', '三陸鉄道', '信楽高原鐵道', '鹿島臨海鉄道', '松浦鉄道', '東武'];
function splitLine(l) {
  const op = OPS.find((o) => l.startsWith(o) && l.length - o.length >= 3);
  return op ? [op, l.slice(op.length)] : ['', l];
}

let T = null;   // server.js の道具
const RK = ['S', 'A', 'B', 'C', 'D'];

// 日本語の改行位置：ひらがな・句読点のあとに漢字・カタカナ・英数が来る所でだけ折り返す
//   「」や（）を含むかたまりと長いかたまりは、1つの箱（ib）にする。入らないときは箱ごと次の行へ。
//   箱が行より長いときだけ、中でふつうに折り返す。「 が行の終わりに残ったり、「、」が行の頭に来たりしない（v85）
const _BR = /(?<=[ぁ-ん、。」』）！？])(?=[々一-龠ァ-ヶA-Za-z0-9「『（])/;
const phrSegs = (t) => {
  const out = [];
  for (const q of String(t || '').split(/((?:「[^「」]{1,12}」|『[^『』]{1,12}』|（[^（）]{1,10}）)[、。」』）！？]*)/)) {
    if (!q) continue;
    if (/^[「『（]/.test(q) && /[」』）][、。」』）！？]*$/.test(q) && q.length <= 17) { out.push(q); continue; }
    const g = q.split(_BR);
    // 「」のすぐ後ろのひらがな（「…」の町）は、短ければ「」とくっつける
    if (out.length && /^[ぁ-ん、。・ー]/.test(g[0]) && (out[out.length - 1] + g[0]).length <= 12) out[out.length - 1] += g.shift();
    else if (out.length && /^[、。・ー」』）]/.test(g[0])) out[out.length - 1] += g.shift();
    out.push(...g);
  }
  const L = out.filter(Boolean);
  // 「町」「地」のような最後の1〜2文字だけが、次の行に残らないように
  while (L.length > 1 && L[L.length - 1].length <= 2 && !/[」』）]/.test(L[L.length - 1])) {
    const z = L.pop(), y = L[L.length - 1], m = y.match(/^(.*[」』）])([ぁ-ん]{1,3})$/);
    if ((y + z).length <= 12) L[L.length - 1] += z;
    else if (m) { L[L.length - 1] = m[1]; L.push(m[2] + z); break; }
    else { L.push(z); break; }
  }
  return L;
};
// 9文字以上のかたまりは、助詞のあとでも折れるようにする（v98・ともき指摘：「改札が／日本橋髙島屋とつながり、」）
//   「昼間にぎわう」「東がわ」「仕事はじめ」のように、助詞に見えて言葉の途中のものは切らない
const _BR2 = /(?<=[、。])(?=[ぁ-ん])|(?<=いちばん|でいちばん)(?=[ぁ-ん])|(?<=[々一-龠髙﨑ァ-ヶー]{2}(?:に(?!ぎ)|が(?![わらま])|は(?!じ|ず)|も(?!ど|と)|と(?!お|き)|を|へ|で(?!こ)))(?=[ぁ-ん]{2})/;
const segs2 = (t) => phrSegs(t).flatMap((g) => (g.length > 8 && !/[「」『』（）]/.test(g) ? g.split(_BR2) : [g]));
const phr = (t) => segs2(t).map((g) => (g.length > 8 || /[「」『』（）]|[・、。！？]./.test(g) ? `<span class="ib">${T.esc(g)}</span>` : T.esc(g))).join('<wbr>');
// 一覧のひとこと
const rowHook = (t) => `<span class="phr">${phr(t)}</span>`;
// 2つに分かれる見出し（「有楽町線」「街力ランキング」）。入るなら1行、入らなければ切れ目で2行
const h2two = (a, b) => `<h2 class="h2t"><span>${T.esc(a)}</span><span>${T.esc(b)}</span></h2>`;
// ── 駅名標（全ページの頭）──────────────────────────
//   o = { over, name, under, colors[], left, right }  left/right = { href, t, s }
function sign(o) {
  const n = [...o.name].reduce((a, ch) => a + (/[ -~ｱ-ﾝ]/.test(ch) ? 0.6 : 1), 0);
  const cs = (o.colors && o.colors.length ? o.colors : ['var(--c)']).slice(0, 8);
  const side = (x, r) => x ? `<a class="${r ? 'r' : 'l'}" href="${x.href}"><i aria-hidden="true"></i><span>${x.s ? `<small>${T.esc(x.s)}</small>` : ''}${T.esc(x.t)}</span></a>` : '<span></span>';
  return `<div class="sg"><h1 class="sgh">${o.over ? `<span class="sgo">${T.esc(o.over)}</span>` : ''}<span class="sgn" style="--n:${Math.max(3, n).toFixed(1)}">${T.esc(o.name)}</span><span class="sgu">${T.esc(o.under)}</span></h1>
<div class="sgb" aria-hidden="true">${cs.map((c) => `<i style="background:${c}"></i>`).join('')}</div>${o.left || o.right ? `<div class="sgl">${side(o.left)}${side(o.right, 1)}</div>` : ''}</div>`;
}

// ── めぐぴょん付きの紹介文 ─────────────────────────
const POSES = ['camera', 'jump', 'map', 'phone', 'surprise', 'think', 'walk', 'wave', 'hello', 'star', 'dreamy'];
const poseOf = (key) => POSES[hashOf(key) % POSES.length];
function megu(key, cls) { const p = poseOf(key); return `<span class="mg ${cls || ''}" aria-hidden="true"><img src="/assets/mp_${p}.webp" alt="" decoding="async"></span>`; }
// 文の中の駅名を、その駅のページへの入口にする（最初の1回だけ。「東京ドーム」の東京などは除く）
function linkStations(text, stations, skip) {
  const W = '々一-龠ァ-ヶーA-Za-z0-9';
  const cand = (stations || []).filter((s) => s.name.length >= 2 && !(skip || []).includes(s.name)).sort((a, b) => b.name.length - a.name.length);
  const hits = [];
  for (const s of cand) {
    const re = new RegExp(`(?<![${W}])${s.name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![${W}])|(?<![${W}])${s.name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?=駅)`);
    const m = re.exec(text);
    if (m && !hits.some((h) => m.index < h.e && m.index + m[0].length > h.i)) hits.push({ i: m.index, e: m.index + m[0].length, s });
  }
  hits.sort((a, b) => a.i - b.i);
  let out = '', p = 0;
  for (const h of hits) { out += T.esc(text.slice(p, h.i)) + `<a href="${T.stationUrl(h.s)}">${T.esc(text.slice(h.i, h.e))}</a>`; p = h.e; }
  return out + T.esc(text.slice(p));
}
function sentences(text) {   // 「」や（）の中の。では切らない
  const out = []; let b = '', d = 0;
  for (const ch of String(text || '')) { b += ch; if ('「『（'.includes(ch)) d++; else if ('」』）'.includes(ch)) d = Math.max(0, d - 1); else if (ch === '。' && !d) { out.push(b); b = ''; } }
  if (b.trim()) out.push(b); return out;
}
// 段落の終わりに1〜2文字だけ残さない。言葉の切れ目から後ろを、折り返さないまとまりにする（v95）
function tailNw(x) {
  const m = x.match(/([^<>&;]{1,30})$/); if (!m) return x;
  // 送るのは5文字まで。長くまとめると、行の途中が大きくあく（v97・ともき指摘）
  const g = phrSegs(m[1]); let t = '';
  while (g.length && t.length < 3) { const v = g.pop(); if ((v + t).length > 5) break; t = v + t; }
  if (t.length < 3) t = m[1].slice(-3);
  return `${x.slice(0, x.length - t.length)}<span class="nw">${t}</span>`;
}
function story(o) {   // { key, title, text, stations, skip, extra }
  const s = sentences(o.text); if (!s.length) return '';
  let lead = s.shift(); if (lead.length < 11 && s.length) lead += s.shift();
  const paras = []; let b = '';
  // 前の文の続き（「その〜」「だから〜」「〜でもある。」）で段落を始めない。何の話か分からなくなるため（v86）
  const cont = (x) => /^(その|それ|この|これ|そこ|ここ|だから|おかげ|そのため|しかも|ただし?|また、|名の|名は|いまも、?その)/.test(x) || /でもある。$/.test(x);
  s.forEach((x, i) => { b += x; const nx = s[i + 1]; if (b.length >= 62 && !(nx && cont(nx) && b.length + nx.length <= 150)) { paras.push(b); b = ''; } });
  if (b) { if (paras.length && b.length < 24) paras[paras.length - 1] += b; else paras.push(b); }
  const all = paras.join('\n');
  const linked = linkStations(all, o.stations, o.skip).split('\n');
  // 書き出しの最後の（2026年現在）は小さく
  const m = lead.replace(/。$/, '').match(/^(.*?)(（\d{4}年(?:現在)?）)?$/);
  return `<section class="story"><div class="sth"><h2 class="phr">${phr(o.title)}</h2>${megu(o.key)}</div><div class="stc"><p class="stl phr${m[1].length > 44 || phrSegs(m[1]).some((g) => g.length > 12) ? ' s' : ''}"><span>${phr(m[1])}</span>${m[2] ? `<small>${m[2]}</small>` : ''}</p>${linked.map((x) => `<p>${tailNw(x)}</p>`).join('')}${o.extra || ''}</div></section>`;
}

// ── 街なみ（駅を並べて、街力の高さのビルを建てる）──────────
// その駅の前後（駅ページ用）。いちばん駅が多く並ぶ路線を選ぶ
function around(st, by, k) {
  let best = null;
  for (const l of st.lines || []) for (const seg of ((LINE_INFO[l] || {}).o || [])) {
    const i = seg.indexOf(st.id); if (i < 0) continue;
    const g = seg.slice(Math.max(0, i - k), i + k + 1).map((id) => by.get(id)).filter(Boolean);
    if (!best || g.length > best.g.length) best = { l, g };
  }
  return best && best.g.length >= 3 ? best : null;
}
function streetscape(groups, o) {
  if (groups.flat().length <= 6) o = { ...o, sub: String(o.sub).replace('横にすべらせて、ひと駅ずつ。', '').replace('横にすべらせて、', '') };   // groups=[[station…]…]  o={title,sub,color,me}
  const color = o.color || GREY;
  const cell = (st) => {
    const s = T.scoreOf(st.id) || { score: 0, rank: 'D' };
    const h = Math.round(18 + (s.score / 1000) * 122);
    return `<a class="bx${st.id === o.me ? ' me' : ''}" href="${T.stationUrl(st)}" style="--h:${h}px;--r:${T.RANK_COLOR[s.rank] || '#888'}"><b>${s.score}</b><i class="t${hashOf(st.id) % 5}"></i><u></u><span${st.name.length > 7 ? ' class="s"' : ''}>${T.esc(st.name)}</span></a>`;
  };
  return `<section class="town" style="${themeVars(color)}"><div class="twh"><h2>${T.esc(o.title)}</h2><p class="phr">${phr(o.sub)}</p></div>
<div class="tws" tabindex="0" role="group" aria-label="${T.esc(o.title)}（横にスクロール）" style="--nh:${Math.max(...groups.flat().map((s) => Math.min(170, 12 + s.name.length * (s.name.length > 7 ? 12.8 : 16.8)))).toFixed(0)}px;--mh:${Math.max(...groups.flat().map((s) => Math.round(30 + ((T.scoreOf(s.id) || { score: 0 }).score / 1000) * 122)))}px"><div class="twr"><div class="trn" aria-hidden="true"><svg viewBox="0 0 92 34" width="92" height="34"><rect x="1" y="3" width="90" height="25" rx="9" fill="#fff"/><path d="M10 3h72a9 9 0 0 1 9 9v7H1v-7a9 9 0 0 1 9-9Z" fill="${color}"/><g fill="#fff"><rect x="8" y="8" width="13" height="8" rx="2"/><rect x="25" y="8" width="13" height="8" rx="2"/><rect x="42" y="8" width="13" height="8" rx="2"/><rect x="59" y="8" width="13" height="8" rx="2"/></g><path d="M77 8h5a5 5 0 0 1 5 5v3H77z" fill="#1F2A44" opacity=".75"/><circle cx="87" cy="23" r="1.8" fill="#FFD66B"/><g fill="#1F2A44"><circle cx="19" cy="29" r="4"/><circle cx="31" cy="29" r="4"/><circle cx="61" cy="29" r="4"/><circle cx="73" cy="29" r="4"/></g></svg></div>${groups.map((g, i) => `<div class="twg">${i && o.branch !== false ? '<em>ここから分かれる</em>' : ''}${g.map(cell).join('')}</div>`).join('')}</div></div>
<p class="twk"><span>ビルの高さ＝街力</span>${RK.map((r) => `<i style="background:${T.RANK_COLOR[r]}">${r}</i>`).join('')}</p>${o.me ? "<script>(function(){var m=document.querySelector('.bx.me');if(m){var s=m.closest('.tws');s.scrollLeft=m.offsetLeft+m.offsetParent.offsetLeft+25-s.clientWidth/2;}})();</script>" : ''}</section>`;
}

// ── 数字のまとめ ───────────────────────────────
function stats(items, cnt) {
  const n = RK.reduce((a, r) => a + (cnt[r] || 0), 0) || 1;
  // ★v92：AIや読み上げが中身を拾えるように、見た目はそのままで本物の表にした（カード1枚＝1行）
  return `<section class="sts"><table class="stg"><tbody>${items.filter(Boolean).map((x) => `<tr${x.href ? ' class="lk"' : ''}><th scope="row">${T.esc(x.k)}</th><td><b>${T.esc(String(x.v))}<em>${T.esc(x.u || '')}</em></b>${x.n ? ` <span>${x.href ? `<a href="${x.href}">${T.esc(x.n)}</a>` : T.esc(x.n)}</span>` : ''}</td></tr>`).join('')}</tbody></table>
<div class="rkb" role="img" aria-label="ランク別の駅の数 ${RK.map((r) => `${r} ${cnt[r] || 0}駅`).join('、')}">${RK.filter((r) => cnt[r]).map((r) => `<i style="flex:${cnt[r]};background:${T.RANK_COLOR[r]}">${cnt[r] / n > 0.07 ? r : ''}</i>`).join('')}</div>
<p class="rkl">${RK.map((r) => `<span><i style="background:${T.RANK_COLOR[r]}"></i>${r} ${cnt[r] || 0}駅</span>`).join(' ')}</p></section>`;
}

// ── 順位の一覧：上の3つはメダル、4位からは行。長いときは畳む ─────
//   rows = [{ href, name, sub, rank, val, unit, hook, w }]
const MEDAL = ['#F2B632', '#A9B8C6', '#CE8F5A'];
function medal(i) { return `<svg class="md" viewBox="0 0 40 48" width="40" height="48" aria-hidden="true"><path d="M9 0h9l4 15h-7zM31 0h-9l-4 15h7z" fill="${['#F26B3A', '#2F8CC6', '#4FA877'][i]}"/><circle cx="20" cy="29" r="17" fill="${MEDAL[i]}"/><circle cx="20" cy="29" r="13" fill="#fff" opacity=".35"/><text x="20" y="36" text-anchor="middle" font-size="19" font-weight="900" fill="#1F2A44" font-family="Zen Maru Gothic,sans-serif">${i + 1}</text></svg>`; }
function rankList(rows, open) {
  const rk = (r) => r ? `<span class="rk" style="background:${T.RANK_COLOR[r] || '#888'}">${T.esc(r)}</span>` : '';
  // ★v92：順位・駅・点数を別々のマスに入れた本物の表。リンクで行ごと包む作りだと、AIの読み取りで一覧がまるごと落ちていた。
  //   行のどこを押しても開くのは、駅名のリンクを行いっぱいに広げているため（CSS の .lk）
  const ar = (x) => x.rank ? ` style="--ar:${T.RANK_COLOR[x.rank] || '#A9B7C4'}"` : '';
  const val = (x) => `<td class="rv">${rk(x.rank)}<b${String(x.val).length > 5 ? ' class="lg"' : ''}>${x.val}</b><small>${x.unit || ''}</small></td>`;
  const what = rows[0] && rows[0].what ? rows[0].what : '街力';
  const head = `<thead class="vh"><tr><th>順位</th><th>駅</th><th>${T.esc(what)}</th></tr></thead>`;
  const pod = rows.slice(0, 3).map((x, i) => `<tr class="lk p${i + 1}"${ar(x)}><td class="pr">${medal(i)}<span class="vh">${i + 1}</span></td><td class="pm"><a class="pn" href="${x.href}">${T.esc(x.name)}</a>${x.hook ? ` <span class="ph phr">${phr(x.hook)}</span>` : ''}${x.sub ? ` <span class="pa">${T.esc(x.sub)}</span>` : ''}</td>${val(x).replace('class="rv"', 'class="pv"')}</tr>`).join('');
  const li = (x, i) => `<tr class="lk"${ar(x)}><td class="rn">${i + 1}</td><td class="rm"><b><a href="${x.href}">${T.esc(x.name)}</a></b>${x.sub ? ` <small>${T.esc(x.sub)}</small>` : ''}${x.hook ? ` ${rowHook(x.hook)}` : ''}</td>${val(x)}</tr>`;
  const k = open || 10; const rest = rows.slice(3);
  const a = rest.slice(0, k - 3), b = rest.slice(k - 3);
  const more = b.length > 3;
  // 11位からは同じ表の続きに置いて、ボタンを押すまで畳む（別の箱に分けると、AIの読み取りで片方だけになってしまう）
  const id = `mr${rows.length}`;
  const tail = a.length ? `<tbody class="rls">${a.map((x, i) => li(x, i + 3)).join('')}${b.map((x, i) => (more ? li(x, i + k).replace('class="lk"', 'class="lk x"') : li(x, i + k))).join('')}</tbody>` : '';
  const table = `<table class="rkt">${head}<tbody class="pod n${Math.min(3, rows.length)}">${pod}</tbody>${tail}</table>`;
  return more ? `<input type="checkbox" class="mrc" id="${id}" aria-label="${k + 1}位から${rows.length}位までひらく">${table}<label class="mr" for="${id}"><span>${k + 1}位から${rows.length}位までひらく</span></label>` : table;
}

// 見つからなかったとき・まだ調べていないとき
function lost(title, msg, q) {
  return `<section class="lost"><img src="/assets/mp_think.webp" alt="" width="89" height="170"><h1 class="phr">${phr(title)}</h1><p class="phr">${phr(msg)}</p><form class="find" action="/search" method="get"><input type="search" name="q" value="${T.esc(q || '')}" placeholder="駅名・路線名・市区町村" aria-label="駅名・路線名・市区町村"><button type="submit">調べる</button></form><p class="chips"><a href="/">トップへ</a><a href="/ranking">ランキング</a></p></section>`;
}
function rowList(rows) {
  const far = rows.some((x) => x.left);
  return `<table class="rkt"><thead class="vh"><tr>${far ? '<th>距離</th>' : ''}<th>駅</th><th>街力</th></tr></thead><tbody class="rls">${rows.map((x) => `<tr class="lk"${x.rank ? ` style="--ar:${T.RANK_COLOR[x.rank] || '#A9B7C4'}"` : ''}>${far ? `<td class="rn km">${x.left || ''}</td>` : ''}<td class="rm"><b><a href="${x.href}">${T.esc(x.name)}</a></b>${x.sub ? ` <small>${T.esc(x.sub)}</small>` : ''}${x.hook ? ` ${rowHook(x.hook)}` : ''}</td><td class="rv"><span class="rk" style="background:${T.RANK_COLOR[x.rank] || '#888'}">${T.esc(x.rank)}</span><b>${x.val}</b><small>点</small></td></tr>`).join('')}</tbody></table>`;
}
// ── つぎのページへのカード（路線・街）────────────────────
//   cards = [{ href, color, over, name, hook, tag }]
function nextCards(title, cards, more) {
  if (!cards.length) return '';
  return `<section class="nx"><h2>${T.esc(title)}</h2><div class="nxs" tabindex="0" role="group" aria-label="${T.esc(title)}（横にスクロール）">${cards.map((c) => `<a class="nxc" href="${c.href}" style="${themeVars(c.color || GREY)}"><span class="nxh"><small>${T.esc(c.over || '')}</small><b class="phr">${phr(c.name)}</b></span><span class="nxb">${T.esc(c.hook || '')}</span><span class="nxt">${T.esc(c.tag || '')}</span></a>`).join('')}</div>${more || ''}</section>`;
}
const hook = (text) => { const s = sentences(text); let h = s[0] || ''; for (let i = 1; i < s.length && (h.length < 16 || (h + s[i]).length <= 74); i++) h += s[i]; return h; };
const hook1 = (text) => { const s = sentences(text); let h = s[0] || ''; if (h.length < 14 && s[1]) h += s[1]; return h; };
const lineCard = (l, n, over) => { const [op, nm] = splitLine(l); return { href: T.lineUrl(l), color: lineColor(l), over: over || op || '路線', name: nm, hook: hook(T.guides.line[l]), tag: n ? `${n}駅` : '' }; };

// ── 市区町村の位置（となりの街を探す）────────────────────
let _areas = null;
function areas() {
  if (_areas) return _areas;
  const m = new Map();
  for (const st of T.STATIONS) {
    const c = (T.textOf(st.id) || {}).location; if (!c) continue;
    const k = `${c}_${st.pref}`; const a = m.get(k) || { k, city: c, pref: st.pref, n: 0, lat: 0, lng: 0 };
    a.n++; a.lat += st.lat; a.lng += st.lng; m.set(k, a);
  }
  for (const a of m.values()) { a.lat /= a.n; a.lng /= a.n; }
  if (m.size > 100) _areas = m;
  return m;
}
const _d = (a, b) => Math.hypot((a.lat - b.lat) * 111, (a.lng - b.lng) * 91);
function nearAreas(pref, city, n) {
  const me = areas().get(`${city}_${pref}`); if (!me) return { near: [], west: null, east: null };
  const L = [...areas().values()].filter((a) => a !== me && a.n >= 2 && !a.city.startsWith(city) && !city.startsWith(a.city)).map((a) => [a, _d(a, me)]).sort((x, y) => x[1] - y[1]);
  const near = L.slice(0, n).map(([a]) => a);
  const west = (L.slice(0, 10).find(([a]) => a.lng < me.lng) || [null])[0], east = (L.slice(0, 10).find(([a]) => a.lng > me.lng) || [null])[0];
  return { near, west, east };
}
// 街の色：市区町村には色が無いので、サイトの色から名前で1つ選ぶ
const TOWN_COLORS = ['#F26B3A', '#2F8CC6', '#4FA877', '#E8708A', '#8C78CF', '#E3A21A', '#1FA3A3'];
const townColor = (k) => TOWN_COLORS[hashOf(k) % TOWN_COLORS.length];
const areaCard = (a, over) => ({ href: T.areaUrl(a.pref, a.city), color: townColor(`${a.city}_${a.pref}`), over: over || a.pref, name: a.city, hook: hook(T.guides.area[`${a.city}_${a.pref}`]), tag: `${a.n}駅` });

// 路線の駅を並び順で。無ければ渡された順
function orderOf(l, sts) {
  const by = new Map(sts.map((s) => [s.id, s])); const o = (LINE_INFO[l] || {}).o;
  if (!o) return [sts];
  const g = o.map((seg) => seg.map((id) => by.get(id)).filter(Boolean)).filter((x) => x.length);
  const seen = new Set(g.flat().map((s) => s.id)); const rest = sts.filter((s) => !seen.has(s.id));
  if (rest.length) g.push(rest);
  return g.length ? g : [sts];
}
const LOOPS = new Set(['山手線', '大阪環状線', '名古屋市営名城線', '札幌市電山鼻線']);
// 乗りかえられる路線（駅を共にする数の多い順）
function transfers(l, sts) {
  const c = {}; for (const s of sts) for (const x of s.lines || []) if (x !== l) c[x] = (c[x] || 0) + 1;
  return Object.entries(c).sort((a, b) => b[1] - a[1]).map(([x, n]) => [x, n]);
}
// 今日の「知ってた？」（地方ごと・日替わり。ともき 2026-12-26：県ごとに街を1つずつ＋県を1つ＋路線を2つ）
//   それぞれの中では毎日1つずつ順ぐり。ひと回りするまで同じ街は出ない
let PREF_FACTS = {};
try { PREF_FACTS = JSON.parse(fs.readFileSync(path.join(__dirname, 'pref_facts.json'), 'utf8')); } catch (e) { console.warn('[v76] pref_facts.json を使えない:', e.message); }
const _mix = (s) => { let h = 2166136261; for (const ch of String(s)) { h ^= ch.codePointAt(0); h = Math.imul(h, 16777619); } h ^= h >>> 15; h = Math.imul(h, 2246822507); h ^= h >>> 13; h = Math.imul(h, 3266489909); return (h ^ (h >>> 16)) >>> 0; };
const _shuffled = (L, key, salt) => L.map((x) => [_mix(`${salt}|${key(x)}`), x]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
function todayHooks(prefs, day) {
  const no = Math.floor(Date.parse(`${day}T00:00:00Z`) / 86400000);
  const pick = (L, key, salt) => (L.length ? _shuffled(L, key, salt)[no % L.length] : null);
  const short = (t) => t && hook(t).length <= 62;
  const all = [...areas().values()].filter((a) => a.n >= 2 && short(T.guides.area[a.k]));
  const cards = prefs.map((p) => pick(all.filter((a) => a.pref === p), (a) => a.k, 'a')).filter(Boolean).map((a) => areaCard(a));
  const p = pick(prefs.filter((x) => PREF_FACTS[x]), (x) => x, 'p');
  if (p) cards.push({ href: T.prefUrl(p), color: townColor(`p${p}`), over: '都道府県', name: p, hook: PREF_FACTS[p], tag: `${T.STATIONS.filter((s) => s.pref === p).length}駅` });
  const P = new Set(prefs), ls = {};
  for (const st of T.STATIONS) if (P.has(st.pref)) for (const l of st.lines || []) ls[l] = (ls[l] || 0) + 1;
  const LL = _shuffled(Object.keys(ls).filter((x) => ls[x] >= 3 && short(T.guides.line[x])), (x) => x, 'l');   // 路線は2つ（ともき）
  for (const l of new Set([LL[(no * 2) % LL.length], LL[(no * 2 + 1) % LL.length]])) if (l) cards.push(lineCard(l));
  return _shuffled(cards, (c) => c.name, day);   // 並びも日替わり
}

const CSS = `
/* ═══ v74 見た目の部品 ═══ */
body{--c:var(--pin);--cd:#B9431A;--cm:var(--pin);--c1:#FFF0E9;--c3:#FFC9B2;--ct:#fff}
h2{font-weight:900;font-size:23px;letter-spacing:.01em}
main>article>section>h2,.block>h2,.h2row h2,.twh h2{width:fit-content;max-width:100%;padding:0 .3em 0 0;background:linear-gradient(var(--sun),var(--sun)) left calc(100% - 2px)/100% 9px no-repeat;line-height:1.45}
.invite h2{background:none;width:auto;padding:0}
main>article>.crumbs{margin:14px 0 0}.block{margin:36px 0}
/* 駅名標 */
.sgw{max-width:760px;margin:0 auto;padding:6px 18px 0;position:relative;z-index:2}
.sg{background:#fff;border-radius:16px;box-shadow:0 3px 0 #C8D9E4,0 14px 34px rgba(31,42,68,.13);text-align:center;overflow:hidden}
.sgh{margin:0;padding:18px 14px 14px;font-weight:900;line-height:1.3}
.sgo{display:block;font-size:15px;letter-spacing:.12em;color:var(--sub);font-weight:700}
.sgn{display:block;font-size:min(62px,calc((min(100vw,760px) - 76px)/var(--n)));letter-spacing:.02em;line-height:1.28;white-space:nowrap}
.sgu{display:inline-block;margin-top:6px;font-size:15px;font-weight:700;color:var(--ct);background:var(--c);border-radius:999px;padding:3px 16px;line-height:1.6}
.sgb{display:flex;height:14px}.sgb i{flex:1}
.sgl{display:grid;grid-template-columns:1fr 1fr;gap:1px;background:var(--line)}
.sgl a,.sgl>span{background:#fff;display:flex;align-items:center;gap:10px;padding:11px 14px;min-height:58px;color:var(--ink);text-decoration:none;font-weight:700;font-size:16px;line-height:1.35;text-align:left;font-family:"Zen Maru Gothic",sans-serif}
.sgl a.r{flex-direction:row-reverse;text-align:right}
.sgl small{display:block;font-size:11.5px;font-weight:500;color:var(--sub);font-family:"Noto Sans JP",sans-serif}
.sgl i{flex:none;width:30px;height:30px;border-radius:50%;background:var(--c);position:relative}
.sgl i:before{content:"";position:absolute;left:11px;top:9px;width:12px;height:12px;border:solid var(--ct);border-width:0 0 3px 3px;transform:rotate(45deg);border-radius:1px}
.sgl .r i:before{left:7px;transform:rotate(225deg)}
.sgl a:active,.bx:active,.pod .lk:active,.nxc:active{transform:scale(.97)}
.sgl a,.bx,.pod .lk,.nxc{transition:transform .12s}
/* めぐぴょんと紹介文 */
.story{margin-top:26px!important}
.stc{position:relative;background:#fff;border-radius:20px;padding:22px 20px 20px;box-shadow:0 10px 28px rgba(31,42,68,.07)}
.stc>p{margin:0 0 14px;font-size:16px;line-height:1.95}.stc>p:last-child{margin-bottom:0}
.stc>p a{color:var(--cd);font-weight:700;text-decoration-color:var(--c3);text-decoration-thickness:3px;text-underline-offset:4px}
.stc .stl{font-family:"Zen Maru Gothic",sans-serif;font-weight:900;font-size:24px;line-height:1.62;margin:0 0 16px}
.stl small{display:inline-block;font-family:"Noto Sans JP",sans-serif;font-weight:500;font-size:13px;color:var(--sub);line-height:1.6}
.stc .stl.s{font-size:19px}
.stc .stl>span{background:linear-gradient(transparent 62%,var(--c3) 62%);-webkit-box-decoration-break:clone;box-decoration-break:clone}
/* めぐぴょんは、見出しの右で紹介文のカードの上に立つ（文字のある所には入れない） */
.sth{display:flex;align-items:flex-end;justify-content:space-between;gap:12px}
.sth h2{margin:0 0 16px;width:auto;max-width:none;flex:0 1 auto;min-width:0;padding:0 .3em 0 0;background:linear-gradient(var(--sun),var(--sun)) left calc(100% - 2px)/100% 9px no-repeat;line-height:1.45}
.mg{flex:none;position:relative;z-index:1;margin:0 8px -5px 0}
.mg img{display:block;width:auto;height:104px;max-width:82px;object-fit:contain;object-position:bottom}
/* 街なみ */
.town{margin:34px calc(50% - 50vw)!important;background:linear-gradient(#BFE2F5,#E3F3FB 62%,var(--sky));padding:26px 0 16px;overflow:hidden}
.twh{max-width:760px;margin:0 auto;padding:0 18px}.twh h2{margin:0 0 6px}.twh p{margin:0;font-size:14.5px;color:#3E4B60}
.tws{overflow-x:auto;-webkit-overflow-scrolling:touch;scrollbar-width:none;padding:0 max(18px,calc(50vw - 362px))}.tws::-webkit-scrollbar{display:none}
.twr{position:relative;display:flex;width:max-content;align-items:flex-start}
.twg{display:flex;position:relative}.twg+.twg{margin-left:42px}
.twg em{position:absolute;left:0;top:14px;font-style:normal;font-size:11.5px;font-weight:700;color:var(--cd);background:#fff;border-radius:99px;padding:2px 9px;white-space:nowrap}
.bx{position:relative;width:50px;height:calc(var(--mh) + 62px + var(--nh));display:block;text-decoration:none;color:var(--ink);text-align:center;scroll-snap-align:start}
.bx>b{position:absolute;left:0;right:0;bottom:calc(var(--nh) + 34px + var(--h));font-family:"Zen Maru Gothic",sans-serif;font-size:13px;font-weight:900;line-height:1.5}
.bx>i{position:absolute;left:6px;right:6px;bottom:calc(var(--nh) + 32px);height:var(--h);border-radius:7px 7px 0 0;background:linear-gradient(var(--r),var(--r)) 0 0/100% 9px no-repeat,repeating-linear-gradient(transparent 0 7px,var(--r) 7px 14px) 0 9px,linear-gradient(90deg,transparent 0 6px,rgba(255,255,255,.82) 6px 13px,transparent 13px 25px,rgba(255,255,255,.82) 25px 32px,transparent 32px) 0 0,var(--r)}
.bx>i.t1{border-radius:19px 19px 0 0}.bx>i.t2{border-radius:19px 5px 0 0}.bx>i.t3{border-radius:3px}.bx>i.t4{border-radius:5px 19px 0 0}
.bx>u{position:absolute;left:0;right:0;bottom:calc(var(--nh) + 16px);height:9px;background:var(--c)}
.twg .bx:first-of-type>u{border-radius:9px 0 0 9px;left:14px}.twg .bx:last-of-type>u{border-radius:0 9px 9px 0;right:14px}
.bx>u:after,.sgl i:before{box-sizing:border-box}
.bx>u:after{content:"";position:absolute;left:50%;top:-4px;width:17px;height:17px;margin-left:-8.5px;border-radius:50%;background:#fff;border:4px solid var(--c)}
.twg .bx:first-of-type>u:after{left:calc(50% - 7px)}.twg .bx:last-of-type>u:after{left:calc(50% + 7px)}
.bx>span{position:absolute;left:50%;top:calc(var(--mh) + 58px);transform:translateX(-50%);writing-mode:vertical-rl;font-family:"Zen Maru Gothic",sans-serif;font-weight:700;font-size:16px;line-height:1.2;letter-spacing:.04em;text-orientation:mixed;white-space:nowrap}
.bx>span.s{font-size:12.5px;letter-spacing:0}
.bx.me>span{background:var(--c);color:var(--ct);border-radius:8px;padding:5px 4px}.bx.me>u:after{background:var(--sun);transform:scale(1.25)}
.trn{position:sticky;left:calc(50% - 46px);z-index:3;width:0;height:0;align-self:flex-start}
.trn svg{position:absolute;left:0;top:calc(var(--mh) + 11px);filter:drop-shadow(0 3px 4px rgba(31,42,68,.25));pointer-events:none}
.twk{max-width:760px;margin:0 auto;padding:4px 18px 0;font-size:12.5px;color:var(--sub);display:flex;align-items:center;gap:5px}.twk span{margin-right:6px}
.twk i{font-style:normal;font-weight:900;font-size:11.5px;color:#fff;border-radius:5px;min-width:21px;text-align:center;line-height:1.7}
/* 数字 */
/* v92：順位・数字は本物の表。1行を1枚のカードとして並べる（見た目は前と同じ） */
.vh{position:absolute!important;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.stg,.plc,.rkt,.info{font-size:inherit;border-collapse:separate;border-spacing:0;width:100%;position:relative}
.rkt{display:block}.stg tbody,.plc tbody,.info tbody{display:contents}
.stg th,.stg td,.plc th,.plc td,.pod td,.rls td,.info th,.info td{display:block;padding:0;border:0;text-align:left;font-weight:inherit;vertical-align:baseline}
.lk{position:relative;cursor:pointer}.lk a:before{content:"";position:absolute;inset:0;z-index:1}
.stg{display:grid;grid-template-columns:1fr 1fr;gap:10px}@media(min-width:640px){.stg{grid-template-columns:repeat(4,1fr)}}
.stg tr{display:block;background:#fff;border-radius:16px;padding:13px 15px 12px;line-height:1.35;color:var(--ink);min-width:0}
.stg th{font-size:12.5px;color:var(--sub);font-weight:400}
.stg b{display:block;font-family:"Zen Maru Gothic",sans-serif;font-weight:900;font-size:30px;line-height:1.25;color:var(--cd)}
.stg b em{font-style:normal;font-size:14px;margin-left:2px;color:var(--ink)}
.stg span{display:block;font-size:14px;font-weight:700}
.stg a,.plc a,.pod a,.rls a{color:inherit;text-decoration:none}
.stg .lk{box-shadow:inset 0 0 0 2px var(--c3)}
.rkb{display:flex;gap:3px;height:30px;margin:12px 0 6px;border-radius:99px;overflow:hidden}
.rkb i{font-style:normal;font-weight:900;font-size:14px;color:#fff;display:grid;place-items:center;font-family:"Zen Maru Gothic",sans-serif}
.rkl{display:flex;flex-wrap:wrap;gap:2px 14px;margin:0;font-size:13px;color:var(--sub)}.rkl i{display:inline-block;width:10px;height:10px;border-radius:50%;margin-right:5px}
/* 順位 */
.pod{display:grid;grid-template-columns:1fr 1fr;gap:10px}.pod .p1{grid-column:1/-1}.pod.n2 .p2{grid-column:1/-1}
@media(min-width:640px){.pod{grid-template-columns:1.25fr 1fr 1fr}.pod .p1{grid-column:auto}.pod.n2{grid-template-columns:1fr 1fr}.pod.n2 .p2{grid-column:auto}}
.pod tr{display:flex;flex-direction:column;background:#fff;border-radius:18px;padding:16px 16px 14px;color:var(--ink);box-shadow:0 8px 22px rgba(31,42,68,.08);line-height:1.5;min-width:0}
.pod .pm{display:contents}.pod .pr{order:0}.pod .pn{order:1}.pod .pv{order:2}.pod .ph{order:3}.pod .pa{order:4}
.pod .p1{background:linear-gradient(165deg,#FFF3CC,#fff 62%);padding:18px}
.md{position:absolute;right:12px;top:0}.pod .p2 .md,.pod .p3 .md{position:static;display:block;margin:-16px 0 4px;width:32px;height:38px}
.pod .pn{display:block;font-family:"Zen Maru Gothic",sans-serif;font-weight:900;font-size:20px;line-height:1.35;overflow-wrap:anywhere}
.pod .p1 .pn{font-size:32px;padding-right:46px}
.pod .pv{display:flex;align-items:center;margin:4px 0 6px}.pod .pv b{font-family:"Zen Maru Gothic",sans-serif;font-weight:900;font-size:22px;line-height:1.2}.pod .p1 .pv b{font-size:30px}.pod .pv small{margin-left:3px;font-size:13px;color:var(--sub)}
.nw{white-space:nowrap}@media(max-width:639px){.pod .p2 .pv b.lg,.pod .p3 .pv b.lg{font-size:16.5px;white-space:nowrap;letter-spacing:-.02em}}.pod .ph{display:block;font-size:14px}.pod .p1 .ph{font-size:16px;font-weight:700}
.pod .pa{display:block;font-size:12.5px;color:var(--sub);margin-top:2px}
.rls{display:block;background:#fff;border-radius:18px;margin-top:10px;padding:2px 14px}
.rls tr+tr{border-top:1px dashed var(--line)}
.rls tr{display:flex;align-items:center;gap:12px;padding:12px 0;color:var(--ink);line-height:1.5}
.rls td.rn{flex:none;width:30px;text-align:center;font-family:"Zen Maru Gothic",sans-serif;font-weight:900;font-size:17px;color:var(--sub)}
.rls .rm{flex:1;min-width:0}.rls .rm b{font-family:"Zen Maru Gothic",sans-serif;font-weight:900;font-size:18px}.rls .rm small{color:var(--sub);font-size:12.5px;margin-left:0}.rls .rm b{margin-right:3px}.rls .rm span{display:block;font-size:14px;color:#3E4B60}
.rls .rv{flex:none;display:flex;align-items:center}.rls .rv b{font-family:"Zen Maru Gothic",sans-serif;font-weight:900;font-size:18px}.rls .rv small{font-size:12px;color:var(--sub);margin-left:2px}
.mr{display:block;margin-top:12px;text-align:center;cursor:pointer}
.mr span{display:inline-block;background:var(--cd);color:#fff;font-family:"Zen Maru Gothic",sans-serif;font-weight:700;font-size:16px;border-radius:99px;padding:12px 26px;box-shadow:0 5px 0 rgba(31,42,68,.16)}
.mrc{position:absolute;width:1px;height:1px;margin:0;opacity:0}.mrc:focus-visible~.mr span{outline:3px solid var(--blue);outline-offset:3px}
.mrc:not(:checked)~.rkt .x{display:none}.mrc:checked~.mr{display:none}
/* つぎのページ */
.nx h2{margin-bottom:14px}
.nxs{display:flex;gap:12px;overflow-x:auto;scroll-snap-type:x proximity;-webkit-overflow-scrolling:touch;margin:0 -18px;padding:2px 18px 16px;scroll-padding:18px;scrollbar-width:none}.nxs::-webkit-scrollbar{display:none}
.nxc{flex:none;width:226px;display:flex;flex-direction:column;background:#fff;border-radius:18px;overflow:hidden;color:var(--ink);text-decoration:none;scroll-snap-align:start;box-shadow:0 8px 20px rgba(31,42,68,.09)}
.nxh{display:block;background:var(--c);color:var(--ct);padding:11px 14px 10px;line-height:1.3}
.nxh small{display:block;font-size:12px;font-weight:700;opacity:.92}.nxh b{display:block;font-family:"Zen Maru Gothic",sans-serif;font-weight:900;font-size:20px}
.nxb{flex:1;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:5;overflow:hidden;margin-bottom:6px;padding:12px 14px 0;font-size:15px;line-height:1.7;font-weight:500;max-height:142px}
.nxt{padding:0 14px 12px;font-size:13px;color:var(--sub);font-weight:700}
.badge-note{display:flex;gap:14px;align-items:center;background:#fff;border-radius:18px;padding:16px 18px;font-size:15px;line-height:1.75}.badge-note:before{content:"🏅";font-size:38px;line-height:1}
/* 駅ページ */
.rls td.km{width:46px;font-size:14px;line-height:1.2}
.scb{background:#fff;border-radius:20px;padding:16px 18px;display:flex;align-items:center;gap:16px;margin-top:14px;box-shadow:0 10px 28px rgba(31,42,68,.07)}
.scb .n{flex:none;text-align:center;line-height:1}.scb .n b{display:block;font-family:"Zen Maru Gothic",sans-serif;font-weight:900;font-size:58px;letter-spacing:-.02em}.scb .n small{font-size:12.5px;color:var(--sub);font-weight:700}
.scb .rkbig{display:inline-block;font-family:"Zen Maru Gothic",sans-serif;font-weight:900;font-size:15px;line-height:1.7;color:#fff;border-radius:8px;padding:0 10px;margin-bottom:5px}
.scb p{margin:0;font-family:"Zen Maru Gothic",sans-serif;font-weight:900;font-size:18px;line-height:1.55}
.plc{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:0;padding:0}@media(min-width:640px){.plc{grid-template-columns:repeat(3,1fr)}}
.plc tr{display:block;background:#fff;border-radius:16px;padding:12px 14px;color:var(--ink);line-height:1.4;min-width:0}
.plc th{font-size:13px;color:var(--sub);font-weight:700}.plc b{font-family:"Zen Maru Gothic",sans-serif;font-weight:900;font-size:26px;color:var(--cd)}.plc em{font-style:normal;font-size:12.5px;color:var(--sub);margin-left:3px}
.plc .lk{box-shadow:inset 0 0 0 2px var(--c3)}
.stc .feats{list-style:none;margin:16px 0 0;padding:14px 0 0;border-top:2px dashed var(--line)}.stc .feats li{border:0;padding:5px 0 5px 24px;font-weight:700;font-size:15.5px;line-height:1.65}.stc .feats li:before{top:12px;background:var(--c)}
.info .ln{grid-column:1/-1}.info .ln a{display:inline-flex;align-items:center;gap:7px;margin:5px 14px 3px 0;color:var(--ink);text-decoration-color:var(--line);text-underline-offset:4px}.info .ln i{width:18px;height:9px;border-radius:9px}
.info tr{background:#fff}.info td{font-weight:700}.info th{font-weight:400}.pgupd{font-size:12px;color:var(--sub);margin:26px 4px 0;text-align:right}
.hmg{position:absolute;left:max(18px,calc(50% - 330px));bottom:3px;height:108px;width:auto}
.lnb{list-style:none;margin:0;padding:0;display:grid;gap:10px}@media(min-width:640px){.lnb{grid-template-columns:1fr 1fr}}
.lnb li{background:#fff;border-radius:16px;overflow:hidden;box-shadow:0 6px 16px rgba(31,42,68,.06)}
.lnb .lnh{display:block;background:var(--c);color:var(--ct);font-family:"Zen Maru Gothic",sans-serif;font-weight:900;font-size:15px;line-height:1.4;padding:6px 14px;text-decoration:none}
.lnb div{display:grid;grid-template-columns:1fr 1fr}.lnb div>*{padding:9px 14px;color:var(--ink);text-decoration:none;line-height:1.4;min-width:0}.lnb div>*+*{border-left:1px solid var(--line);text-align:right}
.lnb div b{display:block;font-family:"Zen Maru Gothic",sans-serif;font-weight:900;font-size:17px}
.lnb small{font-size:13px;color:var(--sub)}.lnb .rk{font-size:11px;min-width:20px;margin-right:5px}.lnb .no1{font-size:13px;color:var(--sub);align-self:center}
.bdg{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:8px}.bdg li{background:#fff;border-radius:99px;padding:7px 15px 7px 11px;font-size:14px;font-weight:700;line-height:1.5}.bdg li:before{content:"🏅";margin-right:6px}.bdg small{color:var(--sub);font-weight:500;font-size:12.5px;margin-left:7px}
.mj{margin:0 0 14px}.mj>b{display:block;font-family:"Zen Maru Gothic",sans-serif;font-size:15px;margin-bottom:2px}
.lost{text-align:center;padding:8px 0}.lost img{height:150px;width:auto}.lost h1{font-size:25px;font-weight:900;line-height:1.5;margin:10px 0 6px}.lost p{color:var(--sub);margin:0 0 18px}.lost .chips{margin-top:18px}
h1{text-wrap:balance}
.chips a i.lc{display:inline-block;width:16px;height:8px;border-radius:8px;margin-right:7px;vertical-align:middle}.rkc small span{white-space:nowrap;display:inline-block;margin-right:.8em}
.plc em{white-space:nowrap}@media(max-width:360px){.plc b{font-size:22px}.plc em{font-size:11px}.plc tr{padding:11px 11px}}
.rls .rm small{display:inline-block}.bonus li{display:flex;justify-content:space-between;align-items:baseline;gap:12px;line-height:1.55}.bonus li>span{float:none!important;flex:none}.bonus li small{display:block;color:var(--sub);font-size:13px}.bonus .fbtn{flex:none}
.h2t{background:none!important;width:auto!important;padding:0!important}.h2t span{display:inline-block;padding-right:.35em;background:linear-gradient(var(--sun),var(--sun)) left calc(100% - 2px)/100% 9px no-repeat}
@media(max-width:350px){.h2t{font-size:20.5px}}
/* ランキングの入口 */
.rkcs{display:grid;grid-template-columns:1fr 1fr;gap:12px}@media(min-width:640px){.rkcs{grid-template-columns:repeat(4,1fr)}}
.rkc{display:block;background:#fff;border-radius:18px;padding:14px 14px 13px;border-top:9px solid var(--c);color:var(--ink);text-decoration:none;line-height:1.5;box-shadow:0 8px 20px rgba(31,42,68,.08)}
.rke{display:block;font-size:32px;line-height:1.2}.rkc b{display:block;font-family:"Zen Maru Gothic",sans-serif;font-weight:900;font-size:17px;line-height:1.35;margin:4px 0 6px}
.rk1{display:block;font-size:13px}.rk1 strong{font-family:"Zen Maru Gothic",sans-serif;font-size:18px;font-weight:900;color:var(--cd)}.rkc small{display:block;font-size:12px;color:var(--sub)}
.nw{white-space:nowrap}
/* 改行は言葉の切れ目で（phr() が <wbr> を入れる） */
.phr{word-break:keep-all;overflow-wrap:anywhere}.phr .ib,.rls .rm .phr .ib,.stl .ib{display:inline-block;max-width:100%;word-break:normal;overflow-wrap:break-word;line-break:strict;font:inherit;color:inherit;letter-spacing:inherit}
/* 最後の1〜2文字だけが次の行に残らないよう、行の長さをそろえる */
.stl,.pod .ph,.rls .phr,.nxh b,.lost p,.twh p{text-wrap:balance}
.sgl span{text-wrap:balance}
.fh2{background:none!important;width:auto!important}.fh2 .nb{display:table;font-size:17px}.fh2 .nb+.nb{margin:0;font-size:23px;padding-right:.3em;background:linear-gradient(var(--sun),var(--sun)) left calc(100% - 2px)/100% 9px no-repeat}
.fi .fn>a{color:var(--ink);text-decoration-color:var(--c3);text-decoration-thickness:3px;text-underline-offset:4px}
/* 今までの部品も、同じ手ざわりに */
.list li>a{color:var(--ink);font-family:"Zen Maru Gothic",sans-serif;font-weight:900;font-size:18px;text-decoration-color:var(--c3);text-decoration-thickness:3px;text-underline-offset:4px}
.chips a{font-weight:700;transition:transform .12s}.chips a:active{transform:scale(.96)}
.note a,.crumbs a{text-underline-offset:3px}
@media(max-width:360px){.sgl a{font-size:14.5px;padding:10px}}
/* ═══ 押せる印（v84・ともき 2026-12-27）：2種類だけ ═══
   ①カードと一覧＝丸い矢印（駅名標の左右と同じ形）  ②文字のボタン＝文字のうしろの小さな矢印
   丸は矢印の形をくり抜いてあるので、色は background だけで決まる。
   色は同じ行の色（ランクの札・数字・カードの帯）に合わせる＝--ar。色が無い行は薄いグレー（v85・ともき） */
:root{--mk:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='96' height='96' viewBox='0 0 24 24'%3E%3Cpath fill-rule='evenodd' d='M12 0a12 12 0 1 0 0 24a12 12 0 1 0 0-24zM9.05 8.15a1.35 1.35 0 0 1 1.9-1.9l4.8 4.8a1.35 1.35 0 0 1 0 1.9l-4.8 4.8a1.35 1.35 0 0 1-1.9-1.9L12.9 12z'/%3E%3C/svg%3E");
--mk2:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='32' height='48' viewBox='0 0 8 12'%3E%3Cpath d='M1.8 1.8L6 6l-4.2 4.2' fill='none' stroke='%23000' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")}
.nxt:after,.pod .pv:after,.rls .lk:after,.stg .lk:after,.plc .lk:after,.rkc:after,.lnb .lnh:after,.lnb div .r b:after,.lnb div a:not(.r) b:before,.todaycard .go:after,.samples .meta:after{content:"";flex:none;display:block;width:26px;height:26px;background:var(--ar,#A9B7C4);opacity:.6;-webkit-mask:var(--mk) center/100% 100% no-repeat;mask:var(--mk) center/100% 100% no-repeat;transition:transform .12s}
.nxt{display:flex;align-items:center;min-height:38px}.nxt:after,.pod .pv:after{margin-left:auto}
.pod .p2 .pv:after,.pod .p3 .pv:after{width:22px;height:22px}
.rls .lk:after{width:20px;height:20px;margin-left:-4px}
.nxc,.rkc{--ar:var(--cm)}.stg .lk,.plc .lk{--ar:var(--cd)}
.rkc,.samples .meta{position:relative}
.stg .lk:after,.plc .lk:after,.rkc:after,.samples .meta:after{position:absolute;right:11px}
.stg .lk:after,.plc .lk:after{width:22px;height:22px}
.stg .lk:after{top:calc(50% - 11px)}.stg .lk b{padding-right:22px}
.plc .lk:after{top:10px}.plc .lk th{padding-right:24px}
.rkc:after{top:14px}.samples .meta:after{right:16px;bottom:0}
.lnb .lnh{display:flex;align-items:center;justify-content:space-between;gap:8px}.lnb .lnh:after{width:20px;height:20px;background:var(--ct);opacity:.7}
.lnb div .r b:after,.lnb div a:not(.r) b:before{display:inline-block;width:18px;height:18px;vertical-align:-3px}
.lnb div .r b:after{margin-left:6px}.lnb div a:not(.r) b:before{margin-right:6px;transform:scaleX(-1)}
.todaycard .go{display:flex;align-items:center;justify-content:flex-end;gap:8px;background:none;color:var(--cd);padding:0;font-size:15px}
a:active .nxt:after,.pod .lk:active .pv:after,.rls .lk:active:after,.stg .lk:active:after,.plc .lk:active:after,.rkc:active:after,.lnb .lnh:active:after,.todaycard:active .go:after,.samples a:active .meta:after{transform:translateX(4px)}
.chips a:after,.fbtn:after,.more:after,.morelink a:after,.ib-go:after,.info .ln a:after,.nearbtn:after{content:"";display:inline-block;width:7px;height:10.5px;margin-left:7px;background:currentColor;opacity:.6;-webkit-mask:var(--mk2) center/100% 100% no-repeat;mask:var(--mk2) center/100% 100% no-repeat}
.fbtn.big:after,.more:after{opacity:1}.info .ln a:after{margin-left:0}
@media(max-width:340px){.pod .p2 .pv:after,.pod .p3 .pv:after{display:none}}@media(max-width:360px){.pod .p2 .pv:after,.pod .p3 .pv:after{width:18px;height:18px}}
`;

function init(tools) { T = tools; return module.exports; }
module.exports = { init, phr, phrSegs, h2two, CSS, LOOPS, LINE_INFO, RK, lineColor, themeVars, inkOn, splitLine, sign, story, megu, streetscape, stats, rankList, nextCards, lineCard, areaCard, townColor, areas, nearAreas, orderOf, around, rowList, lost, transfers, todayHooks, hook, linkStations, sentences };
