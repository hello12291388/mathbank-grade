const FUNCS = { sqrt: Math.sqrt, sin: Math.sin, cos: Math.cos, tan: Math.tan, abs: Math.abs, ln: Math.log, log: Math.log10, exp: Math.exp };
const UNIT_SRC = 'mm2|cm2|m2|km2|mm3|cm3|m3|km/h|m/s|mm|cm|km|mL|ml|kL|L|mg|kg|g|t|m|%|°|초|분|시간|개|명|원|번|가지|장|권|마리|대|쪽';
const UNIT = /(cm\^?2|cm\^?3|cm|km|mm|mL|kg|m\^?2|m|g|L)$/;
function closeOf(s, i, o = '{', c = '}') { let d = 0; for (let k = i; k < s.length; k++) {
    if (s[k] === o)
        d++;
    else if (s[k] === c && --d === 0)
        return k;
} return -1; }
export function texToPlain(src) {
    let s = String(src ?? '');
    s = s.replace(/[①②③④⑤]/g, '').replace(/\$/g, '').replace(/\\(left|right|displaystyle|,|;|!|quad|qquad|\s)/g, ' ').replace(/\\(d|t)frac/g, '\\frac');
    s = s.replace(/\\(?:text|mathrm)\{[^}]*\}(\^\{?[23]\}?)?/g, ' ').replace(/\^\{?\\circ\}?|°|\\degree/g, '');
    for (let guard = 0; guard < 50; guard++) {
        let i = s.indexOf('\\frac');
        if (i >= 0) {
            const a0 = s.indexOf('{', i), a1 = closeOf(s, a0), b0 = a1 + 1, b1 = s[b0] === '{' ? closeOf(s, b0) : -1;
            if (a0 < 0 || a1 < 0 || b1 < 0)
                break;
            s = s.slice(0, i) + `((${s.slice(a0 + 1, a1)})/(${s.slice(b0 + 1, b1)}))` + s.slice(b1 + 1);
            continue;
        }
        i = s.indexOf('\\sqrt');
        if (i >= 0) {
            let j = i + 5, n = null;
            if (s[j] === '[') {
                const e = s.indexOf(']', j);
                n = s.slice(j + 1, e);
                j = e + 1;
            }
            if (s[j] === '{') {
                const e = closeOf(s, j);
                const inner = s.slice(j + 1, e);
                s = s.slice(0, i) + (n ? `((${inner})^(1/(${n})))` : `sqrt(${inner})`) + s.slice(e + 1);
            }
            else
                s = s.slice(0, i) + 'sqrt' + s.slice(j);
            continue;
        }
        break;
    }
    s = s.replace(/\\pi/g, 'π').replace(/\\times|\\cdot|×|·/g, '*').replace(/\\div|÷/g, '/').replace(/\\pm|\+-|\+\/-/g, '±').replace(/\\mp/g, '∓')
        .replace(/\\le(q)?|≤|<=/g, '≤').replace(/\\ge(q)?|≥|>=/g, '≥').replace(/\\ne(q)?|≠/g, '≠').replace(/−|–/g, '-')
        .replace(/\\(sin|cos|tan|ln|log)/g, '$1').replace(/\\/g, '').replace(/[{]/g, '(').replace(/[}]/g, ')');
    s = s.replace(/√\s*(\d+(?:\.\d+)?|[a-zA-Z])/g, 'sqrt($1)').replace(/√/g, 'sqrt');
    s = s.replace(/\s+/g, ' ').trim();
    return s;
}
function tokenize(s) {
    const toks = [];
    const re = /\s*(\d+\.\d*|\.\d+|\d+|sqrt|sin|cos|tan|abs|ln|log|exp|π|pi|[a-zA-Z]|[-+*/^(),|±∓])/y;
    let m;
    while (re.lastIndex < s.length) {
        if (/^\s*$/.test(s.slice(re.lastIndex)))
            break;
        m = re.exec(s);
        if (!m)
            throw new Error('토큰 오류: ' + s.slice(re.lastIndex, re.lastIndex + 8));
        toks.push(m[1]);
    }
    return toks;
}
export function compile(plain) {
    const toks = tokenize(plain);
    let i = 0;
    const vars = new Set();
    for (let k = 1; k < toks.length; k++)
        if (/^[\d.]/.test(toks[k]) && /^[\d.]/.test(toks[k - 1]))
            throw new Error('숫자가 연달아 있음');
    const peek = () => toks[i], eat = v => (toks[i] === v ? (i++, true) : false);
    const isAtomStart = t => t != null && (/^[\d.]/.test(t) || /^[a-zA-Z]$/.test(t) || t === '(' || t === 'π' || t === 'pi' || t in FUNCS);
    function expr() { let a = term(); for (;;) {
        if (eat('+')) {
            const l = a, r = term();
            a = v => l(v) + r(v);
        }
        else if (eat('-')) {
            const l = a, r = term();
            a = v => l(v) - r(v);
        }
        else
            return a;
    } }
    function term() { let a = unary(); for (;;) {
        if (eat('*')) {
            const l = a, r = unary();
            a = v => l(v) * r(v);
        }
        else if (eat('/')) {
            const l = a, r = unary();
            a = v => l(v) / r(v);
        }
        else if (isAtomStart(peek())) {
            const l = a, r = power();
            a = v => l(v) * r(v);
        }
        else
            return a;
    } }
    function unary() { if (eat('-')) {
        const a = unary();
        return v => -a(v);
    } if (eat('+'))
        return unary(); return power(); }
    function power() { const b = atom(); if (eat('^')) {
        const e = unary();
        return v => Math.pow(b(v), e(v));
    } return b; }
    function atom() {
        const t = toks[i++];
        if (t == null)
            throw new Error('식이 끝남');
        if (/^[\d.]/.test(t)) {
            const x = parseFloat(t);
            return () => x;
        }
        if (t === 'π' || t === 'pi')
            return () => Math.PI;
        if (t === '(') {
            const a = expr();
            if (!eat(')'))
                throw new Error(') 없음');
            return a;
        }
        if (t === '|') {
            const a = expr();
            if (!eat('|'))
                throw new Error('| 없음');
            return v => Math.abs(a(v));
        }
        if (t in FUNCS) {
            const f = FUNCS[t];
            if (eat('(')) {
                const a = expr();
                if (!eat(')'))
                    throw new Error(') 없음');
                return v => f(a(v));
            }
            const a = power();
            return v => f(a(v));
        }
        if (/^[a-zA-Z]$/.test(t)) {
            vars.add(t);
            return v => v[t];
        }
        throw new Error('예상치 못한 기호 ' + t);
    }
    const f = expr();
    if (i < toks.length)
        throw new Error('남은 기호: ' + toks.slice(i).join(''));
    return { f, vars };
}
export function parseAst(plain) {
    const toks = tokenize(plain);
    let i = 0;
    for (let k = 1; k < toks.length; k++)
        if (/^[\d.]/.test(toks[k]) && /^[\d.]/.test(toks[k - 1]))
            throw new Error('숫자가 연달아 있음');
    const peek = () => toks[i], eat = v => (toks[i] === v ? (i++, true) : false);
    const isAtomStart = t => t != null && (/^[\d.]/.test(t) || /^[a-zA-Z]$/.test(t) || t === '(' || t === 'π' || t === 'pi' || t in FUNCS);
    const op = (o, l, r) => ({ t: 'op', o, l, r });
    function expr() { let a = term(); for (;;) {
        if (eat('+'))
            a = op('+', a, term());
        else if (eat('-'))
            a = op('-', a, term());
        else
            return a;
    } }
    function term() { let a = unary(); for (;;) {
        if (eat('*'))
            a = op('*', a, unary());
        else if (eat('/'))
            a = op('/', a, unary());
        else if (isAtomStart(peek()))
            a = op('*', a, power());
        else
            return a;
    } }
    function unary() { if (eat('-'))
        return { t: 'neg', a: unary() }; if (eat('+'))
        return unary(); return power(); }
    function power() { const b = atom(); if (eat('^'))
        return op('^', b, unary()); return b; }
    function atom() {
        const t = toks[i++];
        if (t == null)
            throw new Error('식이 끝남');
        if (/^[\d.]/.test(t))
            return { t: 'num', v: parseFloat(t), raw: t };
        if (t === 'π' || t === 'pi')
            return { t: 'pi' };
        if (t === '(') {
            const a = expr();
            if (!eat(')'))
                throw new Error(') 없음');
            return a;
        }
        if (t === '|') {
            const a = expr();
            if (!eat('|'))
                throw new Error('| 없음');
            return { t: 'abs', a };
        }
        if (t in FUNCS) {
            if (eat('(')) {
                const a = expr();
                if (!eat(')'))
                    throw new Error(') 없음');
                return { t: 'fn', f: t, a };
            }
            return { t: 'fn', f: t, a: power() };
        }
        if (/^[a-zA-Z]$/.test(t))
            return { t: 'var', n: t };
        throw new Error('예상치 못한 기호 ' + t);
    }
    const a = expr();
    if (i < toks.length)
        throw new Error('남은 기호');
    return a;
}
const astVars = (n, set = new Set()) => { if (!n)
    return set; if (n.t === 'var')
    set.add(n.n); ['a', 'l', 'r'].forEach(k => n[k] && astVars(n[k], set)); return set; };
