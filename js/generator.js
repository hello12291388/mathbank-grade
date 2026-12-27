import { TYPES, EXT, rng } from './gen/core.js';
import { josa } from './gen/v23-lib.js';
import { autoExt, autoProblem, autoBranch } from './provenance.js';
import { isMathEquivalent, texToPlain, compile } from './grade.js';
import './gen/m1.js';
import './gen/m1b.js';
import './gen/m2.js';
import './gen/m3.js';
import './gen/m3b.js';
import './gen/adv.js';
import './gen/v23-m1.js';
import './gen/v23-m2.js';
import './gen/v23-m3.js';
import './gen/v29.js';
export { TYPES, EXT };
export const TYPE_MAP = Object.fromEntries(TYPES.map(t => [t.code, t]));
export const VARIANTS = { rep: '대표 문제', twin: '1:1 쌍둥이', sim: '유사 변형', adv: '심화·서술형', calc: '연산', ext: '확장 변형' };
const LEGACY = TYPES.filter(t => !t.since);
export const DIFF5 = { 1: '하', 2: '중하', 3: '중', 4: '중상', 5: '상' };
export const SEMS = ['중1-1', '중1-2', '중2-1', '중2-2', '중3-1', '중3-2', '심화'];
export const TREE = (() => {
    const root = [];
    const get = (arr, name, extra = {}) => { let n = arr.find(x => x.name === name); if (!n) {
        n = { name, children: [], ...extra };
        arr.push(n);
    } return n; };
    for (const t of TYPES) {
        const s = get(root, t.sem);
        const b = get(s.children, t.big);
        const m = get(b.children, t.mid, { key: `${t.sem}|${t.big}|${t.mid}` });
        const sm = get(m.children, t.small, { card: t.card });
        sm.children.push(t);
    }
    return root;
})();
for (const t of TYPES) {
    if (t.calc) {
        t.calcOf = t.code;
        continue;
    }
    const pool = t.since ? TYPES : LEGACY;
    const near = [x => x.small === t.small && x.mid === t.mid, x => x.mid === t.mid && x.sem === t.sem, x => x.big === t.big && x.sem === t.sem, x => x.sem === t.sem, x => x.area === t.area];
    for (const f of near) {
        const c = pool.find(x => x.calc && f(x));
        if (c) {
            t.calcOf = c.code;
            break;
        }
    }
    if (!t.calcOf)
        t.calcOf = pool.find(x => x.calc).code;
}
export function variantDifficulty(t, v) {
    if (v === 'ext')
        return t.d;
    if (v === 'calc')
        return TYPE_MAP[t.calcOf].d;
    if (v === 'adv')
        return Math.min(5, t.d + 2);
    if (v === 'sim')
        return Math.min(5, t.d + (t.d <= 3 ? 1 : 0));
    return t.d;
}
export const extDifficulty = (t, x) => x.d || t.d;
export function variantRate(t, v) {
    if (v === 'ext')
        return Math.max(10, t.rate - 6);
    if (v === 'calc')
        return Math.min(97, TYPE_MAP[t.calcOf].rate + 3);
    if (v === 'adv')
        return Math.max(8, t.rate - 26);
    if (v === 'sim')
        return Math.max(10, t.rate - 8);
    return t.rate;
}
function tidyMath(m) {
    return m.replace(/\+\s*-\s*(?=[\d\\(a-z])/g, '- ').replace(/-\s*-\s*(?=[\d\\(a-z])/g, '+ ')
        .replace(/(\d)\\sqrt\{1\}/g, '$1').replace(/\\sqrt\{1\}/g, '1')
        .replace(/(^|[$\s(=+\-{])1(?=[a-z](?![a-z]))/g, '$1')
        .replace(/\s[+\-]\s0(?![\d.])/g, '').replace(/\^\{1\}/g, '');
}
export function tidy(t) {
    if (t == null)
        return t;
    return String(t).split(/(\$\$[\s\S]+?\$\$|\$[^$]+?\$)/g).map((seg, i) => (i % 2 ? tidyMath(seg) : seg)).join('');
}
const CIRC = ['①', '②', '③', '④', '⑤'];
const numValue = s => { try {
    if (/[가-힣a-zA-Z]/.test(texToPlain(s).replace(/sqrt|π/g, '')))
        return NaN;
    const v = compile(texToPlain(s)).f({});
    return Number.isFinite(v) ? v : NaN;
}
catch {
    return NaN;
} };
function textVariants(ans) {
    const out = [];
    const tm = /^(오전|오후)?\s*(\d+)시(?:\s*(\d+)분)?$/.exec(ans.trim());
    if (tm) {
        const base = (tm[1] === '오후' ? 12 * 60 : 0) + (+tm[2] % 12) * 60 + +(tm[3] || 0);
        const fmt = t => { t = ((t % 1440) + 1440) % 1440; const ap = t >= 720 ? '오후' : '오전'; let h = Math.floor(t / 60) % 12; if (h === 0)
            h = 12; return `${tm[1] ? ap + ' ' : ''}${h}시${t % 60 ? ` ${t % 60}분` : ''}`; };
        const step = +(tm[3] || 0) % 10 === 0 ? 10 : 5;
        for (const d of [1, -1, 2, -2, 3, -3, 6, -6, 4, -4])
            out.push(fmt(base + d * step));
        return out;
    }
    const qm = /^제(\d)사분면$/.exec(ans.trim());
    if (qm)
        return [1, 2, 3, 4].filter(n => n !== +qm[1]).map(n => `제${n}사분면`).concat(['원점', 'x축 위']);
    const nums = [...ans.matchAll(/\d+/g)];
    if (!nums.length)
        return out;
    const last = nums[nums.length - 1];
    const n = +last[0];
    for (const d of [1, -1, 2, -2, 3, -3, 4, 5]) {
        const v = n + d;
        if (v < (n >= 1 ? 1 : 0))
            continue;
        out.push(ans.slice(0, last.index) + v + ans.slice(last.index + last[0].length));
    }
    return out;
}
function exprVariants(ans) {
    const out = [];
    const nums = [...ans.matchAll(/\d+/g)];
    for (const d of [1, -1, 2])
        for (const m of nums) {
            const v = +m[0] + d;
            if (v < 1)
                continue;
            out.push(ans.slice(0, m.index) + v + ans.slice(m.index + m[0].length));
        }
    [...ans.matchAll(/ [+-] /g)].forEach(m => out.push(ans.slice(0, m.index) + (m[0] === ' + ' ? ' - ' : ' + ') + ans.slice(m.index + 3)));
    return out;
}
function numericVariants(ans, allowNeg) {
    const out = [];
    const m = /^(-?\d+(?:\.\d+)?)(.*)$/.exec(ans);
    const fm = /^(-?)\\frac\{(\d+)\}\{(\d+)\}(.*)$/.exec(ans);
    if (m && /\\sqrt|\\left|\\pi|\\frac|[a-z]/.test(m[2].replace(/\\text\{[^}]*\}|\\,|\^\{?\\circ\}?/g, ''))) {
        const n = +m[1], cs = [n * 2, n % 2 === 0 ? n / 2 : null, n >= 20 ? n + 10 : n + 2, n >= 20 ? n - 10 : n > 2 ? n - 2 : null, n * 3].filter(v => v != null && v > 0);
        const flip = m[2].replace(/ \+ /, ' - ') !== m[2] ? m[2].replace(/ \+ /, ' - ') : m[2].replace(/ - /, ' + ');
        if (flip !== m[2])
            out.push(`${n}${flip}`);
        for (const c of cs)
            out.push(`${c}${m[2]}`);
        if (flip !== m[2])
            for (const c of cs.slice(0, 2))
                out.push(`${c}${flip}`);
    }
    else if (m) {
        const n = +m[1], dec = (m[1].split('.')[1] || '').length;
        const big = Math.abs(n) >= 20 ? 10 ** Math.max(0, Math.floor(Math.log10(Math.abs(n))) - 1) : 1;
        const step = /\\circ/.test(m[2]) && n % 5 === 0 ? 5 : big * (dec ? 10 ** -dec : 1);
        for (let k = 1; k <= 8; k++)
            for (const sg of [1, -1]) {
                const v = +(n + sg * k * step).toFixed(dec);
                if (!allowNeg && v < 0)
                    continue;
                out.push(`${v}${m[2]}`);
            }
    }
    else if (fm) {
        for (let k = 1; k <= 6; k++)
            for (const sg of [1, -1]) {
                const a = +fm[2] + sg * k;
                if (a < 1)
                    continue;
                out.push(`${fm[1]}\\frac{${a}}{${fm[3]}}${fm[4]}`);
            }
    }
    return out;
}
export const GEN_VER = '2.9.0';
function withFinal(sol, ans) {
    const nums = x => (texToPlain(String(x)).match(/\d+(?:\.\d+)?/g) || []);
    const an = nums(ans);
    if (!an.length)
        return sol;
    const sn = new Set(nums(sol));
    if (an.every(x => sn.has(x)))
        return sol;
    return `${sol}${sol ? '\n' : ''}$\\therefore$ 답: ${ans}`;
}
const strHash = str => { let h = 2166136261; for (const c of str) {
    h ^= c.charCodeAt(0);
    h = Math.imul(h, 16777619);
} return h >>> 0; };
function buildChoices(ans, distract, R, text) {
    const norm = s => String(s).replace(/\s+/g, '');
    const same = (x, y) => norm(x) === norm(y) || isMathEquivalent(x, y) || isMathEquivalent(y, x);
    const bad = s => !s || /NaN|undefined|Infinity|배\)|\\left\(.*\\right\)$/.test(s) && /^\d+\\left\(/.test(s);
    const meaningful = [], extra = [];
    const add = (list, s) => { s = String(s ?? '').trim(); if (!s || /NaN|undefined|Infinity/.test(s) || bad(s) || same(s, ans) || [...meaningful, ...extra].some(q => same(q, s)))
        return; list.push(s); };
    for (const d of distract)
        add(meaningful, d);
    const aVal = text ? NaN : numValue(ans);
    const allowNeg = !Number.isFinite(aVal) || aVal < 0 || meaningful.some(d => numValue(d) < 0) || /-/.test(ans);
    const unsimplified = v => [...v.matchAll(/\\sqrt\{(\d+)\}/g)].some(m => { const k = +m[1]; for (let q = 2; q * q <= k; q++)
        if (k % (q * q) === 0)
            return true; return k < 2; });
    const nv = Number.isFinite(aVal) ? numericVariants(ans, allowNeg) : [];
    for (const v of text ? textVariants(ans) : nv.length ? nv : exprVariants(ans).filter(v => !unsimplified(v))) {
        if (meaningful.length + extra.length >= 16)
            break;
        add(extra, v);
    }
    if (meaningful.length + extra.length < 4)
        return null;
    let target = R.int(0, 4);
    let opts;
    const vals = new Map([ans, ...meaningful, ...extra].map(o => [o, text ? NaN : numValue(o)]));
    if (Number.isFinite(aVal) && [...vals.values()].every(Number.isFinite)) {
        const pick = (cands, n) => { const m = cands.filter(c => meaningful.includes(c)), e = cands.filter(c => !meaningful.includes(c)); const byNear = a => a.sort((x, y) => Math.abs(vals.get(x) - aVal) - Math.abs(vals.get(y) - aVal)); return [...byNear(m), ...byNear(e)].slice(0, n); };
        const below = [...vals.keys()].filter(o => o !== ans && vals.get(o) < aVal), above = [...vals.keys()].filter(o => o !== ans && vals.get(o) > aVal);
        target = Math.max(4 - above.length, Math.min(target, below.length));
        if (target < 0 || target > 4)
            return null;
        const lo = pick(below, target), hi = pick(above, 4 - target);
        if (lo.length + hi.length < 4)
            return null;
        opts = [...lo, ans, ...hi].sort((x, y) => vals.get(x) - vals.get(y));
    }
    else {
        const others = R.shuffle([...R.shuffle(meaningful), ...R.shuffle(extra)].slice(0, Math.max(4, Math.min(meaningful.length, 4)))).slice(0, 4);
        opts = [...others];
        opts.splice(target, 0, ans);
    }
    return { choices: opts.map(o => (text ? o : `$${o}$`)), answerIdx: opts.indexOf(ans) };
}
const shape = b => String(b || '').replace(/\d+/g, '#').replace(/\s+/g, '');
export function generate(code, variant = 'rep', seed = 1, opts = {}) {
    if (opts.auto && !opts._autoInner) {
        if (!(variant === 'ext' ? (EXT[code] || []).some(x => autoExt(x)) : autoBranch(code, variant)))
            return null;
        for (let k = 0; k < 24; k++) {
            const p = generate(code, variant, ((seed >>> 0) + k * 15485863) >>> 0, { ...opts, _autoInner: true });
            if (p && autoProblem(p))
                return p;
        }
        return null;
    }
    if ((variant === 'twin' || variant === 'sim') && !opts._raw) {
        const ref = generate(code, 'rep', seed, { _raw: true });
        if (variant === 'twin') {
            for (let k = 0; k < 40; k++) {
                const p = generate(code, 'twin', seed + k * 7919, { ...opts, _raw: true });
                if (p && (!ref || (p.body + JSON.stringify(p.figures) !== ref.body + JSON.stringify(ref.figures) && !isMathEquivalent(p.answer.replace(/^[①②③④⑤]\s*/, ''), ref.answer.replace(/^[①②③④⑤]\s*/, ''))))) {
                    p.id = `G-${code}-twin-${seed >>> 0}`;
                    p.gen.seed = seed >>> 0;
                    return p;
                }
            }
        }
        else {
            const own = generate(code, 'sim', seed, { ...opts, _raw: true });
            if (own && ref && shape(own.body) !== shape(ref.body))
                return own;
            const t = TYPE_MAP[code];
            const pool = t.since ? TYPES : LEGACY;
            const sibs = [...pool.filter(x => x.code !== code && x.small === t.small && x.mid === t.mid && x.sem === t.sem), ...pool.filter(x => x.code !== code && x.mid === t.mid && x.sem === t.sem && x.small !== t.small)];
            if (sibs.length) {
                const sib = sibs[(seed >>> 0) % Math.min(sibs.length, 3)];
                const p = generate(sib.code, sib.d > t.d ? 'rep' : 'sim', seed, { ...opts, _raw: true });
                if (p) {
                    Object.assign(p, { id: `G-${code}-sim-${seed >>> 0}`, variant: 'sim', source: `유형엔진 · 유사 변형`, simOf: code, difficulty: variantDifficulty(t, 'sim'), rate: variantRate(t, 'sim') });
                    p.gen = { code, variant: 'sim', seed: seed >>> 0 };
                    p.tags = [...(p.tags || []), `유사: ${t.name}`];
                    return p;
                }
            }
            if (own)
                return own;
        }
    }
    const t = TYPE_MAP[code];
    if (!t)
        return null;
    let pat = null, patI = -1;
    if (variant === 'ext') {
        const pats = (EXT[code] || []).map((x, i) => [x, i]).filter(([x]) => !opts.auto || autoExt(x));
        if (!pats.length)
            return null;
        [pat, patI] = opts.ext != null ? [EXT[code][opts.ext], +opts.ext] : pats[(seed >>> 0) % pats.length];
        if (!pat)
            return null;
    }
    const src = variant === 'calc' ? TYPE_MAP[t.calcOf] : t;
    const k = variant === 'sim' ? 1 : variant === 'adv' ? 2 : 0;
    for (let tries = 0; tries < 80; tries++) {
        const s = ((seed >>> 0) + tries * 7919 + (variant === 'twin' ? 104729 : 0)) >>> 0;
        let out;
        try {
            out = pat ? pat.fn(rng(s), { k: 0 }) : src.fn(rng(s), { k, calc: variant === 'calc' });
        }
        catch (e) {
            out = null;
        }
        if (!out || !out.q || (out.a == null && out.at == null))
            continue;
        out.q = tidy(out.q);
        out.s = tidy(out.s);
        out.p = tidy(out.p);
        out.h = (out.h || []).map(tidy);
        if (pat || t.since) {
            out.q = josa(out.q);
            out.s = josa(out.s);
            out.p = josa(out.p);
            out.h = out.h.map(josa);
            if (out.h.length < 3 && out.s) {
                const first = String(out.s).split('\n')[0].split(' → ')[0];
                if (first && !out.h.includes(first))
                    out.h.push(`풀이 첫 단계: ${first}`);
            }
            if (out.h.length < 3)
                out.h.push('구한 값이 문제의 조건(범위·단위·자연수 등)을 만족하는지 마지막으로 확인하세요.');
        }
        if (out.a != null)
            out.a = tidy(`$${out.a}$`).slice(1, -1);
        if (out.x)
            out.x = out.x.map(v => tidy(`$${v}$`).slice(1, -1));
        if (out.s2)
            out.s2 = out.s2.map(x => (typeof x === 'string' ? tidy(x) : { ...x, body: tidy(x.body) }));
        const ansRaw = out.at != null ? String(out.at) : String(out.a);
        if (/NaN|undefined|Infinity|\[object/.test(ansRaw + out.q + (out.s || '')))
            continue;
        const essay = variant === 'adv';
        const p = {
            id: pat ? `G-${code}-x${patI}-${seed >>> 0}` : `G-${code}-${variant}-${seed >>> 0}`,
            typeCode: code, variant, sourceType: '자작', source: `유형엔진 · ${VARIANTS[variant]}${pat ? ` · ${pat.name}` : ''}`,
            sem: t.sem, grade: t.grade, unit: t.mid.replace(/^\d+\.\s*/, ''), big: t.big, mid: t.mid, small: t.small, typeName: t.name,
            area: t.area, difficulty: variantDifficulty(t, variant), rate: variantRate(t, variant), core: t.core, isCalc: variant === 'calc' || t.calc,
            qtype: essay ? '서술형' : 'short', tags: [],
            meta: { year: '', region: '', school: '', publisher: '', exam: '' },
            body: (essay ? '[서술형] ' : '') + out.q + (essay ? '\n풀이 과정을 자세히 서술하시오.' : ''),
            choices: [], answer: out.at != null ? ansRaw : `$${ansRaw}$`,
            figures: [].concat(out.fig || []).filter(Boolean),
            hints: (out.h || []).slice(0, 3),
            solutions: [{ title: '단계별 풀이', body: withFinal(out.s || '', out.at != null ? String(out.at) : `$${tidy(String(out.a))}$`) + (essay ? '\n\n**채점 기준**\n① 조건을 식으로 세움 (40%)\n② 계산 과정이 논리적임 (40%)\n③ 최종 답 (20%)' : '') }, ...((out.s2 || []).map(x => (typeof x === 'string' ? { title: '다른 풀이', body: x } : x)))],
            pitfalls: out.p || '', twins: [], related: [],
            gen: { code, variant, seed: seed >>> 0, ver: GEN_VER, ...(pat ? { ext: patI, pid: pat.pid } : {}), ...(t.pid ? { pid: t.pid } : {}) },
            ...(out.v ? { chk: out.v } : {}), ...(out.spec ? { answerSpec: out.spec } : {}),
            record: { attempts: [], srs: { step: -1, due: null, lapses: 0, weight: 1 }, bookmarked: false, note: '' },
            createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(),
        };
        if (pat) {
            p.difficulty = pat.d || p.difficulty;
            p.rate = pat.rate || p.rate;
            p.tags.push(`확장: ${pat.name}`);
            if (pat.tag)
                p.tags.push(pat.tag);
        }
        if (t.tag)
            p.tags.push(t.tag);
        if ((opts.choices || out.choiceOnly) && !essay) {
            const bc = buildChoices(ansRaw, (out.x || []).map(String).map(v => (out.at != null ? v : v)), rng((s ^ 0x9e3779 ^ strHash(code + variant)) >>> 0), out.at != null);
            if (bc) {
                p.choices = bc.choices;
                p.answerIdx = bc.answerIdx;
                p.answer = `${CIRC[bc.answerIdx]} ${out.at != null ? ansRaw : `$${ansRaw}$`}`;
                p.qtype = '객관식';
            }
            else {
                p.qtype = '단답형';
                p.tags.push('보기 부족 → 단답형');
            }
        }
        else if (!essay)
            p.qtype = '단답형';
        return p;
    }
    return null;
}
export function makeFamily(code, seed, opts = {}) {
    const fam = ['rep', 'twin', 'sim', 'adv', 'calc'].map(v => generate(code, v, seed, opts)).filter(Boolean);
    const ids = fam.map(p => p.id);
    fam.forEach(p => { p.twins = ids.filter(i => i !== p.id); });
    return fam;
}
export function twinOf(p, kind = 'twin', opts = {}) {
    const code = p.typeCode;
    if (!code || !TYPE_MAP[code])
        return null;
    const v = kind === 'sim' ? 'sim' : p.variant && p.variant !== 'rep' && kind === 'same' ? p.variant : kind === 'twin' ? (p.variant === 'adv' || p.variant === 'calc' || p.variant === 'sim' ? p.variant : 'twin') : kind;
    const auto = !!opts.auto;
    const np = p.variant === 'ext' && kind !== 'sim' ? generate(code, 'ext', (Math.random() * 2 ** 31) >>> 0, { choices: opts.choices ?? !!p.choices?.length, ext: p.gen?.ext, auto }) : generate(code, v, (Math.random() * 2 ** 31) >>> 0, { choices: opts.choices ?? !!p.choices?.length, auto });
    if (np)
        np.twins = [p.id];
    return np;
}
export function fromGenId(id, opts) {
    const m = /^G-(T[\w]+-\d+-\d+)-(rep|twin|sim|adv|calc|x\d+)-(\d+)$/.exec(id);
    if (!m)
        return null;
    if (m[2][0] === 'x')
        return generate(m[1], 'ext', +m[3], { ...opts, ext: +m[2].slice(1) });
    return generate(m[1], m[2], +m[3], opts);
}
export const cardOf = code => TYPE_MAP[code]?.card || '';
