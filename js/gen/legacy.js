export function rng(seed) {
    let a = seed >>> 0;
    const next = () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    const R = {
        next,
        int: (lo, hi) => lo + Math.floor(next() * (hi - lo + 1)),
        pick: arr => arr[Math.floor(next() * arr.length)],
        sign: () => (next() < 0.5 ? -1 : 1),
        nz: (lo, hi) => { let v; do
            v = R.int(lo, hi);
        while (v === 0); return v; },
        shuffle: arr => { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) {
            const j = Math.floor(next() * (i + 1));
            [a[i], a[j]] = [a[j], a[i]];
        } return a; },
    };
    return R;
}
export const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b)
    [a, b] = [b, a % b]; return a; };
export const lcm = (a, b) => Math.abs(a * b) / gcd(a, b);
export const fact = n => (n <= 1 ? 1 : n * fact(n - 1));
export const C = (n, k) => (k < 0 || k > n ? 0 : Math.round(fact(n) / (fact(k) * fact(n - k))));
const sum = a => a.reduce((s, v) => s + v, 0);
const ro = n => (/[360]$/.test(String(n)) ? '으로' : '로');
export class F {
    constructor(n, d = 1) { if (d === 0)
        throw new Error('0으로 나눔'); if (d < 0) {
        n = -n;
        d = -d;
    } const g = gcd(n, d) || 1; this.n = n / g; this.d = d / g; }
    static of(x) { return x instanceof F ? x : new F(x, 1); }
    add(o) { o = F.of(o); return new F(this.n * o.d + o.n * this.d, this.d * o.d); }
    sub(o) { o = F.of(o); return new F(this.n * o.d - o.n * this.d, this.d * o.d); }
    mul(o) { o = F.of(o); return new F(this.n * o.n, this.d * o.d); }
    div(o) { o = F.of(o); return new F(this.n * o.d, this.d * o.n); }
    neg() { return new F(-this.n, this.d); }
    eq(o) { o = F.of(o); return this.n === o.n && this.d === o.d; }
    get v() { return this.n / this.d; }
    isInt() { return this.d === 1; }
    tex() { return this.d === 1 ? `${this.n}` : `${this.n < 0 ? '-' : ''}\\frac{${Math.abs(this.n)}}{${this.d}}`; }
    plain() { return this.d === 1 ? `${this.n}` : `${this.n}/${this.d}`; }
}
const fr = (n, d = 1) => new F(n, d);
export function poly(cs, v = 'x') {
    const deg = cs.length - 1;
    let s = '';
    cs.forEach((c0, i) => {
        const c = F.of(c0);
        if (c.n === 0)
            return;
        const p = deg - i;
        const neg = c.n < 0;
        const ab = neg ? c.neg() : c;
        const coef = p > 0 && ab.eq(1) ? '' : ab.tex();
        const vv = p === 0 ? '' : p === 1 ? v : `${v}^{${p}}`;
        s += (s ? (neg ? ' - ' : ' + ') : (neg ? '-' : '')) + coef + vv;
    });
    return s || '0';
}
const sg = (n, t = '') => (n < 0 ? `- ${Math.abs(n) === 1 && t ? '' : Math.abs(n)}${t}` : `+ ${n === 1 && t ? '' : n}${t}`);
export function sqrtSimp(n) { let out = 1, inn = n; for (let k = Math.floor(Math.sqrt(n)); k > 1; k--)
    if (inn % (k * k) === 0) {
        out *= k;
        inn /= k * k;
    } return [out, inn]; }
const texSqrt = (c, r) => (r === 1 ? `${c}` : `${c === 1 ? '' : c === -1 ? '-' : c}\\sqrt{${r}}`);
const texSqrtN = n => { const [o, i] = sqrtSimp(n); return texSqrt(o, i); };
const piTex = f => { f = F.of(f); if (f.n === 0)
    return '0'; if (f.d === 1)
    return `${f.n === 1 ? '' : f.n}\\pi`; return `\\frac{${f.n === 1 ? '' : f.n}${f.n === 1 ? '\\pi' : '\\pi'}}{${f.d}}`.replace('{\\pi\\pi}', '{\\pi}'); };
const piTex2 = f => { f = F.of(f); if (f.d === 1)
    return `${f.n === 1 ? '' : f.n}\\pi`; return `\\frac{${f.n}}{${f.d}}\\pi`; };