const hasVar = n => astVars(n).size > 0;
const isAdd = n => n.t === 'op' && (n.o === '+' || n.o === '-');
const anyNode = (n, pred) => !!n && (pred(n) || ['a', 'l', 'r'].some(k => n[k] && anyNode(n[k], pred)));
const isIntLit = n => n.t === 'num' && /^\d+$/.test(n.raw);
const gcdI = (a, b) => (b ? gcdI(b, a % b) : Math.abs(a));
function factorsOf(n, out = []) {
    if (n.t === 'neg')
        return factorsOf(n.a, out);
    if (n.t === 'op' && n.o === '*') {
        factorsOf(n.l, out);
        factorsOf(n.r, out);
        return out;
    }
    if (n.t === 'op' && n.o === '^' && isIntLit(n.r) && +n.r.raw >= 2) {
        for (let k = 0; k < +n.r.raw; k++)
            out.push(n.l);
        return out;
    }
    out.push(n);
    return out;
}
function polyCoeffs(node) {
    const vs = [...astVars(node)];
    if (vs.length !== 1)
        return null;
    let f;
    try {
        f = compileAst(node);
    }
    catch {
        return null;
    }
    const x = vs[0], val = t => f({ [x]: t });
    for (let d = 1; d <= 6; d++) {
        const ys = Array.from({ length: d + 1 }, (_, k) => val(k));
        if (ys.some(y => !Number.isFinite(y)))
            return null;
        const c = lagrangeToCoeffs(ys);
        const ok = [-3, 7, 0.5].every(t => Math.abs(c.reduce((s, ci, k) => s + ci * t ** k, 0) - val(t)) < 1e-6 * Math.max(1, Math.abs(val(t))));
        if (ok) {
            const r = c.map(v => Math.round(v));
            if (r.every((v, k) => Math.abs(v - c[k]) < 1e-6))
                return r;
            return null;
        }
    }
    return null;
}
function lagrangeToCoeffs(ys) {
    const n = ys.length;
    let res = new Array(n).fill(0);
    for (let i = 0; i < n; i++) {
        let basis = [1], denom = 1;
        for (let j = 0; j < n; j++)
            if (j !== i) {
                const nb = new Array(basis.length + 1).fill(0);
                basis.forEach((b, k) => { nb[k] -= j * b; nb[k + 1] += b; });
                basis = nb;
                denom *= i - j;
            }
        basis.forEach((b, k) => (res[k] += (ys[i] * b) / denom));
    }
    return res;
}
const compileAst = node => { const ev = (n, v) => { switch (n.t) {
    case 'num': return n.v;
    case 'pi': return Math.PI;
    case 'var': return v[n.n];
    case 'neg': return -ev(n.a, v);
    case 'abs': return Math.abs(ev(n.a, v));
    case 'fn': return FUNCS[n.f](ev(n.a, v));
    default: {
        const l = ev(n.l, v), r = ev(n.r, v);
        return n.o === '+' ? l + r : n.o === '-' ? l - r : n.o === '*' ? l * r : n.o === '/' ? l / r : Math.pow(l, r);
    }
} }; return v => ev(node, v); };
function polyReducible(c) {
    while (c.length > 1 && c[c.length - 1] === 0)
        c.pop();
    const deg = c.length - 1;
    if (deg < 1)
        return false;
    const nz = c.filter(v => v !== 0);
    const content = nz.reduce((g, v) => gcdI(g, v), 0);
    if (nz.length >= 2 && content > 1)
        return 'common';
    if (deg >= 2 && c[0] === 0)
        return 'common';
    if (deg < 2)
        return false;
    const lead = Math.abs(c[deg]), cons = Math.abs(c[0]);
    for (let q = 1; q <= lead; q++)
        if (lead % q === 0)
            for (let p = 0; p <= cons; p++)
                if (p === 0 ? false : cons % p === 0)
                    for (const sg of [1, -1]) {
                        const r = (sg * p) / q;
                        if (Math.abs(c.reduce((s, ci, k) => s + ci * r ** k, 0)) < 1e-9)
                            return 'root';
                    }
    if (deg === 4) {
        for (let b = -12; b <= 12; b++)
            for (let d = -12; d <= 12; d++) {
                if (b * d !== c[0] || c[4] !== 1)
                    continue;
                for (let a2 = -12; a2 <= 12; a2++) {
                    const c2 = c[3] - a2;
                    if (a2 * d + b * c2 === c[1] && b + d + a2 * c2 === c[2])
                        return 'quad';
                }
            }
    }
    return false;
}
export const FORM = {
    factored(n) {
        if (!hasVar(n))
            return '식을 인수분해한 꼴이 아니에요';
        const fs = factorsOf(n);
        const nonConst = fs.filter(hasVar);
        if (isAdd(n) || (fs.length < 2 && !(n.t === 'op' && n.o === '^')))
            return '인수분해한 꼴(곱의 꼴)이 아니에요';
        if (nonConst.length < 1)
            return '인수분해한 꼴이 아니에요';
        for (const f of nonConst) {
            if (!isAdd(f))
                continue;
            const c = polyCoeffs(f);
            if (c) {
                const r = polyReducible([...c]);
                if (r === 'common')
                    return '공통인수를 모두 묶어 내지 않았어요';
                if (r)
                    return '더 인수분해할 수 있어요 (완전히 인수분해)';
            }
        }
        return null;
    },
    expanded(n) {
        if (anyNode(n, m => m.t === 'op' && (m.o === '*' || m.o === '^') && ((isAdd(m.l) && hasVar(m.l)) || (m.o === '*' && isAdd(m.r) && hasVar(m.r)))))
            return '괄호를 모두 풀어 전개한 꼴이 아니에요';
        if (anyNode(n, m => m.t === 'neg' && isAdd(m.a) && hasVar(m.a)))
            return '괄호를 모두 풀어 전개한 꼴이 아니에요';
        return null;
    },
    reducedFraction(n) {
        let sign = 1;
        if (n.t === 'neg') {
            n = n.a;
            sign = -1;
        }
        if (isIntLit(n))
            return null;
        if (n.t === 'op' && n.o === '/') {
            let a = n.l, b = n.r;
            if (a.t === 'neg')
                a = a.a;
            if (!isIntLit(a) || !isIntLit(b))
                return '분자·분모가 정수인 분수 하나로 나타내야 해요';
            const A = +a.raw, B = +b.raw;
            if (B === 0)
                return '분모가 0이에요';
            if (B === 1)
                return '분모가 1이면 정수로 나타내야 해요';
            if (gcdI(A, B) !== 1)
                return '기약분수가 아니에요 (약분하세요)';
            return null;
        }
        if (n.t === 'num')
            return '소수가 아니라 기약분수로 나타내야 해요';
        return '분자·분모가 정수인 분수 하나로 나타내야 해요';
    },
    simplestRadical(n) {
        if (anyNode(n, m => m.t === 'fn' && m.f === 'sqrt' && isIntLit(m.a) && (() => { const k = +m.a.raw; if (k < 2)
            return true; for (let q = 2; q * q <= k; q++)
            if (k % (q * q) === 0)
                return true; return false; })()))
            return '근호 안을 가장 간단히 해야 해요';
        return null;
    },
    rationalized(n) { return anyNode(n, m => m.t === 'op' && m.o === '/' && anyNode(m.r, k => k.t === 'fn' && k.f === 'sqrt')) ? '분모를 유리화해야 해요' : null; },
    decimals(n, d) { let m = n; if (m.t === 'neg')
        m = m.a; if (m.t !== 'num')
        return `소수 ${['', '첫째', '둘째', '셋째'][d] || d + '째'} 자리까지의 소수 하나로 나타내야 해요`; const k = (m.raw.split('.')[1] || '').length; return k === d ? null : `소수 ${['', '첫째', '둘째', '셋째'][d] || d + '째'} 자리까지 나타내야 해요`; },
    termCount(n) { const flat = x => (isAdd(x) ? [...flat(x.l), ...flat(x.r)] : [x]); return flat(n.t === 'neg' ? n.a : n).length; },
};
export function splitTop(s) {
    s = s.replace(/\s*(또는|이고|and|or|;)\s*/g, ',');
    const out = [];
    let d = 0, cur = '';
    for (const ch of s) {
        if (ch === '(' || ch === '[')
            d++;
        if (ch === ')' || ch === ']')
            d--;
        if (ch === ',' && d === 0) {
            out.push(cur);
            cur = '';
        }
        else
            cur += ch;
    }
    out.push(cur);
    return out.map(x => x.trim()).filter(Boolean);
}
function expandPm(s) {
    const k = s.search(/[±∓]/);
    if (k < 0)
        return [s];
    const sign = s[k] === '±' ? ['+', '-'] : ['-', '+'];
    return sign.flatMap(op => expandPm(s.slice(0, k) + op + s.slice(k + 1)));
}
function elements(raw, stripVar, stripUnit = true) {
    let s = texToPlain(String(raw).replace(/\s*(또는|이고|그리고)\s*/g, ', '));
    s = s.replace(/[가-힣]+/g, ' ').replace(/\s+/g, ' ').trim();
    const parts = splitTop(s).flatMap(expandPm);
    return parts.map(p => {
        let x = p.trim();
        if (stripVar)
            x = x.replace(/^[a-zA-Z]\s*=\s*(?=[^=]+$)/, '');
        if (stripUnit)
            x = x.replace(new RegExp(`^(-?\\d+(?:\\.\\d+)?)\\s*${UNIT.source}`), '$1').trim();
        return x;
    }).filter(Boolean);
}
const REL = /[=<>≤≥≠]/;
function relSplit(s) { const m = /(≤|≥|≠|=|<|>)/.exec(s); if (!m)
    return null; return { op: m[1], L: s.slice(0, m.index), R: s.slice(m.index + m[1].length) }; }
