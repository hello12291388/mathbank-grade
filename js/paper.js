import { esc, rich, figureHtml } from './render.js';
import { TYPE_MAP, DIFF5 } from './generator.js';
export const THEMES = { blue: '#2563EB', green: '#059669', purple: '#7C3AED', mono: '#111827' };
export const SPLITS = [6, 8, 10, 12, 16];
export const TAGS = ['일반', '시험지', '연산', '오답'];
export function defaultSheetSettings() {
    return { name: '', grade: '', author: '', tag: '일반', school: '', showName: true, showScore: true, layout: 'basic', split: 8, space: 30,
        theme: 'blue', conceptPos: 'front', concepts: [], showPoints: false, showSource: true, checkbox: true, showHints: false, showQR: true };
}
const today = () => { const d = new Date(); return `${d.getFullYear()}. ${d.getMonth() + 1}. ${d.getDate()}.`; };
const figs = p => (p.figures || []).filter(f => !['desmos', 'geogebra', 'url'].includes(f.type)).map(figureHtml).join('');
const CIRC = '①②③④⑤⑥';
export function assignPoints(items, getP) {
    const base = { 1: 3, 2: 3.5, 3: 4, 4: 4.6, 5: 5.3 };
    const raw = items.map(it => { const p = getP(it.pid); return (base[p?.difficulty] || 4) + (p?.qtype === '서술형' ? 2 : 0); });
    const s = raw.reduce((a, b) => a + b, 0) || 1;
    const pts = raw.map(v => Math.round(v / s * 1000) / 10);
    if (pts.length)
        pts[pts.length - 1] = Math.round((pts[pts.length - 1] + 100 - pts.reduce((a, b) => a + b, 0)) * 10) / 10;
    return pts;
}
function header(st, sub, total, qr = '') {
    const c = THEMES[st.theme] || THEMES.blue;
    return `<header class="sh-head ${qr ? 'has-qr' : ''}" style="--tc:${c}"><div class="sh-l">
    <div class="sh-band"><span>${esc(st.tag || '학습지')} · ${esc(sub)}</span><span>${esc(st.grade || '')}</span></div>
    <div class="sh-row"><div><div class="sh-sub">${[st.school, st.author ? `출제 ${st.author}` : '', today()].filter(Boolean).map(esc).join(' · ')}</div><h1 class="sh-title">${esc(st.name || '수학 학습지')}</h1></div>
    <div class="sh-boxes">${st.showName ? '<div class="sh-box"><small>이름</small><span></span></div>' : ''}${st.showScore ? `<div class="sh-box"><small>점수</small><span>&nbsp;/ ${total}</span></div>` : ''}</div></div></div>${qr}
  </header>`;
}
function conceptCard(code) {
    const t = TYPE_MAP[code];
    if (!t)
        return '';
    return `<div class="sh-concept"><b>개념 ✦ ${esc(t.small)}</b><div>${rich(t.card || '')}</div></div>`;
}
function qBlock(p, n, st, pts) {
    const isSplit = st.layout === 'split';
    const space = isSplit ? 0 : p.qtype === '서술형' ? Math.max(st.space, 40) : p.choices?.length ? Math.min(st.space, 12) : st.space;
    const meta = st.showSource ? `<div class="sh-meta">${esc(p.typeName || p.unit || '')} · ${DIFF5[p.difficulty] || ''}${p.qtype === '서술형' ? ' · 서술형' : ''}</div>` : '';
    const chk = st.checkbox && st.layout === 'basic' ? '<span class="sh-chk">□맞음 □틀림 □다시</span>' : '';
    const ch = p.choices?.length ? `<ol class="sh-choices">${p.choices.map((c, i) => `<li>${CIRC[i]} ${rich(c)}</li>`).join('')}</ol>` : '';
    const hint = st.showHints && p.hints?.length ? `<div class="sh-hint">힌트 · ${rich(p.hints[0])}</div>` : '';
    const box = p.qtype === '서술형' && !isSplit ? `<div class="sh-essay" style="height:${space}mm"></div>` : space ? `<div style="height:${space}mm"></div>` : '';
    return `<div class="sh-q"><div class="sh-qh"><span class="sh-n">${n}</span>${pts != null ? `<span class="sh-pt">[${pts}점]</span>` : ''}${chk}</div><div class="sh-body">${rich(p.body)}</div>${figs(p)}${ch}${hint}${meta}${box}</div>`;
}
export function renderSheet(st, items, getP, part = 'all', qr = '') {
    const rows = items.map(it => getP(it.pid)).filter(Boolean);
    const pts = st.showPoints || st.layout === 'two' ? assignPoints(items, getP) : null;
    const total = pts ? 100 : rows.length;
    const c = THEMES[st.theme] || THEMES.blue;
    const out = [];
    if (part === 'all' || part === 'questions') {
        const conceptsFront = st.conceptPos === 'front' && st.concepts?.length ? `<section class="sh-concepts">${st.concepts.map(conceptCard).join('')}</section>` : '';
        const seenC = new Set();
        const blocks = rows.map((p, i) => {
            let pre = '';
            if (st.conceptPos === 'before' && st.concepts?.includes(p.typeCode) && !seenC.has(p.typeCode)) {
                seenC.add(p.typeCode);
                pre = conceptCard(p.typeCode);
            }
            return pre + qBlock(p, i + 1, st, pts ? pts[i] : null);
        });
        if (st.layout === 'split') {
            const N = st.split || 8;
            const cols = N <= 10 ? 2 : N === 12 ? 3 : 4;
            const rowsN = N / cols;
            for (let k = 0; k < blocks.length; k += N) {
                out.push(`<section class="paper sheet" style="--tc:${c}">${k === 0 ? header(st, '문제지', total, qr) + conceptsFront : ''}<div class="sh-split" style="grid-template-columns:repeat(${cols},1fr);grid-auto-rows:${Math.floor((k === 0 ? 225 : 262) / rowsN)}mm">${blocks.slice(k, k + N).join('')}</div></section>`);
            }
        }
        else {
            out.push(`<section class="paper sheet ${st.layout === 'two' ? 'two' : ''}" style="--tc:${c}">${header(st, st.layout === 'two' ? '시험지' : '문제지', total, qr)}${conceptsFront}<div class="sh-cols">${blocks.join('')}</div></section>`);
        }
    }
    if (part === 'all' || part === 'key') {
        out.push(`<section class="paper sheet" style="--tc:${c}">${header(st, '빠른 정답표', total)}<div class="sh-key">${rows.map((p, i) => `<div><b>${i + 1}</b><span>${rich(p.answer || '-')}</span></div>`).join('')}</div></section>`);
    }
    if (part === 'all' || part === 'solutions') {
        out.push(`<section class="paper sheet" style="--tc:${c}">${header(st, '상세 해설지', total)}<div class="sh-cols sh-sols">${rows.map((p, i) => `<div class="sh-sol"><div class="sh-qh"><span class="sh-n">${i + 1}</span><b>정답 ${rich(p.answer || '-')}</b></div><div class="sh-meta">${esc(p.typeName || p.unit || '')}</div>${(p.solutions || []).map(s => `<div><u>${esc(s.title)}</u><br>${rich(s.body)}</div>`).join('')}${p.pitfalls ? `<div class="sh-pit">⚠ ${rich(p.pitfalls)}</div>` : ''}</div>`).join('')}</div></section>`);
    }
    return out.join('');
}
