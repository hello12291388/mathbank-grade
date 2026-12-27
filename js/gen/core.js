export { rng, gcd, lcm, fact, C, F, poly, sqrtSimp } from './legacy.js';
import { F, sqrtSimp } from './legacy.js';
export const fr = (n, d = 1) => new F(n, d);
export const sum = a => a.reduce((s, v) => s + v, 0);
export const ro = n => (/[360]$/.test(String(n)) ? '으로' : '로');
export const ga = n => (/[013678]$/.test(String(n)) ? '이' : '가');
export const eun = n => (/[013678]$/.test(String(n)) ? '은' : '는');
export const sg = (n, t = '') => { if (n === 0)
    return ''; const a = Math.abs(n); return `${n < 0 ? '-' : '+'} ${a === 1 && t ? '' : a}${t}`; };
export const lead = (n, t = '') => (n === 1 && t ? t : n === -1 && t ? `-${t}` : `${n}${t}`);
export const texSqrt = (c, r) => (r === 1 ? `${c}` : `${c === 1 ? '' : c === -1 ? '-' : c}\\sqrt{${r}}`);
export const texSqrtN = n => { const [o, i] = sqrtSimp(n); return texSqrt(o, i); };
export const fracSqrt = (f, r) => { f = F.of(f); if (r === 1)
    return f.tex(); if (f.d === 1)
    return texSqrt(f.n, r); return `${f.n < 0 ? '-' : ''}\\frac{${Math.abs(f.n) === 1 ? '' : Math.abs(f.n)}\\sqrt{${r}}}{${f.d}}`; };
export const piTex = f => { f = F.of(f); if (f.n === 0)
    return '0'; if (f.d === 1)
    return `${f.n === 1 ? '' : f.n === -1 ? '-' : f.n}\\pi`; return `\\frac{${f.n}}{${f.d}}\\pi`; };