const FLIP = { '<': '>', '>': '<', '≤': '≥', '≥': '≤', '=': '=', '≠': '≠' };
function samples(vars, n = 8, seed = 7) {
    let a = seed >>> 0;
    const rnd = () => { a = (a * 1664525 + 1013904223) >>> 0; return a / 4294967296; };
    return Array.from({ length: n }, () => Object.fromEntries([...vars].map(v => [v, 0.31 + rnd() * 2.3])));
}
const close = (x, y) => Math.abs(x - y) <= 1e-8 * Math.max(1, Math.abs(x), Math.abs(y));
export function exprEquivalent(a, b) {
    a = String(a).trim();
    b = String(b).trim();
    if (!a || !b)
        return false;
    const tup = s => (/^\(.*\)$/.test(s) && splitTop(s.slice(1, -1)).length > 1 ? splitTop(s.slice(1, -1)) : null);
    const ta = tup(a), tb = tup(b);
    if (ta || tb)
        return !!(ta && tb && ta.length === tb.length && ta.every((x, i) => exprEquivalent(x, tb[i])));
    if (REL.test(a) || REL.test(b)) {
        const ra = relSplit(a), rb = relSplit(b);
        if (!ra || !rb)
            return false;
        let opB = rb.op, Lb = rb.L, Rb = rb.R;
        if (opB !== ra.op && FLIP[opB] === ra.op) {
            [Lb, Rb] = [Rb, Lb];
            opB = FLIP[opB];
        }
        if (opB !== ra.op)
            return false;
        try {
            const fa = compile(`(${ra.L})-(${ra.R})`), fb = compile(`(${Lb})-(${Rb})`);
            const vs = new Set([...fa.vars, ...fb.vars]);
            let ratio = null, ok = 0;
            for (const v of samples(vs)) {
                const x = fa.f(v), y = fb.f(v);
                if (!isFinite(x) || !isFinite(y))
                    continue;
                if (Math.abs(y) < 1e-12) {
                    if (Math.abs(x) > 1e-9)
                        return false;
                    continue;
                }
                const r = x / y;
                if (ratio == null)
                    ratio = r;
                else if (!close(r, ratio))
                    return false;
                ok++;
            }
            if (ratio == null || ok < 2)
                return false;
            return ra.op === '=' || ra.op === '≠' ? Math.abs(ratio) > 1e-12 : ratio > 0;
        }
        catch {
            return false;
        }
    }
    try {
        const fa = compile(a), fb = compile(b);
        const vs = new Set([...fa.vars, ...fb.vars]);
        if (!vs.size) {
            const x = fa.f({}), y = fb.f({});
            return isFinite(x) && isFinite(y) && close(x, y);
        }
        let ok = 0;
        for (const v of samples(vs, 10)) {
            const x = fa.f(v), y = fb.f(v);
            if (!isFinite(x) && !isFinite(y))
                continue;
            if (!isFinite(x) || !isFinite(y))
                return false;
            if (!close(x, y))
                return false;
            ok++;
        }
        return ok >= 3;
    }
    catch {
        return false;
    }
}
const textNorm = s => texToPlain(s).replace(/\s+/g, '').toLowerCase();
const numSeq = s => (texToPlain(s).match(/-?\d+(?:\.\d+)?/g) || []).join(',');
const NONVAR = /sqrt|pi|π|sin|cos|tan|log|ln|abs|exp/g;
export function isAlgebraic(expected, spec) {
    if (spec?.type)
        return spec.type === 'algebraic';
    const s = String(expected ?? '');
    const segs = [...s.matchAll(/\$([^$]+)\$/g)].map(m => m[1]);
    const letters = t => /[a-zA-Z]/.test(texToPlain(t).replace(NONVAR, ''));
    if (segs.length)
        return segs.some(letters);
    const noUnit = normUnitText(s).replace(new RegExp(`(\\d)\\s*(${UNIT_SRC})\\s*[23²³]?\\s*$`), '$1');
    return letters(noUnit);
}
export function isMathEquivalent(userAns, expectedAns, opts = {}) {
    const tn = x => String(x ?? '').trim().replace(/(\d+)\s*\$?\s*시\s*\$?\s*0+\s*\$?\s*분/g, '$1시');
    const u = tn(userAns), e = tn(expectedAns);
    if (!u || !e)
        return false;
    if (textNorm(u) === textNorm(e))
        return true;
    {
        const kw = x => new Set(String(x).match(/[가-힣]+/g) || []);
        const ku = kw(u), ke = kw(e);
        const sub = (a, b) => [...a].every(w => b.has(w));
        if (ku.size && ke.size && !sub(ku, ke) && !sub(ke, ku))
            return false;
    }
    const simpleAssign = elements(e, false).every(x => { const m = /^[a-zA-Z]\s*=\s*([^=<>≤≥]+)$/.exec(x); return m && !/[a-zA-Z]/.test(m[1].replace(/sqrt|pi/g, '')); });
    const stripVar = !/[=<>≤≥]/.test(texToPlain(e)) || simpleAssign;
    const alg = opts.algebraic ?? isAlgebraic(expectedAns);
    const E = elements(e, stripVar, !alg), U = elements(u, stripVar, !alg);
    if (E.length && U.length === E.length) {
        if (opts.ordered) {
            if (E.every((x, i) => exprEquivalent(U[i], x)))
                return true;
        }
        else {
            const used = new Array(E.length).fill(false);
            const okAll = U.every(x => { const k = E.findIndex((y, j) => !used[j] && exprEquivalent(x, y)); if (k < 0)
                return false; used[k] = true; return true; });
            if (okAll)
                return true;
        }
    }
    if (!/[=<>≤≥]/.test(texToPlain(u))) {
        const Eq = elements(e, false, !alg).map(x => /^([a-zA-Z])\s*=\s*([^=<>≤≥]+)$/.exec(x));
        if (Eq.length && Eq.every(m => m && !new RegExp(`\\b${m[1]}\\b|(^|[^a-zA-Z])${m[1]}([^a-zA-Z]|$)`).test(m[2]))) {
            const R = Eq.map(m => m[2]), U2 = elements(u, false, !alg);
            if (U2.length === R.length) {
                const used = new Array(R.length).fill(false);
                if (U2.every((x, i) => (opts.ordered ? exprEquivalent(x, R[i]) : (() => { const k = R.findIndex((y, j) => !used[j] && exprEquivalent(x, y)); if (k < 0)
                    return false; used[k] = true; return true; })())))
                    return true;
            }
        }
    }
    const eHan = /[가-힣]/.test(e);
    if (eHan) {
        const eh = e.replace(/[^가-힣]/g, ''), uh = u.replace(/[^가-힣]/g, '');
        if (numSeq(e) && numSeq(u) === numSeq(e) && (!uh || eh.includes(uh) || uh.includes(eh)))
            return true;
    }
    return false;
}
export function gradeAnswer(userAns, expectedAns, opts = {}) {
    const ok = isMathEquivalent(userAns, expectedAns, opts);
    if (ok)
        return { ok, reason: '동치' };
    const E = elements(expectedAns, true), U = elements(userAns, true);
    return { ok, reason: E.length > 1 && U.length !== E.length ? `답의 개수가 다름 (정답 ${E.length}개)` : '값이 다름' };
}
const stripLead = a => String(a ?? '').replace(/^[①②③④⑤]\s*/, '').trim();
const mixed = s => String(s).replace(/(\d)\s*\\d?frac\{(\d+)\}\{(\d+)\}/g, '($1+\\frac{$2}{$3})').replace(/(^|[^\d/.])(\d+)\s+(\d+)\s*\/\s*(\d+)/g, '$1($2+$3/$4)');
const U = (dim, f) => ({ dim, f });
export const UNITS = {
    mm: U('L', 1e-3), cm: U('L', 1e-2), m: U('L', 1), km: U('L', 1e3),
    mm2: U('L2', 1e-6), cm2: U('L2', 1e-4), m2: U('L2', 1), km2: U('L2', 1e6), a: U('L2', 100), ha: U('L2', 1e4),
    mm3: U('L3', 1e-9), cm3: U('L3', 1e-6), m3: U('L3', 1), mL: U('L3', 1e-6), L: U('L3', 1e-3), kL: U('L3', 1),
    mg: U('M', 1e-3), g: U('M', 1), kg: U('M', 1e3), t: U('M', 1e6),
    초: U('T', 1), 분: U('T', 60), 시간: U('T', 3600), 일: U('T', 86400),
    'km/h': U('V', 1000 / 3600), 'm/s': U('V', 1), 'm/분': U('V', 1 / 60), 'km/분': U('V', 1000 / 60),
    '%': U('P', 1), '°': U('A', 1),
    개: U('개', 1), 명: U('명', 1), 원: U('원', 1), 번: U('번', 1), 가지: U('가지', 1), 장: U('장', 1), 권: U('권', 1), 마리: U('마리', 1), 대: U('대', 1), 쪽: U('쪽', 1), 배: U('배', 1),
};
const UNIT_ALIAS = { ml: 'mL', l: 'L', kl: 'kL', s: '초', sec: '초', min: '분', h: '시간', hr: '시간', 'km/시': 'km/h', 'm/초': 'm/s', '도': '°', cc: 'cm3' };
const UNIT_TOKEN = Object.keys(UNITS).concat(Object.keys(UNIT_ALIAS)).sort((x, y) => y.length - x.length).map(u => u.replace(/[/%]/g, '\\$&')).join('|');
const normUnitText = s => String(s).replace(/\\(?:text|mathrm)\{\s*([^}]*?)\s*\}/g, '$1').replace(/\\[,;!]|\\ /g, ' ').replace(/\^\{\s*\\circ\s*\}|\^\\circ|\\circ|\\degree/g, '°')
    .replace(/\^\{?\s*([23])\s*\}?/g, '$1').replace(/²/g, '2').replace(/³/g, '3').replace(/㎠/g, 'cm2').replace(/㎡/g, 'm2').replace(/㎝/g, 'cm').replace(/㎞/g, 'km').replace(/\s+/g, ' ').trim();