const deg = '^{\\circ}';
const svgWrap = (inner, w = 260, h = 200) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" font-family="serif" font-size="13" style="background:#fff">${inner}</svg>`;
const lab = (x, y, t, a = 'middle') => `<text x="${x}" y="${y}" text-anchor="${a}" font-style="italic">${t}</text>`;
const line = (a, b, extra = '') => `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="#111" stroke-width="1.5" ${extra}/>`;
const poly2 = pts => `<polygon points="${pts.map(p => p.join(',')).join(' ')}" fill="none" stroke="#111" stroke-width="1.5"/>`;
const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
const CIRC = ['①', '②', '③', '④', '⑤'];
function buildChoices(answer, distract, R) {
    const uniq = [...new Set(distract.map(String).filter(d => d !== String(answer) && d !== 'NaN' && d !== 'undefined'))];
    const num = Number(answer);
    let k = 1;
    while (uniq.length < 4 && Number.isFinite(num)) {
        for (const d of [num + k, num - k])
            if (!uniq.includes(String(d)) && String(d) !== String(answer) && uniq.length < 4)
                uniq.push(String(d));
        k++;
    }
    while (uniq.length < 4)
        uniq.push(`${answer}+${uniq.length + 1}`);
    const opts = R.shuffle([String(answer), ...R.shuffle(uniq).slice(0, 4)]);
    if (opts.every(o => Number.isFinite(Number(o))))
        opts.sort((a, b) => Number(a) - Number(b));
    return { choices: opts.map(o => `$${o}$`), answerIdx: opts.indexOf(String(answer)) };
}
const G = [];
const def = (key, name, grade, unit, area, levels, make) => G.push({ key, name, grade, unit, area, levels, make });
def('int-calc', '정수·유리수 혼합 계산', '중1', '정수와 유리수', '대수', [1, 3], (R, L) => {
    const a = R.nz(-5, 5), b = R.int(2, 5), c = R.nz(-9, 9), d = R.int(2, 4) * R.sign();
    const p = R.int(1, 4), q = R.pick([2, 3, 4, 5].filter(x => gcd(x, p) === 1));
    let val = fr(a * a).mul(fr(p, q)).sub(fr(c, d));
    let body = `$(${a})^2 \\times \\frac{${p}}{${q}} - (${c}) \\div (${d})$`;
    let steps = [`거듭제곱 먼저: $(${a})^2 = ${a * a}$`, `곱셈: $${a * a} \\times \\frac{${p}}{${q}} = ${fr(a * a * p, q).tex()}$`, `나눗셈: $(${c}) \\div (${d}) = ${fr(c, d).tex()}$`, `뺄셈: $${fr(a * a * p, q).tex()} - (${fr(c, d).tex()}) = ${val.tex()}$`];
    if (L >= 2) {
        const e = R.int(2, 3), s = R.nz(-3, 3);
        const t = fr(s ** e);
        val = val.add(t.mul(-1)).add(0);
        body = `$(${a})^2 \\times \\frac{${p}}{${q}} - (${c}) \\div (${d}) - (${s})^{${e}}$`;
        steps.push(`$(${s})^{${e}} = ${s ** e}$ 이므로 최종값 $= ${val.tex()}$`);
    }
    if (L >= 3) {
        body = `다음을 계산하시오.\n$$\\left\\{ ${body.slice(1, -1)} \\right\\} \\times (-1)^{${R.int(11, 99)}}$$`;
        const odd = /\^\{(\d+)\}\$\$$/.exec(body)?.[1] % 2 === 1;
        if (odd) {
            val = val.neg();
            steps.push('$(-1)^{\\text{홀수}} = -1$ 이므로 부호가 바뀐다.');
        }
        else
            steps.push('$(-1)^{\\text{짝수}} = 1$');
    }
    else
        body = `다음을 계산하시오.\n${body}`;
    return {
        body, answer: val.tex(), distract: [val.neg().tex(), val.add(fr(2 * c, d)).tex(), val.add(1).tex(), val.sub(fr(1, 2)).tex()],
        hints: ['계산 순서: 거듭제곱 → 괄호 → 곱셈·나눗셈 → 덧셈·뺄셈', '음수의 거듭제곱은 지수가 짝수면 양수, 홀수면 음수', steps[1]],
        steps: steps.join('\n'), pitfalls: '$-3^2$와 $(-3)^2$를 혼동하거나, 음수로 나눌 때 부호를 놓치기 쉽다.',
    };
});
def('lin-eq', '일차방정식', '중1', '일차방정식', '대수', [1, 4], (R, L) => {
    const x0 = R.nz(-6, 8);
    if (L <= 2) {
        const a = R.nz(-5, 6), b = R.nz(-6, 6), d = R.nz(-4, 4);
        if (a === d)
            return null;
        const c = R.int(-9, 9), e = a * (x0 + b) - c - d * x0;
        const lhs = `${a === 1 ? '' : a === -1 ? '-' : a}(x ${sg(b)}) ${sg(-c)}`.replace('+ 0', '').replace('- 0', '');
        const rhs = poly([d, e]);
        return {
            body: `일차방정식 $${lhs} = ${rhs}$ 의 해를 구하시오.`, answer: `${x0}`, distract: [-x0, x0 + 1, x0 - 2, x0 * 2],
            hints: ['괄호를 먼저 전개하자.', 'x항은 좌변으로, 상수항은 우변으로 이항한다.', `$${a - d}x = ${(a - d) * x0}$`],
            steps: `전개: $${poly([a, a * b - c])} = ${rhs}$\n이항: $${poly([a - d, 0]).replace(' + 0', '')} = ${e - a * b + c}$\n$\\therefore x = ${x0}$`,
            pitfalls: '괄호 앞 음수를 분배할 때 모든 항의 부호를 바꿔야 한다. 이항하면 부호가 바뀐다.',
        };
    }
    const m = R.pick([2, 3, 4]), n = R.pick([3, 5, 6].filter(v => v !== m));
    const p = R.int(-5, 5), q = R.int(-5, 5);
    const r = fr(x0 + p, m).sub(fr(x0 - q, n));
    const Lc = lcm(m, n);
    if (fr(1, m).eq(fr(1, n)))
        return null;
    const body = `방정식 $\\dfrac{x ${sg(p)}}{${m}} - \\dfrac{x ${sg(-q)}}{${n}} = ${r.tex()}$ 의 해를 구하시오.`.replace(/x \+ 0/g, 'x').replace(/x - 0/g, 'x');
    let ext = '', ans = `${x0}`, dis = [-x0, x0 + 1, x0 - 1, x0 + 3];
    if (L >= 4) {
        const k = R.int(2, 5);
        ext = `\n이 해가 방정식 $ax - ${k} = ${k}x + a$ 의 해와 같을 때, 상수 $a$의 값을 구하시오.`;
        if (x0 === 1)
            return null;
        const a = fr(k * x0 + k, x0 - 1);
        ans = a.tex();
        dis = [a.neg().tex(), a.add(1).tex(), fr(k * x0 - k, x0 + 1).tex(), a.sub(2).tex()];
    }
    return {
        body: body + ext, answer: ans, distract: dis,
        hints: [`분모 ${m}, ${n}의 최소공배수 ${Lc}을 양변에 곱하자.`, '분자는 괄호로 묶어서 곱해야 부호 실수가 없다.', `정리하면 $x = ${x0}$`],
        steps: `양변 $\\times ${Lc}$: $${Lc / m}(x ${sg(p)}) - ${Lc / n}(x ${sg(-q)}) = ${r.mul(Lc).tex()}$\n$${Lc / m - Lc / n}x = ${r.mul(Lc).sub(Lc / m * p).add(-(Lc / n) * q).tex()}$ → $x = ${x0}$` + (L >= 4 ? `\n$x=${x0}$ 대입: $${x0}a - ${ext.match(/- (\d+)/)[1]} = ${ext.match(/- (\d+)/)[1] * x0} + a$ → $a = ${ans}$` : ''),
        pitfalls: '분모를 없앨 때 우변(상수항)에도 최소공배수를 곱해야 한다. 분자 앞의 − 부호 분배 실수 주의.',
    };
});
def('divisor-count', '소인수분해와 약수', '중1', '소인수분해', '정수', [1, 4], (R, L) => {
    const ps = R.shuffle([2, 3, 5, 7]).slice(0, L >= 3 ? 3 : 2).sort((a, b) => a - b);
    const es = ps.map(() => R.int(1, L >= 3 ? 3 : 4));
    const N = ps.reduce((s, p, i) => s * p ** es[i], 1);
    if (N > 50000)
        return null;
    const fac = ps.map((p, i) => (es[i] > 1 ? `${p}^{${es[i]}}` : `${p}`)).join(' \\times ');
    if (L >= 4) {
        const k = ps.reduce((s, p, i) => s * (es[i] % 2 ? p : 1), 1);
        if (k === 1)
            return null;
        return {
            body: `$${N}$에 가장 작은 자연수 $k$를 곱하여 어떤 자연수의 제곱이 되게 하려고 한다. $k$의 값과 그때의 제곱근(양수)의 합을 구하시오.`,
            answer: `${k + Math.round(Math.sqrt(N * k))}`, distract: [k, Math.round(Math.sqrt(N * k)), k * 2 + Math.round(Math.sqrt(N * k)), k + N],
            hints: ['먼저 소인수분해!', '제곱수는 모든 소인수의 지수가 짝수다.', `$${N} = ${fac}$ → 지수가 홀수인 소인수를 하나씩 곱한다.`],
            steps: `$${N} = ${fac}$\n지수가 홀수인 소인수의 곱 $k = ${k}$\n$${N} \\times ${k} = ${N * k} = ${Math.round(Math.sqrt(N * k))}^2$\n합 $= ${k} + ${Math.round(Math.sqrt(N * k))} = ${k + Math.round(Math.sqrt(N * k))}$`,
            pitfalls: '"가장 작은 자연수"이므로 짝수 지수 소인수까지 곱하면 안 된다. 묻는 것이 $k$인지 제곱근인지 끝까지 읽자.',
        };
    }
    const cnt = es.reduce((s, e) => s * (e + 1), 1);
    return {
        body: `$${N}$의 약수의 개수를 구하시오.`, answer: `${cnt}`, distract: [es.reduce((s, e) => s * e, 1), cnt - 1, cnt + 2, sum(es) + 1],
        hints: ['소인수분해를 하자.', '$p^a q^b$의 약수의 개수는 $(a+1)(b+1)$', `$${N} = ${fac}$`],
        steps: `$${N} = ${fac}$\n약수의 개수 $= ${es.map(e => `(${e}+1)`).join('\\times')} = ${cnt}$`,
        pitfalls: '지수에 1을 더하지 않고 곱하는 실수(1과 자기 자신 누락)가 가장 흔하다.',
    };
});
def('gcd-lcm', '최대공약수·최소공배수 활용', '중1', '최대공약수와 최소공배수', '정수', [2, 4], (R, L) => {
    const g = R.int(2, 12);
    let a = R.int(2, 9), b = R.int(2, 9);
    if (gcd(a, b) !== 1 || a === b)
        return null;
    const A = g * a, B = g * b;
    if (L <= 2)
        return {
            body: `가로 ${A} cm, 세로 ${B} cm인 직사각형 모양의 벽을 남는 부분 없이 크기가 같은 정사각형 타일로 빈틈없이 덮으려 한다. 타일을 가능한 한 크게 할 때, 필요한 타일의 개수를 구하시오.`,
            answer: `${a * b}`, distract: [g, a + b, a * b * 2, lcm(A, B)],
            hints: ['가장 큰 정사각형의 한 변 = 최대공약수', `$\\gcd(${A}, ${B}) = ${g}$`, `가로 ${a}장, 세로 ${b}장`],
            steps: `한 변의 길이 $= \\gcd(${A},${B}) = ${g}$ cm\n가로 $${A}\\div${g}=${a}$장, 세로 $${B}\\div${g}=${b}$장\n개수 $= ${a}\\times${b} = ${a * b}$`,
            pitfalls: '최소공배수를 쓰는 문제(정사각형을 "만들기")와 구분하자. 덮기 → 최대공약수.',
        };
    const Lm = lcm(A, B);
    if (L === 3)
        return {
            body: `두 자연수 $A, B$의 최대공약수가 $${g}$, 최소공배수가 $${Lm}$이고 $A < B$이며 $A, B$ 모두 $${g}$보다 크다. 가능한 $A+B$의 값 중 가장 작은 값을 구하시오.`,
            ...(() => {
                const prod = Lm / g;
                const cands = [];
                for (let x = 2; x * x <= prod; x++)
                    if (prod % x === 0 && gcd(x, prod / x) === 1 && x !== prod / x)
                        cands.push(g * x + g * prod / x);
                if (!cands.length)
                    return { answer: 'X' };
                const m = Math.min(...cands);
                return { answer: `${m}`, distract: [g + Lm, Math.max(...cands) === m ? m + g : Math.max(...cands), Lm, m - g],
                    steps: `$A = ${g}a, B = ${g}b$ ($a, b$ 서로소), $ab = ${Lm}\\div${g} = ${prod}$\n서로소인 순서쌍 $(a,b)$ 중 $a>1$인 것들 → $A+B$ 후보: ${cands.join(', ')}\n최솟값 $${m}$` };
            })(),
            hints: ['$A = Ga,\\ B = Gb$ ($a, b$는 서로소)로 놓자.', '$L = Gab$', '$ab$가 고정 → $a, b$가 가까울수록 합이 작다.'],
            pitfalls: '$a, b$가 서로소라는 조건을 빠뜨리면 최대공약수가 커지는 쌍을 포함하게 된다.',
        };
    const n = R.int(2, 4), r = R.int(1, Math.min(A, B) - 1);
    if (r >= Math.min(A, B, 6 * n))
        return null;
    const Ls = [A, B, n * R.int(2, 3) + 0].filter(v => v > r);
    const L3 = Ls.reduce(lcm);
    return {
        body: `$${Ls.join(',\\ ')}$ 중 어느 수로 나누어도 나머지가 $${r}$인 세 자리 자연수의 개수를 구하시오.`,
        ...(() => {
            let c = 0;
            for (let x = 100; x <= 999; x++)
                if (Ls.every(d => x % d === r))
                    c++;
            return { answer: `${c}`, distract: [c + 1, c - 1 < 0 ? c + 2 : c - 1, Math.floor(900 / L3), c + 3],
                steps: `구하는 수 $= (${Ls.join(',')}$의 공배수$) + ${r} = ${L3}k + ${r}$\n$100 \\le ${L3}k + ${r} \\le 999$ 를 만족하는 정수 $k$의 개수 $= ${c}$` };
        })(),
        hints: ['(수 − 나머지)는 모든 나누는 수의 공배수', `최소공배수는 ${L3}`, `$${L3}k + ${r}$ 꼴`],
        pitfalls: '나머지가 나누는 수보다 작아야 하고, $k=0$일 때 세 자리가 아님을 확인하자.',
    };
});
def('polygon', '다각형의 내각과 대각선', '중1', '다각형', '기하', [1, 4], (R, L) => {
    const n = R.int(5, 12);
    if (L <= 2)
        return {
            body: `정${n}각형의 한 내각의 크기를 구하시오.`, answer: `${fr(180 * (n - 2), n).tex()}${deg}`,
            distract: [`${fr(360, n).tex()}${deg}`, `${180 * (n - 2)}${deg}`, `${fr(180 * (n - 1), n).tex()}${deg}`, `${fr(180 * (n - 3), n).tex()}${deg}`],
            hints: ['$n$각형 내각의 합 $= 180^{\\circ}\\times(n-2)$', '정다각형은 모든 내각이 같다.', `$180^{\\circ}\\times${n - 2} \\div ${n}$`],
            steps: `내각의 합 $= 180^{\\circ}\\times(${n}-2) = ${180 * (n - 2)}^{\\circ}$\n한 내각 $= ${180 * (n - 2)}^{\\circ} \\div ${n} = ${fr(180 * (n - 2), n).tex()}^{\\circ}$`,
            pitfalls: '외각(=360°/n)과 혼동하지 말 것.',
        };
    const m = R.pick([5, 6, 8, 9, 10, 12, 15, 18, 20]);
    const ext = 360 / m;
    return {
        body: `한 외각의 크기가 $${ext}${deg}$인 정다각형의 대각선의 개수를 구하시오.` + (L >= 4 ? ` 또, 이 정다각형의 한 꼭짓점에서 그은 대각선으로 나뉘는 삼각형의 개수를 $t$라 할 때 (대각선 개수) $+\\,t$ 를 구하시오.` : ''),
        answer: `${m * (m - 3) / 2 + (L >= 4 ? m - 2 : 0)}`, distract: [m * (m - 3) + (L >= 4 ? m - 2 : 0), m * (m - 3) / 2 + (L >= 4 ? m - 3 : 1), m * (m - 1) / 2, m - 3],
        hints: ['외각의 합은 항상 $360^{\\circ}$', `$n = 360 \\div ${ext} = ${m}$`, '대각선 개수 $= \\dfrac{n(n-3)}{2}$'],
        steps: `$n = 360^{\\circ}\\div${ext}^{\\circ} = ${m}$\n대각선 $= \\dfrac{${m}\\times${m - 3}}{2} = ${m * (m - 3) / 2}$` + (L >= 4 ? `\n$t = ${m}-2 = ${m - 2}$, 합 $= ${m * (m - 3) / 2 + m - 2}$` : ''),
        pitfalls: '대각선은 양 끝이 중복 계산되므로 2로 나눈다.',
    };
});
def('sector', '부채꼴의 호와 넓이', '중1', '원과 부채꼴', '기하', [1, 4], (R, L) => {
    const r = R.int(2, 12), th = R.pick([30, 45, 60, 72, 90, 120, 135, 150, 210, 240]);
    const arc = fr(2 * r * th, 360), area = fr(r * r * th, 360);
    const cx = 130, cy = 120, rr = 80, a1 = -th * Math.PI / 180;
    const P = [cx + rr, cy], Q = [cx + rr * Math.cos(a1), cy + rr * Math.sin(a1)];
    const svg = svgWrap(`<path d="M${cx},${cy} L${P[0]},${P[1]} A${rr},${rr} 0 ${th > 180 ? 1 : 0} 0 ${Q[0].toFixed(1)},${Q[1].toFixed(1)} Z" fill="#e6eaff" stroke="#111" stroke-width="1.5"/>${lab(cx - 8, cy + 14, 'O')}<text x="${cx + 18}" y="${cy - 6}" font-size="11">${th}°</text><text x="${cx + rr / 2}" y="${cy + 14}" font-size="11">${r}</text>`, 260, 220);
    if (L <= 2)
        return {
            body: `반지름의 길이가 $${r}$, 중심각의 크기가 $${th}${deg}$인 부채꼴의 호의 길이와 넓이를 차례로 구하시오.\n(답: 호의 길이, 넓이)`,
            answer: `${piTex2(arc)},\\ ${piTex2(area)}`, distract: [`${piTex2(area)},\\ ${piTex2(arc)}`, `${piTex2(arc.mul(2))},\\ ${piTex2(area)}`, `${piTex2(arc)},\\ ${piTex2(area.mul(2))}`, `${piTex2(fr(r * th, 360))},\\ ${piTex2(area)}`],
            figures: [{ type: 'svg', value: svg }],
            hints: ['호의 길이 $l = 2\\pi r \\times \\dfrac{x}{360}$', '넓이 $S = \\pi r^2 \\times \\dfrac{x}{360}$', '또는 $S = \\dfrac12 r l$'],
            steps: `$l = 2\\pi\\times${r}\\times\\dfrac{${th}}{360} = ${piTex2(arc)}$\n$S = \\pi\\times${r}^2\\times\\dfrac{${th}}{360} = ${piTex2(area)}$`,
            pitfalls: '호의 길이에 $r^2$를 쓰거나, 넓이에 $2\\pi r$을 쓰는 혼동.',
        };
    return {
        body: `호의 길이가 $${piTex2(arc)}$이고 넓이가 $${piTex2(area)}$인 부채꼴의 반지름의 길이와 중심각의 크기의 합을 구하시오. (중심각은 도 단위의 수로 더한다.)`,
        answer: `${r + th}`, distract: [r * 2 + th, th, r + 360 - th, r + th / 2],
        hints: ['$S = \\dfrac12 r l$ 을 이용하면 $r$이 바로 나온다.', `$${piTex2(area)} = \\dfrac12 \\times r \\times ${piTex2(arc)}$`, '$r$을 구한 뒤 호의 길이 공식으로 중심각'],
        steps: `$S=\\dfrac12 rl$ 에서 $r = \\dfrac{2S}{l} = ${r}$\n$2\\pi\\times${r}\\times\\dfrac{x}{360} = ${piTex2(arc)}$ → $x = ${th}$\n합 $= ${r + th}$`,
        pitfalls: '$\\pi$를 약분하지 않고 남겨 두는 실수. 공식 $S=\\frac12 rl$을 모르면 계산이 길어진다.',
    };
});
def('proportion', '정비례와 반비례', '중1', '좌표평면과 그래프', '대수', [1, 3], (R, L) => {
    const p = R.nz(-6, 6), q = R.nz(-6, 6), a = p * q;
    const divs = [];
    for (let d = -Math.abs(a); d <= Math.abs(a); d++)
        if (d && a % d === 0 && d !== p)
            divs.push(d);
    const r = R.pick(divs);
    if (L <= 2)
        return {
            body: `반비례 관계 $y = \\dfrac{a}{x}$의 그래프가 점 $(${p}, ${q})$를 지날 때, $x = ${r}$ 일 때의 $y$의 값을 구하시오.`,
            answer: `${a / r}`, distract: [-a / r, r * q / p, a * r, a / r + 1],
            hints: ['그래프 위의 점을 대입하면 $a$가 나온다.', `$a = ${p}\\times${q} = ${a}$`, `$y = \\dfrac{${a}}{${r}}$`],
            steps: `$${q} = \\dfrac{a}{${p}}$ → $a = ${a}$\n$y = \\dfrac{${a}}{${r}} = ${a / r}$`, pitfalls: '반비례는 $xy$가 일정. $y/x$를 일정하다고 착각하지 말자.',
            figures: [{ type: 'plot', value: `${a}/x`, xmin: -10, xmax: 10, ymin: -12, ymax: 12, points: [[p, q, `(${p},${q})`]] }],
        };
    const k = R.nz(-3, 3);
    if (a * k <= 0)
        return null;
    const x1sq = a / k;
    const xi = Math.sqrt(x1sq);
    if (!Number.isInteger(xi))
        return null;
    const P1 = [xi, k * xi];
    return {
        body: `두 그래프 $y = ${k === 1 ? '' : k === -1 ? '-' : k}x$ 와 $y = \\dfrac{${a}}{x}$ 의 교점을 $A, B$라 할 때, 점 $C(${xi}, 0)$에 대하여 삼각형 $ABC$의 넓이를 구하시오.`,
        answer: `${Math.abs(xi * k * xi)}`, distract: [Math.abs(xi * k * xi) / 2, Math.abs(xi * k * xi) * 2, Math.abs(a), Math.abs(k * xi)],
        figures: [{ type: 'plot', value: `${k}x; ${a}/x`, xmin: -xi - 3, xmax: xi + 3, points: [[P1[0], P1[1], 'A'], [-P1[0], -P1[1], 'B'], [xi, 0, 'C']] }],
        hints: ['교점: $kx = \\dfrac{a}{x}$', `$A(${P1[0]}, ${P1[1]}),\\ B(${-P1[0]}, ${-P1[1]})$ — 원점 대칭`, '밑변을 $OC$로 보고 두 삼각형 $OAC, OBC$로 나누자.'],
        steps: `$${k}x^2 = ${a}$ → $x = \\pm${xi}$\n$A(${P1[0]},${P1[1]}), B(${-P1[0]},${-P1[1]})$\n$\\triangle ABC = \\triangle OAC + \\triangle OBC = \\dfrac12\\times${xi}\\times${Math.abs(P1[1])}\\times2 = ${Math.abs(xi * P1[1])}$`,
        pitfalls: '$B$의 $y$좌표 부호를 빠뜨려 한쪽 삼각형만 계산하는 실수.',
    };
});
def('stats-mean', '대푯값 (평균·중앙값·최빈값)', '중1', '자료의 정리와 해석', '조합', [1, 3], (R, L) => {
    const n = R.int(5, 8), data = Array.from({ length: n - 1 }, () => R.int(1, 20));
    const mean = R.int(Math.min(...data) + 1, Math.max(...data) + 2);
    const x = mean * n - sum(data);
    if (x < 0 || x > 40)
        return null;
    const all = [...data, x].sort((a, b) => a - b);
    const med = n % 2 ? fr(all[(n - 1) / 2]) : fr(all[n / 2 - 1] + all[n / 2], 2);
    if (L <= 2)
        return {
            body: `다음 자료의 평균이 $${mean}$일 때, $x$의 값을 구하시오.\n$$${data.join(',\\ ')},\\ x$$`,
            answer: `${x}`, distract: [x + n, x - 1, mean, x + 2],
            hints: ['(평균) = (총합) ÷ (개수)', `총합 $= ${mean}\\times${n} = ${mean * n}$`, `$x = ${mean * n} - ${sum(data)}$`],
            steps: `$\\dfrac{${sum(data)} + x}{${n}} = ${mean}$ → $x = ${mean * n} - ${sum(data)} = ${x}$`, pitfalls: '자료의 개수에 $x$도 포함된다는 점!',
        };
    return {
        body: `다음 자료의 평균이 $${mean}$일 때, 이 자료의 중앙값을 구하시오.\n$$${data.join(',\\ ')},\\ x$$`,
        answer: med.tex(), distract: [`${mean}`, med.add(1).tex(), fr(all[Math.floor(n / 2)]).tex() === med.tex() ? med.sub(1).tex() : fr(all[Math.floor(n / 2)]).tex(), `${x}`],
        hints: ['먼저 평균으로 $x$를 구한다.', `$x = ${x}$`, '크기순으로 나열 후 가운데 값 (짝수 개면 가운데 두 값의 평균)'],
        steps: `$x = ${x}$\n정렬: $${all.join(', ')}$\n중앙값 $= ${med.tex()}$`, pitfalls: '정렬하지 않고 가운데 값을 고르는 실수, 짝수 개일 때 평균 내기를 잊는 실수.',
    };
});
def('exp-law', '지수법칙', '중2', '단항식의 계산', '대수', [1, 4], (R, L) => {
    if (L <= 2) {
        const m = R.int(2, 5), n = R.int(2, 4), k = R.int(1, 6), j = R.int(1, 8);
        const e = m * n + k - j;
        return {
            body: `$(a^{${m}})^{${n}} \\times a^{${k}} \\div a^{${j}} = a^{\\square}$ 일 때, $\\square$에 알맞은 수를 구하시오.`, answer: `${e}`,
            distract: [m + n + k - j, m * n + k + j, m * n * k - j, e + 1],
            hints: ['$(a^m)^n = a^{mn}$', '$a^m \\times a^n = a^{m+n}$', '$a^m \\div a^n = a^{m-n}$'],
            steps: `$a^{${m * n}} \\times a^{${k}} \\div a^{${j}} = a^{${m * n}+${k}-${j}} = a^{${e}}$`, pitfalls: '거듭제곱의 거듭제곱은 지수끼리 곱한다 (더하지 않는다).',
        };
    }
    const b = R.pick([2, 3]);
    const u = R.int(1, 3), v = R.int(2, 3), w = R.int(1, 4);
    const x = R.int(1, 6);
    const s = (1 + u) * x + u - v * w;
    if (L >= 4 && Math.abs(s) > (b === 2 ? 10 : 6))
        return null;
    const bb = [b, b ** u, b ** v];
    const body = `$${bb[0]}^{x} \\times ${bb[1]}^{x+1} = ${bb[2]}^{${w}} \\times ${b}^{${s}}$ 을 만족하는 $x$의 값을 구하시오.`;
    return {
        body: s === 0 ? body.replace(` \\times ${b}^{${s}}`, '') : (L >= 4 ? body.replace(` \\times ${b}^{${s}}`, s > 0 ? ` \\times ${b ** s}` : ` \\div ${b ** (-s)}`) : body), answer: `${x}`, distract: [x + 1, x - 1 || x + 2, x * 2, s],
        hints: [`밑을 모두 ${b}로 통일하자.`, `$${bb[1]} = ${b}^{${u}}$, $${bb[2]} = ${b}^{${v}}$`, `지수끼리 비교: $${1 + u}x + ${u} = ${v * w + s}$`],
        steps: `좌변 $= ${b}^{x + ${u}(x+1)} = ${b}^{${1 + u}x+${u}}$\n우변 $= ${b}^{${v * w}+(${s})}= ${b}^{${v * w + s}}$\n$${1 + u}x + ${u} = ${v * w + s}$ → $x = ${x}$`,
        pitfalls: '$4^{x+1}$을 $2^{2x+1}$로 잘못 바꾸는 실수 — 지수 전체에 2를 곱해야 $2^{2x+2}$.',
    };
});
def('simul', '연립방정식', '중2', '연립방정식', '대수', [1, 4], (R, L) => {
    const x0 = R.nz(-5, 6), y0 = R.nz(-5, 6);
    if (L <= 2) {
        const a = R.nz(-4, 5), b = R.nz(-4, 5), c = R.nz(-4, 5), d = R.nz(-4, 5);
        if (a * d - b * c === 0)
            return null;
        const e = a * x0 + b * y0, f = c * x0 + d * y0;
        const ask = R.pick(['x+y', 'xy', 'x-y']);
        const val = ask === 'x+y' ? x0 + y0 : ask === 'xy' ? x0 * y0 : x0 - y0;
        return {
            body: `연립방정식 $\\begin{cases} ${poly([a, 0]).replace(' + 0', '')} ${sg(b, 'y')} = ${e} \\\\ ${poly([c, 0]).replace(' + 0', '')} ${sg(d, 'y')} = ${f} \\end{cases}$ 의 해가 $x = p,\\ y = q$일 때, $${ask.replace('x', 'p').replace('y', 'q')}$의 값을 구하시오.`,
            answer: `${val}`, distract: [x0 + y0 === val ? x0 - y0 : x0 + y0, x0 * y0 === val ? -val : x0 * y0, -val, val + 2],
            hints: ['한 미지수의 계수를 맞춰 소거하자 (가감법).', `$y$를 소거하면 $x = ${x0}$`, `$y = ${y0}$`],
            steps: `가감법으로 $y$ 소거 → $${a * d - b * c}x = ${(a * d - b * c) * x0}$ → $x = ${x0}$\n대입 → $y = ${y0}$\n$${ask.replace('x', 'p').replace('y', 'q')} = ${val}$`,
            pitfalls: '빼서 소거할 때 우변의 부호도 함께 바뀌는 것을 놓치는 실수.',
        };
    }
    const a = R.nz(-5, 5), b = R.nz(-5, 5);
    if (x0 * x0 === y0 * y0)
        return null;
    const c1 = a * x0 + b * y0, c2 = b * x0 + a * y0;
    return {
        body: `연립방정식 $\\begin{cases} ax + by = ${c1} \\\\ bx + ay = ${c2} \\end{cases}$ 의 해가 $x = ${x0},\\ y = ${y0}$일 때, 상수 $a, b$에 대하여 $${L >= 4 ? 'a^2+b^2' : 'a+b'}$의 값을 구하시오.`,
        answer: `${L >= 4 ? a * a + b * b : a + b}`, distract: L >= 4 ? [(a + b) ** 2, a * a - b * b, a * a + b * b + 2, 2 * a * b] : [a - b, b - a, a * b, a + b + 1],
        hints: ['해를 대입하면 $a, b$에 대한 연립방정식이 된다.', `$${x0}a ${sg(y0, 'b')} = ${c1}$, $${y0}a ${sg(x0, 'b')} = ${c2}$`, '두 식을 더하면 $(a+b)$, 빼면 $(a-b)$가 바로 나온다.'],
        steps: `대입: $${x0}a ${sg(y0, 'b')} = ${c1}$, $${x0}b ${sg(y0, 'a')} = ${c2}$\n두 식을 더하면 $${x0 + y0}(a+b) = ${c1 + c2}$` + (x0 + y0 !== 0 ? ` → $a+b = ${a + b}$` : '') + `\n빼면 $${x0 - y0}(a-b) = ${c1 - c2}$ → $a-b = ${a - b}$\n$\\therefore a = ${a},\\ b = ${b}$`,
        pitfalls: '$a$와 $b$의 자리가 두 식에서 바뀌어 있다는 점을 놓치기 쉽다.',
    };
});
def('ineq', '일차부등식', '중2', '일차부등식', '대수', [1, 4], (R, L) => {
    const a = R.nz(-5, 5), c = R.nz(-5, 5);
    if (a === c)
        return null;
    const k = R.int(2, 9);
    const b = R.int(-9, 9);
    const d = (a - c) * k + b;
    const dir = a - c > 0 ? '<' : '>';
    if (L <= 2) {
        const ask = dir === '<' ? `이 부등식을 만족하는 자연수 $x$의 개수` : `이 부등식을 만족하는 가장 작은 정수 $x$`;
        const ans = dir === '<' ? k - 1 : k + 1;
        return {
            body: `일차부등식 $${poly([a, b])} < ${poly([c, d])}$ 에 대하여, ${ask}를 구하시오.`, answer: `${ans}`, distract: [k, ans + 1, ans - 1 || ans + 2, -ans],
            hints: ['$x$항은 좌변, 상수항은 우변으로 이항', `$${a - c}x < ${(a - c) * k}$`, '음수로 나누면 부등호 방향이 바뀐다!'],
            steps: `$${a - c}x < ${(a - c) * k}$\n$x ${dir} ${k}$ ${a - c < 0 ? '(음수로 나눠 부등호 방향 바뀜)' : ''}\n답: $${ans}$`, pitfalls: '음수로 나눌 때 부등호 방향 전환을 빠뜨리는 실수 1순위.',
        };
    }
    const m = R.nz(-6, 6), p = R.int(1, 9);
    const A = R.int(-6, -1);
    const q = A * m - p;
    return {
        body: `$x$에 대한 일차부등식 $ax - ${p} > ${q}$ 의 해가 $x < ${m}$일 때, 상수 $a$의 값을 구하시오.` + (L >= 4 ? ` (단, $a$에 대한 조건을 근거와 함께 서술하시오.)` : ''),
        answer: `${A}`, distract: [-A, A - 1, A + 1 || A - 2, fr(q + p, m).neg().tex()],
        hints: ['$ax > ' + (q + p) + '$ 로 정리', '해가 $x < \\cdots$ 꼴이 되려면 부등호가 뒤집혀야 한다 → $a < 0$', `$x < \\dfrac{${q + p}}{a} = ${m}$`],
        steps: `$ax > ${q + p}$\n해가 $x<${m}$ 이므로 $a<0$ 이고 $x < \\dfrac{${q + p}}{a}$\n$\\dfrac{${q + p}}{a} = ${m}$ → $a = ${A}$`,
        pitfalls: '$a$의 부호 판단 없이 $\\frac{c}{a}=m$만 풀면 답은 맞아도 서술형 감점.',
    };
});
def('linear-func', '일차함수와 그래프', '중2', '일차함수', '대수', [1, 4], (R, L) => {
    const m = R.nz(-3, 3) * (L >= 3 ? 1 : 1), x1 = R.int(-4, 2), x2 = x1 + R.int(1, 4), b = R.nz(-6, 6);
    const y1 = m * x1 + b, y2 = m * x2 + b;
    if (L <= 2)
        return {
            body: `두 점 $(${x1}, ${y1})$, $(${x2}, ${y2})$를 지나는 직선의 $y$절편을 구하시오.`, answer: `${b}`, distract: [-b, m, fr(-b, m).tex(), b + m],
            hints: ['기울기 $= \\dfrac{y_2 - y_1}{x_2 - x_1}$', `기울기 $= ${m}$`, `$y = ${m}x + b$에 한 점 대입`],
            steps: `기울기 $= \\dfrac{${y2} - (${y1})}{${x2} - (${x1})} = ${m}$\n$${y1} = ${m}\\times(${x1}) + b$ → $b = ${b}$`, pitfalls: '$x$절편과 $y$절편 혼동, 기울기 계산 시 순서 뒤바뀜.',
            figures: [{ type: 'plot', value: `${m}x+${b}`.replace('+-', '-'), xmin: -8, xmax: 8, points: [[x1, y1, ''], [x2, y2, '']] }],
        };
    const xi = fr(-b, m), area = xi.mul(b).mul(fr(1, 2));
    const A = area.v < 0 ? area.neg() : area;
    const base = {
        body: `일차함수 $y = ${poly([m, b])}$ 의 그래프와 $x$축, $y$축으로 둘러싸인 도형의 넓이를 구하시오.`, answer: A.tex(), distract: [A.mul(2).tex(), fr(Math.abs(b)).tex(), A.add(1).tex(), fr(b * b, 2).tex()],
        hints: ['$x$절편과 $y$절편을 구하자.', `$x$절편 $= ${xi.tex()}$, $y$절편 $= ${b}$`, '직각삼각형 넓이 $= \\dfrac12\\times|x\\text{절편}|\\times|y\\text{절편}|$'],
        steps: `$x$절편: $0 = ${m}x ${sg(b)}$ → $x = ${xi.tex()}$\n$y$절편: $${b}$\n넓이 $= \\dfrac12\\times${xi.v < 0 ? xi.neg().tex() : xi.tex()}\\times${Math.abs(b)} = ${A.tex()}$`,
        pitfalls: '절편이 음수일 때 길이는 절댓값으로 계산해야 한다.',
        figures: [{ type: 'plot', value: `${m}x+${b}`.replace('+-', '-'), xmin: Math.min(-2, xi.v - 2), xmax: Math.max(2, xi.v + 2) }],
    };
    if (L >= 4) {
        const k = R.int(2, 3);
        base.body = `일차함수 $y = ${poly([m, b])}$ 의 그래프와 두 좌표축으로 둘러싸인 삼각형의 넓이를 직선 $y = ax$ 가 이등분할 때, 상수 $a$의 값을 구하시오.`;
        base.answer = `${-m}`;
        base.distract = [m, fr(b, 2).tex(), fr(-m, 2).tex(), -m * k];
        base.hints = ['원점을 지나는 직선이 삼각형을 이등분하려면 빗변의 중점을 지나야 한다.', `빗변의 양 끝: $(${xi.tex()}, 0)$, $(0, ${b})$`, `중점 $\\left(${xi.mul(fr(1, 2)).tex()}, ${fr(b, 2).tex()}\\right)$`];
        base.steps = `원점에서 그은 직선이 넓이를 이등분 ⇔ 빗변의 중점을 지남 (밑변이 같은 두 삼각형)\n중점 $\\left(${xi.mul(fr(1, 2)).tex()}, ${fr(b, 2).tex()}\\right)$\n$a = ${fr(b, 2).tex()} \\div \\left(${xi.mul(fr(1, 2)).tex()}\\right) = ${-m}$`;
        base.pitfalls = '"넓이 이등분 = 중점 통과" 아이디어를 모르면 넓이 식을 세워 길게 풀게 된다.';
    }
    return base;
});
def('counting', '경우의 수', '중2', '경우의 수', '조합', [1, 5], (R, L) => {
    const n = R.int(4, 8);
    if (L <= 2)
        return {
            body: `${n}명이 한 줄로 설 때, 특정한 두 사람 A, B가 이웃하여 서는 경우의 수를 구하시오.`, answer: `${2 * fact(n - 1)}`, distract: [fact(n - 1), fact(n) - 2 * fact(n - 1), fact(n), 2 * fact(n - 2)],
            hints: ['이웃하는 두 사람을 한 묶음으로!', `묶음 포함 ${n - 1}개를 일렬로 세우기: $${n - 1}!$`, '묶음 안에서 A, B 자리 바꾸기: $\\times 2$'],
            steps: `$${n - 1}! \\times 2 = ${fact(n - 1)} \\times 2 = ${2 * fact(n - 1)}$`, pitfalls: '묶음 내부 순서(×2)를 빠뜨리는 실수.',
        };
    if (L === 3)
        return {
            body: `${n}명이 한 줄로 설 때, A와 B가 이웃하지 않게 서는 경우의 수를 구하시오.`, answer: `${fact(n) - 2 * fact(n - 1)}`, distract: [2 * fact(n - 1), fact(n) - fact(n - 1), fact(n - 2) * (n - 1) * (n - 2), fact(n)],
            hints: ['여사건을 이용하자: 전체 − 이웃하는 경우', `전체 $${n}! = ${fact(n)}$`, `이웃 $= 2\\times${n - 1}! = ${2 * fact(n - 1)}$`],
            steps: `$${n}! - 2\\times${n - 1}! = ${fact(n)} - ${2 * fact(n - 1)} = ${fact(n) - 2 * fact(n - 1)}$\n(별해: 나머지 ${n - 2}명 세우고 사이사이 ${n - 1}곳 중 2곳에 A, B: $${n - 2}!\\times${n - 1}\\times${n - 2}$)`,
            pitfalls: '"이웃하지 않는" 조건은 직접 세기보다 여사건/자리 끼워넣기가 안전.',
        };
    const d = R.int(4, 9);
    if (L === 4) {
        let cnt = 0;
        for (let a = 1; a <= d; a++)
            for (let b = 0; b <= d; b++)
                for (let c = 0; c <= d; c += 2)
                    if (a !== b && b !== c && a !== c)
                        cnt++;
        return {
            body: `$0, 1, 2, \\dots, ${d}$이 하나씩 적힌 카드 ${d + 1}장 중 3장을 뽑아 만들 수 있는 세 자리 짝수의 개수를 구하시오.`, answer: `${cnt}`,
            distract: [d * d * (Math.floor(d / 2) + 1), cnt + d, (d + 1) * d * (d - 1) / 2, cnt - d + 1],
            hints: ['일의 자리가 0인 경우와 0이 아닌 짝수인 경우로 나누자.', '백의 자리에는 0이 올 수 없다.', `일의 자리 0: $${d}\\times${d - 1}$가지`],
            steps: `① 일의 자리 0: $${d}\\times${d - 1} = ${d * (d - 1)}$\n② 일의 자리 $2,4,\\dots$ (${Math.floor(d / 2)}가지): 백의 자리 $${d - 1}$가지, 십의 자리 $${d - 1}$가지 → $${Math.floor(d / 2)}\\times${d - 1}\\times${d - 1} = ${Math.floor(d / 2) * (d - 1) * (d - 1)}$\n합 $= ${cnt}$`,
            pitfalls: '0의 위치 때문에 경우를 나누지 않으면 백의 자리 0을 세게 된다.',
        };
    }
    const m = R.int(5, 9);
    return {
        body: `${m}명이 원탁에 둘러앉을 때, 특정한 두 사람 A, B가 서로 이웃하지 않게 앉는 경우의 수를 구하시오. (회전하여 일치하는 것은 같은 것으로 본다.)`,
        answer: `${fact(m - 1) - 2 * fact(m - 2)}`, distract: [fact(m - 1), 2 * fact(m - 2), fact(m) - 2 * fact(m - 1), fact(m - 2) * (m - 3)],
        hints: [`$n$명 원순열 $= (n-1)!$`, `A, B 이웃: 묶음 포함 ${m - 1}명 원순열 $\\times 2$`, '전체에서 빼자.'],
        steps: `전체 $(${m}-1)! = ${fact(m - 1)}$\n이웃 $= (${m - 1}-1)!\\times 2 = ${2 * fact(m - 2)}$\n답 $= ${fact(m - 1) - 2 * fact(m - 2)}$\n(별해: A를 고정하면 B는 A의 양옆을 제외한 ${m - 3}자리, 나머지 $${m - 2}!$ → $${m - 3}\\times${fact(m - 2)}$)`,
        pitfalls: '원순열은 회전 동일 → $n!$이 아니라 $(n-1)!$.',
    };
});
def('prob', '확률', '중2', '확률', '조합', [1, 5], (R, L) => {
    if (L <= 2) {
        const s = R.int(3, 11);
        let c = 0;
        for (let a = 1; a <= 6; a++)
            for (let b = 1; b <= 6; b++)
                if (a + b === s)
                    c++;
        const ask = R.pick(['합', '차']);
        if (ask === '차') {
            const t = R.int(0, 4);
            c = 0;
            for (let a = 1; a <= 6; a++)
                for (let b = 1; b <= 6; b++)
                    if (Math.abs(a - b) === t)
                        c++;
            return { body: `서로 다른 두 개의 주사위를 동시에 던질 때, 나오는 눈의 수의 차가 $${t}$일 확률을 구하시오.`, answer: fr(c, 36).tex(), distract: [fr(c + 1, 36).tex(), fr(c, 18).tex(), fr(6 - t, 36).tex(), fr(c - 1 || c + 2, 36).tex()], hints: ['전체 경우의 수: $6\\times6 = 36$', '순서쌍 $(a, b)$로 빠짐없이 세자.', `차가 ${t}인 순서쌍은 ${c}개`], steps: `차가 $${t}$인 순서쌍 ${c}개 → $\\dfrac{${c}}{36} = ${fr(c, 36).tex()}$`, pitfalls: '$(1,3)$과 $(3,1)$은 서로 다른 경우!' };
        }
        return { body: `서로 다른 두 개의 주사위를 동시에 던질 때, 나오는 눈의 수의 합이 $${s}$일 확률을 구하시오.`, answer: fr(c, 36).tex(), distract: [fr(c + 1, 36).tex(), fr(c, 18).tex(), fr(1, 6).eq(fr(c, 36)) ? fr(5, 36).tex() : fr(1, 6).tex(), fr(c - 1 || 2, 36).tex()], hints: ['전체 경우의 수 36', '순서쌍으로 세자.', `합이 ${s}인 경우 ${c}가지`], steps: `합이 $${s}$인 순서쌍 ${c}개 → $${fr(c, 36).tex()}$`, pitfalls: '두 주사위는 서로 다르므로 순서쌍으로 세야 한다.' };
    }
    const r = R.int(2, 6), w = R.int(2, 6), N = r + w;
    if (L === 3) {
        const p = fr(C(r, 2) + C(w, 2), C(N, 2));
        return {
            body: `빨간 공 ${r}개, 흰 공 ${w}개가 들어 있는 주머니에서 동시에 2개를 꺼낼 때, 두 공의 색이 같을 확률을 구하시오.`, answer: p.tex(), distract: [fr(1).sub(p).tex(), fr(r * r + w * w, N * N).tex(), fr(C(r, 2), C(N, 2)).tex(), fr(1, 2).eq(p) ? fr(1, 3).tex() : fr(1, 2).tex()],
            hints: [`전체: $_{${N}}C_2 = ${C(N, 2)}$`, '빨강 2개 또는 흰색 2개 (배반사건 → 더하기)', `$${C(r, 2)} + ${C(w, 2)}$`],
            steps: `$\\dfrac{_{${r}}C_2 + _{${w}}C_2}{_{${N}}C_2} = \\dfrac{${C(r, 2)} + ${C(w, 2)}}{${C(N, 2)}} = ${p.tex()}$`, pitfalls: '동시에 꺼내므로 복원추출($r^2/N^2$)처럼 계산하면 틀린다.',
        };
    }
    if (L === 4) {
        const k = R.int(3, 5);
        const q = fr(1, 2);
        const p = fr(1).sub(fr(1, 2 ** k));
        const h = R.int(1, 3);
        const pr = fr(h, 6);
        const pAt = fr(1).sub(fr((6 - h) ** 2, 36)).mul(1);
        return R.next() < 0.5 ? {
            body: `동전 한 개를 ${k}번 던질 때, 앞면이 적어도 한 번 나올 확률을 구하시오.`, answer: p.tex(), distract: [fr(1, 2 ** k).tex(), fr(k, 2 ** k).tex(), fr(1, 2).tex(), fr(1).sub(fr(k, 2 ** k)).tex()],
            hints: ['"적어도"는 여사건!', `모두 뒷면일 확률 $= \\left(\\dfrac12\\right)^{${k}}$`, `$1 - \\dfrac{1}{${2 ** k}}$`],
            steps: `$1 - \\left(\\dfrac12\\right)^{${k}} = ${p.tex()}$`, pitfalls: '"적어도 한 번"을 직접 세면 중복·누락이 생기기 쉽다.',
        } : {
            body: `주사위 한 개를 두 번 던질 때, ${h === 1 ? '1의 눈' : `${h} 이하의 눈`}이 적어도 한 번 나올 확률을 구하시오.`, answer: pAt.tex(), distract: [pr.mul(2).tex(), fr((6 - h) ** 2, 36).tex(), pr.mul(pr).tex(), fr(1).sub(pr).tex()],
            hints: ['여사건: 두 번 모두 아닌 경우', `한 번 던져 해당 없을 확률 $\\dfrac{${6 - h}}{6}$`, `$1 - \\left(\\dfrac{${6 - h}}{6}\\right)^2$`],
            steps: `$1 - \\dfrac{${(6 - h) ** 2}}{36} = ${pAt.tex()}$`, pitfalls: '$\\frac{h}{6}\\times2$로 더하면 두 번 모두 나온 경우가 중복된다.',
        };
    }
    const h = R.pick([1, 2, 3]);
    const p = fr(h, 6), q = fr(6 - h, 6);
    const ans = p.div(fr(1).sub(q.mul(q)));
    return {
        body: `A, B 두 사람이 A부터 번갈아 가며 주사위를 한 번씩 던져 ${h === 1 ? '6의 눈' : `${7 - h} 이상의 눈`}이 먼저 나오는 사람이 이기는 게임을 한다. A가 이길 확률을 구하시오.`,
        answer: ans.tex(), distract: [fr(1).sub(ans).tex(), fr(1, 2).tex(), p.tex(), p.mul(2).tex()],
        hints: ['A가 1회, 3회, 5회, … 째에 이기는 경우를 모두 더한다.', `A가 첫 시도에 이길 확률 $p = ${p.tex()}$, 한 바퀴 둘 다 실패 $= ${q.mul(q).tex()}$`, '무한등비급수 또는 $P = p + q^2 P$ 로 놓고 풀기'],
        steps: `$P = p + q^2P$ ($p = ${p.tex()}, q = ${q.tex()}$)\n$P = \\dfrac{p}{1-q^2} = ${ans.tex()}$`,
        pitfalls: '"먼저 던지는 사람이 유리"를 무시하고 1/2로 답하는 직관 함정.',
    };
});
def('similar', '평행선과 닮음', '중2', '도형의 닮음', '기하', [2, 5], (R, L) => {
    const a = R.int(2, 6), b = R.int(1, 6), c = R.int(2, 9);
    const A = [130, 20], B = [30, 180], Cc = [230, 180], t = a / (a + b);
    const D = [A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t], E = [A[0] + (Cc[0] - A[0]) * t, A[1] + (Cc[1] - A[1]) * t];
    const base0 = poly2([A, B, Cc]) + line(D, E) + lab(A[0], A[1] - 4, 'A') + lab(B[0] - 8, B[1] + 6, 'B') + lab(Cc[0] + 8, Cc[1] + 6, 'C') + lab(D[0] - 10, D[1], 'D') + lab(E[0] + 10, E[1], 'E');
    const svg0 = svgWrap(base0, 260, 200);
    const svg = svgWrap(base0 +
        `<text x="${mid(A, D)[0] - 14}" y="${mid(A, D)[1]}" font-size="11">${a}</text><text x="${mid(D, B)[0] - 14}" y="${mid(D, B)[1]}" font-size="11">${b}</text><text x="${mid(D, E)[0]}" y="${mid(D, E)[1] - 4}" font-size="11" text-anchor="middle">${c}</text>`, 260, 200);
    const BC = fr(c * (a + b), a);
    if (L <= 3)
        return {
            body: `그림과 같이 $\\triangle ABC$에서 $\\overline{DE} \\parallel \\overline{BC}$이고 $\\overline{AD} = ${a}$, $\\overline{DB} = ${b}$, $\\overline{DE} = ${c}$일 때, $\\overline{BC}$의 길이를 구하시오.`,
            answer: BC.tex(), distract: [fr(c * b, a).tex(), fr(c * a, b).tex(), fr(c * (a + b), b).tex(), BC.add(1).tex()], figures: [{ type: 'svg', value: svg }],
            hints: ['$\\triangle ADE \\sim \\triangle ABC$ (AA 닮음)', `닮음비 $= \\overline{AD} : \\overline{AB} = ${a} : ${a + b}$`, `$${c} : \\overline{BC} = ${a} : ${a + b}$`],
            steps: `$\\triangle ADE \\sim \\triangle ABC$, 닮음비 $${a}:${a + b}$\n$\\overline{BC} = ${c}\\times\\dfrac{${a + b}}{${a}} = ${BC.tex()}$`, pitfalls: '$\\overline{AD}:\\overline{DB}$를 닮음비로 쓰는 실수 — 닮음비는 $\\overline{AD}:\\overline{AB}$.',
        };
    const S = R.int(2, 12);
    const trap = fr(S).mul(fr((a + b) ** 2, a * a)).sub(S);
    return {
        body: `그림과 같이 $\\triangle ABC$에서 $\\overline{DE} \\parallel \\overline{BC}$이고 $\\overline{AD} : \\overline{DB} = ${a} : ${b}$이다. $\\triangle ADE$의 넓이가 $${S}$일 때, 사다리꼴 $DBCE$의 넓이를 구하시오.` + (L >= 5 ? ` 또, $\\overline{BE}$와 $\\overline{CD}$의 교점을 $P$라 할 때 $\\triangle PBC$의 넓이를 구하여 두 값의 합을 답하시오.` : ''),
        ...(() => {
            if (L < 5)
                return { answer: trap.tex(), distract: [fr(S * b, a).tex(), fr(S * (a + b), a).sub(S).tex(), fr(S * (a + b) ** 2, a * a).tex(), trap.add(S).tex()] };
            const SABC = fr(S).mul(fr((a + b) ** 2, a * a));
            const SEBC = SABC.mul(fr(b, a + b));
            const SPBC = SEBC.mul(fr(a + b, 2 * a + b));
            const tot = trap.add(SPBC);
            return { answer: tot.tex(), distract: [trap.tex(), SPBC.tex(), tot.add(S).tex(), trap.add(SEBC).tex()], extra: `\n$\\triangle ABC = ${SABC.tex()}$, $\\triangle EBC = \\triangle ABC\\times\\dfrac{${b}}{${a + b}} = ${SEBC.tex()}$\n$\\overline{DE}\\parallel\\overline{BC}$ 이므로 $\\overline{BP}:\\overline{PE} = \\overline{BC}:\\overline{DE} = ${a + b}:${a}$\n$\\triangle PBC = ${SEBC.tex()}\\times\\dfrac{${a + b}}{${2 * a + b}} = ${SPBC.tex()}$\n합 $= ${tot.tex()}$` };
        })(),
        figures: [{ type: 'svg', value: svg0 }],
        hints: ['닮음비 $m:n$ → 넓이비 $m^2:n^2$', `$\\triangle ADE : \\triangle ABC = ${a * a} : ${(a + b) ** 2}$`, '사다리꼴 = 큰 삼각형 − 작은 삼각형'],
        steps: `$\\triangle ABC = ${S}\\times\\dfrac{${(a + b) ** 2}}{${a * a}} = ${fr(S).mul(fr((a + b) ** 2, a * a)).tex()}$\n사다리꼴 $= ${fr(S).mul(fr((a + b) ** 2, a * a)).tex()} - ${S} = ${trap.tex()}$`,
        pitfalls: '넓이비를 길이비 그대로 쓰는 실수 (제곱해야 한다).',
    };
});
def('pythag', '피타고라스 정리', '중2', '피타고라스 정리', '기하', [1, 5], (R, L) => {
    const T = R.pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [6, 8, 10], [9, 12, 15], [20, 21, 29]]);
    const k = L <= 2 ? 1 : R.int(1, 2);
    const [p, q, h] = T.map(v => v * k);
    if (L <= 2)
        return {
            body: `빗변의 길이가 $${h}$이고 한 변의 길이가 $${p}$인 직각삼각형의 넓이를 구하시오.`, answer: `${p * q / 2}`, distract: [p * q, p * h / 2, q * h / 2, p * q / 2 + p],
            hints: ['나머지 한 변을 피타고라스 정리로 구하자.', `$${h}^2 - ${p}^2 = ${q * q}$`, `나머지 변 $= ${q}$`],
            steps: `나머지 변 $= \\sqrt{${h}^2 - ${p}^2} = ${q}$\n넓이 $= \\dfrac12\\times${p}\\times${q} = ${p * q / 2}$`, pitfalls: '빗변을 밑변으로 써서 넓이를 계산하는 실수.',
            figures: [{ type: 'svg', value: svgWrap(poly2([[40, 170], [220, 170], [40, 40]]) + `<rect x="40" y="158" width="12" height="12" fill="none" stroke="#111"/><text x="130" y="188" font-size="11" text-anchor="middle">?</text><text x="28" y="110" font-size="11">${p}</text><text x="140" y="98" font-size="11">${h}</text>`) }],
        };
    if (L === 3) {
        const x1 = R.int(-5, 3), y1 = R.int(-5, 3), dx = R.nz(-7, 7), dy = R.nz(-7, 7);
        const d2 = dx * dx + dy * dy;
        return {
            body: `좌표평면 위의 두 점 $A(${x1}, ${y1})$, $B(${x1 + dx}, ${y1 + dy})$ 사이의 거리를 구하시오.`, answer: texSqrtN(d2), distract: [texSqrtN(d2 + 2), `${Math.abs(dx) + Math.abs(dy)}`, texSqrtN(Math.abs(dx * dx - dy * dy) || 3), texSqrtN(2 * d2)],
            hints: ['$\\overline{AB} = \\sqrt{(x_2-x_1)^2 + (y_2-y_1)^2}$', `$\\Delta x = ${dx},\\ \\Delta y = ${dy}$`, `$\\sqrt{${d2}}$을 간단히`],
            steps: `$\\sqrt{(${dx})^2 + (${dy})^2} = \\sqrt{${d2}} = ${texSqrtN(d2)}$`, pitfalls: '음수 차이를 제곱할 때 괄호를 빠뜨리는 실수.',
        };
    }
    if (L === 4) {
        const a = R.int(2, 8), b = R.int(2, 8), c = R.int(2, 8);
        return {
            body: `가로, 세로, 높이가 각각 $${a}, ${b}, ${c}$인 직육면체의 대각선의 길이를 구하시오.`, answer: texSqrtN(a * a + b * b + c * c), distract: [texSqrtN(a * a + b * b), `${a + b + c}`, texSqrtN(a * a + b * b + c * c + 1), texSqrtN(2 * (a * a + b * b + c * c))],
            hints: ['밑면의 대각선을 먼저 구하자.', `밑면 대각선 $= \\sqrt{${a * a + b * b}}$`, '공식 $\\sqrt{a^2+b^2+c^2}$'],
            steps: `$\\sqrt{${a}^2+${b}^2+${c}^2} = \\sqrt{${a * a + b * b + c * c}} = ${texSqrtN(a * a + b * b + c * c)}$`, pitfalls: '근호를 최대한 간단히 해야 정답 처리된다.',
        };
    }
    const W = R.int(4, 9), H = R.int(3, W - 1);
    const x = fr(W * W - H * H, 2 * W);
    const len2 = fr((W * W + H * H) * H * H, W * W);
    const fixAns = (() => { const [o, i] = sqrtSimp(W * W + H * H); const f = fr(H * o, W); return i === 1 ? f.tex() : (f.d === 1 ? `${f.n === 1 ? '' : f.n}\\sqrt{${i}}` : `\\frac{${f.n === 1 ? '' : f.n}\\sqrt{${i}}}{${f.d}}`); })();
    return {
        body: `가로 $${W}$, 세로 $${H}$인 직사각형 $ABCD$ 모양의 종이를 꼭짓점 $C$가 꼭짓점 $A$에 오도록 접었을 때, 생기는 접는 선의 길이를 구하시오.`,
        answer: fixAns, distract: [texSqrtN(W * W + H * H), `${H}`, fr(W * W - H * H, 2 * W).tex(), fixAns.includes('sqrt') ? texSqrtN(W * W + H * H + H) : `${W}`],
        hints: ['접는 선은 대각선 $AC$의 수직이등분선이다.', `대각선 $AC = \\sqrt{${W * W + H * H}}$`, '대각선과 접는 선이 만드는 닮은 직각삼각형을 찾자: 접는 선의 절반 : (AC의 절반) = 세로 : 가로'],
        steps: `접는 선은 $\\overline{AC}$의 수직이등분선, $\\overline{AC} = \\sqrt{${W * W + H * H}}$\n닮음: (접는 선의 절반)$ : \\dfrac{\\overline{AC}}{2} = ${H} : ${W}$\n접는 선 $= \\overline{AC}\\times\\dfrac{${H}}{${W}} = ${fixAns}$\n(검산: $\\overline{BE} = ${x.tex()}$, $\\overline{AE} = \\overline{EC} = ${fr(W).sub(x).tex()}$)`,
        pitfalls: '접는 선과 대각선이 수직이라는 사실을 놓치면 좌표로 길게 풀게 된다.',
    };
});
def('sqrt-calc', '제곱근의 계산', '중3', '제곱근과 실수', '대수', [1, 4], (R, L) => {
    const k = R.pick([2, 3, 5, 6, 7]);
    const ms = [R.int(1, 4), R.int(1, 4), R.int(1, 5)], ss = [1, R.sign(), R.sign()];
    const coef = ms.reduce((s, m, i) => s + ss[i] * m, 0);
    if (coef === 0)
        return null;
    const terms = ms.map((m, i) => `${i ? (ss[i] < 0 ? ' - ' : ' + ') : ''}\\sqrt{${k * m * m}}`).join('');
    if (L <= 2)
        return {
            body: `$${terms}$ 를 간단히 하시오.`, answer: texSqrt(coef, k), distract: [texSqrt(-coef, k), texSqrt(coef + 1, k), `\\sqrt{${Math.abs(ms.reduce((s, m, i) => s + ss[i] * k * m * m, 0)) || k}}`, texSqrt(coef, k * 2)],
            hints: ['$\\sqrt{a^2b} = a\\sqrt{b}$', '근호 안을 같은 수로 만든 뒤 동류항처럼 계산', ms.map((m, i) => `\\sqrt{${k * m * m}} = ${texSqrt(m, k)}`).map(s => `$${s}$`).join(', ')],
            steps: ms.map((m) => `$\\sqrt{${k * m * m}} = ${texSqrt(m, k)}$`).join(', ') + `\n$(${ms.map((m, i) => (i ? (ss[i] < 0 ? '-' : '+') : '') + m).join('')})\\sqrt{${k}} = ${texSqrt(coef, k)}$`,
            pitfalls: '$\\sqrt{a} + \\sqrt{b} = \\sqrt{a+b}$ 는 틀린 계산!',
        };
    const a = R.int(2, 9), b = R.int(1, 4);
    const val = fr(a, k).add(coef);
    if (L >= 4 && val.v <= 0)
        return null;
    return {
        body: `$\\dfrac{${a}}{\\sqrt{${k}}} ${terms.startsWith('\\') ? '+ ' : ''}${terms}$ 를 $p\\sqrt{${k}}$ 꼴로 나타낼 때, 유리수 $p$의 값을 구하시오.` + (L >= 4 ? ` 또한 $p\\sqrt{${k}}$ 의 정수 부분을 $n$이라 할 때 $p + n$ 을 구하시오.` : ''),
        ...(() => {
            if (L < 4)
                return { answer: val.tex(), distract: [fr(a).add(coef).tex(), fr(a, k).sub(coef).tex(), val.add(1).tex(), fr(k, a).add(coef).tex()] };
            const x = val.v * Math.sqrt(k);
            const n = Math.floor(x + 1e-12);
            const tot = val.add(n);
            return { answer: tot.tex(), distract: [val.tex(), val.add(n + 1).tex(), val.add(n - 1).tex(), fr(n).tex()], extra: `\n$${val.tex()}\\sqrt{${k}} = \\sqrt{${val.mul(val).mul(k).tex()}} \\approx ${x.toFixed(3)}$ → 정수 부분 $n = ${n}$\n$p + n = ${tot.tex()}$` };
        })(),
        hints: [`$\\dfrac{${a}}{\\sqrt{${k}}} = \\dfrac{${a}\\sqrt{${k}}}{${k}}$ (분모의 유리화)`, `나머지 항의 합: $${texSqrt(coef, k)}$`, '계수끼리 더하자.'],
        steps: `$\\dfrac{${a}}{\\sqrt{${k}}} = ${fr(a, k).tex()}\\sqrt{${k}}$, 나머지 합 $= ${texSqrt(coef, k)}$\n$p = ${fr(a, k).tex()} ${sg(coef)} = ${val.tex()}$`,
        pitfalls: '유리화할 때 분자에도 $\\sqrt{k}$를 곱하는 것을 잊는 실수.',
    };
});
def('factor', '인수분해', '중3', '인수분해', '대수', [1, 4], (R, L) => {
    if (L <= 2) {
        const p = R.nz(-9, 9), q = R.nz(-9, 9);
        return {
            body: `$x^2 ${sg(p + q, 'x').replace('+ 0x', '').replace('- 0x', '')} ${sg(p * q)} = (x+a)(x+b)$ 일 때, $a^2 + b^2$의 값을 구하시오.`.replace('  ', ' '),
            answer: `${p * p + q * q}`, distract: [(p + q) ** 2, p * p + q * q + 2 * p * q === p * p + q * q ? p * p + q * q + 2 : (p + q) ** 2 - 4 * p * q, Math.abs(p * q) * 2, p * p + q * q - 1],
            hints: ['곱해서 상수항, 더해서 $x$의 계수가 되는 두 수', `$a + b = ${p + q},\\ ab = ${p * q}$`, '$a^2 + b^2 = (a+b)^2 - 2ab$'],
            steps: `$a+b = ${p + q}$, $ab = ${p * q}$\n$a^2+b^2 = (${p + q})^2 - 2\\times(${p * q}) = ${p * p + q * q}$`, pitfalls: '$(a+b)^2$을 $a^2+b^2$로 착각하는 실수.',
        };
    }
    const m = R.pick([2, 3]), a = R.nz(-6, 6);
    let c;
    do
        c = R.nz(-9, 9);
    while (c % m === 0);
    const P = [m, c + m * a, a * c];
    if (L === 3)
        return {
            body: `다항식 $${poly(P)}$ 를 인수분해하면 $(x + a)(${m}x + b)$ 이다. 정수 $a, b$에 대하여 $a + b$의 값을 구하시오.`, answer: `${a + c}`, distract: [a - c, c - a, a * c, a + c + m],
            hints: ['$x^2$의 계수와 상수항의 인수 조합 (크로스 방법)', `$${m}\\times(\\text{상수}) $: $ab = ${a * c}$`, `$b + ${m}a = ${c + m * a}$`],
            steps: `$(x ${sg(a)})(${m}x ${sg(c)}) = ${poly(P)}$ 확인\n$a = ${a},\\ b = ${c}$ → $a + b = ${a + c}$`, pitfalls: '크로스 곱의 합으로 $x$의 계수를 확인하지 않으면 부호 실수.',
        };
    const pp = R.nz(-4, 4), r1 = R.nz(-6, 6), r2 = R.nz(-6, 6);
    if (r1 + r2 === 0)
        return null;
    return {
        body: `$(x^2 ${sg(pp, 'x')})^2 ${sg(r1 + r2, '(x^2' + ` ${sg(pp, 'x')})`)} ${sg(r1 * r2)}$ 를 인수분해할 때, 각 인수의 상수항의 합을 구하시오. (단, 각 인수는 $x^2 + \\square x + \\square$ 꼴의 이차식이다.)`.replace(/\+ 1\(/, '+ (').replace(/- 1\(/, '- ('),
        answer: `${r1 + r2}`, distract: [r1 * r2, -(r1 + r2), r1 + r2 + pp, r1 - r2],
        hints: [`$x^2 ${sg(pp, 'x')} = t$ 로 치환`, `$t^2 ${sg(r1 + r2, 't')} ${sg(r1 * r2)} = (t ${sg(r1)})(t ${sg(r2)})$`.replace(/\+ 1t|- 1t/, m => m.replace('1', '')), '다시 $t$에 대입'],
        steps: `$t = x^2 ${sg(pp, 'x')}$ 치환 → $(t ${sg(r1)})(t ${sg(r2)})$\n$= (x^2 ${sg(pp, 'x')} ${sg(r1)})(x^2 ${sg(pp, 'x')} ${sg(r2)})$\n상수항의 합 $= ${r1 + r2}$`,
        pitfalls: '치환한 뒤 원래 식으로 되돌리지 않거나, 더 인수분해되는지 확인하지 않는 실수 (이 문제는 이차식 꼴로 답함).',
    };
});
def('quad-eq', '이차방정식 근과 계수', '중3', '이차방정식', '대수', [2, 5], (R, L) => {
    const s = R.nz(-7, 7), p = R.nz(-9, 9);
    const qa = R.pick(['a2b2', 'inv', 'diff2']);
    const tex = `x^2 ${sg(-s, 'x')} ${sg(p)} = 0`;
    if (L <= 3) {
        const val = qa === 'a2b2' ? fr(s * s - 2 * p) : qa === 'inv' ? fr(s, p) : fr(s * s - 4 * p);
        if (qa === 'diff2' && s * s - 4 * p < 0)
            return null;
        const what = { a2b2: '\\alpha^2 + \\beta^2', inv: '\\dfrac{1}{\\alpha} + \\dfrac{1}{\\beta}', diff2: '(\\alpha - \\beta)^2' }[qa];
        return {
            body: `이차방정식 $${tex}$ 의 두 근을 $\\alpha, \\beta$라 할 때, $${what}$의 값을 구하시오.`, answer: val.tex(),
            distract: [fr(s * s + 2 * p).tex(), fr(p, s).tex(), fr(s * s).tex(), val.neg().tex(), fr(s * s + 4 * p).tex()],
            hints: ['근과 계수의 관계: $\\alpha+\\beta = -\\dfrac{b}{a},\\ \\alpha\\beta = \\dfrac{c}{a}$', `$\\alpha+\\beta = ${s},\\ \\alpha\\beta = ${p}$`, '구하는 식을 $\\alpha+\\beta$와 $\\alpha\\beta$로 표현'],
            steps: `$\\alpha+\\beta = ${s}$, $\\alpha\\beta = ${p}$\n$${what} = ${{ a2b2: `(${s})^2 - 2(${p})`, inv: `\\dfrac{${s}}{${p}}`, diff2: `(${s})^2 - 4(${p})` }[qa]} = ${val.tex()}$`,
            pitfalls: '$\\alpha + \\beta = -\\frac{b}{a}$의 부호(−)를 빠뜨리는 실수.',
        };
    }
    const d = R.int(1, 6), s2 = R.int(2, 11) * R.sign();
    if ((s2 * s2 - d * d) % 4 !== 0)
        return null;
    const k = (s2 * s2 - d * d) / 4;
    if (L === 4)
        return {
            body: `이차방정식 $x^2 ${sg(-s2, 'x')} + k = 0$ 의 두 근의 차가 $${d}$일 때, 상수 $k$의 값을 구하시오.`.replace('+ k', k === 0 ? '+ k' : '+ k'),
            answer: `${k}`, distract: [k + d, (s2 * s2 + d * d) / 4, -k, (s2 * s2 - d) / 4],
            hints: ['$(\\alpha-\\beta)^2 = (\\alpha+\\beta)^2 - 4\\alpha\\beta$', `$${d}^2 = (${s2})^2 - 4k$`, `$4k = ${s2 * s2 - d * d}$`],
            steps: `$(\\alpha - \\beta)^2 = (${s2})^2 - 4k = ${d * d}$\n$k = \\dfrac{${s2 * s2} - ${d * d}}{4} = ${k}$`, pitfalls: '두 근의 차를 $\\alpha-\\beta$로 바로 쓰면 부호 고려가 필요 — 제곱해서 쓰자.',
        };
    const v3 = s * s * s - 3 * s * p;
    return {
        body: `이차방정식 $${tex}$ 의 두 근을 $\\alpha, \\beta$라 할 때, $\\alpha^2 + \\beta$ 와 $\\beta^2 + \\alpha$ 를 두 근으로 하고 $x^2$의 계수가 $1$인 이차방정식을 $x^2 + mx + n = 0$ 이라 하자. $m + n$의 값을 구하시오.`,
        ...(() => {
            const sumN = s * s - 2 * p + s;
            const prodN = p * p + v3 + p;
            const m = -sumN, n = prodN;
            return { answer: `${m + n}`, distract: [n - m, m - n, sumN + prodN, m + n + 1], extra: '', _m: m, _n: n, _sum: sumN, _prod: prodN };
        })(),
        hints: ['두 근의 합과 곱을 $\\alpha+\\beta,\\ \\alpha\\beta$로 표현', '$(\\alpha^2+\\beta)(\\beta^2+\\alpha) = \\alpha^2\\beta^2 + \\alpha^3 + \\beta^3 + \\alpha\\beta$', '$\\alpha^3+\\beta^3 = (\\alpha+\\beta)^3 - 3\\alpha\\beta(\\alpha+\\beta)$'],
        steps: `$\\alpha+\\beta = ${s}$, $\\alpha\\beta = ${p}$\n합 $= \\alpha^2+\\beta^2 + \\alpha+\\beta = ${s * s - 2 * p} + (${s}) = ${s * s - 2 * p + s}$\n곱 $= (${p})^2 + (${v3}) + (${p}) = ${p * p + v3 + p}$\n$m = -(\\text{합}) = ${-(s * s - 2 * p + s)}$, $n = ${p * p + v3 + p}$\n$m + n = ${-(s * s - 2 * p + s) + p * p + v3 + p}$`,
        pitfalls: '$m$은 두 근의 합의 **부호를 바꾼** 값이다.',
    };
});
def('quad-func', '이차함수 최대·최소', '중3', '이차함수', '대수', [2, 5], (R, L) => {
    const a = R.nz(-3, 3), h = R.nz(-4, 4), k = R.int(-8, 8);
    const b = -2 * a * h, c = a * h * h + k;
    if (L <= 3)
        return {
            body: `이차함수 $y = ${poly([a, b, c])}$ 의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p + q$의 값을 구하시오.`, answer: `${h + k}`, distract: [-h + k, h - k, c + h, k],
            hints: ['완전제곱식으로 바꾸자: $y = a(x-p)^2 + q$', `$p = -\\dfrac{b}{2a} = ${h}$`, `$q$는 $x = ${h}$를 대입한 값`],
            steps: `$y = ${a === 1 ? '' : a === -1 ? '-' : a}(x ${sg(-h)})^2 ${sg(k)}$\n꼭짓점 $(${h}, ${k})$ → $p + q = ${h + k}$`, pitfalls: '$y = a(x-p)^2+q$에서 $p$의 부호를 반대로 읽는 실수.',
            figures: [{ type: 'plot', value: poly([a, b, c]).replace(/[{}]/g, '').replace(/\s/g, ''), xmin: h - 5, xmax: h + 5, points: [[h, k, `(${h},${k})`]] }],
        };
    if (L === 4) {
        const lo = h - R.int(1, 3), hi = h + R.int(1, 4);
        const f = x => a * x * x + b * x + c;
        const vals = [f(lo), f(hi), f(h)];
        const M = Math.max(...vals), m = Math.min(...vals);
        return {
            body: `$${lo} \\le x \\le ${hi}$ 에서 이차함수 $y = ${poly([a, b, c])}$ 의 최댓값을 $M$, 최솟값을 $m$이라 할 때, $M - m$의 값을 구하시오.`,
            answer: `${M - m}`, distract: [Math.abs(f(hi) - f(lo)), M + m, Math.max(f(lo), f(hi)) - Math.min(f(lo), f(hi)) === M - m ? M - m + 1 : Math.abs(f(hi) - f(lo)), M - k],
            hints: ['꼭짓점이 범위 안에 있는지 먼저 확인!', `꼭짓점 $x = ${h}$ (범위 안)`, `양 끝값: $f(${lo}) = ${f(lo)},\\ f(${hi}) = ${f(hi)}$`],
            steps: `꼭짓점 $(${h}, ${k})$, $f(${lo}) = ${f(lo)}$, $f(${hi}) = ${f(hi)}$\n$M = ${M}$, $m = ${m}$ → $M - m = ${M - m}$`, pitfalls: '양 끝값만 비교하고 꼭짓점을 빠뜨리는 실수.',
            figures: [{ type: 'plot', value: poly([a, b, c]).replace(/[{}]/g, '').replace(/\s/g, ''), xmin: lo - 1, xmax: hi + 1, points: [[lo, f(lo), ''], [hi, f(hi), ''], [h, k, '']] }],
        };
    }
    const al = R.nz(-6, 6), be = R.int(-5, 8);
    const ans = fr(al * al, 4).add(be);
    return {
        body: `실수 $t$에 대하여 이차함수 $y = x^2 - 2tx ${sg(al, 't')} ${sg(be)}$ 의 최솟값을 $m(t)$라 할 때, $m(t)$의 최댓값을 구하시오.`.replace(/\+ 1t|- 1t/, s => s.replace('1', '')),
        answer: ans.tex(), distract: [`${be}`, ans.neg().tex(), fr(al * al, 2).add(be).tex(), ans.add(1).tex()],
        hints: ['$x$에 대해 완전제곱식: $(x-t)^2 - t^2 + \\cdots$', `$m(t) = -t^2 ${sg(al, 't')} ${sg(be)}$`.replace(/\+ 1t|- 1t/, s => s.replace('1', '')), '$m(t)$도 이차함수 → 다시 완전제곱식'],
        steps: `$y = (x - t)^2 - t^2 ${sg(al, 't')} ${sg(be)}$ → $m(t) = -t^2 ${sg(al, 't')} ${sg(be)}$\n$= -\\left(t - ${fr(al, 2).tex()}\\right)^2 + ${ans.tex()}$\n최댓값 $${ans.tex()}$`.replace(/\+ 1t|- 1t/g, s => s.replace('1', '')),
        pitfalls: '"최솟값의 최댓값" — 두 단계의 최적화를 구분하지 못해 한 단계에서 멈추는 실수.',
    };
});
def('trig', '삼각비', '중3', '삼각비', '기하', [1, 4], (R, L) => {
    const [p, q, h] = R.pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29]]);
    if (L <= 2) {
        const v = fr(p + q, h);
        return {
            body: `$\\angle C = 90^{\\circ}$인 직각삼각형 $ABC$에서 $\\overline{AB} = ${h}$, $\\overline{BC} = ${p}$일 때, $\\sin A + \\cos A$의 값을 구하시오.`, answer: v.tex(), distract: [fr(p, h).tex(), fr(q, h).tex(), fr(p + q, q).tex(), fr(h, p + q).tex()],
            figures: [{ type: 'svg', value: svgWrap(poly2([[40, 170], [220, 170], [220, 50]]) + lab(30, 180, 'A') + lab(232, 180, 'C') + lab(232, 48, 'B') + `<rect x="208" y="158" width="12" height="12" fill="none" stroke="#111"/>`) }],
            hints: ['나머지 변 $\\overline{AC}$를 피타고라스 정리로', `$\\overline{AC} = ${q}$`, '$\\sin A = \\dfrac{\\text{대변}}{\\text{빗변}},\\ \\cos A = \\dfrac{\\text{이웃변}}{\\text{빗변}}$'],
            steps: `$\\overline{AC} = \\sqrt{${h}^2 - ${p}^2} = ${q}$\n$\\sin A = \\dfrac{${p}}{${h}},\\ \\cos A = \\dfrac{${q}}{${h}}$\n합 $= ${v.tex()}$`, pitfalls: '각 $A$ 기준으로 대변/이웃변을 헷갈리는 실수.',
        };
    }
    const v = fr(p * q, h * h);
    return {
        body: `$0^{\\circ} < A < 90^{\\circ}$이고 $\\tan A = \\dfrac{${p}}{${q}}$일 때, $\\sin A \\times \\cos A$의 값을 구하시오.` + (L >= 4 ? ` 또, $(\\sin A - \\cos A)^2$의 값을 구하여 두 값의 합을 답하시오.` : ''),
        answer: L >= 4 ? v.add(fr(1).sub(v.mul(2))).tex() : v.tex(), distract: L >= 4 ? [fr(1).tex(), v.tex(), fr(1).sub(v.mul(2)).tex(), fr(1).add(v).tex()] : [fr(p, h).tex(), fr(p * q, h).tex(), fr(p, q).tex(), fr(q * q, h * h).tex()],
        hints: ['$\\tan A$에 맞는 직각삼각형을 그리자.', `빗변 $= \\sqrt{${p}^2+${q}^2} = ${h}$`, '$(\\sin A - \\cos A)^2 = 1 - 2\\sin A\\cos A$'],
        steps: `빗변 $${h}$ → $\\sin A = \\dfrac{${p}}{${h}},\\ \\cos A = \\dfrac{${q}}{${h}}$\n$\\sin A\\cos A = ${v.tex()}$` + (L >= 4 ? `\n$(\\sin A-\\cos A)^2 = 1 - 2\\times${v.tex()} = ${fr(1).sub(v.mul(2)).tex()}$\n합 $= ${v.add(fr(1).sub(v.mul(2))).tex()}$` : ''),
        pitfalls: '$\\sin^2A + \\cos^2A = 1$을 활용하면 계산이 짧아진다.',
    };
});
def('inscribed', '원주각', '중3', '원의 성질', '기하', [1, 4], (R, L) => {
    const th = R.int(4, 16) * 10;
    const cx = 130, cy = 110, r = 80;
    const ang = d => [cx + r * Math.cos(d * Math.PI / 180), cy + r * Math.sin(d * Math.PI / 180)];
    const A = ang(150), B = ang(150 - th + 360 > 360 ? 150 - th : 150 - th), Cp = ang(270 - 0);
    const P = ang(30 + 180 - th / 2 + 0);
    const svg = svgWrap(`<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#111" stroke-width="1.5"/>` + line([cx, cy], A) + line([cx, cy], B) + line(Cp, A) + line(Cp, B) + lab(cx, cy + 14, 'O') + lab(A[0] - 10, A[1] + 4, 'A') + lab(B[0] + 10, B[1] + 4, 'B') + lab(Cp[0], Cp[1] - 6, 'P'), 260, 220);
    if (L <= 2)
        return {
            body: `원 $O$에서 $\\angle AOB = ${th}^{\\circ}$일 때, 호 $AB$(작은 호)에 대한 원주각 $\\angle APB$의 크기를 구하시오.`,
            answer: `${th / 2}${deg}`, distract: [`${th}${deg}`, `${180 - th / 2}${deg}`, `${90 - th / 2}${deg}`, `${th * 2 > 360 ? th / 4 : th * 2}${deg}`], figures: [{ type: 'svg', value: svg }],
            hints: ['원주각 = 중심각의 절반', `$\\angle APB = \\dfrac12\\angle AOB$`, `$${th}\\div 2$`], steps: `$\\angle APB = \\dfrac12\\times${th}^{\\circ} = ${th / 2}^{\\circ}$`, pitfalls: '큰 호에 대한 원주각과 혼동하지 말 것.',
        };
    const x = R.int(5, 13) * 10 - 5 * (L >= 4 ? 1 : 0) + 5 * (L >= 4 ? 1 : 0), y = R.int(3, 11) * 10;
    if (x + y >= 175 || x <= y)
        return null;
    return {
        body: `원에 내접하는 사각형 $ABCD$에서 $\\angle BAD = ${x}^{\\circ}$이고, 대각선 $BD$에 대하여 $\\angle CBD = ${y}^{\\circ}$이다. $\\angle BDC$의 크기를 구하시오.` + (L >= 4 ? ` 또, 점 $C$에서 원에 접하는 직선과 $\\overline{BC}$가 이루는 각 중 $\\triangle BCD$ 바깥쪽에서 $D$의 반대편에 있는 각의 크기를 구하여 두 값의 합을 답하시오.` : ''),
        answer: L >= 4 ? `${(180 - (180 - x) - y) + (180 - x - y - 0 + 0) - (180 - x - y) + (180 - (180 - x) - y)}${deg}` : `${x - y}${deg}`,
        distract: [`${180 - x - y}${deg}`, `${x + y}${deg}`, `${180 - x}${deg}`, `${y}${deg}`],
        hints: ['원에 내접하는 사각형: 대각의 합 $= 180^{\\circ}$', `$\\angle BCD = 180^{\\circ} - ${x}^{\\circ} = ${180 - x}^{\\circ}$`, '$\\triangle BCD$의 내각의 합'],
        steps: `$\\angle BCD = ${180 - x}^{\\circ}$\n$\\angle BDC = 180^{\\circ} - ${180 - x}^{\\circ} - ${y}^{\\circ} = ${x - y}^{\\circ}$` + (L >= 4 ? `\n접선과 현 $CB$가 이루는 각 = 그 각 안의 호 $CB$에 대한 원주각 $= \\angle BDC = ${x - y}^{\\circ}$\n합 $= ${2 * (x - y)}^{\\circ}$` : ''),
        pitfalls: '대각의 합이 180°라는 성질을 이웃한 두 각에 잘못 적용하는 실수.',
        _fix: L >= 4 ? `${2 * (x - y)}${deg}` : null,
    };
});
def('variance', '분산과 표준편차', '중3', '대푯값과 산포도', '조합', [2, 4], (R, L) => {
    const n = R.pick([4, 5, 6]);
    const mean = R.int(6, 12);
    const devs = Array.from({ length: n - 1 }, () => R.int(-4, 4));
    devs.push(-sum(devs));
    if (Math.abs(devs[n - 1]) > 6)
        return null;
    const data = devs.map(d => mean + d);
    const V = fr(sum(devs.map(d => d * d)), n);
    const sd = (() => { const [o, i] = sqrtSimp(V.n * V.d); const f = fr(o, V.d); return i === 1 ? f.tex() : (f.d === 1 ? texSqrt(f.n, i) : `\\frac{${texSqrt(f.n, i)}}{${f.d}}`); })();
    const isL3 = L <= 3;
    return {
        body: `다음 자료의 ${isL3 ? '분산을' : '표준편차를'} 구하시오.\n$$${R.shuffle(data).join(',\\ ')}$$`, answer: isL3 ? V.tex() : sd,
        distract: isL3 ? [fr(sum(devs.map(d => d * d)), n - 1).tex(), fr(sum(devs.map(d => Math.abs(d))), n).tex(), V.add(1).tex(), fr(sum(devs.map(d => d * d))).tex()] : [V.tex(), texSqrtN(sum(devs.map(d => d * d))), `${sd}+1`, texSqrtN(V.n + 1)],
        hints: [`평균부터: $${mean}$`, '편차 = 변량 − 평균, 편차의 합은 0', '분산 = (편차)²의 평균, 표준편차 = √분산'],
        steps: `평균 $= ${mean}$\n편차: $${devs.join(', ')}$\n분산 $= \\dfrac{${devs.map(d => d * d).join('+')}}{${n}} = ${V.tex()}$` + (isL3 ? '' : `\n표준편차 $= \\sqrt{${V.tex()}} = ${sd}$`),
        pitfalls: '분산은 $n$으로 나눈다 (중학교 과정). 표준편차는 분산의 양의 제곱근.',
    };
});
def('mod-power', '거듭제곱의 나머지 (합동식)', 'KMO', '정수론: 합동식', '정수', [3, 5], (R, L) => {
    const a = R.int(2, L >= 5 ? 19 : 9), m = R.pick(L >= 5 ? [7, 11, 13, 17] : [5, 7, 9, 11]), n = R.int(L >= 5 ? 200 : 30, L >= 5 ? 2026 : 120);
    if (a % m === 0)
        return null;
    let r = 1, cyc = [];
    let x = 1;
    for (let i = 1; i <= m; i++) {
        x = (x * a) % m;
        cyc.push(x);
        if (x === 1)
            break;
    }
    const T = cyc.length;
    for (let i = 0; i < n; i++)
        r = (r * a) % m;
    const extra = L >= 5 ? R.int(2, 9) : 0;
    let r2 = 1;
    if (extra)
        for (let i = 0; i < n; i++)
            r2 = (r2 * extra) % m;
    const ans = extra ? (r + r2) % m : r;
    return {
        body: extra ? `$${a}^{${n}} + ${extra}^{${n}}$ 을 $${m}$${ro(m)} 나눈 나머지를 구하시오.` : `$${a}^{${n}}$ 을 $${m}$${ro(m)} 나눈 나머지를 구하시오.`,
        answer: `${ans}`, distract: [(ans + 1) % m, (ans + m - 1) % m, a % m, cyc[(n) % T] ?? 0],
        hints: [`$${a}^1, ${a}^2, \\dots$ 을 $${m}$으로 나눈 나머지를 나열해 주기를 찾자.`, `주기 $= ${T}$ ( $${a}^{${T}} \\equiv 1 \\pmod{${m}}$ )`, `$${n} = ${T}\\times${Math.floor(n / T)} + ${n % T}$`],
        steps: `$${a}^k \\bmod ${m}$: ${cyc.join(', ')} → 주기 ${T}\n$${n} \\equiv ${n % T} \\pmod{${T}}$ 이므로 $${a}^{${n}} \\equiv ${a}^{${n % T}} \\equiv ${r} \\pmod{${m}}$` + (extra ? `\n같은 방법으로 $${extra}^{${n}} \\equiv ${r2}$, 합 $\\equiv ${ans}$` : ''),
        solutions2: [{ title: '풀이 2 (페르마 소정리)', body: [5, 7, 11, 13, 17].includes(m) ? `$${m}$은 소수이므로 $${a}^{${m - 1}} \\equiv 1 \\pmod{${m}}$.\n$${n} = ${m - 1}\\times${Math.floor(n / (m - 1))} + ${n % (m - 1)}$ 이므로 $${a}^{${n}} \\equiv ${a}^{${n % (m - 1)}} \\equiv ${r}$` : `$\\varphi(${m}) = ${m === 9 ? 6 : 0}$ 이므로 $${a}^{6} \\equiv 1 \\pmod 9$ (단, $\\gcd(${a},9)=1$일 때) — 주기 표로 확인하는 것이 안전.` }],
        pitfalls: '나머지가 $0$일 때 주기의 마지막 항($a^T$)에 대응함을 놓치는 실수.',
    };
});
def('divisor-sum', '약수의 합과 개수 응용', 'KMO', '정수론: 약수', '정수', [3, 5], (R, L) => {
    const ps = R.shuffle([2, 3, 5, 7]).slice(0, 2).sort((a, b) => a - b), es = [R.int(1, 4), R.int(1, 3)];
    const N = ps[0] ** es[0] * ps[1] ** es[1];
    const sig = ps.reduce((s, p, i) => s * ((p ** (es[i] + 1) - 1) / (p - 1)), 1);
    if (L <= 4)
        return {
            body: `$${N}$의 모든 양의 약수의 합을 구하시오.` + (L === 4 ? ` 또, 약수 중 완전제곱수인 것의 개수를 구하여 두 값의 합을 답하시오.` : ''),
            ...(() => { const sq = es.reduce((s, e) => s * (Math.floor(e / 2) + 1), 1); return { answer: `${L === 4 ? sig + sq : sig}`, distract: [sig - N, sig + 1, es.reduce((s, e) => s * (e + 1), 1) + (L === 4 ? sq : 0), sig * 2], _sq: sq }; })(),
            hints: [`$${N} = ${ps[0]}^{${es[0]}}\\times${ps[1]}^{${es[1]}}$`, '약수의 합 $= (1+p+\\cdots+p^a)(1+q+\\cdots+q^b)$', '완전제곱 약수: 지수가 모두 짝수'],
            steps: `약수의 합 $= (${Array.from({ length: es[0] + 1 }, (_, i) => ps[0] ** i).join('+')})(${Array.from({ length: es[1] + 1 }, (_, i) => ps[1] ** i).join('+')}) = ${sig}$` + (L === 4 ? `\n제곱수 약수: 지수 선택 $${Math.floor(es[0] / 2) + 1}\\times${Math.floor(es[1] / 2) + 1}$ 개` : ''),
            pitfalls: '1과 자기 자신을 빠뜨리지 않기 — 곱의 전개가 모든 약수를 정확히 한 번씩 만든다.',
        };
    const d = es.reduce((s, e) => s * (e + 1), 1);
    return {
        body: `$${N}$의 모든 양의 약수의 곱은 $${ps[0]}^{a}\\times${ps[1]}^{b}$ 이다. $a + b$의 값을 구하시오.`, answer: `${(es[0] + es[1]) * d / 2}`, distract: [(es[0] + es[1]) * d, d, (es[0] + es[1]) * (d - 1) / 2 | 0, es[0] * es[1] * d / 2],
        hints: ['약수를 $d$와 $N/d$로 짝지으면 곱이 $N$', `약수의 개수 $= ${d}$`, `약수의 곱 $= N^{${d}/2}$`],
        steps: `약수의 개수 $${d}$, 약수의 곱 $= ${N}^{${d}/2} = ${ps[0]}^{${es[0] * d / 2}}\\times${ps[1]}^{${es[1] * d / 2}}$\n$a + b = ${(es[0] + es[1]) * d / 2}$`,
        pitfalls: '약수 개수가 홀수(제곱수)일 때도 $N^{d/2}$ 공식은 그대로 성립한다.',
    };
});
def('diophantine', '일차 부정방정식', 'KMO', '정수론: 부정방정식', '정수', [3, 5], (R, L) => {
    const a = R.int(2, 9), b = R.int(2, 13);
    if (gcd(a, b) !== 1 || a === b)
        return null;
    const c = R.int(a * b, a * b * (L >= 5 ? 6 : 3));
    let cnt = 0, sols = [];
    for (let x = 1; a * x < c; x++)
        if ((c - a * x) % b === 0 && (c - a * x) / b > 0) {
            cnt++;
            sols.push([x, (c - a * x) / b]);
        }
    if (!cnt)
        return null;
    if (L >= 5) {
        const best = sols.reduce((m, s) => Math.min(m, s[0] + s[1]), Infinity);
        return {
            body: `방정식 $${a}x + ${b}y = ${c}$ 를 만족하는 양의 정수 $x, y$에 대하여 $x + y$의 최솟값을 $m$, 해의 개수를 $n$이라 할 때 $m + n$의 값을 구하시오.`, answer: `${best + cnt}`, distract: [best, cnt, best + cnt + 1, best + cnt - 1],
            hints: [`한 해를 찾자: ${sols[0] ? `$(${sols[0].join(', ')})$` : ''}`, `일반해: $x = x_0 + ${b}t,\\ y = y_0 - ${a}t$`, `$x+y$ 는 $t$에 대해 일차식 → 끝점에서 최소`],
            steps: `양의 정수해: ${sols.map(s => `(${s.join(',')})`).join(', ')}\n$n = ${cnt}$, $x+y$ 최솟값 $m = ${best}$\n$m + n = ${best + cnt}$`, pitfalls: '해가 $b$씩, $a$씩 등차로 변한다는 구조를 이용하면 나열 없이 셀 수 있다.',
        };
    }
    return {
        body: `방정식 $${a}x + ${b}y = ${c}$ 를 만족하는 양의 정수의 순서쌍 $(x, y)$의 개수를 구하시오.`, answer: `${cnt}`, distract: [cnt + 1, cnt - 1 || cnt + 2, Math.floor(c / (a * b)), cnt * 2],
        hints: [`$y = \\dfrac{${c} - ${a}x}{${b}}$ 가 양의 정수가 되는 $x$`, `$${a}x \\equiv ${c} \\pmod{${b}}$`, `가장 작은 해 $x = ${sols[0][0]}$, 이후 $${b}$씩 증가`],
        steps: `해: ${sols.map(s => `(${s.join(',')})`).join(', ')} → ${cnt}개`, pitfalls: '"양의 정수" 조건에서 $0$을 포함하는 실수.',
    };
});
def('no-adjacent', '연속하지 않게 뽑기 (조합)', 'KMO', '조합: 경우의 수', '조합', [3, 5], (R, L) => {
    const n = R.int(8, 16), k = R.int(2, L >= 4 ? 4 : 3);
    if (n - k + 1 < k)
        return null;
    if (L <= 4)
        return {
            body: `$1$부터 $${n}$까지의 자연수 중에서 서로 다른 ${k}개를 뽑을 때, 어느 두 수도 연속하지 않도록 뽑는 경우의 수를 구하시오.`, answer: `${C(n - k + 1, k)}`, distract: [C(n, k), C(n - k, k), C(n - 1, k), C(n - k + 1, k - 1)],
            hints: ['뽑은 수를 $a_1 < a_2 < \\cdots$ 로 놓자.', `$b_i = a_i - (i-1)$로 바꾸면 $b_i$는 강증가 (연속 허용)`, `$b_i$는 $1 \\sim ${n - k + 1}$ 중 ${k}개`],
            steps: `$b_i = a_i - (i - 1)$ 변환 → $1 \\le b_1 < \\cdots < b_${k} \\le ${n - k + 1}$\n$_{${n - k + 1}}C_{${k}} = ${C(n - k + 1, k)}$`,
            solutions2: [{ title: '풀이 2 (칸막이)', body: `뽑지 않은 ${n - k}개를 일렬로 놓으면 사이와 양 끝에 ${n - k + 1}개의 틈. 그중 ${k}곳을 골라 뽑은 수를 넣는다 → $_{${n - k + 1}}C_{${k}}$` }],
            pitfalls: '전체에서 "연속하는 경우"를 빼면 중복 처리가 매우 까다롭다.',
        };
    const ans = n / (n - k) * C(n - k, k);
    if (!Number.isInteger(ans))
        return null;
    return {
        body: `원 위에 $${n}$개의 점이 일정한 간격으로 놓여 있다. 이 중 ${k}개를 고를 때, 어느 두 점도 이웃하지 않도록 고르는 경우의 수를 구하시오.`, answer: `${ans}`, distract: [C(n - k + 1, k), C(n - k, k), C(n - k - 1, k - 1), ans + n],
        hints: ['특정 점 1번을 고르는 경우와 고르지 않는 경우로 나누자.', `1번을 고르지 않음: 2~${n}번 직선 배열 → $_{${n - k}}C_{${k}}$`, `1번을 고름: 2번, ${n}번 제외 → 3~${n - 1}번에서 ${k - 1}개 → $_{${n - k - 1}}C_{${k - 1}}$`],
        steps: `$_{${n - k}}C_{${k}} + _{${n - k - 1}}C_{${k - 1}} = ${C(n - k, k)} + ${C(n - k - 1, k - 1)} = ${ans}$\n(공식: $\\dfrac{n}{n-k}\\,_{n-k}C_k$)`,
        pitfalls: '원형은 처음과 끝도 이웃 — 직선 공식 $_{n-k+1}C_k$를 그대로 쓰면 틀린다.',
    };
});
def('symmetric', '대칭식의 값', 'KMO', '대수: 대칭식', '대수', [3, 5], (R, L) => {
    const s = R.nz(-6, 6), p = R.nz(-6, 6);
    const t = [2, s];
    for (let i = 2; i <= 6; i++)
        t.push(s * t[i - 1] - p * t[i - 2]);
    const n = L <= 3 ? 3 : L === 4 ? 4 : 5;
    return {
        body: `$a + b = ${s},\\ ab = ${p}$ 일 때, $a^{${n}} + b^{${n}}$ 의 값을 구하시오.`, answer: `${t[n]}`, distract: [s ** n, t[n] + 2 * p, s ** n - n * p, -t[n]],
        hints: ['$t_k = a^k + b^k$ 로 놓자.', '$t_k = (a+b)t_{k-1} - ab\\,t_{k-2}$', `$t_0 = 2,\\ t_1 = ${s}$`],
        steps: `점화식 $t_k = ${s}t_{k-1} ${sg(-p)}t_{k-2}$\n$t_2 = ${t[2]}$, $t_3 = ${t[3]}$` + (n >= 4 ? `, $t_4 = ${t[4]}$` : '') + (n >= 5 ? `, $t_5 = ${t[5]}$` : '') + `\n답 $${t[n]}$`,
        solutions2: [{ title: '풀이 2 (곱셈공식)', body: n === 3 ? `$a^3+b^3 = (a+b)^3 - 3ab(a+b) = ${s ** 3} - 3(${p})(${s}) = ${t[3]}$` : n === 4 ? `$a^4+b^4 = (a^2+b^2)^2 - 2a^2b^2 = (${t[2]})^2 - 2(${p})^2 = ${t[4]}$` : `$a^5+b^5 = (a^2+b^2)(a^3+b^3) - a^2b^2(a+b) = ${t[2]}\\times${t[3]} - ${p * p}\\times${s} = ${t[5]}$` }],
        pitfalls: '$a, b$를 직접 구하려 하면 무리수·허수가 나와 계산이 폭발한다.',
    };
});
def('lattice', '격자 경로 (최단 경로)', 'KMO', '조합: 최단 경로', '조합', [2, 5], (R, L) => {
    const m = R.int(3, 6), n = R.int(2, 5);
    const px = R.int(1, m - 1), py = R.int(1, n - 1);
    const cs = 26, ox = 20, oy = 20 + n * cs;
    let g = '';
    for (let i = 0; i <= m; i++)
        g += line([ox + i * cs, oy], [ox + i * cs, oy - n * cs], 'stroke-width="1"');
    for (let j = 0; j <= n; j++)
        g += line([ox, oy - j * cs], [ox + m * cs, oy - j * cs], 'stroke-width="1"');
    g += lab(ox - 8, oy + 14, 'A') + lab(ox + m * cs + 8, oy - n * cs - 4, 'B') + `<circle cx="${ox + px * cs}" cy="${oy - py * cs}" r="5" fill="${L <= 3 ? '#2f4bd8' : '#c8372d'}"/>` + lab(ox + px * cs + 10, oy - py * cs - 6, 'P');
    const svg = svgWrap(g, ox * 2 + m * cs + 10, oy + 26);
    const total = C(m + n, m), via = C(px + py, px) * C(m - px + n - py, m - px);
    if (L <= 3)
        return {
            body: `그림과 같은 격자 모양의 길에서 A 지점에서 출발하여 P 지점을 거쳐 B 지점까지 최단 거리로 가는 경우의 수를 구하시오.`, answer: `${via}`, distract: [total, total - via, C(px + py, px) + C(m - px + n - py, m - px), via + 1], figures: [{ type: 'svg', value: svg }],
            hints: ['A→P 와 P→B를 따로 세서 곱하자.', `A→P: 오른쪽 ${px}, 위 ${py} → $_{${px + py}}C_{${px}}$`, `P→B: 오른쪽 ${m - px}, 위 ${n - py}`],
            steps: `$_{${px + py}}C_{${px}}\\times{}_{${m + n - px - py}}C_{${m - px}} = ${C(px + py, px)}\\times${C(m - px + n - py, m - px)} = ${via}$`, pitfalls: '거쳐 가는 경우는 곱의 법칙, 더하면 안 된다.',
        };
    return {
        body: `그림과 같은 격자 모양의 길에서 A 지점에서 B 지점까지 최단 거리로 갈 때, P 지점을 지나지 않는 경우의 수를 구하시오.` + (L >= 5 ? ` (단, P 지점은 공사 중이고, 이 경우의 수를 3으로 나눈 나머지까지 구해 (경우의 수) + (나머지)를 답하시오.)` : ''),
        answer: `${L >= 5 ? total - via + (total - via) % 3 : total - via}`, distract: [via, total, total - via + 1, total - C(px + py, px)], figures: [{ type: 'svg', value: svg }],
        hints: ['여사건: 전체 − P를 지나는 경로', `전체 $_{${m + n}}C_{${m}} = ${total}$`, `P를 지나는 경로 $= ${via}$`],
        steps: `$${total} - ${via} = ${total - via}$` + (L >= 5 ? `\n$${total - via} \\equiv ${(total - via) % 3} \\pmod 3$ → 답 $${total - via + (total - via) % 3}$` : ''),
        solutions2: [{ title: '풀이 2 (덧셈 표)', body: '각 교차점에 (왼쪽 값 + 아래 값)을 적어 나가되, P에는 0을 적는다. B에 적힌 수가 답.' }],
        pitfalls: 'P가 막혔다는 것은 점을 통과하지 못하는 것 — 그 점을 지나는 모든 경로를 빼야 한다.',
    };
});
def('crt', '나머지 조건 (중국인의 나머지 정리)', 'KMO', '정수론: 나머지', '정수', [3, 5], (R, L) => {
    const ms = L >= 5 ? R.pick([[3, 5, 7], [4, 5, 7], [3, 7, 8]]) : R.pick([[3, 5], [4, 7], [5, 7], [3, 8], [5, 9]]);
    const rs = ms.map(m => R.int(1, m - 1));
    const M = ms.reduce((a, b) => a * b, 1);
    let x0 = 0;
    for (let x = 1; x <= M; x++)
        if (ms.every((m, i) => x % m === rs[i])) {
            x0 = x;
            break;
        }
    const lim = R.pick([100, 200, 500]);
    const cnt = x0 <= lim ? Math.floor((lim - x0) / M) + 1 : 0;
    const ask = L >= 4 ? 'count' : 'min';
    return {
        body: `${ms.map((m, i) => `$${m}$${ro(m)} 나누면 나머지가 $${rs[i]}$`).join(', ')}인 자연수 중 ${ask === 'min' ? '가장 작은 수를' : `$${lim}$ 이하인 것의 개수를`} 구하시오.`,
        answer: `${ask === 'min' ? x0 : cnt}`, distract: ask === 'min' ? [x0 + M, M - x0 || x0 + 1, x0 + 1, rs.reduce((a, b) => a + b, 0)] : [cnt + 1, cnt - 1 < 0 ? cnt + 2 : cnt - 1, Math.floor(lim / M), cnt + 2],
        hints: [`가장 큰 법 $${Math.max(...ms)}$의 조건을 만족하는 수를 나열하자.`, '그중 다른 조건도 만족하는 첫 수를 찾는다.', `해는 $${M}$마다 반복 (법들이 서로소)`],
        steps: `조건을 모두 만족하는 최소 자연수 $${x0}$\n일반해 $x = ${M}k + ${x0}$` + (ask === 'count' ? `\n$${M}k + ${x0} \\le ${lim}$ → $k = 0, 1, \\dots$ 총 ${cnt}개` : ''),
        pitfalls: '법들이 서로소일 때만 주기가 곱이 된다 (서로소 아니면 최소공배수).',
    };
});
def('units-digit', '일의 자리 수', 'KMO', '정수론: 주기', '정수', [2, 4], (R, L) => {
    const a = R.int(2, 9), n = R.int(20, 999), b = R.int(2, 9), m = R.int(20, 999);
    const ud = (x, k) => { let r = 1; for (let i = 0; i < k; i++)
        r = (r * x) % 10; return r; };
    const ans = L >= 4 ? (ud(a, n) * ud(b, m)) % 10 : L === 3 ? (ud(a, n) + ud(b, m)) % 10 : ud(a, n);
    const op = L >= 4 ? '\\times' : '+';
    return {
        body: L <= 2 ? `$${a}^{${n}}$ 의 일의 자리 수를 구하시오.` : `$${a}^{${n}} ${op} ${b}^{${m}}$ 의 일의 자리 수를 구하시오.`,
        answer: `${ans}`, distract: [(ans + 1) % 10, (ans + 9) % 10, a % 10, (ans + 5) % 10],
        hints: ['일의 자리는 4를 주기로 반복된다.', `$${a}^1, ${a}^2, ${a}^3, ${a}^4$ 의 일의 자리를 써 보자.`, `$${n} \\div 4$의 나머지 $= ${n % 4}$`],
        steps: `$${a}^k$ 일의 자리: ${[1, 2, 3, 4].map(k => ud(a, k)).join(', ')} (주기 4)\n$${a}^{${n}}$ → ${ud(a, n)}` + (L >= 3 ? `\n$${b}^{${m}}$ → ${ud(b, m)}\n답 $${ans}$` : ''),
        pitfalls: '나머지가 0이면 주기의 4번째 값을 써야 한다.',
    };
});
def('geo-area', '도형 넓이 (보조선)', '과학고', '도형의 넓이', '기하', [3, 5], (R, L) => {
    const a = R.int(4, 12), b = R.int(2, 10), k = R.int(2, 5);
    const W = a * k, H = b * 2;
    const BE = a, EC = W - a, CF = H / 2, FD = H / 2;
    const area = fr(2 * W * H - BE * H - EC * CF - W * FD, 2);
    const sx = 200 / W, sy = 140 / H, o = [30, 170];
    const P = (x, y) => [o[0] + x * sx, o[1] - y * sy];
    const A = P(0, H), B = P(0, 0), Cc = P(W, 0), D = P(W, H), E = P(BE, 0), Fp = P(W, H / 2);
    const svg = svgWrap(poly2([A, B, Cc, D]) + `<polygon points="${[A, E, Fp].map(p => p.join(',')).join(' ')}" fill="#e6eaff" stroke="#2f4bd8" stroke-width="1.5"/>` + lab(A[0] - 8, A[1] - 4, 'A') + lab(B[0] - 8, B[1] + 12, 'B') + lab(Cc[0] + 8, Cc[1] + 12, 'C') + lab(D[0] + 8, D[1] - 4, 'D') + lab(E[0], E[1] + 14, 'E') + lab(Fp[0] + 10, Fp[1] + 4, 'F'), 260, 200);
    return {
        body: `가로 $${W}$, 세로 $${H}$인 직사각형 $ABCD$에서 점 $E$는 $\\overline{BC}$ 위의 점으로 $\\overline{BE} = ${BE}$이고, 점 $F$는 $\\overline{CD}$의 중점이다. $\\triangle AEF$의 넓이를 구하시오.`,
        answer: area.tex(), distract: [fr(W * H, 2).tex(), area.add(BE).tex(), fr(W * H, 4).tex(), area.sub(b).tex()], figures: [{ type: 'svg', value: svg }],
        hints: ['직접 구하기 어려우면 "전체 − 바깥 직각삼각형들"', '바깥 삼각형: $\\triangle ABE,\\ \\triangle ECF,\\ \\triangle FDA$', `각각 $${fr(BE * H, 2).tex()},\\ ${fr(EC * CF, 2).tex()},\\ ${fr(W * FD, 2).tex()}$`],
        steps: `$${W * H} - ${fr(BE * H, 2).tex()} - ${fr(EC * CF, 2).tex()} - ${fr(W * FD, 2).tex()} = ${area.tex()}$`,
        solutions2: [{ title: '풀이 2 (좌표·신발끈 공식)', body: `$B$를 원점으로 $A(0,${H}),\ E(${BE},0),\ F(${W},${H / 2})$
넓이 $= \dfrac12\left|x_A(y_E-y_F) + x_E(y_F-y_A) + x_F(y_A-y_E)\right| = \dfrac12\left|0 + ${BE}\cdot(${H / 2 - H}) + ${W}\cdot${H}\right| = ${area.tex()}$` }],
        pitfalls: '바깥 삼각형의 밑변·높이를 잘못 잡는 실수 — 각 삼각형이 직각삼각형인지 확인.',
    };
});
export const GENERATORS = G;
export const genByKey = Object.fromEntries(G.map(g => [g.key, g]));
const clampL = (g, L) => Math.max(g.levels[0], Math.min(g.levels[1], L));
export function generate(key, level, seed, opts = {}) {
    const g = genByKey[key];
    if (!g)
        throw new Error('없는 생성기: ' + key);
    const L = clampL(g, level);
    for (let t = 0; t < 60; t++) {
        const s = (seed + t * 7919) >>> 0;
        const R = rng(s);
        let o;
        try {
            o = g.make(R, L);
        }
        catch (e) {
            o = null;
        }
        if (!o || !o.body || o.answer == null || o.answer === 'X' || /NaN|undefined|Infinity/.test(o.answer + o.body))
            continue;
        if (o._fix)
            o.answer = o._fix;
        const answer = String(o.answer);
        const p = {
            id: `G-${key}-${L}-${s}`,
            sourceType: '자작', source: '변형엔진', grade: g.grade, unit: g.unit, area: g.area, difficulty: L,
            tags: ['자동생성', g.name, ...(o.tags || [])],
            meta: { year: '', region: '', school: '', publisher: '', exam: '' },
            body: o.body, choices: [], answer: `$${answer}$`,
            figures: o.figures || [],
            hints: o.hints || [],
            solutions: [{ title: '단계별 풀이', body: o.steps + (o.extra || '') }, ...(o.solutions2 || [])],
            pitfalls: o.pitfalls || '',
            twins: [], related: [],
            gen: { key, level: L, seed: s },
            record: { attempts: [], srs: { step: -1, due: null, lapses: 0, weight: 1 }, bookmarked: false, note: '' },
            createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(),
        };
        if (opts.choices) {
            const { choices, answerIdx } = buildChoices(answer, (o.distract || []).map(String), rng(s ^ 0x9e37));
            p.choices = choices;
            p.answer = `${CIRC[answerIdx]} $${answer}$`;
            p.answerIdx = answerIdx;
        }
        return p;
    }
    return null;
}
export function makeFamily(key, level, seed, opts = {}) {
    const g = genByKey[key];
    const base = generate(key, level, seed, opts);
    const twin = generate(key, level, seed + 101, opts);
    const advL = Math.min(g.levels[1], clampL(g, level) + 1);
    const adv = generate(key, advL === clampL(g, level) ? advL : advL, seed + 202, opts);
    const fam = [base, twin, adv].filter(Boolean);
    const uniq = [];
    for (const p of fam)
        if (!uniq.some(q => q.id === p.id || q.body === p.body))
            uniq.push(p);
    for (const p of uniq)
        p.twins = uniq.filter(q => q !== p).map(q => q.id);
    if (adv && uniq.includes(adv) && adv !== base)
        adv.tags.push('심화변형');
    if (twin && uniq.includes(twin))
        twin.tags.push('동형쌍둥이');
    return uniq;
}
export function fromGenId(id, opts) {
    const m = /^G-([\w-]+)-(\d)-(\d+)$/.exec(id);
    if (!m)
        return null;
    return generate(m[1], +m[2], +m[3], opts);
}
export function pickGenerators({ grade, area, unit, level } = {}) {
    return G.filter(g => (!grade || g.grade === grade) && (!area || g.area === area) && (!unit || g.unit === unit) && (!level || (g.levels[0] <= level && level <= g.levels[1])));
}