export function mono(c, vars) {
    c = F.of(c);
    const vs = Object.entries(vars).filter(([, e]) => e !== 0).map(([v, e]) => (e === 1 ? v : `${v}^{${e}}`)).join('');
    if (c.n === 0)
        return '0';
    if (!vs)
        return c.tex();
    if (c.eq(1))
        return vs;
    if (c.eq(-1))
        return `-${vs}`;
    return c.tex() + vs;
}
export function lin(terms) {
    let s = '';
    for (const [c0, t] of terms) {
        const c = F.of(c0);
        if (c.n === 0)
            continue;
        const neg = c.n < 0, ab = neg ? c.neg() : c;
        const co = t && ab.eq(1) ? '' : ab.tex();
        s += (s ? (neg ? ' - ' : ' + ') : neg ? '-' : '') + co + t;
    }
    return s || '0';
}
export const deg = '^{\\circ}';
export const TRIPLES = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [6, 8, 10], [9, 12, 15], [20, 21, 29], [12, 16, 20], [9, 40, 41]];
export const svg = (inner, w = 260, h = 200) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" font-family="serif" font-size="13" style="background:#fff">${inner}</svg>`;
export const lab = (x, y, t, a = 'middle') => `<text x="${(+x).toFixed(1)}" y="${(+y).toFixed(1)}" text-anchor="${a}" font-style="italic">${t}</text>`;
export const txt = (x, y, t, s = 11) => `<text x="${(+x).toFixed(1)}" y="${(+y).toFixed(1)}" text-anchor="middle" font-size="${s}">${t}</text>`;
export const ln = (a, b, ex = '') => `<line x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${b[0].toFixed(1)}" y2="${b[1].toFixed(1)}" stroke="#111" stroke-width="1.5" ${ex}/>`;
export const pg = (pts, fill = 'none') => `<polygon points="${pts.map(p => p.map(v => v.toFixed(1)).join(',')).join(' ')}" fill="${fill}" stroke="#111" stroke-width="1.5"/>`;
export const circ = (c, r, ex = 'fill="none"') => `<circle cx="${c[0].toFixed(1)}" cy="${c[1].toFixed(1)}" r="${r.toFixed(1)}" stroke="#111" stroke-width="1.5" ${ex}/>`;
export const dot = (p, r = 3) => `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${r}" fill="#111"/>`;
export const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
export const polar = (c, r, degA) => [c[0] + r * Math.cos(degA * Math.PI / 180), c[1] - r * Math.sin(degA * Math.PI / 180)];
export const rightMark = (p, ux, uy, s = 10) => `<polyline points="${(p[0] + ux[0] * s).toFixed(1)},${(p[1] + ux[1] * s).toFixed(1)} ${(p[0] + ux[0] * s + uy[0] * s).toFixed(1)},${(p[1] + ux[1] * s + uy[1] * s).toFixed(1)} ${(p[0] + uy[0] * s).toFixed(1)},${(p[1] + uy[1] * s).toFixed(1)}" fill="none" stroke="#111"/>`;
export function triSvg(P, names = ['A', 'B', 'C'], extra = '') {
    const cx = (P[0][0] + P[1][0] + P[2][0]) / 3, cy = (P[0][1] + P[1][1] + P[2][1]) / 3;
    const L = P.map((p, i) => { const dx = p[0] - cx, dy = p[1] - cy, d = Math.hypot(dx, dy) || 1; return lab(p[0] + dx / d * 13, p[1] + dy / d * 13 + 4, names[i]); }).join('');
    return svg(pg(P) + extra + L, 260, 200);
}
export const TYPES = [];
let ctx = {};
const counters = {};
export function U(sem, big, midU, area) { ctx = { sem, big, mid: midU, area }; }
export function S(small, card) { ctx.small = small; ctx.card = card; }
export function T(name, meta, fn) {
    const key = `${ctx.sem}|${ctx.big}|${ctx.mid}`;
    counters[key] = (counters[key] || 0) + 1;
    const semCode = ctx.sem.replace('중', '').replace('-', '').replace('심화', '4');
    const bigNo = (ctx.big.match(/^([ⅠⅡⅢⅣⅤⅥⅦⅧ]+)/) || [, ''])[1];
    const roman = { Ⅰ: 1, Ⅱ: 2, Ⅲ: 3, Ⅳ: 4, Ⅴ: 5, Ⅵ: 6, Ⅶ: 7, Ⅷ: 8 }[bigNo] || 0;
    const midNo = parseInt(ctx.mid, 10) || 1;
    const code = `T${semCode}-${roman}${midNo}-${String(counters[key]).padStart(2, '0')}`;
    TYPES.push({
        code, name, sem: ctx.sem, grade: ctx.sem.startsWith('심화') ? '심화' : ctx.sem.slice(0, 2), big: ctx.big, mid: ctx.mid, small: ctx.small,
        area: meta.area || ctx.area, d: meta.d, rate: meta.rate, core: !!meta.core, calc: !!meta.calc, card: meta.card || ctx.card, fn,
        ...(meta.since ? { since: meta.since } : {}), ...(meta.pid ? { pid: meta.pid } : {}), ...(meta.noAuto ? { noAuto: true } : {}), ...(meta.tag ? { tag: meta.tag } : {}),
    });
    return code;
}
export const EXT = {};
export function X(parent, meta, fn) { (EXT[parent] ||= []).push({ parent, pid: meta.pid, name: meta.name, d: meta.d, rate: meta.rate, noAuto: !!meta.noAuto, tag: meta.tag || '', fn }); }
import { genByKey } from './legacy.js';
export function LG(key, Lr, Ls = Lr, La = Ls) {
    return (R, o) => {
        const L = o.k === 2 ? La : o.k === 1 ? Ls : Lr;
        const out = genByKey[key].make(R, L);
        if (!out || !out.body)
            return null;
        return { q: out.body, a: out._fix ?? out.answer, x: out.distract, h: out.hints, s: (out.steps || '') + (out.extra || ''), s2: out.solutions2, p: out.pitfalls, fig: out.figures };
    };
}
