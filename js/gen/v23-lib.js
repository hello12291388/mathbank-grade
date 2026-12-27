import { svg, lab, txt, ln, dot, F, fr, gcd } from './core.js';
export { F, fr, gcd };
export const u = (n, unit) => `${n}\\,\\text{${unit}}`;
export const hm = min => { const h = Math.floor(min / 60), m = min % 60; return h && m ? `${h}시간 ${m}분` : h ? `${h}시간` : `${m}분`; };
export const xs = (ans, arr) => [...new Set(arr.map(String))].filter(v => v !== String(ans) && v !== 'NaN' && !/undefined|Infinity/.test(v));
export const dec = (x, k = 4) => String(+x.toFixed(k));
export const lcm2 = (a, b) => (a / gcd(a, b)) * b;
export const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
export function plot({ xmax, ymax, xstep = 1, ystep = 1, xl = 'x', yl = 'y', lines = [], dots = [], labels = [], w = 300, h = 220, xmin = 0, ymin = 0 }) {
    const L = 40, B = 30, T = 14, Rr = 16, W = w - L - Rr, H = h - B - T;
    const X = x => L + ((x - xmin) / (xmax - xmin)) * W, Y = y => T + H - ((y - ymin) / (ymax - ymin)) * H;
    let g = '';
    for (let x = xmin; x <= xmax + 1e-9; x += xstep)
        g += `<line x1="${X(x).toFixed(1)}" y1="${T}" x2="${X(x).toFixed(1)}" y2="${T + H}" stroke="#d6dbe3" stroke-width="0.8"/>` + txt(X(x), T + H + 14, +x.toFixed(4), 10);
    for (let y = ymin; y <= ymax + 1e-9; y += ystep)
        g += `<line x1="${L}" y1="${Y(y).toFixed(1)}" x2="${L + W}" y2="${Y(y).toFixed(1)}" stroke="#d6dbe3" stroke-width="0.8"/><text x="${L - 5}" y="${(Y(y) + 3.5).toFixed(1)}" text-anchor="end" font-size="10">${+y.toFixed(4)}</text>`;
    g += ln([L, T + H], [L + W + 8, T + H]) + ln([L, T + H], [L, T - 6]);
    g += `<text x="${L + W + 10}" y="${T + H + 4}" font-size="11">${xl}</text><text x="${L - 4}" y="${T - 2}" font-size="11" text-anchor="end">${yl}</text>`;
    const dash = ['', 'stroke-dasharray="6 4"', 'stroke-dasharray="2 3"'];
    lines.forEach((pts, i) => { g += `<polyline points="${pts.map(([x, y]) => `${X(x).toFixed(1)},${Y(y).toFixed(1)}`).join(' ')}" fill="none" stroke="#111" stroke-width="2" ${dash[i % 3]}/>`; });
    dots.forEach(([x, y]) => { g += dot([X(x), Y(y)], 3); });
    labels.forEach(([x, y, t]) => { g += `<text x="${(X(x) + 6).toFixed(1)}" y="${(Y(y) - 6).toFixed(1)}" font-size="12" font-weight="700">${t}</text>`; });
    return svg(g, w, h);
}
export function histo({ classes, freqs, w = 300, h = 220, poly = false, bars = true, xl = '', yl = '도수' }) {
    const L = 40, B = 30, T = 14, Rr = 16, W = w - L - Rr, H = h - B - T;
    const cw = classes[1] - classes[0];
    const x0 = classes[0] - (poly ? cw : 0), x1 = classes[classes.length - 1] + cw + (poly ? cw : 0);
    const ymax = Math.max(...freqs) + 1;
    const X = x => L + ((x - x0) / (x1 - x0)) * W, Y = y => T + H - (y / ymax) * H;
    let g = '';
    for (let y = 0; y <= ymax; y++)
        g += `<line x1="${L}" y1="${Y(y).toFixed(1)}" x2="${L + W}" y2="${Y(y).toFixed(1)}" stroke="#d6dbe3" stroke-width="0.8"/><text x="${L - 5}" y="${(Y(y) + 3.5).toFixed(1)}" text-anchor="end" font-size="10">${y}</text>`;
    if (bars)
        classes.forEach((c, i) => { g += `<rect x="${X(c).toFixed(1)}" y="${Y(freqs[i]).toFixed(1)}" width="${(X(c + cw) - X(c)).toFixed(1)}" height="${(Y(0) - Y(freqs[i])).toFixed(1)}" fill="#e8edf5" stroke="#111" stroke-width="1"/>`; });
    for (let x = x0; x <= x1 + 1e-9; x += cw)
        g += txt(X(x), T + H + 14, x, 10);
    if (poly) {
        const pts = [[x0 + cw / 2, 0], ...classes.map((c, i) => [c + cw / 2, freqs[i]]), [x1 - cw / 2, 0]];
        g += `<polyline points="${pts.map(([x, y]) => `${X(x).toFixed(1)},${Y(y).toFixed(1)}`).join(' ')}" fill="none" stroke="#111" stroke-width="2"/>`;
        pts.forEach(p => { g += dot([X(p[0]), Y(p[1])], 2.6); });
    }
    g += ln([L, T + H], [L + W + 6, T + H]) + ln([L, T + H], [L, T - 6]) + `<text x="${L + W + 8}" y="${T + H + 4}" font-size="11">${xl}</text><text x="${L - 4}" y="${T - 2}" font-size="11" text-anchor="end">${yl}</text>`;
    return svg(g, w, h);
}
export function numberLine(pts, lo, hi, w = 300) {
    const L = 16, W = w - 32, X = x => L + ((x - lo) / (hi - lo)) * W;
    let g = ln([L - 6, 40], [L + W + 6, 40]);
    for (let x = lo; x <= hi; x++)
        g += `<line x1="${X(x).toFixed(1)}" y1="36" x2="${X(x).toFixed(1)}" y2="44" stroke="#111"/>` + ((x - lo) % (hi - lo > 16 ? 2 : 1) === 0 ? txt(X(x), 58, x, 10) : '');
    pts.forEach(([x, t]) => { g += dot([X(x), 40], 3.5) + lab(X(x), 26, t); });
    return svg(g, w, 70);
}
export { svg, lab, txt, ln, dot };
const BAT_DIGIT = { 0: 'ㅇ', 1: 'ㄹ', 2: '', 3: 'ㅁ', 4: '', 5: '', 6: 'ㄱ', 7: 'ㄹ', 8: 'ㄹ', 9: '' };
const BAT_LETTER = { l: 'ㄹ', m: 'ㅁ', n: 'ㄴ', L: 'ㄹ', M: 'ㅁ', N: 'ㄴ' };
const UNIT_BAT = { 원: 'ㄴ', 명: 'ㅇ', 분: 'ㄴ', 시간: 'ㄴ', 개: '', 가지: '', 자리: '', 초: '', g: 'ㅁ', kg: 'ㅁ', mg: 'ㅁ', m: '', cm: '', km: '', mm: '', 'km/h': '', L: '', mL: '' };
export function lastSound(tex) {
    let t = String(tex).trim();
    for (let k = 0; k < 6; k++) {
        const fr2 = /\\d?frac\{([^{}]*)\}\{[^{}]*\}\s*$/.exec(t);
        if (fr2 && /\}\s*$/.test(t) && t.trim().endsWith('}')) {
            t = fr2[1];
            continue;
        }
        const tx = /\\text\{([^}]*)\}\s*$/.exec(t);
        if (tx) {
            const w = tx[1].trim();
            if (w in UNIT_BAT)
                return UNIT_BAT[w];
            const c = w.at(-1);
            if (/[가-힣]/.test(c))
                return (c.charCodeAt(0) - 0xac00) % 28 ? 'x' : '';
            t = w;
            continue;
        }
        if (/\^\{\\circ\}\s*$|\\circ\s*$/.test(t))
            return '';
        if (/\\%\s*$|%\s*$/.test(t))
            return '';
        if (/\\pi\s*$/.test(t))
            return '';
        if (/\^\{?2\}?\s*$/.test(t))
            return 'ㄱ';
        if (/\\(cdots|dots)\s*$/.test(t))
            return '';
        const sq = /\\sqrt\{([^{}]*)\}\s*$/.exec(t);
        if (sq) {
            t = sq[1];
            continue;
        }
        if (/[)}\]]\s*$/.test(t)) {
            t = t.replace(/\\right\)|\\right\]|[)}\]]\s*$/, '').replace(/\\right$/, '');
            continue;
        }
        break;
    }
    const m = /([0-9A-Za-z])[^0-9A-Za-z]*$/.exec(t);
    if (!m)
        return '';
    const c = m[1];
    if (/[0-9]/.test(c))
        return BAT_DIGIT[c];
    return BAT_LETTER[c] || '';
}
const PAIR = { 을: ['을', '를'], 를: ['을', '를'], 이: ['이', '가'], 가: ['이', '가'], 은: ['은', '는'], 는: ['은', '는'], 과: ['과', '와'], 와: ['과', '와'], 으로: ['으로', '로'], 로: ['으로', '로'] };
export function josa(text) {
    if (text == null)
        return text;
    return String(text).replace(/(\$[^$]+\$)(으로|을|를|이|가|은|는|과|와|로)(?=[\s.,)·:?!]|$)/g, (all, mth, p) => {
        const b = lastSound(mth.slice(1, -1));
        const [withB, noB] = PAIR[p];
        if (p === '으로' || p === '로')
            return mth + (b && b !== 'ㄹ' ? '으로' : '로');
        return mth + (b ? withB : noB);
    });
}
