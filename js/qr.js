const qrcode = null;
import { fromGenId } from './generator.js';
import { sigOf } from './dedupe.js';
export const WEB = { url: 'https://hello12291388.github.io/mathbank-grade/' };
export const QR_HEAD = 'MATHBANK://S/', QR_MAX = 60;
const A32 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567', VAR = ['rep', 'twin', 'sim', 'adv', 'calc'];
export const hash32 = s => { let h = 0x811c9dc5; for (const c of new TextEncoder().encode(String(s))) {
    h ^= c;
    h = Math.imul(h, 0x01000193) >>> 0;
} return h >>> 0; };
const chkOf = p => hash32(sigOf(p) + (p.choices?.length ? JSON.stringify(p.choices) : '')) & 0xff;
const crc16 = a => { let c = 0xffff; for (const b of a) {
    c ^= b << 8;
    for (let i = 0; i < 8; i++)
        c = c & 0x8000 ? ((c << 1) ^ 0x1021) & 0xffff : (c << 1) & 0xffff;
} return c; };
class Bits {
    constructor(b = []) { this.b = b; this.n = 0; }
    put(v, k) { for (let i = k - 1; i >= 0; i--) {
        if (this.n % 8 === 0)
            this.b.push(0);
        if (Math.floor(v / 2 ** i) % 2)
            this.b[this.b.length - 1] |= 128 >> (this.n % 8);
        this.n++;
    } }
    get(k) { let v = 0; for (let i = 0; i < k; i++) {
        const y = this.n >> 3;
        if (y >= this.b.length)
            throw new Error('짧음');
        v = v * 2 + ((this.b[y] >> (7 - (this.n % 8))) & 1);
        this.n++;
    } return v; }
    str(s, max) { let a = [...new TextEncoder().encode(s)]; while (a.length > max) {
        s = [...s].slice(0, -1).join('');
        a = [...new TextEncoder().encode(s)];
    } this.put(a.length, 6); a.forEach(x => this.put(x, 8)); }
    gstr() { const n = this.get(6); return new TextDecoder().decode(new Uint8Array(Array.from({ length: n }, () => this.get(8)))); }
}
const b32 = a => { let o = '', v = 0, n = 0; for (const x of a) {
    v = (v << 8) | x;
    n += 8;
    while (n >= 5) {
        o += A32[(v >>> (n - 5)) & 31];
        n -= 5;
    }
    v &= (1 << n) - 1;
} return n ? o + A32[(v << (5 - n)) & 31] : o; };
const un32 = s => { const a = []; let v = 0, n = 0; for (const c of s) {
    const i = A32.indexOf(c);
    if (i < 0)
        throw new Error('글자');
    v = (v << 5) | i;
    n += 5;
    if (n >= 8) {
        a.push((v >>> (n - 8)) & 255);
        n -= 8;
    }
    v &= (1 << n) - 1;
} return a; };
function genInfo(p) { const m = /^G-T(\d+)-(\d+)-(\d+)-(rep|twin|sim|adv|calc|x\d+)-(\d+)$/.exec(p.id); if (!m || +m[5] >= 2 ** 32 || m[1].length > 2)
    return null; const ch = !!p.choices?.length, q = fromGenId(p.id, { choices: ch }); if (!q || chkOf(q) !== chkOf(p))
    return null; return { a: +m[1], one: m[1].length === 1, b: +m[2], c: +m[3], v: m[4], seed: +m[5], ch, chk: chkOf(p) }; }
