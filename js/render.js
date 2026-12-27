export const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export function rich(text) {
    let h = esc(text);
    h = h.split(/(\$\$[\s\S]+?\$\$|\$[^$]+?\$)/g).map((seg, i) => i % 2 ? seg : seg.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/[①②③④⑤⑥⑦]/g, c => `<span class="cn" aria-label="${'①②③④⑤⑥⑦'.indexOf(c) + 1}번">${'①②③④⑤⑥⑦'.indexOf(c) + 1}</span>`)).join('');
    return h.replace(/\n/g, '<br>');
}
const DELIMS = [
    { left: '$$', right: '$$', display: true },
    { left: '\\[', right: '\\]', display: true },
    { left: '$', right: '$', display: false },
    { left: '\\(', right: '\\)', display: false },
];
export function renderMath(el) {
    if (!el || !window.renderMathInElement)
        return;
    try {
        window.renderMathInElement(el, { delimiters: DELIMS, throwOnError: false, strict: 'ignore', trust: false, ignoredClasses: ['no-math'] });
    }
    catch (e) {
        console.warn(e);
    }
    requestAnimationFrame(() => fitWide(el));
}
export function fitWide(root) {
    if (!root || !root.querySelectorAll)
        return;
    for (const d of root.querySelectorAll('.katex-display:not([data-fit])')) {
        d.dataset.fit = '1';
        if (d.scrollWidth <= d.clientWidth + 1)
            continue;
        const tex = d.querySelector('annotation[encoding="application/x-tex"]')?.textContent;
        if (tex && !/\\begin\{|\\\\/.test(tex)) {
            const w = document.createElement('div');
            w.className = 'katex-wrap';
            w.dataset.fit = '1';
            try {
                w.innerHTML = window.katex.renderToString(`\\displaystyle ${tex}`, { throwOnError: false, displayMode: false, strict: 'ignore' });
            }
            catch {
                continue;
            }
            d.replaceWith(w);
            if (w.scrollWidth <= w.clientWidth + 1)
                continue;
            const parts = splitTopCommas(tex);
            if (parts.length > 2) {
                try {
                    w.innerHTML = parts.map((t, i) => `<span class="kw-item">${window.katex.renderToString(`\\displaystyle ${t}${i < parts.length - 1 ? ',' : ''}`, { throwOnError: false, displayMode: false, strict: 'ignore' })}</span>`).join(' ');
                }
                catch {
                    w.replaceWith(d);
                    continue;
                }
                if (w.scrollWidth <= w.clientWidth + 1)
                    continue;
            }
            w.replaceWith(d);
        }
        d.classList.add('wide');
        d.setAttribute('tabindex', '0');
        d.setAttribute('role', 'button');
        d.setAttribute('aria-label', '긴 수식 — 밀어서 보거나 눌러서 확대');
        const upd = () => d.classList.toggle('at-end', d.scrollLeft + d.clientWidth >= d.scrollWidth - 2);
        upd();
        d.addEventListener('scroll', upd, { passive: true });
        const open = () => {
            const o = document.createElement('div');
            o.className = 'mz';
            o.setAttribute('role', 'dialog');
            o.setAttribute('aria-label', '수식 확대 보기');
            o.innerHTML = `<div class="mz-in">${d.innerHTML}</div><button class="btn mz-x" aria-label="닫기">닫기</button>`;
            o.querySelector('.mz-x').onclick = () => o.remove();
            o.addEventListener('keydown', e => { if (e.key === 'Escape')
                o.remove(); });
            document.body.appendChild(o);
            o.querySelector('.mz-x').focus();
        };
        let sx = 0;
        d.addEventListener('pointerdown', e => { sx = e.clientX; });
        d.addEventListener('click', e => { if (Math.abs(e.clientX - sx) < 6)
            open(); });
        d.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            open();
        } });
    }
}
export function texToHtml(tex, display = false) {
    try {
        return window.katex.renderToString(tex, { throwOnError: false, displayMode: display, strict: 'ignore' });
    }
    catch {
        return esc(tex);
    }
}
export function sanitizeSvg(svgText) {
    try {
        const doc = new DOMParser().parseFromString(svgText, 'image/svg+xml');
        const svg = doc.documentElement;
        if (!svg || svg.nodeName.toLowerCase() !== 'svg' || doc.querySelector('parsererror'))
            return '';
        svg.querySelectorAll('script,foreignObject,iframe,object,embed').forEach(n => n.remove());
        svg.querySelectorAll('*').forEach(n => {
            for (const a of [...n.attributes]) {
                if (/^on/i.test(a.name) || (/href$/i.test(a.name) && /^\s*javascript:/i.test(a.value)))
                    n.removeAttribute(a.name);
            }
        });
        if (!svg.getAttribute('viewBox') && svg.getAttribute('width') && svg.getAttribute('height')) {
            svg.setAttribute('viewBox', `0 0 ${parseFloat(svg.getAttribute('width'))} ${parseFloat(svg.getAttribute('height'))}`);
        }
        return new XMLSerializer().serializeToString(svg);
    }
    catch {
        return '';
    }
}
export function compileExpr(src) {
    const s = String(src).replace(/\s+/g, '').replace(/·|×/g, '*').replace(/÷/g, '/').replace(/−/g, '-').replace(/\*\*/g, '^').replace(/^y=/, '');
    const toks = [];
    const re = /(\d+\.?\d*|\.\d+)|([a-zA-Z]+)|([+\-*/^(),|])/g;
    let m, pos = 0;
    while ((m = re.exec(s))) {
        if (m.index !== pos)
            throw new Error('알 수 없는 문자: ' + s.slice(pos, m.index));
        pos = re.lastIndex;
        if (m[1])
            toks.push({ t: 'n', v: parseFloat(m[1]) });
        else if (m[2]) {
            let w = m[2];
            while (w) {
                const f = ['sqrt', 'sin', 'cos', 'tan', 'abs', 'log', 'ln', 'exp', 'pi', 'x', 'e'].find(k => w.startsWith(k));
                if (!f)
                    throw new Error('알 수 없는 이름: ' + w);
                toks.push({ t: 'id', v: f });
                w = w.slice(f.length);
            }
        }
        else
            toks.push({ t: 'op', v: m[3] });
    }
    if (pos !== s.length)
        throw new Error('해석 실패');
    let i = 0;
    const peek = () => toks[i], eat = v => { if (toks[i]?.v === v) {
        i++;
        return true;
    } return false; };
    const FN = { sqrt: Math.sqrt, sin: Math.sin, cos: Math.cos, tan: Math.tan, abs: Math.abs, log: Math.log10, ln: Math.log, exp: Math.exp };
    const startsPrimary = tk => tk && (tk.t === 'n' || tk.t === 'id' || tk.v === '(');
    function expr() {
        let a = term();
        for (;;) {
            if (eat('+')) {
                const l = a, r = term();
                a = x => l(x) + r(x);
            }
            else if (eat('-')) {
                const l = a, r = term();
                a = x => l(x) - r(x);
            }
            else
                return a;
        }
    }
    function term() {
        let a = unary();
        for (;;) {
            if (eat('*')) {
                const l = a, r = unary();
                a = x => l(x) * r(x);
            }
            else if (eat('/')) {
                const l = a, r = unary();
                a = x => l(x) / r(x);
            }
            else if (startsPrimary(peek())) {
                const l = a, r = power();
                a = x => l(x) * r(x);
            }
            else
                return a;
        }
    }
    function unary() {
        if (eat('-')) {
            const a = unary();
            return x => -a(x);
        }
        if (eat('+'))
            return unary();
        return power();
    }
    function power() {
        const b = primary();
        if (eat('^')) {
            const e = unary();
            return x => Math.pow(b(x), e(x));
        }
        return b;
    }
    function primary() {
        const tk = toks[i++];
        if (!tk)
            throw new Error('식이 끝나지 않음');
        if (tk.t === 'n')
            return () => tk.v;
        if (tk.v === '(') {
            const a = expr();
            if (!eat(')'))
                throw new Error(') 누락');
            return a;
        }
        if (tk.v === '|') {
            const a = expr();
            if (!eat('|'))
                throw new Error('| 누락');
            return x => Math.abs(a(x));
        }
        if (tk.t === 'id') {
            if (tk.v === 'x')
                return x => x;
            if (tk.v === 'pi')
                return () => Math.PI;
            if (tk.v === 'e')
                return () => Math.E;
            const f = FN[tk.v];
            if (!eat('(')) {
                const a = power();
                return x => f(a(x));
            }
            const a = expr();
            if (!eat(')'))
                throw new Error(') 누락');
            return x => f(a(x));
        }
        throw new Error('예상치 못한 기호: ' + tk.v);
    }
    const f = expr();
    if (i < toks.length)
        throw new Error('해석 못한 부분: ' + toks.slice(i).map(t => t.v).join(''));
    return f;
}
const COLORS = ['#2f4bd8', '#d0612f', '#1f8a4c', '#9b2a8e'];
export function plotSvg(fig) {
    const exprs = String(fig.value).split(';').map(s => s.trim()).filter(Boolean);
    let fns;
    try {
        fns = exprs.map(compileExpr);
    }
    catch (e) {
        return `<div class="muted">그래프 식 오류: ${esc(e.message)}</div>`;
    }
    const xmin = Number.isFinite(fig.xmin) ? fig.xmin : -5, xmax = Number.isFinite(fig.xmax) ? fig.xmax : 5;
    const N = 400, xs = Array.from({ length: N + 1 }, (_, k) => xmin + (xmax - xmin) * k / N);
    const ys = fns.map(f => xs.map(x => { const y = f(x); return Number.isFinite(y) ? y : NaN; }));
    let ymin = fig.ymin, ymax = fig.ymax;
    if (!Number.isFinite(ymin) || !Number.isFinite(ymax)) {
        const all = ys.flat().filter(Number.isFinite).sort((a, b) => a - b);
        const lo = all[Math.floor(all.length * 0.03)] ?? -5, hi = all[Math.ceil(all.length * 0.97) - 1] ?? 5;
        const pad = Math.max(1, (hi - lo) * 0.12);
        if (!Number.isFinite(ymin))
            ymin = Math.min(lo - pad, -1);
        if (!Number.isFinite(ymax))
            ymax = Math.max(hi + pad, 1);
    }
    const W = 320, H = 240, P = 22;
    const sx = x => P + (x - xmin) / (xmax - xmin) * (W - 2 * P);
    const sy = y => H - P - (y - ymin) / (ymax - ymin) * (H - 2 * P);
    const step = v => { const r = v / 8, p = Math.pow(10, Math.floor(Math.log10(r))); return [1, 2, 5, 10].map(k => k * p).find(k => k >= r) || p; };
    const gx = step(xmax - xmin), gy = step(ymax - ymin);
    let g = '';
    for (let x = Math.ceil(xmin / gx) * gx; x <= xmax + 1e-9; x += gx) {
        g += `<line x1="${sx(x)}" y1="${P}" x2="${sx(x)}" y2="${H - P}" stroke="#ccd" stroke-width=".5"/>`;
        if (Math.abs(x) > 1e-9)
            g += `<text x="${sx(x)}" y="${Math.min(H - P, Math.max(P, sy(0))) + 11}" font-size="8" text-anchor="middle" fill="#667">${+x.toFixed(4)}</text>`;
    }
    for (let y = Math.ceil(ymin / gy) * gy; y <= ymax + 1e-9; y += gy) {
        g += `<line x1="${P}" y1="${sy(y)}" x2="${W - P}" y2="${sy(y)}" stroke="#ccd" stroke-width=".5"/>`;
        if (Math.abs(y) > 1e-9)
            g += `<text x="${Math.min(W - P, Math.max(P, sx(0))) - 3}" y="${sy(y) + 3}" font-size="8" text-anchor="end" fill="#667">${+y.toFixed(4)}</text>`;
    }
    const ax = [];
    if (ymin <= 0 && ymax >= 0)
        ax.push(`<line x1="${P}" y1="${sy(0)}" x2="${W - P + 6}" y2="${sy(0)}" stroke="#333" stroke-width="1" marker-end="url(#ar)"/><text x="${W - P + 4}" y="${sy(0) - 5}" font-size="10" font-style="italic">x</text>`);
    if (xmin <= 0 && xmax >= 0)
        ax.push(`<line x1="${sx(0)}" y1="${H - P}" x2="${sx(0)}" y2="${P - 6}" stroke="#333" stroke-width="1" marker-end="url(#ar)"/><text x="${sx(0) + 5}" y="${P - 2}" font-size="10" font-style="italic">y</text><text x="${sx(0) - 4}" y="${sy(0) + 11}" font-size="9" text-anchor="end">O</text>`);
    const paths = ys.map((arr, k) => {
        let d = '', pen = false;
        arr.forEach((y, j) => {
            const ok = Number.isFinite(y) && y > ymin - (ymax - ymin) && y < ymax + (ymax - ymin);
            const jump = pen && Math.abs(y - arr[j - 1]) > (ymax - ymin) * 0.8;
            if (!ok || jump) {
                pen = false;
                if (!ok)
                    return;
            }
            d += `${pen ? 'L' : 'M'}${sx(xs[j]).toFixed(1)},${sy(y).toFixed(1)}`;
            pen = true;
        });
        return `<path d="${d}" fill="none" stroke="${COLORS[k % 4]}" stroke-width="2" clip-path="url(#clip)"/>`;
    }).join('');
    const pts = (fig.points || []).map(([x, y, lab]) => `<circle cx="${sx(x)}" cy="${sy(y)}" r="3" fill="#111"/>${lab ? `<text x="${sx(x) + 5}" y="${sy(y) - 5}" font-size="10">${esc(lab)}</text>` : ''}`).join('');
    const legend = exprs.length > 1 ? exprs.map((e, k) => `<text x="${P + 4}" y="${P + 12 + k * 12}" font-size="9" fill="${COLORS[k % 4]}">y = ${esc(e)}</text>`).join('') : '';
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" style="background:#fff;border-radius:8px" font-family="serif"><defs><marker id="ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0L10,5L0,10z" fill="#333"/></marker><clipPath id="clip"><rect x="${P}" y="${P}" width="${W - 2 * P}" height="${H - 2 * P}"/></clipPath></defs>${g}${ax.join('')}${paths}${pts}${legend}</svg>`;
}
export function embedUrl(fig) {
    const v = fig.value.trim();
    if (fig.type === 'desmos') {
        if (/^https?:/.test(v))
            return v.includes('?') ? v : v + '?embed';
        return `https://www.desmos.com/calculator/${encodeURIComponent(v)}?embed`;
    }
    if (fig.type === 'geogebra') {
        if (/^https?:/.test(v)) {
            const id = v.match(/\/m\/([\w]+)|\/material\/(?:show|iframe)\/id\/([\w]+)|\/(?:calculator|graphing|geometry)\/([\w]+)/);
            return id ? `https://www.geogebra.org/material/iframe/id/${id[1] || id[2] || id[3]}` : v;
        }
        return `https://www.geogebra.org/material/iframe/id/${encodeURIComponent(v)}`;
    }
    return v;
}
export function figureHtml(fig) {
    const cap = fig.caption ? `<div class="cap">${rich(fig.caption)}</div>` : '';
    switch (fig.type) {
        case 'svg': return `<div class="figure">${sanitizeSvg(fig.value)}${cap}</div>`;
        case 'plot': return `<div class="figure">${plotSvg(fig)}${cap}</div>`;
        case 'image': return `<div class="figure"><img src="${esc(fig.value)}" alt="">${cap}</div>`;
        case 'desmos':
        case 'geogebra': {
            const url = embedUrl(fig);
            return `<div class="figure fig-online"><div class="reveal" data-embed="${esc(url)}">📈 ${fig.type === 'desmos' ? 'Desmos' : 'GeoGebra'} 그래프 불러오기 (인터넷 필요)</div><a class="small" href="${esc(fig.value.startsWith('http') ? fig.value : url)}" target="_blank" rel="noopener">외부 앱/브라우저로 열기 ↗</a>${cap}</div>`;
        }
        default: return `<div class="figure fig-online"><a href="${esc(fig.value)}" target="_blank" rel="noopener">자료 링크 열기 ↗</a>${cap}</div>`;
    }
}
export function splitTopCommas(tex) {
    const out = [];
    let dep = 0, cur = '';
    for (let i = 0; i < tex.length; i++) {
        const c = tex[i];
        if (c === '\\' && i + 1 < tex.length) {
            cur += c + tex[i + 1];
            i++;
            continue;
        }
        if ('({['.includes(c))
            dep++;
        else if (')}]'.includes(c))
            dep--;
        if (c === ',' && dep === 0) {
            out.push(cur);
            cur = '';
            continue;
        }
        cur += c;
    }
    out.push(cur);
    return out.map(t => t.replace(/^(\s|\\[ ,;:!]|\\q?quad)+|(\s|\\[ ,;:!]|\\q?quad)+$/g, '').trim()).filter(Boolean);
}
if (typeof window !== 'undefined' && window.matchMedia) {
    try {
        window.matchMedia('print').addEventListener('change', e => {
            if (!e.matches)
                return;
            for (const d of document.querySelectorAll('.katex-display[data-fit]:not(.wide)'))
                delete d.dataset.fit;
            fitWide(document.body);
        });
    }
    catch { }
}