function splitUnit(raw, { expected = false } = {}) {
    let s = String(raw ?? '').trim();
    if (!s)
        return null;
    if (/(오전|오후|\d\s*\$?\s*시\s*\$?\s*\d*\s*\$?\s*분?)$/.test(s) && /시/.test(s))
        return null;
    const hadText = /\\(?:text|mathrm)\{/.test(s);
    const lastDollar = s.lastIndexOf('$');
    const n = normUnitText(s);
    const m = new RegExp(`^(.*?[\\d)π}$.\\s])\\s*(${UNIT_TOKEN})\\s*([23])?\\s*\\$?\\s*$`).exec(n);
    if (!m)
        return null;
    let unit = m[2] + (m[3] || '');
    unit = UNIT_ALIAS[unit] || UNIT_ALIAS[m[2]] && UNIT_ALIAS[m[2]] + (m[3] || '') || unit;
    if (!UNITS[unit])
        return null;
    const rest = m[1].trim();
    if (expected) {
        if (/^[a-zA-Z]$/.test(m[2]) && !hadText) {
            const inMath = lastDollar >= 0 && !/\$\s*[a-zA-Z]+\s*([23])?\s*$/.test(s.replace(/\^\{?[23]\}?$/, ''));
            if (inMath)
                return null;
        }
        if (/[a-zA-Z]/.test(texToPlain(rest).replace(/sqrt|pi|π/g, '')))
            return null;
    }
    return { unit, rest: rest.replace(/\$\s*$/, '$') };
}
const numOf = s => { try {
    const e = elements(s, true);
    if (e.length !== 1)
        return NaN;
    return compile(e[0]).f({});
}
catch {
    return NaN;
} };
export function specOf(p) {
    const body = String(p?.body || '');
    const given = p?.answerSpec || {};
    let shown = stripLead(p?.answer);
    const accept = [...(given.accept || [])];
    shown = shown.replace(/\s*\$?\s*\\left\(\s*=\s*(.+?)\\right\)\s*\$?\s*$/, (_, alt) => { accept.push(alt); return ''; }).replace(/\s*\(\s*=\s*([^()]+)\)\s*$/, (_, alt) => { accept.push(alt); return ''; });
    const value = given.value ?? p?.answerKey ?? shown;
    const algebraic = isAlgebraic(value, given);
    const su = algebraic ? null : splitUnit(value, { expected: true });
    const valueHasVar = /[a-zA-Z]/.test(texToPlain(su ? su.rest : value).replace(/sqrt|π|pi/g, ''));
    return {
        value, accept,
        type: given.type || (algebraic ? 'algebraic' : /[가-힣]/.test(texToPlain(value)) ? 'text' : 'numeric'),
        variables: given.variables || (algebraic ? [...new Set((texToPlain(value).replace(NONVAR, '').match(/[a-zA-Z]/g) || []))] : []),
        allowUnit: given.allowUnit ?? !algebraic,
        unit: algebraic ? null : given.unit !== undefined ? given.unit && (UNIT_ALIAS[given.unit] || normUnitText(given.unit)) : su?.unit || null,
        requireUnit: !!given.requireUnit, allowConvert: !!given.allowConvert,
        ordered: given.ordered ?? /차례로|순서대로/.test(body),
        reduced: given.requireReduced ?? (/기약분수/.test(body) && /frac|\//.test(value)),
        allowDecimal: given.allowDecimal ?? !/기약분수|분수로/.test(body),
        decimals: given.decimals ?? (() => { const m = /소수\s*(첫째|둘째|셋째)\s*자리까지/.exec(body); return m ? { 첫째: 1, 둘째: 2, 셋째: 3 }[m[1]] : null; })(),
        form: given.form ?? (valueHasVar && /인수분해하시오|인수분해하여라|인수분해하여 나타내/.test(body) ? 'factored' : valueHasVar && /전개하시오|전개하여라|전개하여 나타내/.test(body) ? 'expanded' : null),
        simplestRadical: given.simplestRadical ?? /sqrt/.test(value),
        rationalize: given.rationalize ?? (/sqrt/.test(value) || /유리화/.test(body)),
        essay: p?.qtype === '서술형' || /^\[서술형\]/.test(body),
    };
}
export function gradeDetail(p, userAns) {
    const raw0 = String(userAns ?? '').trim().replace(/\s*\$?\s*\\left\(\s*=.+?\\right\)\s*\$?\s*$/, '').replace(/\s*\(\s*=[^()]+\)\s*$/, '');
    const spec = specOf(p);
    const res = (verdict, msg) => ({ verdict, ok: verdict === 'correct', msg, essay: spec.essay, spec });
    if (!raw0)
        return res('blank', '답을 입력하지 않았어요');
    const cands = [spec.value, ...spec.accept];
    const eu = spec.unit;
    const expRest = c => { const x = splitUnit(c, { expected: true }); return x && x.unit === eu ? x.rest : c; };
    const us = eu ? splitUnit(raw0) : null;
    const uu = us?.unit || null;
    const userVal = us ? us.rest : raw0;
    const alg = spec.type === 'algebraic';
    const eqv = (u, c) => isMathEquivalent(mixed(u), mixed(c), { ordered: spec.ordered, algebraic: alg });
    const okVal = cands.some(c => eqv(userVal, expRest(c)) || eqv(raw0, c));
    if (uu && eu && uu !== eu) {
        const du = UNITS[uu], de = UNITS[eu];
        const uv = numOf(mixed(userVal)), ev = numOf(mixed(expRest(spec.value)));
        if (du && de && du.dim === de.dim && Number.isFinite(uv) && Number.isFinite(ev) && Math.abs((uv * du.f) / de.f - ev) <= 1e-9 * Math.max(1, Math.abs(ev))) {
            if (spec.allowConvert)
                return res('correct', `단위 환산 정답 (${uu} → ${eu})`);
            return res('unit', `값은 같지만 ${eu.replace(/([23])$/, '^$1')} 단위로 나타내야 해요`);
        }
        if (okVal)
            return res('unit', `단위가 달라요 (요구 단위: ${eu.replace(/([23])$/, '^$1')})`);
        return res('wrong', '값이 달라요');
    }
    if (!okVal) {
        const E = elements(expRest(spec.value), !/[=<>≤≥]/.test(texToPlain(spec.value))), Uel = elements(userVal, true);
        if (E.length > 1 && Uel.length !== E.length)
            return res('count', `답의 개수가 달라요 (정답 ${E.length}개)`);
        if (!/[가-힣]/.test(texToPlain(spec.value)) && !/[가-힣]/.test(raw0)) {
            let parsed = true;
            try {
                Uel.forEach(x => (relSplit(x) ? 0 : compile(x)));
            }
            catch {
                parsed = false;
            }
            if (!parsed || !Uel.length)
                return res('manual', '입력한 식을 해석하지 못했어요 — 직접 확인해 주세요');
        }
        return res('wrong', '값이 달라요');
    }
    if (eu && !uu && spec.requireUnit)
        return res('unit', `단위(${eu.replace(/([23])$/, '^$1')})까지 써야 해요`);
    const checks = [];
    if (spec.reduced)
        checks.push(n => FORM.reducedFraction(n));
    if (spec.decimals != null)
        checks.push(n => FORM.decimals(n, spec.decimals));
    if (spec.form === 'factored')
        checks.push(n => FORM.factored(n));
    if (spec.form === 'expanded')
        checks.push(n => FORM.expanded(n));
    if (spec.simplestRadical)
        checks.push(n => FORM.simplestRadical(n));
    if (spec.rationalize)
        checks.push(n => FORM.rationalized(n));
    if (checks.length) {
        const asts = (s, strip) => elements(s, strip).map(x => { const r = relSplit(x); return parseAst(r ? r.R : x); });
        let E, Uast;
        try {
            E = asts(expRest(spec.value), true);
        }
        catch {
            E = null;
        }
        if (E) {
            try {
                Uast = asts(mixed(userVal), true);
            }
            catch {
                return res('manual', '값은 맞지만 답의 형식을 해석하지 못했어요 — 직접 확인해 주세요');
            }
            for (const chk of checks) {
                if (E.some(n => chk(n)))
                    continue;
                const why = Uast.map(n => chk(n)).find(Boolean);
                if (why)
                    return res('format', '값은 맞지만 ' + why);
            }
            if (spec.form === 'expanded' && Uast.length === E.length && Uast.some((n, i) => FORM.termCount(n) > FORM.termCount(E[i])))
                return res('format', '값은 맞지만 동류항을 정리하지 않았어요');
        }
    }
    return res('correct', spec.essay ? '최종 답이 맞아요 — 풀이 과정은 직접 채점해 주세요' : '정답');
}
export function gradeProblem(p, userAns) { return gradeDetail(p, userAns).ok; }
export const VERDICT_LABEL = { correct: '정답', format: '형식 오류', unit: '단위 오류', count: '답 개수 오류', wrong: '오답', manual: '직접 확인', blank: '미응답' };