export function packSheet(sh, getP) {
    const ps = sh.items.map(i => getP(i.pid)).filter(Boolean), full = ps.length <= QR_MAX, w = new Bits();
    w.put(1, 4);
    w.put(full ? 1 : 0, 1);
    w.put(sh.showPoints || sh.layout === 'two' ? 1 : 0, 1);
    w.put(['일반', '시험지', '연산', '오답'].indexOf(sh.tag) & 3, 2);
    w.str(sh.id, 40);
    w.str(sh.name || '학습지', 42);
    w.put(ps.length, 8);
    w.put(hash32(ps.map(p => p.id).join()), 32);
    if (full)
        for (const p of ps) {
            const g = genInfo(p);
            w.put(g ? 1 : 0, 1);
            if (g) {
                w.put(g.one ? 1 : 0, 1);
                w.put(g.a, 7);
                w.put(g.b, 7);
                w.put(g.c, 7);
                w.put(g.v[0] === 'x' ? 5 + +g.v.slice(1) : VAR.indexOf(g.v), 4);
                w.put(g.seed, 32);
                w.put(g.ch ? 1 : 0, 1);
                w.put(g.chk, 8);
            }
            else
                w.put(hash32(p.id), 32);
        }
    const a = w.b, c = crc16(a);
    return (WEB.url && full ? `${WEB.url}#` : QR_HEAD) + b32([...a, c >> 8, c & 255]);
}
export function readSheet(text) {
    let t = String(text || '').trim().replace(/\?A=.*$/is, '').toUpperCase();
    const web = WEB.url && `${WEB.url}#`.toUpperCase();
    if (web && t.startsWith(web))
        t = QR_HEAD + t.slice(web.length);
    if (!t.startsWith(QR_HEAD))
        return null;
    let a;
    try {
        a = un32(t.slice(QR_HEAD.length));
    }
    catch {
        throw new Error('QR을 제대로 읽지 못했어요. 다시 찍어 주세요');
    }
    const c = a.splice(-2);
    if (a.length < 8 || crc16(a) !== ((c[0] << 8) | c[1]))
        throw new Error('QR을 제대로 읽지 못했어요. 다시 찍어 주세요');
    const r = new Bits(a), v = r.get(4);
    if (v !== 1)
        throw new Error('더 새로운 앱에서 만든 학습지예요. 앱을 업데이트해 주세요');
    const full = !!r.get(1), points = !!r.get(1), tag = ['일반', '시험지', '연산', '오답'][r.get(2)], sid = r.gstr(), name = r.gstr(), n = r.get(8), key = r.get(32), items = [];
    if (!/^[\w-]{1,40}$/.test(sid))
        throw new Error('QR을 제대로 읽지 못했어요. 다시 찍어 주세요');
    if (full)
        for (let i = 0; i < n; i++) {
            if (r.get(1)) {
                const one = r.get(1), p2 = x => String(x).padStart(2, '0'), a1 = r.get(7), b = r.get(7), d = r.get(7), vi = r.get(4), seed = r.get(32), ch = !!r.get(1), chk = r.get(8);
                items.push({ id: `G-T${one ? a1 : p2(a1)}-${p2(b)}-${p2(d)}-${vi >= 5 ? `x${vi - 5}` : VAR[vi]}-${seed}`, ch, chk });
            }
            else
                items.push({ h: r.get(32) });
        }
    return { sid, name, tag, points, n, key, full, items };
}
export const sheetKey = (sh, getP) => hash32(sh.items.map(i => getP(i.pid)).filter(Boolean).map(p => p.id).join());
const b64u = s => btoa(String.fromCharCode(...new TextEncoder().encode(s))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
export const ANS = '?A=';
export const packAnswers = ({ mode, a = {}, m = {} }) => ANS + b64u(JSON.stringify(mode === 'ox' ? { m } : { a }));
export function readAnswers(text) {
    const i = String(text || '').search(/\?A=/i);
    if (i < 0)
        return null;
    let o;
    try {
        const t = text.slice(i + 3);
        if (t.length > 8000)
            return null;
        o = JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(t.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0))));
    }
    catch {
        return null;
    }
    if (!o || typeof o !== 'object')
        return null;
    const pick = (x, f) => Object.fromEntries(Object.entries(x && typeof x === 'object' ? x : {}).filter(([k, v]) => /^[1-9]\d?$/.test(k) && +k <= QR_MAX && f(v)));
    const mode = o.m ? 'ox' : 'ans', r = { mode, a: pick(o.a, v => (Number.isInteger(v) && v >= 0 && v < 5) || (typeof v === 'string' && v.trim() && v.length <= 60)), m: pick(o.m, v => v === 'o' || v === 'x') };
    return Object.keys(mode === 'ox' ? r.m : r.a).length ? r : null;
}
export function restoreItems(x, problems) {
    const byHash = new Map();
    let ready = false;
    const list = [], missing = [];
    x.items.forEach((it, i) => { let p = null, fresh = false; if (it.h != null) {
        if (!ready) {
            for (const q of problems.values())
                byHash.set(hash32(q.id), q);
            ready = true;
        }
        p = byHash.get(it.h) || null;
    }
    else {
        const o = problems.get(it.id);
        if (o && chkOf(o) === it.chk)
            p = o;
        else {
            const q = fromGenId(it.id, { choices: it.ch });
            if (!o && q && chkOf(q) === it.chk) {
                p = q;
                fresh = true;
            }
        }
    } if (p)
        list.push({ no: i + 1, p, fresh });
    else
        missing.push(i + 1); });
    return { list, missing };
}
export const sheetNo = sid => String(hash32(`no:${sid}`) % 1000000).padStart(6, '0');
export const qrLevel = text => (text.length > 220 ? 'L' : 'M');
export function qrMake(text) { const q = qrcode(0, qrLevel(text)), i = text.indexOf('#') + 1; if (i)
    q.addData(text.slice(0, i), 'Byte'); q.addData(text.slice(i), 'Alphanumeric'); q.make(); return q; }
export function qrSvg(text) {
    const q = qrMake(text);
    const n = q.getModuleCount();
    let d = '';
    for (let y = 0; y < n; y++)
        for (let x = 0; x < n; x++)
            if (q.isDark(y, x)) {
                let w = 1;
                while (x + w < n && q.isDark(y, x + w))
                    w++;
                d += `M${x + 4} ${y + 4}h${w}v1h-${w}z`;
                x += w - 1;
            }
    const S = n + 8, mm = Math.min(36, Math.max(22, Math.round(S * 0.42)));
    return { mm, n, svg: `<svg class="qr" viewBox="0 0 ${S} ${S}" style="width:${mm}mm;height:${mm}mm" shape-rendering="crispEdges" role="img" aria-label="채점용 QR 코드"><rect width="${S}" height="${S}" fill="#fff"/><path d="${d}" fill="#000"/></svg>` };
}
