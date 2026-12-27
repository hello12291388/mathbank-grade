import { U, S, T, X, fr, svg, lab, txt, ln, rightMark, fracSqrt, sqrtSimp } from './core.js';
import { u, xs, dec, plot } from './v23-lib.js';
const V = '2.3';
const form = o => (o.k === 1 ? 1 : o.k === 2 ? 2 : 0);
const sg = (n, first = false) => (first ? `${n}` : n < 0 ? `- ${Math.abs(n)}` : `+ ${n}`);
const xt = (c, v = 'x', first = false) => { if (!c)
    return ''; const a = Math.abs(c); const b = `${a === 1 ? '' : a}${v}`; return first ? `${c < 0 ? '-' : ''}${b}` : `${c < 0 ? '-' : '+'} ${b}`; };
const poly = (...ts) => { let s = ''; for (const [c, v] of ts) {
    if (!c)
        continue;
    if (!s)
        s = v ? xt(c, v, true) : `${c}`;
    else
        s += ' ' + (v ? xt(c, v) : sg(c));
} return s || '0'; };
const deg = d => `${d}^{\\circ}`;
U('중3-1', 'Ⅰ. 실수와 그 계산', '1. 제곱근과 실수', '대수');
S('제곱근의 뜻과 대소 · 수직선 (v2.3)', '$a > 0$의 제곱근: $\\pm\\sqrt a$ (두 개, 합은 $0$) / 제곱근 $a$ = $\\sqrt a$ (하나)\n$\\sqrt{A^2} = |A|$: 부호에 따라 $A$ 또는 $-A$\n대소 비교: 양수끼리는 제곱해서 비교, 또는 차의 부호\n$\\sqrt{a^2 + b^2}$를 수직선 위에: 피타고라스 정리로 빗변을 반지름으로 원을 그림');
X('T31-11-01', { pid: '041', name: '제곱근과 양의 제곱근 구별', d: 2, rate: 66 }, R => {
    const f = R.int(0, 2);
    const n = R.int(2, 15), N = n * n;
    if (f === 0)
        return { q: `$${N}$의 두 제곱근의 합에서 $${N}$의 양의 제곱근을 뺀 값을 구하시오.`, a: `${-n}`, x: xs(-n, [n, 0, -2 * n, N]), h: [`$${N}$의 제곱근: $\\pm${n}$ — 두 개의 합은 $0$`, `양의 제곱근은 $${n}$`], s: `$(${n} + (-${n})) - ${n} = -${n}$`, p: '"제곱근"을 양의 제곱근 하나로 보는 실수.', v: { f, N } };
    if (f === 1)
        return { q: `제곱근 $${N}$을 $a$, $${N}$의 음의 제곱근을 $b$라 할 때, $a - b$의 값을 구하시오.`, a: `${2 * n}`, x: xs(2 * n, [0, n, -2 * n, N]), h: [`제곱근 $${N}$ $= \\sqrt{${N}}$ (양수 하나)`, `$${N}$의 음의 제곱근 $= -\\sqrt{${N}}$`], s: `$a = ${n}$, $b = -${n}$ → $a - b = ${2 * n}$`, p: '"제곱근 a"와 "a의 제곱근"을 같은 것으로 보는 실수.', v: { f, N } };
    const m = R.int(2, 9), M = m * m;
    return { q: `$\\sqrt{${M * M}}$의 제곱근 중 양수인 것을 구하시오.`, a: `${m}`, x: xs(m, [M, M * M, -m, Math.sqrt(m) % 1 ? m * 2 : Math.sqrt(m)]), h: [`먼저 $\\sqrt{${M * M}} = ${M}$`, `$${M}$의 양의 제곱근`], s: `$\\sqrt{${M * M}} = ${M}$ → $${M}$의 양의 제곱근 $${m}$`, p: `$\\sqrt{${M * M}}$에서 멈춰 $${M}$을 답하는 실수.`, v: { f, M } };
});
X('T31-11-01', { pid: '042', name: '범위에 따라 근호 벗기기', d: 3, rate: 56 }, R => {
    const f = R.int(0, 2);
    const a = R.int(-5, 4), b = a + R.int(2, 8);
    const sq = c => (c === 0 ? '\\sqrt{x^2}' : `\\sqrt{(x ${c < 0 ? '+' : '-'} ${Math.abs(c)})^2}`);
    if (f === 0)
        return { q: `$${a} < x < ${b}$일 때, $${sq(a)} + ${sq(b)}$를 간단히 하시오.`, a: `${b - a}`, x: xs(b - a, [`2x ${sg(-a - b)}`, a + b, a - b, `${-(b - a)}`]), h: ['$\\sqrt{A^2} = |A|$', `$x - (${a}) > 0$, $x - ${b} < 0$`], s: `$(x ${sg(-a)}) + (${b} - x) = ${b - a}$`, p: '근호를 그냥 벗겨 $(x - ' + a + ') + (x - ' + b + ')$로 쓰는 실수.', v: { f, a, b } };
    if (f === 1)
        return { q: `$${a} < x < ${b}$일 때, $${sq(a)} - ${sq(b)}$를 간단히 하시오.`, a: poly([2, 'x'], [-a - b, '']), x: xs(poly([2, 'x'], [-a - b, '']), [`${b - a}`, poly([2, 'x'], [a + b, '']), `${a - b}`, poly([-2, 'x'], [a + b, ''])]), h: ['각 근호 안의 부호를 판단', `$x ${sg(-a)} > 0$, $x ${sg(-b)} < 0$`], s: `$(x ${sg(-a)}) - (${b} - x) = ${poly([2, 'x'], [-a - b, ''])}$`, p: '빼기 뒤 괄호 부호를 놓치는 실수.', v: { f, a, b } };
    return { q: `$x < ${a}$일 때, $${sq(a)} + ${sq(b)}$를 간단히 하시오.`, a: poly([-2, 'x'], [a + b, '']), x: xs(poly([-2, 'x'], [a + b, '']), [poly([2, 'x'], [-a - b, '']), `${b - a}`, `${a + b}`, poly([-2, 'x'], [-(a + b), ''])]), h: ['$x$가 두 수보다 작으면 두 괄호 모두 음수', '$\\sqrt{A^2} = -A$ ($A < 0$)'], s: `$(${a} - x) + (${b} - x) = ${poly([-2, 'x'], [a + b, ''])}$`, p: '범위를 확인하지 않고 $' + (b - a) + '$로 답하는 실수.', v: { f, a, b } };
});
T('제곱근의 대소 비교', { d: 3, rate: 60, core: 1, since: V, pid: '043' }, (R, o) => {
    const f = form(o);
    if (f === 0) {
        for (let t = 0; t < 60; t++) {
            const m = R.int(3, 30), p = R.int(1, 3), q = R.int(2, 15);
            if (Number.isInteger(Math.sqrt(m)) || Number.isInteger(Math.sqrt(q)))
                continue;
            const A = Math.sqrt(m), B = p + Math.sqrt(q);
            if (Math.abs(A - B) < 0.02)
                continue;
            const big = A > B ? `$\\sqrt{${m}}$` : `$${p} + \\sqrt{${q}}$`;
            return { q: `두 수 $\\sqrt{${m}}$과 $${p} + \\sqrt{${q}}$ 중 더 큰 수를 고르시오.`, at: big, choiceOnly: true, x: [A > B ? `$${p} + \\sqrt{${q}}$` : `$\\sqrt{${m}}$`, '두 수는 같다', '비교할 수 없다', `$\\sqrt{${m + q}}$`],
                h: ['두 수 모두 양수 → 제곱해서 비교', `$(${p} + \\sqrt{${q}})^2 = ${p * p + q} + ${2 * p}\\sqrt{${q}}$`], s: `$${m}$과 $${p * p + q} + ${2 * p}\\sqrt{${q}} \\approx ${dec(B * B, 2)}$ → 더 큰 수는 ${big}`, p: '근호 안의 수만 비교하는 실수 ($' + m + '$ vs $' + q + '$).', v: { f, m, p, q } };
        }
        return null;
    }
    if (f === 1) {
        const cands = R.shuffle([[`\\sqrt{${R.int(10, 30)}}`], [`${R.int(3, 5)}`], [`2\\sqrt{${R.int(3, 7)}}`], [`\\sqrt{3} + ${R.int(1, 3)}`], [`${R.int(6, 9)} - \\sqrt{${R.int(5, 15)}}`]]).map(([s]) => s);
        const val = s => Function(`return ${s.replace(/(\d)\\sqrt\{(\d+)\}/g, '$1*Math.sqrt($2)').replace(/\\sqrt\{(\d+)\}/g, 'Math.sqrt($1)')}`)();
        const vs = cands.map(val);
        const mx = Math.max(...vs);
        if (vs.filter(v => Math.abs(v - mx) < 0.01).length > 1)
            return null;
        const bi = vs.indexOf(mx);
        return { q: `다음 중 가장 큰 수를 고르시오.`, at: `$${cands[bi]}$`, choiceOnly: true, x: cands.filter((_, i) => i !== bi).map(s => `$${s}$`), h: ['근삿값을 이용하거나 제곱해서 비교', '$\\sqrt2 \\approx 1.414$, $\\sqrt3 \\approx 1.732$, $\\sqrt5 \\approx 2.236$'], s: `근삿값: ${cands.map((c, i) => `$${c} \\approx ${dec(vs[i], 2)}$`).join(', ')}`, p: '$2\\sqrt{a}$를 $\\sqrt{2a}$로 보는 실수 ($2\\sqrt a = \\sqrt{4a}$).', v: { f, cands } };
    }
    const lo = R.int(2, 6), hi = lo + R.int(1, 3);
    const cnt = hi * hi - lo * lo - 1;
    return { q: `$${lo} < \\sqrt{n} < ${hi}$을 만족시키는 자연수 $n$의 개수를 구하시오.`, a: u(cnt, '개'), x: xs(u(cnt, '개'), [u(cnt + 1, '개'), u(cnt + 2, '개'), u(hi - lo - 1, '개'), u(hi * hi - lo * lo, '개')]), h: ['각 변을 제곱', `$${lo * lo} < n < ${hi * hi}$`], s: `$n = ${lo * lo + 1}, \\dots, ${hi * hi - 1}$ → $${cnt}$개`, p: '양 끝값을 포함해 세는 실수.', v: { f, lo, hi } };
});
T('무리수를 수직선 위에 나타내기', { d: 2, rate: 66, core: 1, since: V, pid: '101' }, (R, o) => {
    const f = form(o);
    if (f === 0) {
        for (let t = 0; t < 40; t++) {
            const a = R.int(1, 5), b = R.int(1, 5), s2 = a * a + b * b;
            if (Number.isInteger(Math.sqrt(s2)))
                continue;
            const fig = svg(ln([10, 150], [290, 150]) + [0, 1, 2, 3, 4, 5, 6].map(i => `<line x1="${30 + i * 40}" y1="146" x2="${30 + i * 40}" y2="154" stroke="#111"/>` + txt(30 + i * 40, 168, i, 10)).join('') + ln([30, 150], [30 + a * 40, 150 - b * 40 > 10 ? 150 - b * 25 : 20]) + ln([30 + a * 40, 150], [30 + a * 40, 150 - b * 25]) + rightMark([30 + a * 40, 150], [-1, 0], [0, -1], 8) + lab(22, 166, 'O') + lab(30 + a * 40 + 8, 166, 'A') + lab(30 + a * 40 + 10, 150 - b * 25, 'B'), 300, 180);
            return { q: `수직선 위의 원점 $O$에서 오른쪽으로 $${a}$만큼 간 점을 $A$라 하고, $A$에서 수직선에 수직으로 $${b}$만큼 올라간 점을 $B$라 하자. 원점을 중심으로 하고 $\\overline{OB}$를 반지름으로 하는 원이 수직선의 양의 부분과 만나는 점의 좌표를 구하시오.`, a: `\\sqrt{${s2}}`, fig,
                x: xs(`\\sqrt{${s2}}`, [`${a + b}`, `\\sqrt{${Math.abs(a * a - b * b) || 1}}`, `-\\sqrt{${s2}}`, `\\sqrt{${a + b}}`]), h: ['$\\triangle OAB$는 직각삼각형', `$\\overline{OB}^2 = ${a}^2 + ${b}^2$`], s: `$\\overline{OB} = \\sqrt{${s2}}$ → 교점 좌표 $\\sqrt{${s2}}$`, p: '두 길이를 더해 $' + (a + b) + '$로 답하는 실수.', v: { f, a, b } };
        }
        return null;
    }
    if (f === 1) {
        const p = R.int(-4, 5);
        const ans = `${p} - \\sqrt{2}`.replace(/^0 - /, '-');
        return { q: `수직선 위의 점 $P(${p})$에서 한 변의 길이가 $1$인 정사각형을 그린 뒤, 점 $P$를 중심으로 하고 정사각형의 대각선을 반지름으로 하는 원을 그렸다. 원이 수직선과 만나는 두 점 중 왼쪽 점의 좌표를 구하시오.`, a: ans, x: xs(ans, [`${p} + \\sqrt{2}`, `${p - 1}`, `\\sqrt{2} - ${p}`, `${p} - \\sqrt{3}`]),
            h: ['한 변이 $1$인 정사각형의 대각선 $= \\sqrt2$', '왼쪽은 $P$에서 $\\sqrt2$만큼 빼기'], s: `$${p} - \\sqrt2$`, p: '대각선을 $2$로 보는 실수.', v: { f, p } };
    }
    for (let t = 0; t < 40; t++) {
        const m = R.int(2, 30), p = R.int(-3, 4);
        if (Number.isInteger(Math.sqrt(m)))
            continue;
        const [oc, ic] = sqrtSimp(m);
        const root = oc === 1 ? `\\sqrt{${ic}}` : `${oc}\\sqrt{${ic}}`;
        const ans = p ? `${p} + ${root}` : root;
        return { q: `넓이가 $${m}$인 정사각형의 한 변의 길이를 반지름으로 하고 수직선 위의 점 $P(${p})$를 중심으로 하는 원이 수직선과 만나는 두 점 중 오른쪽 점의 좌표를 구하시오.`, a: ans, x: xs(ans, [`${p} + ${m}`, `${p} - ${root}`, `${p + m / 2}`, `${p} + \\sqrt{${2 * m}}`]), h: ['한 변의 길이 $= \\sqrt{넓이}$', '오른쪽 점은 $P$에서 반지름만큼 더하기'], s: `한 변 $= ${root}$ → 오른쪽 점 $${ans}$`, p: '넓이를 그대로 반지름으로 쓰는 실수.', v: { f, m, p } };
    }
    return null;
});
X('T31-11-03', { pid: '102', name: '근호가 실수가 되는 범위', d: 2, rate: 66 }, R => {
    const f = R.int(0, 2);
    const a = R.int(-6, 6), b = a + R.int(2, 10);
    const r = c => `\\sqrt{x ${c < 0 ? '+' : '-'} ${Math.abs(c)}}`.replace('x - 0', 'x');
    if (f === 0)
        return { q: `$${r(a)} + \\sqrt{${b === 0 ? '-x' : `${b} - x`}}$가 실수가 되도록 하는 정수 $x$의 개수를 구하시오.`, a: u(b - a + 1, '개'), x: xs(u(b - a + 1, '개'), [u(b - a - 1, '개'), u(b - a, '개'), u(b - a + 2, '개'), u(b + a, '개')]), h: ['근호 안이 $0$ 이상', `$x ${sg(-a)} \\ge 0$, $${b} - x \\ge 0$`], s: `$${a} \\le x \\le ${b}$ → $${b - a + 1}$개`, p: '등호를 빼서 양 끝을 세지 않는 실수.', v: { f, a, b } };
    if (f === 1)
        return { q: `$${r(a)}\\times\\sqrt{${b === 0 ? '-x' : `${b} - x`}}$가 실수가 되도록 하는 정수 $x$ 중 가장 큰 값과 가장 작은 값의 합을 구하시오.`, a: `${a + b}`, x: xs(a + b, [b - a, a + b - 1, a + b + 1, b]), h: ['두 근호가 모두 정의되어야 합니다.', `$${a} \\le x \\le ${b}$`], s: `$${b} + (${a}) = ${a + b}$`, p: '두 근호의 곱이므로 근호 안의 곱만 $0$ 이상이면 된다고 보는 실수.', v: { f, a, b } };
    const p = R.int(1, 10), q = R.int(p + 6, 40);
    const lo = Math.ceil(p / 2), hi = Math.floor(q / 3);
    if (hi < lo)
        return null;
    const cnt = hi - lo + 1;
    return { q: `$\\sqrt{2x - ${p}}$와 $\\sqrt{${q} - 3x}$가 모두 실수가 되도록 하는 정수 $x$의 개수를 구하시오.`, a: u(cnt, '개'), x: xs(u(cnt, '개'), [u(cnt + 1, '개'), u(Math.max(1, cnt - 1), '개'), u(hi - lo, '개'), u(cnt + 2, '개')]), h: [`$2x - ${p} \\ge 0$ → $x \\ge ${dec(p / 2)}$`, `$${q} - 3x \\ge 0$ → $x \\le ${dec(q / 3, 3)}$`], s: `정수 $x = ${lo}, \\dots, ${hi}$ → $${cnt}$개`, p: '분수 경계를 반올림하는 실수.', v: { f: 2, p, q } };
});
U('중3-1', 'Ⅰ. 실수와 그 계산', '2. 근호를 포함한 식의 계산', '대수');
const SQRT_T = { 2: 1.414, 3: 1.732, 5: 2.236, 6: 2.449, 7: 2.646 };
X('T31-12-03', { pid: '105', name: '제곱근의 근삿값 이용', d: 3, rate: 58 }, R => {
    const f = R.int(0, 2);
    const n = R.pick([2, 3, 5, 6, 7]);
    const s = SQRT_T[n];
    const r3 = x => Math.round(x * 1000) / 1000;
    if (f === 0) {
        const v = r3(10 * s - s / 10);
        return { q: `$\\sqrt{${n}} \\approx ${s}$로 계산할 때, $\\sqrt{${n * 100}} - \\sqrt{${dec(n / 100)}}$의 근삿값을 소수 셋째 자리까지 구하시오. (넷째 자리에서 반올림)`, a: dec(v), x: xs(dec(v), [dec(r3(10 * s - s)), dec(r3(10 * s + s / 10)), dec(r3(100 * s - s / 10)), dec(r3(s * 9.9 * 10))]),
            h: [`$\\sqrt{${n * 100}} = 10\\sqrt{${n}}$`, `$\\sqrt{${dec(n / 100)}} = \\dfrac{\\sqrt{${n}}}{10}$`], s: `$\\sqrt{${n * 100}} - \\sqrt{${dec(n / 100)}} \\approx 10\\times${s} - ${s}\\div10 = ${dec(10 * s)} - ${dec(s / 10)} = ${dec(10 * s - s / 10)} \\approx ${dec(v)}$`, p: `$\\sqrt{${dec(n / 100)}}$를 $\\dfrac{\\sqrt{${n}}}{100}$으로 보는 실수.`, v: { f, n } };
    }
    if (f === 1) {
        const k = R.pick([100, 10000]);
        return { q: `$\\sqrt{${n}} \\approx ${s}$일 때, 이 근삿값을 이용하여 $\\sqrt{${n * k}}$의 근삿값을 구하시오.`, a: dec(s * Math.sqrt(k)), x: xs(dec(s * Math.sqrt(k)), [dec(s * k), dec(s * Math.sqrt(k) / 10), dec(s * Math.sqrt(k) * 10), dec(s + Math.sqrt(k))]), h: [`$${n * k} = ${n}\\times${k}$`, `$\\sqrt{${k}} = ${Math.sqrt(k)}$`], s: `$\\sqrt{${n * k}} = ${Math.sqrt(k)}\\sqrt{${n}} \\approx ${Math.sqrt(k)}\\times${s} = ${dec(s * Math.sqrt(k))}$`, p: '근호 밖으로 $' + k + '$를 그대로 꺼내는 실수.', v: { f, n, k } };
    }
    const k = R.pick([0.01, 0.0001]);
    const vv = s * Math.sqrt(k);
    return { q: `$\\sqrt{${n}} \\approx ${s}$일 때, 이 근삿값을 이용하여 $\\sqrt{${dec(n * k, 6)}}$의 근삿값을 구하시오.`, a: dec(vv, 6), x: xs(dec(vv, 6), [dec(s * k, 6), dec(vv * 10, 6), dec(vv / 10, 6), dec(s / Math.sqrt(k), 6)]), h: [`$${dec(n * k, 6)} = \\dfrac{${n}}{${1 / k}}$`, `$\\sqrt{${1 / k}} = ${Math.sqrt(1 / k)}$`], s: `$\\sqrt{${dec(n * k, 6)}} = \\dfrac{\\sqrt{${n}}}{${Math.sqrt(1 / k)}} \\approx \\dfrac{${s}}{${Math.sqrt(1 / k)}} = ${dec(vv, 6)}$`, p: '소수점 위치를 한 칸 잘못 옮기는 실수.', v: { f: 2, n, k } };
});
U('중3-1', 'Ⅱ. 다항식의 곱셈과 인수분해', '2. 인수분해', '대수');
X('T31-22-05', { pid: '044', name: '공통인수를 먼저 묶는 인수분해', d: 3, rate: 60 }, R => {
    const f = R.int(0, 2);
    const k = R.int(2, 5), m = R.int(1, 6);
    if (f === 0)
        return { q: `$${k}x^3 - ${k * m * m}x$를 정수 계수의 범위에서 완전히 인수분해하시오.`, a: `${k}x(x + ${m})(x - ${m})`, x: xs(`${k}x(x + ${m})(x - ${m})`, [`${k}x(x^2 - ${m * m})`, `x(${k}x + ${m})(x - ${m})`, `(${k}x + ${k * m})(x - ${m})x`.replace('(', '('), `${k}x(x - ${m})^2`]),
            h: ['먼저 공통인수 $' + k + 'x$로 묶으세요.', `$x^2 - ${m * m} = (x + ${m})(x - ${m})$`], s: `$${k}x(x^2 - ${m * m}) = ${k}x(x + ${m})(x - ${m})$`, p: '합차 공식까지 적용하지 않고 멈추는 실수 ("완전히").', v: { f, k, m } };
    if (f === 1) {
        const n = R.int(1, 5);
        if (n === 1 && m === 1)
            return null;
        return { q: `$${k}x^2 - ${k * n * n}y^2$을 인수분해하시오.`, a: `${k}(x + ${n}y)(x - ${n}y)`.replace(/1y/g, 'y'), x: xs(`${k}(x + ${n}y)(x - ${n}y)`.replace(/1y/g, 'y'), [`(${k}x + ${n}y)(x - ${n}y)`.replace(/1y/g, 'y'), `${k}(x - ${n}y)^2`.replace(/1y/g, 'y'), `${k}(x^2 - ${n * n}y^2)`.replace(/1y/g, 'y'), `(x + ${k * n}y)(x - ${n}y)`.replace(/1y/g, 'y')]),
            h: ['공통인수 $' + k + '$', `$x^2 - ${n * n}y^2$은 합차 꼴`], s: `$${k}(x^2 - ${n * n}y^2) = ${k}(x + ${n}y)(x - ${n}y)`.replace(/1y/g, 'y') + '$', p: '공통인수를 한 인수에만 곱하는 실수.', v: { f, k, n } };
    }
    const m2 = R.pick([1, 2, 3]);
    const M4 = m2 ** 4, M2 = m2 * m2;
    return { q: `$x^4 - ${M4}$을 정수 계수의 범위에서 완전히 인수분해하시오.`, a: `(x^2 + ${M2})(x + ${m2})(x - ${m2})`.replace('x + 1)', 'x + 1)'), x: xs(`(x^2 + ${M2})(x + ${m2})(x - ${m2})`, [`(x^2 + ${M2})(x^2 - ${M2})`, `(x + ${m2})^2(x - ${m2})^2`, `(x^2 - ${M2})^2`, `(x + ${m2})(x - ${m2})(x^2 - ${M2})`]),
        h: [`$x^4 - ${M4} = (x^2)^2 - ${M2}^2$`, `$x^2 - ${M2}$를 한 번 더`], s: `$(x^2 + ${M2})(x^2 - ${M2}) = (x^2 + ${M2})(x + ${m2})(x - ${m2})$`, p: '$x^2 + ' + M2 + '$도 인수분해하려 하는 실수 (정수 계수 범위에서는 더 안 됨).', v: { f: 2, m2 } };
});
X('T31-22-04', { pid: '045', name: '항을 묶어 공통인수 만들기', d: 3, rate: 58 }, R => {
    const f = R.int(0, 2);
    if (f === 0) {
        const p = R.int(1, 5), q = R.int(1, 5);
        const A = p === 1 ? 'a' : `${p}a`, B = q === 1 ? 'b' : `${q}b`;
        return { q: `$${A}x - ${A}y + ${B}x - ${B}y$를 인수분해하시오.`, a: `(${A} + ${B})(x - y)`, x: xs(`(${A} + ${B})(x - y)`, [`(${A} - ${B})(x + y)`, `(${A} + ${B})(x + y)`, `(x - y)^2`, `${A}(x - y) + ${B}(x - y)`]),
            h: ['두 항씩 묶어 보세요.', `$${A}(x - y) + ${B}(x - y)$`], s: `$(x - y)$로 묶으면 $(${A} + ${B})(x - y)$`, p: '공통인수로 묶다 멈춰 덧셈 꼴로 두는 실수.', v: { f, p, q } };
    }
    if (f === 1) {
        const p = R.nz(-6, 6), q = R.nz(-6, 6);
        const ans = `(x ${sg(p)})(y ${sg(q)})`;
        return { q: `$xy ${xt(q, 'x')} ${xt(p, 'y')} ${sg(p * q)}$를 인수분해하시오.`, a: ans, x: xs(ans, [`(x ${sg(q)})(y ${sg(p)})`, `(x ${sg(-p)})(y ${sg(-q)})`, `(x ${sg(p)})(y ${sg(-q)})`, `(xy ${sg(p * q)})`]),
            h: ['$x$가 있는 항끼리, 나머지끼리 묶기', `$x(y ${sg(q)}) ${xt(p, '')} (y ${sg(q)})`.replace(` ${xt(p, '')} (`, ` ${sg(p)}(`) + '$'], s: `$x(y ${sg(q)}) ${sg(p)}(y ${sg(q)}) = ${ans}$`, p: '부호를 바꿔 묶는 실수.', v: { f, p, q } };
    }
    const k = R.nz(-6, 6);
    const ans = `(x + y)(x - y ${sg(k)})`;
    return { q: `$x^2 - y^2 ${xt(k, 'x')} ${xt(k, 'y')}$를 인수분해하시오.`, a: ans, x: xs(ans, [`(x - y)(x + y ${sg(k)})`, `(x + y)(x - y ${sg(-k)})`, `(x + y ${sg(k)})(x - y)`, `(x + y)^2 ${sg(k)}`]), h: ['$x^2 - y^2 = (x + y)(x - y)$', `뒤의 두 항: $${k}(x + y)$`], s: `$(x + y)(x - y) ${sg(k)}(x + y) = ${ans}$`, p: '네 항을 한 번에 공식에 넣으려는 실수.', v: { f: 2, k } };
});
X('T31-22-02', { pid: '109', name: '인수분해되도록 계수 정하기', d: 4, rate: 50 }, R => {
    const f = R.int(0, 2);
    const n = R.pick([6, 8, 10, 12, 15, 16, 18, 20, 24, 30, 36]);
    const pairs = [];
    for (let a = 1; a * a <= n; a++)
        if (n % a === 0)
            pairs.push([a, n / a]);
    const ks = [...new Set(pairs.map(([a, b]) => a + b))];
    if (f === 0) {
        const s = ks.reduce((p, q) => p + q, 0);
        return { q: `$x^2 + kx + ${n}$이 양의 정수 $a$, $b$에 대하여 $(x + a)(x + b)$로 인수분해될 때, 가능한 상수 $k$의 값의 합을 구하시오.`, a: `${s}`, x: xs(s, [s * 2, ks.length, Math.max(...ks), s - Math.min(...ks)]),
            h: [`곱해서 $${n}$이 되는 양의 정수 쌍`, '$k = a + b$, 순서만 다른 쌍은 같은 $k$'], s: `${pairs.map(([a, b]) => `$(${a}, ${b})$ → $${a + b}$`).join(', ')} → 합 $${s}$`, p: '순서를 바꾼 쌍을 두 번 더하는 실수.', v: { f, n } };
    }
    if (f === 1) {
        const mx = Math.max(...ks);
        return { q: `$x^2 + kx + ${n}$이 정수 $a$, $b$에 대하여 $(x + a)(x + b)$로 인수분해될 때, 가능한 상수 $k$ 중 가장 큰 값을 구하시오.`, a: `${mx}`, x: xs(mx, [-mx, Math.min(...ks), n, mx - 1]), h: ['$a$, $b$가 음수인 경우도 있지만 곱이 양수이므로 두 수의 부호가 같음', `가장 큰 $k$: $1 + ${n}$`], s: `$a + b$의 최댓값 $= 1 + ${n} = ${mx}$`, p: '음수 쌍만 생각하는 실수.', v: { f, n } };
    }
    return { q: `$x^2 + kx + ${n}$이 양의 정수 $a$, $b$에 대하여 $(x + a)(x + b)$로 인수분해되도록 하는 상수 $k$의 개수를 구하시오.`, a: u(ks.length, '개'), x: xs(u(ks.length, '개'), [u(ks.length * 2, '개'), u(ks.length + 1, '개'), u(Math.max(1, ks.length - 1), '개'), u(n, '개')]), h: [`$${n}$의 약수 쌍을 모두 쓰세요.`], s: `$k = ${ks.join(', ')}$ → $${ks.length}$개`, p: '약수의 개수를 답하는 실수.', v: { f: 2, n } };
});
U('중3-1', 'Ⅲ. 이차방정식', '1. 이차방정식과 그 풀이', '대수');
S('이차방정식의 뜻과 풀이 점검 (v2.3)', '$ax^2 + bx + c = 0$이 이차방정식 ⇔ $a \\ne 0$ (모든 항을 한쪽으로 옮긴 뒤 판단)\n양변을 $x$를 포함한 식으로 나누면 그 식이 $0$이 되게 하는 근을 잃는다\n완전제곱식: $x^2 + 2px + c = 0$ → $(x + p)^2 = p^2 - c$');
T('이차방정식이 될 조건', { d: 2, rate: 68, since: V, pid: '046' }, (R, o) => {
    const f = form(o);
    const p = R.int(-4, 6), b = R.nz(-5, 5), c = R.nz(-9, 9);
    if (f === 0)
        return { q: `$(k ${sg(-p)})x^2 ${xt(b, 'x')} = ${c}$이 $x$에 대한 이차방정식이 되지 않도록 하는 상수 $k$의 값을 구하시오.`.replace('(k + 0)', 'k').replace('(k - 0)', 'k'), a: `${p}`, x: xs(p, [-p, b, c, p + 1]),
            h: ['이차방정식: 정리했을 때 $x^2$의 계수가 $0$이 아님', '$x^2$의 계수가 $0$이면?'], s: `$k ${sg(-p)} = 0$ → $k = ${p}$이면 일차방정식`, p: '이차방정식이 "되는" 조건과 혼동하는 실수.', v: { f, p } };
    if (f === 1) {
        const m = R.int(2, 6);
        return { q: `$kx^2 ${xt(b, 'x')} = ${m}x^2 ${sg(c)}$이 $x$에 대한 이차방정식이 되지 않도록 하는 상수 $k$의 값을 구하시오.`, a: `${m}`, x: xs(m, [-m, 0, b, m + 1]),
            h: ['모든 항을 좌변으로 옮겨 정리', `$(k - ${m})x^2 ${xt(b, 'x')} ${sg(-c)} = 0$`], s: `$k - ${m} = 0$ → $k = ${m}$`, p: '우변의 $x^2$항을 옮기지 않고 $k = 0$이라 답하는 실수.', v: { f, m } };
    }
    const g = R.int(1, 9), e = R.int(2, 9);
    return { q: `$(a - ${g})x^2 + bx + ${e} = 0$이 $x$에 대한 일차방정식이 되기 위한 조건을 고르시오.`, at: `$a = ${g}$, $b \\ne 0$`, choiceOnly: true, x: [`$a \\ne ${g}$`, `$a = ${g}$, $b = 0$`, '$a = 0$, $b \\ne 0$', `$a \\ne ${g}$, $b \\ne 0$`],
        h: ['일차방정식: $x^2$항이 없어야 하고', '$x$항은 있어야 합니다.'], s: `$a - ${g} = 0$이고 $b \\ne 0$이어야 일차방정식`, p: '$b \\ne 0$ 조건을 빠뜨리는 실수 ($b = 0$이면 $x$가 없는 식이 됨).', v: { f, g } };
});
X('T31-31-01', { pid: '047', name: '나누어서 잃어버린 근', d: 3, rate: 58 }, R => {
    const f = R.int(0, 2);
    for (let t = 0; t < 40; t++) {
        const p = R.int(-6, 6), q = R.nz(-6, 6), k = R.nz(-6, 6);
        if (q + k === p)
            continue;
        const P = `(x ${sg(-p)})`.replace('(x + 0)', 'x').replace('(x - 0)', 'x'), Q = `(x ${sg(-q)})`;
        const eq = `${P}${Q} = ${k === 1 ? '' : k === -1 ? '-' : k}${P}`;
        if (f === 0)
            return { q: `이차방정식 $${eq}$의 양변을 $${P === 'x' ? 'x' : P}$로 나누어 풀었더니 근이 하나만 나왔다. 이렇게 풀었을 때 빠뜨린 근을 구하시오.`, a: `${p}`, x: xs(p, [q + k, q, -p, k]), h: ['0으로 나누는 것은 허용되지 않습니다.', `$${P} = 0$인 경우를 따로 확인`], s: `$${P}\\{${Q} - ${k}\\} = 0$ → $x = ${p}$ 또는 $x = ${q + k}$ → 빠뜨린 근 $${p}$`, p: '나눈 식이 $0$일 가능성을 무시하는 실수.', v: { f, p, q, k } };
        if (f === 1)
            return { q: `이차방정식 $${eq}$의 모든 근의 합을 구하시오.`, a: `${p + q + k}`, x: xs(p + q + k, [q + k, p + q, p + q - k, -(p + q + k)]), h: ['우변을 좌변으로 옮겨 공통인수로 묶기', `$${P}(${Q} - ${k}) = 0$`], s: `근: $${p}$, $${q + k}$ → 합 $${p + q + k}$`, p: '양변을 나눠 근 하나만 구하는 실수.', v: { f, p, q, k } };
        return { q: `이차방정식 $${eq}$을 푸는데, 한 학생이 양변을 $${P}$로 나누어 근을 구했다. 이 학생이 구한 근을 구하시오.`, a: `${q + k}`, x: xs(q + k, [p, q, q - k, p + q + k]), h: [`$${P}$로 나누면 $${Q} = ${k}$`], s: `$x ${sg(-q)} = ${k}$ → $x = ${q + k}$ (근 $${p}$은 잃음)`, p: '잃은 근과 구한 근을 바꾸는 실수.', v: { f: 2, p, q, k } };
    }
    return null;
});
X('T31-31-03', { pid: '048', name: '완전제곱식으로 고치기', d: 3, rate: 60 }, R => {
    const f = R.int(0, 2);
    const b = R.nz(-6, 6), c = R.int(-9, 9);
    const q = b * b - c;
    if (f === 0)
        return { q: `이차방정식 $x^2 ${xt(-2 * b, 'x')} ${sg(c)} = 0$을 $(x - a)^2 = b$ 꼴로 고쳤을 때, 상수 $a$, $b$에 대하여 $a + b$의 값을 구하시오.`.replace(/ \+ 0 = 0/, ' = 0'), a: `${b + q}`, x: xs(b + q, [-b + q, b + b * b + c, b + q + 2 * b, q - b]),
            h: [`$x$의 계수의 절반 $${-b}$를 제곱한 $${b * b}$를 더하고 빼기`, `$(x ${sg(-b)})^2 = ${b * b} ${sg(-c)}$`], s: `$(x ${sg(-b)})^2 = ${q}$ → $a = ${b}$, $b = ${q}$ → $${b + q}$`, p: '상수항을 옮길 때 부호를 바꾸지 않는 실수.', v: { f, b, c } };
    if (f === 1)
        return { q: `이차방정식 $x^2 ${xt(2 * b, 'x')} ${sg(c)} = 0$을 $(x + p)^2 = q$ 꼴로 고쳤을 때, $p + q$의 값을 구하시오.`.replace(/ \+ 0 = 0/, ' = 0'), a: `${b + q}`, x: xs(b + q, [-b + q, 2 * b + q, b + b * b, b - q]), h: ['$p$는 $x$의 계수의 절반', `$q = p^2 - (상수항)$`], s: `$(x ${sg(b)})^2 = ${q}$ → $p + q = ${b + q}$`, p: '$x$의 계수 전체를 $p$로 쓰는 실수.', v: { f, b, c } };
    const a = R.pick([2, 3]), h = R.nz(-4, 4), k = R.int(-6, 6);
    const qq = fr(a * h * h - k, a);
    return { q: `이차방정식 $${a}x^2 ${xt(-2 * a * h, 'x')} ${sg(k)} = 0$을 $(x - p)^2 = q$ 꼴로 고쳤을 때, $q$의 값을 구하시오.`.replace(/ \+ 0 = 0/, ' = 0'), a: qq.tex(), x: xs(qq.tex(), [fr(a * h * h - k).tex(), fr(h * h - k).tex(), fr(h * h + k, a).tex(), qq.add(1).tex()]), h: [`양변을 $${a}$로 나눠 $x^2$의 계수를 $1$로`, `$x^2 ${xt(-2 * h, 'x')} ${k ? `+ ${fr(k, a).tex()}`.replace('+ -', '- ') : ''} = 0$`], s: `$(x ${sg(-h)})^2 = ${h * h} - ${fr(k, a).tex()} = ${qq.tex()}$`, p: '$x^2$의 계수로 나누지 않고 바로 완전제곱식을 만드는 실수.', v: { f: 2, a, h, k } };
});
U('중3-1', 'Ⅲ. 이차방정식', '2. 근과 계수의 관계와 활용', '대수');
X('T31-32-04', { pid: '107', name: '연속한 자연수인 직각삼각형의 변', d: 3, rate: 58 }, R => {
    const f = R.int(0, 2);
    if (f === 0) {
        const [n, c] = R.pick([[3, 5], [20, 29], [119, 169]]);
        return { q: `직각삼각형의 직각을 낀 두 변의 길이가 연속한 자연수이고 빗변의 길이가 $${c}$일 때, 직각을 낀 두 변 중 짧은 변의 길이를 구하시오.`, a: `${n}`, x: xs(n, [n + 1, c - n, Math.round(c / Math.SQRT2), n - 1]), h: ['짧은 변을 $x$로', `$x^2 + (x + 1)^2 = ${c}^2$`], s: `$2x^2 + 2x + 1 = ${c * c}$ → $x = ${n}$ (음수 근 제외)`, p: '음수 근을 버리지 않는 실수.', v: { f, c } };
    }
    if (f === 1) {
        const c = R.pick([10, 13, 15, 17, 25, 26]);
        let sol = null;
        for (let x = 1; x < c; x++)
            if (x * x + (x + 1) ** 2 === c * c)
                sol = x;
        const at = sol ? `가능하다, 짧은 변 ${sol}` : '불가능하다';
        return { q: `빗변의 길이가 $${c}$인 직각삼각형에서 직각을 낀 두 변의 길이가 연속한 자연수가 될 수 있는지 판단하시오.`, at, choiceOnly: true, x: ['가능하다, 짧은 변 ' + Math.floor(c / 1.5), '가능하다, 짧은 변 ' + (Math.floor(c / Math.SQRT2) - 1), '가능하다, 짧은 변 ' + Math.floor(c / 2), at === '불가능하다' ? '가능하다, 짧은 변 ' + Math.floor(c / Math.SQRT2) : '불가능하다'].filter(z => z !== at),
            h: [`$x^2 + (x + 1)^2 = ${c * c}$이 자연수 해를 가지는지`, '$x$에 가까운 값을 넣어 확인'], s: sol ? `$x = ${sol}$이면 $${sol * sol} + ${(sol + 1) ** 2} = ${c * c}$ → 가능` : `$x = ${Math.floor(c / Math.SQRT2) - 1}, ${Math.floor(c / Math.SQRT2)}$ 근처를 넣으면 $${c * c}$을 건너뜀 → 불가능`, p: '근의 공식으로 나온 무리수 근을 자연수라고 보는 실수.', v: { f, c } };
    }
    const d = R.int(1, 6);
    return { q: `세 변의 길이가 $a$, $a + ${d}$, $a + ${2 * d}$인 직각삼각형에서 가장 긴 변의 길이를 구하시오.`, a: `${5 * d}`, x: xs(5 * d, [3 * d, 4 * d, 2 * d, 6 * d]), h: [`$a^2 + (a + ${d})^2 = (a + ${2 * d})^2$`, '정리하면 $a^2 - ' + 2 * d + 'a - ' + 3 * d * d + ' = 0$'], s: `$(a - ${3 * d})(a + ${d}) = 0$ → $a = ${3 * d}$ → 가장 긴 변 $${5 * d}$`, p: '$a$의 값을 답하는 실수.', v: { f: 2, d } };
});
X('T31-32-05', { pid: '110', name: '테두리 길의 폭', d: 3, rate: 56 }, R => {
    const f = R.int(0, 2);
    for (let t = 0; t < 60; t++) {
        const x = R.int(1, 4), W = 2 * x + R.int(2, 12), H = 2 * x + R.int(2, 10);
        if (W === H)
            continue;
        const A = (W - 2 * x) * (H - 2 * x);
        const other = (W + H) / 2 - x;
        if (f === 0)
            return { q: `가로 $${W}\\,\\text{m}$, 세로 $${H}\\,\\text{m}$인 직사각형 모양의 땅 안쪽 가장자리에 폭이 일정한 길을 둘렀더니 길을 제외한 가운데 땅의 넓이가 $${A}\\,\\text{m}^2$가 되었다. 길의 폭을 구하시오.`, a: u(x, 'm'), x: xs(u(x, 'm'), [u(other, 'm'), u(x * 2, 'm'), u(x + 1, 'm'), u(Math.round((W * H - A) / (W + H)), 'm')]),
                h: ['폭을 $x$로 놓으면 가운데 땅은 가로 $' + W + ' - 2x$, 세로 $' + H + ' - 2x$', `$(${W} - 2x)(${H} - 2x) = ${A}$`, '실제로 가능한 해인지(가운데 길이 > 0) 확인'], s: `$x = ${x}$ 또는 $x = ${other}$ → $${other}$이면 $${H} - 2\\times${other} \\le 0$ → 폭 $${x}\\,\\text{m}$`, p: '두 근을 모두 답하거나 큰 근을 고르는 실수.', v: { f, W, H, A } };
        if (f === 1) {
            const S0 = (W + 2 * x) * (H + 2 * x) - W * H;
            return { q: `가로 $${W}\\,\\text{m}$, 세로 $${H}\\,\\text{m}$인 직사각형 모양의 화단 바깥쪽에 폭이 일정한 길을 둘렀더니 길의 넓이가 $${S0}\\,\\text{m}^2$였다. 길의 폭을 구하시오.`, a: u(x, 'm'), x: xs(u(x, 'm'), [u(x + 1, 'm'), u(x * 2, 'm'), u(Math.max(1, x - 1), 'm') === u(x, 'm') ? u(x + 3, 'm') : u(Math.max(1, x - 1), 'm'), u(Math.round(S0 / (W + H)), 'm')]),
                h: ['길을 포함한 전체: $(' + W + ' + 2x)(' + H + ' + 2x)$', '길의 넓이 = 전체 − 화단'], s: `$(${W} + 2x)(${H} + 2x) - ${W * H} = ${S0}$ → $4x^2 + ${2 * (W + H)}x - ${S0} = 0$ → $x = ${x}$`, p: '바깥쪽인데 $2x$를 빼는 실수.', v: { f, W, H, S0 } };
        }
        const tot = (W + 2 * x) * (H + 2 * x);
        return { q: `가로 $${W}\\,\\text{m}$, 세로 $${H}\\,\\text{m}$인 직사각형 바깥쪽에 폭이 일정한 길을 둘렀더니 길을 포함한 전체 넓이가 $${tot}\\,\\text{m}^2$였다. 길의 폭을 구하시오.`, a: u(x, 'm'), x: xs(u(x, 'm'), [u(2 * x, 'm'), u(x + 1, 'm'), u(Math.round((tot - W * H) / (2 * (W + H))) + 1, 'm'), u(x + 2, 'm')]),
            h: ['전체 직사각형의 가로·세로를 $x$로', `$(${W} + 2x)(${H} + 2x) = ${tot}$`], s: `$x = ${x}$ (음수 근 제외)`, p: '길의 넓이와 전체 넓이를 혼동하는 실수.', v: { f: 2, W, H, tot } };
    }
    return null;
});
U('중3-1', 'Ⅳ. 이차함수', '1. 이차함수와 그래프', '대수');
S('이차함수 그래프의 모양과 계수 (v2.3)', '$a > 0$ 아래로 볼록, $a < 0$ 위로 볼록 / $|a|$가 클수록 폭이 좁다\n축 $x = -\\dfrac{b}{2a}$: $a$, $b$가 같은 부호면 축이 $y$축 왼쪽\n$c$ = $y$절편\n축에 대해 대칭인 두 점의 $x$좌표의 평균 = 축');
const quadSign = T('이차함수의 그래프와 계수의 부호', { d: 3, rate: 56, core: 1, since: V, pid: '049' }, (R, o) => {
    const f = form(o);
    const a = R.sign(), b = R.sign(), c = R.sign();
    const sgn = v => (v > 0 ? '> 0' : '< 0');
    if (f === 0) {
        const desc = `${a > 0 ? '아래로 볼록하고' : '위로 볼록하고'}, 꼭짓점이 $y$축의 ${-b / a > 0 ? '오른쪽' : '왼쪽'}에 있으며, $y$축과 ${c > 0 ? '양의' : '음의'} 부분에서 만난다`;
        const at = `$a ${sgn(a)}$, $b ${sgn(b)}$, $c ${sgn(c)}$`;
        const opts = [];
        for (const A of [1, -1])
            for (const B of [1, -1])
                for (const C of [1, -1]) {
                    const s = `$a ${sgn(A)}$, $b ${sgn(B)}$, $c ${sgn(C)}$`;
                    if (s !== at)
                        opts.push(s);
                }
        return { q: `이차함수 $y = ax^2 + bx + c$의 그래프가 ${desc}. $a$, $b$, $c$의 부호로 옳은 것을 고르시오.`, at, choiceOnly: true, x: R.shuffle(opts).slice(0, 4),
            h: ['볼록한 방향 → $a$의 부호', '축 $x = -\\dfrac{b}{2a}$의 부호 → $a$, $b$가 같은 부호인지', '$y$절편 → $c$'], s: `$a ${sgn(a)}$, 축이 ${-b / a > 0 ? '오른쪽' : '왼쪽'} → $a$와 $b$는 ${-b / a > 0 ? '다른' : '같은'} 부호 → $b ${sgn(b)}$, $c ${sgn(c)}$`, p: '축이 오른쪽이면 $b > 0$이라고 바로 판단하는 실수.', v: { f, a, b, c } };
    }
    if (f === 1) {
        const vx = -b / a, vy = Math.sign(c * 4 * a - b * b * 1);
        const vyS = a > 0 && c < 0 ? -1 : a < 0 && c > 0 ? 1 : 0;
        if (vyS === 0)
            return null;
        const quad = vx > 0 ? (vyS > 0 ? 1 : 4) : vyS > 0 ? 2 : 3;
        return { q: `$a ${sgn(a)}$, $b ${sgn(b)}$, $c ${sgn(c)}$일 때, 이차함수 $y = ax^2 + bx + c$의 그래프의 꼭짓점은 제몇 사분면 위에 있는지 고르시오.`, at: `제${quad}사분면`, choiceOnly: true, x: [1, 2, 3, 4].filter(z => z !== quad).map(z => `제${z}사분면`).concat(['알 수 없다']),
            h: ['꼭짓점의 $x$좌표 $= -\\dfrac{b}{2a}$', `꼭짓점의 $y$좌표 $= c - \\dfrac{b^2}{4a}$`], s: `$x$좌표 ${vx > 0 ? '양수' : '음수'}, $y$좌표 ${vyS > 0 ? '양수' : '음수'} → 제${quad}사분면`, p: '$c$의 부호를 꼭짓점의 $y$좌표 부호로 보는 실수.', v: { f, a, b, c } };
    }
    const A = R.nz(-3, 3), p = R.nz(-4, 4), q = R.int(-8, 8);
    const cc = A * p * p + q;
    return { q: `이차함수 $y = ${A === 1 ? '' : A === -1 ? '-' : A}(x ${sg(-p)})^2 ${sg(q)}$의 그래프가 $y$축과 만나는 점의 $y$좌표를 구하시오.`.replace(' + 0$', '$'), a: `${cc}`, x: xs(cc, [q, A * p + q, -cc, A * p * p - q]), h: ['$y$축과 만나는 점 → $x = 0$ 대입'], s: `$${A}\\times(${-p})^2 ${sg(q)} = ${cc}$`, p: '꼭짓점의 $y$좌표를 답하는 실수.', v: { f: 2, A, p, q } };
});
X(quadSign, { pid: '103', name: '이차함수 그래프의 폭 비교', d: 2, rate: 68 }, R => {
    const f = R.int(0, 2);
    const cs = R.shuffle([fr(1, 3), fr(1, 2), fr(2), fr(3), fr(3, 2), fr(4), fr(2, 3), fr(5, 2)]).slice(0, 4).map((c, i) => (i % 2 ? c.neg() : c));
    const absV = c => Math.abs(c.n / c.d);
    const tx = c => `y = ${c.eq(1) ? '' : c.eq(-1) ? '-' : c.tex()}x^2`;
    if (f <= 1) {
        const pick = f === 0 ? cs.reduce((m, c) => (absV(c) < absV(m) ? c : m)) : cs.reduce((m, c) => (absV(c) > absV(m) ? c : m));
        return { q: `다음 이차함수의 그래프 중 폭이 가장 ${f === 0 ? '넓은' : '좁은'} 것을 고르시오.`, at: `$${tx(pick)}$`, choiceOnly: true, x: cs.filter(c => c !== pick).map(c => `$${tx(c)}$`).concat([`$y = ${pick.neg().tex()}x^2 + 1$`]).slice(0, 4),
            h: ['폭은 $x^2$의 계수의 절댓값으로 결정', `절댓값이 ${f === 0 ? '작을수록 넓음' : '클수록 좁음'}`], s: `계수의 절댓값: ${cs.map(c => `$|${c.tex()}| = ${c.abs ? '' : ''}${fr(Math.abs(c.n), c.d).tex()}$`).join(', ')}`, p: '부호까지 포함해 크기를 비교하는 실수.', v: { f, cs: cs.map(c => [c.n, c.d]) } };
    }
    const lo = R.pick([fr(1, 3), fr(1, 2)]), hi = R.pick([fr(3), fr(4), fr(5, 2)]);
    const ints = [];
    for (let a = -5; a <= 5; a++)
        if (a && Math.abs(a) > lo.n / lo.d && Math.abs(a) < hi.n / hi.d)
            ints.push(a);
    return { q: `이차함수 $y = ax^2$의 그래프가 $y = ${hi.tex()}x^2$의 그래프보다 폭이 넓고 $y = ${lo.tex()}x^2$의 그래프보다 폭이 좁을 때, 정수 $a$의 개수를 구하시오.`, a: u(ints.length, '개'), x: xs(u(ints.length, '개'), [u(ints.length / 2, '개'), u(ints.length + 2, '개'), u(ints.length + 1, '개'), u(Math.max(1, ints.length - 1), '개')]),
        h: [`$${lo.tex()} < |a| < ${hi.tex()}$`, '음수 $a$도 포함'], s: `$a = ${ints.join(', ')}$ → $${ints.length}$개`, p: '양수만 세는 실수.', v: { f: 2, lo: [lo.n, lo.d], hi: [hi.n, hi.d] } };
});
X('T31-41-01', { pid: '050', name: '축에 대칭인 점', d: 2, rate: 68 }, R => {
    const f = R.int(0, 2);
    const h = R.int(-5, 5), x1 = h + R.nz(-7, 7), y = R.int(-9, 12);
    if (f === 0)
        return { q: `축이 직선 $x = ${h}$인 포물선 위에 점 $(${x1}, ${y})$가 있다. 이 포물선 위에서 이 점과 $y$좌표가 같은 다른 점의 $x$좌표를 구하시오.`, a: `${2 * h - x1}`, x: xs(2 * h - x1, [-x1, x1 - h, h - x1, 2 * x1 - h]), h: ['같은 높이의 두 점은 축에 대해 대칭', '두 $x$좌표의 평균 = 축'], s: `$\\dfrac{${x1} + x}{2} = ${h}$ → $x = ${2 * h - x1}$`, p: '원점에 대칭인 점($-' + x1 + '$)으로 답하는 실수.', v: { f, h, x1 } };
    const x2 = 2 * h - x1;
    if (f === 1)
        return { q: `이차함수의 그래프가 두 점 $(${Math.min(x1, x2)}, ${y})$, $(${Math.max(x1, x2)}, ${y})$를 지날 때, 이 그래프의 축의 방정식을 구하시오.`, a: `x = ${h}`, x: xs(`x = ${h}`, [`x = ${Math.max(x1, x2) - Math.min(x1, x2)}`, `x = ${-h}`, `y = ${y}`, `x = ${h + 1}`]), h: ['$y$좌표가 같은 두 점', '가운데 $x$좌표가 축'], s: `$x = \\dfrac{${x1} + ${x2}}{2} = ${h}$`, p: '두 점 사이 거리를 축으로 쓰는 실수.', v: { f, x1, x2 } };
    return { q: `이차함수 $y = x^2 + bx + c$의 그래프가 두 점 $(${x1}, ${y})$, $(${x2}, ${y})$를 지날 때, 상수 $b$의 값을 구하시오.`, a: `${-(x1 + x2)}`, x: xs(-(x1 + x2), [x1 + x2, h, -h, x1 * x2]), h: ['축 $x = -\\dfrac b2$', `축 $= \\dfrac{${x1} + ${x2}}{2}$`], s: `$-\\dfrac b2 = ${h}$ → $b = ${-2 * h}$`, p: '축의 값을 그대로 $b$로 쓰는 실수.', v: { f: 2, x1, x2 } };
});
X('T31-41-01', { pid: '104', name: '이차함수의 증가·감소 구간', d: 3, rate: 60 }, R => {
    const f = R.int(0, 2);
    const a = R.nz(-3, 3), p = R.nz(-5, 5), q = R.int(-6, 8);
    const fn = `y = ${a === 1 ? '' : a === -1 ? '-' : a}(x ${sg(-p)})^2 ${sg(q)}`.replace(' + 0', '');
    const dec_ = a < 0 ? `x > ${p}` : `x < ${p}`, inc_ = a < 0 ? `x < ${p}` : `x > ${p}`;
    if (f === 0)
        return { q: `이차함수 $${fn}$에서 $x$의 값이 증가할 때 $y$의 값은 감소하는 $x$의 값의 범위를 구하시오.`, a: dec_, x: xs(dec_, [inc_, `x > ${-p}`, `x < ${-p}`, `x > ${q}`]), h: [a > 0 ? '아래로 볼록 → 축의 왼쪽에서 감소' : '위로 볼록 → 축의 오른쪽에서 감소', `축 $x = ${p}$`], s: `축 $x = ${p}$, ${a > 0 ? '아래로' : '위로'} 볼록 → $${dec_}$`, p: '축의 부호를 반대로 읽는 실수 ($x - ' + p + '$에서 축은 $x = ' + p + '$).', v: { f, a, p } };
    if (f === 1)
        return { q: `이차함수 $${fn}$에서 $x$의 값이 증가할 때 $y$의 값도 증가하는 $x$의 값의 범위를 구하시오.`, a: inc_, x: xs(inc_, [dec_, `x > ${-p}`, `x < ${-p}`, `x < ${q}`]), h: ['꼭짓점을 기준으로 나뉩니다.', a > 0 ? '아래로 볼록: 오른쪽에서 증가' : '위로 볼록: 왼쪽에서 증가'], s: `$${inc_}$`, p: '증가와 감소를 반대로 고르는 실수.', v: { f, a, p } };
    const b = -2 * a * p, c = a * p * p + q;
    const fn2 = `y = ${a === 1 ? '' : a === -1 ? '-' : a}x^2 ${xt(b, 'x')} ${sg(c)}`.replace(/ \+ 0$/, '');
    return { q: `이차함수 $${fn2}$에서 $x$의 값이 증가할 때 $y$의 값은 감소하는 $x$의 값의 범위를 구하시오.`, a: dec_, x: xs(dec_, [inc_, `x > ${-p}`, `x < ${-p}`, `x < ${c}`]), h: ['$y = a(x - p)^2 + q$ 꼴로 고치세요.', `축 $x = -\\dfrac{b}{2a} = ${p}$`], s: `$${fn}$ → $${dec_}$`, p: '완전제곱식으로 고치지 않고 판단하는 실수.', v: { f: 2, a, p } };
});
U('중3-1', 'Ⅳ. 이차함수', '1. 이차함수와 그래프', '대수');
X('T31-41-04', { pid: '108', name: '포물선과 수평선의 교점', d: 3, rate: 60 }, R => {
    const f = R.int(0, 2);
    for (let t = 0; t < 40; t++) {
        const r1 = R.int(-5, 4), r2 = r1 + R.int(1, 8), k = R.int(-6, 9);
        const b = -(r1 + r2), c = r1 * r2 + k;
        const fn = `y = x^2 ${xt(b, 'x')} ${sg(c)}`.replace(/ \+ 0$/, '');
        if (f === 0)
            return { q: `이차함수 $${fn}$의 그래프와 직선 $y = ${k}$가 만나는 두 점의 $x$좌표의 차의 절댓값을 구하시오.`, a: `${r2 - r1}`, x: xs(r2 - r1, [r1 + r2, Math.sqrt(b * b - 4 * c) % 1 ? r2 - r1 + 2 : Math.sqrt(b * b - 4 * c), r2 - r1 + 1, r1 * r2]), h: [`$x^2 ${xt(b, 'x')} ${sg(c)} = ${k}$`, '$x$축과의 교점($y = 0$)과 다릅니다.'], s: `$x^2 ${xt(b, 'x')} ${sg(c - k)} = 0$ → $x = ${r1}, ${r2}$ → $${r2 - r1}$`, p: '$y = 0$으로 놓고 푸는 실수.', v: { f, b, c, k } };
        if (f === 1)
            return { q: `이차함수 $${fn}$의 그래프와 직선 $y = ${k}$가 만나는 두 점의 $x$좌표의 곱을 구하시오.`, a: `${r1 * r2}`, x: xs(r1 * r2, [c, r1 + r2, c + k, -r1 * r2]), h: [`$x^2 ${xt(b, 'x')} ${sg(c - k)} = 0$의 두 근의 곱`], s: `두 근의 곱 $= ${c - k}$`, p: '원래 상수항 $' + c + '$를 쓰는 실수.', v: { f, b, c, k } };
        if ((r2 - r1) % 2)
            continue;
        const d = r2 - r1, hh = (r1 + r2) / 2;
        const fn2 = `y = x^2 ${xt(-2 * hh, 'x')} ${sg(c)}`.replace(/ \+ 0$/, '');
        return { q: `이차함수 $${fn2}$의 그래프와 직선 $y = k$가 만나는 두 점 사이의 거리가 $${d}$일 때, 상수 $k$의 값을 구하시오.`, a: `${k}`, x: xs(k, [c, k + d, c - hh * hh, -k]), h: ['두 교점은 축에 대해 대칭', `교점의 $x$좌표: $${hh} \\pm ${d / 2}$`], s: `$x = ${hh + d / 2}$ 대입: $k = ${(hh + d / 2) ** 2 - 2 * hh * (hh + d / 2) + c}$`, p: '거리를 $x$좌표로 쓰는 실수.', v: { f: 2, hh, c, d } };
    }
    return null;
});
U('중3-2', 'Ⅴ. 삼각비', '1. 삼각비', '기하');
S('삼각비의 표와 대소 (v2.3)', '삼각비의 표: 각도별 근삿값(소수 넷째 자리)\n$0^{\\circ} \\le x \\le 90^{\\circ}$에서 $\\sin x$는 증가, $\\cos x$는 감소, $\\tan x$는 증가\n$\\cos x = \\sin(90^{\\circ} - x)$');
const S4 = d => (Math.round(Math.sin((d * Math.PI) / 180) * 10000) / 10000).toFixed(4), C4 = d => (Math.round(Math.cos((d * Math.PI) / 180) * 10000) / 10000).toFixed(4), T4 = d => (Math.round(Math.tan((d * Math.PI) / 180) * 10000) / 10000).toFixed(4);
T('삼각비의 표 이용', { d: 2, rate: 68, core: 1, since: V, pid: '051' }, (R, o) => {
    const f = form(o);
    for (let t = 0; t < 40; t++) {
        const d0 = R.int(10, 75), ds = [d0, d0 + 1, d0 + 2];
        const fnm = f === 1 ? 'cos' : f === 0 ? 'sin' : 'tan';
        const F = fnm === 'sin' ? S4 : fnm === 'cos' ? C4 : T4;
        const table = `$$\\begin{array}{c|ccc} x & ${ds.map(d => `${d}^{\\circ}`).join(' & ')} \\\\ \\hline \\${fnm} x & ${ds.map(F).join(' & ')} \\end{array}$$`;
        if (f <= 1) {
            const tgt = ds[1], v = +F(tgt) + (R.next() < 0.5 ? 1 : -1) * R.int(1, 3) / 10000;
            const best = ds.reduce((m, d) => (Math.abs(+F(d) - v) < Math.abs(+F(m) - v) ? d : m));
            if (best !== tgt)
                continue;
            return { q: `다음 삼각비의 표를 이용하여 $\\${fnm} A = ${v.toFixed(4)}$인 예각 $A$에 가장 가까운 정수 각도를 구하시오.\n${table}`, a: `${tgt}^{\\circ}`, x: xs(`${tgt}^{\\circ}`, ds.filter(d => d !== tgt).map(d => `${d}^{\\circ}`).concat([`${90 - tgt}^{\\circ}`, `${tgt + 3}^{\\circ}`])), h: ['표에서 주어진 값과 가장 가까운 값을 찾으세요.', fnm === 'cos' ? '$\\cos$은 각이 커질수록 작아집니다.' : '$\\sin$은 각이 커질수록 커집니다.'], s: `$${v.toFixed(4)}$에 가장 가까운 값 $${F(tgt)}$ → $${tgt}^{\\circ}$`, p: '표의 행을 잘못 읽거나 다른 삼각비 값을 고르는 실수.', v: { f, fnm, v: +v.toFixed(4), ds } };
        }
        const c = R.int(2, 20) * 5, tgt = R.pick(ds);
        const val = Math.round(c * +T4(tgt) * 10000) / 10000;
        return { q: `건물에서 $${c}\\,\\text{m}$ 떨어진 지점에서 건물 꼭대기를 올려본각의 크기가 $${tgt}^{\\circ}$였다. 다음 표를 이용하여 건물의 높이를 구하시오. (눈높이는 무시한다.)\n${table}`, a: u(dec(val), 'm'), x: xs(u(dec(val), 'm'), [u(dec(Math.round(c * +S4(tgt) * 10000) / 10000), 'm'), u(dec(Math.round((c / +T4(tgt)) * 10000) / 10000), 'm'), u(dec(Math.round(c * +T4(tgt + 1 > ds[2] ? tgt - 1 : tgt + 1) * 10000) / 10000), 'm'), u(c, 'm')]),
            h: ['높이 = 거리 × $\\tan$(올려본각)', `$\\tan ${tgt}^{\\circ} = ${T4(tgt)}$`], s: `$${c}\\times${T4(tgt)} = ${dec(val)}$`, p: '$\\sin$ 값을 곱하는 실수.', v: { f: 2, c, t: +T4(tgt) } };
    }
    return null;
});
T('삼각비의 대소 비교', { d: 3, rate: 58, core: 1, since: V, pid: '052' }, (R, o) => {
    const f = form(o);
    if (f === 0) {
        for (let t = 0; t < 40; t++) {
            const a = R.int(10, 80), b = R.int(10, 80), c = R.int(10, 80);
            const items = [[`\\sin ${a}^{\\circ}`, Math.sin(a * Math.PI / 180)], [`\\cos ${b}^{\\circ}`, Math.cos(b * Math.PI / 180)], [`\\sin ${c}^{\\circ}`, Math.sin(c * Math.PI / 180)]];
            const vs = items.map(i => i[1]);
            if (new Set(vs.map(v => v.toFixed(3))).size < 3)
                continue;
            const ord = [...items].sort((x, y) => x[1] - y[1]);
            const at = `$${ord.map(i => i[0]).join(' < ')}$`;
            const perms = [[0, 2, 1], [1, 0, 2], [2, 1, 0], [1, 2, 0], [2, 0, 1]].map(p => `$${p.map(i => ord[i][0]).join(' < ')}$`);
            return { q: `$${items.map(i => i[0]).join('$, $')}$를 작은 것부터 차례로 나열한 것을 고르시오.`, at, choiceOnly: true, x: perms.slice(0, 4), h: ['$\\cos x = \\sin(90^{\\circ} - x)$로 바꾸세요.', '예각에서 $\\sin$은 각이 클수록 큽니다.'], s: `$\\cos ${b}^{\\circ} = \\sin ${90 - b}^{\\circ}$ → 각을 비교: $${ord.map(i => i[0]).join(' < ')}$`, p: '$\\cos$도 각이 클수록 크다고 보는 실수.', v: { f, a, b, c } };
        }
        return null;
    }
    if (f === 1) {
        const sets = R.pick([[['\\sin 30^{\\circ}', 0.5], ['\\cos 0^{\\circ}', 1], ['\\tan 60^{\\circ}', 1.732], ['\\cos 60^{\\circ}', 0.5]], [['\\sin 60^{\\circ}', 0.866], ['\\tan 30^{\\circ}', 0.577], ['\\cos 45^{\\circ}', 0.707], ['\\sin 90^{\\circ}', 1]], [['\\tan 60^{\\circ}', 1.732], ['\\sin 45^{\\circ}', 0.707], ['\\cos 30^{\\circ}', 0.866], ['\\tan 45^{\\circ}', 1]]]);
        const mx = sets.reduce((m, s) => (s[1] > m[1] ? s : m));
        if (sets.filter(s => Math.abs(s[1] - mx[1]) < 0.01).length > 1)
            return null;
        return { q: '다음 중 값이 가장 큰 것을 고르시오.', at: `$${mx[0]}$`, choiceOnly: true, x: sets.filter(s => s !== mx).map(s => `$${s[0]}$`).concat(['$\\sin 0^{\\circ}$']), h: ['특수각의 삼각비 값을 떠올리세요.', '$\\tan 60^{\\circ} = \\sqrt3 \\approx 1.732$'], s: `값: ${sets.map(s => `$${s[0]} \\approx ${s[1]}$`).join(', ')}`, p: '$\\tan$ 값도 $1$을 넘지 않는다고 생각하는 실수.', v: { f } };
    }
    return { q: '$0^{\\circ} < x < 90^{\\circ}$일 때, $\\sin x < \\cos x$를 만족시키는 $x$의 값의 범위를 고르시오.', at: '$0^{\\circ} < x < 45^{\\circ}$', choiceOnly: true, x: ['$45^{\\circ} < x < 90^{\\circ}$', '$0^{\\circ} < x < 30^{\\circ}$', '$30^{\\circ} < x < 60^{\\circ}$', '$x = 45^{\\circ}$'],
        h: ['$\\sin 45^{\\circ} = \\cos 45^{\\circ}$', '$x$가 커지면 $\\sin$은 증가, $\\cos$은 감소'], s: '$x < 45^{\\circ}$에서 $\\sin x < \\cos x$', p: '증가·감소를 반대로 보는 실수.', v: { f: 2 } };
});
U('중3-2', 'Ⅴ. 삼각비', '2. 삼각비의 활용', '기하');
const TAN = { 30: [fr(1, 3), 3], 45: [fr(1), 1], 60: [fr(1), 3] };
X('T32-51-05', { pid: '053', name: '내려다본 각으로 거리 구하기', d: 3, rate: 60 }, R => {
    const f = R.int(0, 2);
    const h = R.int(2, 20) * 5, th = R.pick([30, 45, 60]);
    const distTex = th === 30 ? `${h}\\sqrt{3}` : th === 45 ? `${h}` : fracSqrt(fr(h, 3), 3);
    if (f === 0)
        return { q: `높이가 $${h}\\,\\text{m}$인 전망대 꼭대기에서 지면 위의 점 $P$를 내려다본 각의 크기가 $${th}^{\\circ}$였다. 전망대 밑에서 점 $P$까지의 수평 거리를 구하시오.`, a: `${distTex}\\,\\text{m}`, x: xs(`${distTex}\\,\\text{m}`, [`${th === 30 ? fracSqrt(fr(h, 3), 3) : th === 60 ? `${h}\\sqrt{3}` : `${h}\\sqrt{2}`}\\,\\text{m}`, `${2 * h}\\,\\text{m}`, `${h}\\sqrt{2}\\,\\text{m}`, `${fracSqrt(fr(h, 2), 3)}\\,\\text{m}`]),
            h: ['내려다본 각 = 점 $P$에서 꼭대기를 올려본 각 (엇각)', `$\\tan ${th}^{\\circ} = \\dfrac{${h}}{x}$`], s: `$x = \\dfrac{${h}}{\\tan ${th}^{\\circ}} = ${distTex}$`, p: '내려다본 각을 전망대 쪽 각으로 보아 $\\tan$을 곱하는 실수.', v: { f, h, th } };
    if (f === 1) {
        const d = R.int(2, 20) * 5;
        const hTex = th === 30 ? fracSqrt(fr(d, 3), 3) : th === 45 ? `${d}` : `${d}\\sqrt{3}`;
        return { q: `건물 꼭대기에서 건물로부터 수평 거리 $${d}\\,\\text{m}$ 떨어진 지면 위의 자동차를 내려다본 각의 크기가 $${th}^{\\circ}$였다. 건물의 높이를 구하시오.`, a: `${hTex}\\,\\text{m}`, x: xs(`${hTex}\\,\\text{m}`, [`${th === 60 ? fracSqrt(fr(d, 3), 3) : th === 30 ? `${d}\\sqrt{3}` : `${d}\\sqrt{2}`}\\,\\text{m}`, `${d}\\sqrt{2}\\,\\text{m}`, `${2 * d}\\,\\text{m}`, `${fracSqrt(fr(d, 2), 3)}\\,\\text{m}`]),
            h: ['자동차에서 올려본 각도 같은 크기', '높이 = 거리 × $\\tan$'], s: `$${d}\\times\\tan ${th}^{\\circ} = ${hTex}$`, p: '거리를 높이로 나누는 실수.', v: { f, d, th } };
    }
    const dTex = fracSqrt(fr(2 * h, 3), 3);
    return { q: `높이 $${h}\\,\\text{m}$인 탑 꼭대기에서 같은 쪽 일직선 위의 두 지점 $P$, $Q$를 내려다본 각의 크기가 각각 $60^{\\circ}$, $30^{\\circ}$였다. 두 지점 $P$, $Q$ 사이의 거리를 구하시오.`, a: `${dTex}\\,\\text{m}`, x: xs(`${dTex}\\,\\text{m}`, [`${h}\\sqrt{3}\\,\\text{m}`, `${fracSqrt(fr(h, 3), 3)}\\,\\text{m}`, `${fracSqrt(fr(4 * h, 3), 3)}\\,\\text{m}`, `${2 * h}\\,\\text{m}`]),
        h: ['각 지점까지의 수평 거리를 따로 구해 빼기', `$${h}\\sqrt3 - \\dfrac{${h}\\sqrt3}{3}$`], s: `$${h}\\sqrt3 - ${fracSqrt(fr(h, 3), 3)} = ${dTex}$`, p: '두 거리를 더하는 실수 (같은 쪽).', v: { f: 2, h } };
});
U('중3-2', 'Ⅵ. 원의 성질', '1. 원과 직선', '기하');
X('T32-61-02', { pid: '054', name: '반원과 세 접선', d: 3, rate: 58 }, R => {
    const f = R.int(0, 2);
    const k = R.int(1, 4), m = R.int(1, 3), n = R.int(m + 1, 5);
    const a = k * m * m, b = k * n * n;
    const fig = svg(`<path d="M40 170 A110 110 0 0 1 260 170" fill="none" stroke="#111" stroke-width="1.5"/>` + ln([40, 170], [260, 170]) + ln([40, 170], [40, 70]) + ln([260, 170], [260, 20]) + ln([40, 70], [260, 20]) + lab(30, 186, 'A') + lab(268, 186, 'B') + lab(28, 66, 'P') + lab(270, 20, 'Q') + lab(150, 56, 'T'), 300, 200);
    if (f === 0)
        return { q: `지름이 $AB$인 반원의 양 끝 $A$, $B$에서 그은 접선과 호 위의 점 $T$에서 그은 접선이 만나는 점을 각각 $P$, $Q$라 하자. $\\overline{AP} = ${a}$, $\\overline{BQ} = ${b}$일 때, $\\overline{PQ}$의 길이를 구하시오.`, a: `${a + b}`, fig, x: xs(a + b, [b - a, 2 * k * m * n, a * b, Math.round(Math.sqrt(a * a + b * b))]),
            h: ['원 밖의 한 점에서 그은 두 접선의 길이는 같다', '$\\overline{PT} = \\overline{PA}$, $\\overline{QT} = \\overline{QB}$'], s: `$\\overline{PQ} = \\overline{PT} + \\overline{TQ} = ${a} + ${b} = ${a + b}$`, p: '두 길이의 차를 답하는 실수.', v: { f, a, b } };
    if (f === 1)
        return { q: `지름이 $AB$인 반원에서 $A$, $B$의 접선과 호 위의 점 $T$에서의 접선이 만나는 점을 각각 $P$, $Q$라 하자. $\\overline{AP} = ${a}$, $\\overline{BQ} = ${b}$일 때, 지름 $\\overline{AB}$의 길이를 구하시오.`, a: `${2 * k * m * n}`, fig, x: xs(2 * k * m * n, [a + b, b - a, k * m * n, Math.round(Math.sqrt(a * b))]),
            h: [`$\\overline{PQ} = ${a + b}$`, `$P$에서 $\\overline{BQ}$에 수선을 그으면 직각삼각형: 빗변 $${a + b}$, 한 변 $${b - a}$`], s: `$\\overline{AB}^2 = ${a + b}^2 - ${b - a}^2 = ${4 * a * b}$ → $\\overline{AB} = ${2 * k * m * n}$`, p: '$\\overline{PQ}$를 지름으로 보는 실수.', v: { f, a, b } };
    const AB = 2 * k * m * n;
    const area = fr((a + b) * AB, 2);
    return { q: `지름이 $AB$인 반원에서 $A$, $B$의 접선과 호 위의 점 $T$에서의 접선이 만나는 점을 각각 $P$, $Q$라 하자. $\\overline{AP} = ${a}$, $\\overline{BQ} = ${b}$일 때, 사각형 $APQB$의 넓이를 구하시오.`, a: area.tex(), fig, x: xs(area.tex(), [String((a + b) * AB), String(a * b), String(AB * AB), fr((b - a) * AB, 2).tex()]),
        h: ['사각형 $APQB$는 사다리꼴 ($\\overline{AP} \\parallel \\overline{BQ}$)', '높이 = 지름 $\\overline{AB}$'], s: `$\\overline{AB} = ${AB}$, 넓이 $= \\dfrac{(${a} + ${b})\\times${AB}}{2} = ${area.tex()}$`, p: '높이를 $\\overline{PQ}$로 쓰는 실수.', v: { f: 2, a, b } };
});
X('T32-61-02', { pid: '119', name: '접선과 삼각비', d: 3, rate: 62 }, R => {
    const f = R.int(0, 2);
    const th = R.pick([30, 45, 60]);
    const d = R.int(2, 12) * 2;
    const SINT = { 30: [fr(1, 2), 1], 45: [fr(1, 2), 2], 60: [fr(1, 2), 3] }, COST = { 30: [fr(1, 2), 3], 45: [fr(1, 2), 2], 60: [fr(1, 2), 1] };
    const mul = (k, [c, r]) => fracSqrt(fr(k).mul(c), r);
    if (f === 0)
        return { q: `중심이 $O$인 원 밖의 점 $P$에서 원에 그은 접선의 접점을 $T$라 하자. $\\overline{OP} = ${d}$, $\\angle OPT = ${th}^{\\circ}$일 때, 원의 반지름의 길이를 구하시오.`, a: mul(d, SINT[th]), x: xs(mul(d, SINT[th]), [mul(d, COST[th]), `${d / 2}` === mul(d, SINT[th]) ? `${d}` : `${d / 2}`, `${d}`, mul(d, [fr(1), 3])]),
            h: ['$\\overline{OT} \\perp \\overline{PT}$ (접선과 반지름)', '$\\overline{OT} = \\overline{OP}\\sin(\\angle OPT)$'], s: `$${d}\\sin ${th}^{\\circ} = ${mul(d, SINT[th])}$`, p: '$\\cos$을 쓰는 실수 ($\\overline{OT}$는 $\\angle P$의 대변).', v: { f, d, th } };
    if (f === 1)
        return { q: `원 $O$ 밖의 점 $P$에서 그은 접선의 접점을 $T$라 하자. $\\overline{OP} = ${d}$, $\\angle OPT = ${th}^{\\circ}$일 때, $\\overline{PT}$의 길이를 구하시오.`, a: mul(d, COST[th]), x: xs(mul(d, COST[th]), [mul(d, SINT[th]), `${d}`, mul(d, [fr(1), 3]), `${d / 2 + 1}`]),
            h: ['$\\angle OTP = 90^{\\circ}$', '$\\overline{PT} = \\overline{OP}\\cos(\\angle OPT)$'], s: `$${d}\\cos ${th}^{\\circ} = ${mul(d, COST[th])}$`, p: '$\\sin$과 $\\cos$을 바꾸는 실수.', v: { f, d, th } };
    const r = R.int(2, 12);
    const SIN2 = { 30: 2, 45: null, 60: null };
    if (th !== 30) {
        return { q: `원 $O$의 반지름이 $${r}$이고 원 밖의 점 $P$에서 그은 접선의 접점을 $T$라 할 때 $\\angle OPT = ${th}^{\\circ}$이다. $\\overline{OP}$의 길이를 구하시오.`, a: th === 45 ? `${r}\\sqrt{2}` : fracSqrt(fr(2 * r, 3), 3), x: xs(th === 45 ? `${r}\\sqrt{2}` : fracSqrt(fr(2 * r, 3), 3), [`${2 * r}`, `${r}\\sqrt{3}`, `${r}`, fracSqrt(fr(r, 2), 2)]),
            h: ['$\\sin(\\angle OPT) = \\dfrac{\\overline{OT}}{\\overline{OP}}$', `$\\overline{OP} = \\dfrac{${r}}{\\sin ${th}^{\\circ}}$`], s: `$\\overline{OP} = ${th === 45 ? `${r}\\sqrt2` : fracSqrt(fr(2 * r, 3), 3)}$`, p: '반지름에 $\\sin$을 곱하는 실수.', v: { f: 2, r, th } };
    }
    return { q: `원 $O$의 반지름이 $${r}$이고 원 밖의 점 $P$에서 그은 접선의 접점을 $T$라 할 때 $\\angle OPT = 30^{\\circ}$이다. $\\overline{OP}$의 길이를 구하시오.`, a: `${2 * r}`, x: xs(2 * r, [r, `${r}\\sqrt{3}`, r / 2, 3 * r]), h: ['$\\sin 30^{\\circ} = \\dfrac12$', `$\\overline{OP} = \\dfrac{${r}}{\\sin 30^{\\circ}}$`], s: `$\\overline{OP} = ${2 * r}$`, p: '반지름에 $\\sin$을 곱하는 실수.', v: { f: 2, r, th } };
});
const CHORD = { 5: [[6, 4], [8, 3]], 10: [[12, 8], [16, 6]], 13: [[10, 12], [24, 5]], 25: [[14, 24], [48, 7], [30, 20], [40, 15]], 17: [[16, 15], [30, 8]] };
X('T32-61-01', { pid: '055', name: '평행한 두 현 사이의 거리', d: 3, rate: 56 }, R => {
    const f = R.int(0, 2);
    const r = +R.pick(Object.keys(CHORD));
    const [c1, c2] = R.shuffle(CHORD[r]).slice(0, 2);
    if (f === 0)
        return { q: `반지름의 길이가 $${r}$인 원에서 중심을 사이에 둔 평행한 두 현의 길이가 $${c1[0]}$, $${c2[0]}$일 때, 두 현 사이의 거리를 구하시오.`, a: `${c1[1] + c2[1]}`, x: xs(c1[1] + c2[1], [Math.abs(c1[1] - c2[1]), Math.abs(c1[0] - c2[0]) / 2, 2 * r - c1[1], c1[1] * 2]), h: ['중심에서 현까지의 거리: $\\sqrt{r^2 - (\\text{현}/2)^2}$', '중심이 두 현 사이 → 두 거리의 합'], s: `거리 $${c1[1]}$, $${c2[1]}$ → 합 $${c1[1] + c2[1]}$`, p: '두 거리의 차를 답하는 실수 (중심이 사이에 있음).', v: { f, r, c1: c1[0], c2: c2[0] } };
    if (f === 1)
        return { q: `반지름의 길이가 $${r}$인 원에서 중심의 같은 쪽에 있는 평행한 두 현의 길이가 $${c1[0]}$, $${c2[0]}$일 때, 두 현 사이의 거리를 구하시오.`, a: `${Math.abs(c1[1] - c2[1])}`, x: xs(Math.abs(c1[1] - c2[1]), [c1[1] + c2[1], Math.abs(c1[0] - c2[0]), Math.abs(c1[0] - c2[0]) / 2, r]), h: ['각 현과 중심 사이의 거리를 구하세요.', '같은 쪽 → 두 거리의 차'], s: `$|${c1[1]} - ${c2[1]}| = ${Math.abs(c1[1] - c2[1])}$`, p: '합을 답하는 실수.', v: { f, r, c1: c1[0], c2: c2[0] } };
    return { q: `반지름의 길이가 $${r}$인 원에서 중심과의 거리가 $${c1[1]}$인 현의 길이를 구하시오.`, a: `${c1[0]}`, x: xs(c1[0], [c1[0] / 2, r - c1[1], 2 * (r - c1[1]), c1[0] + 2]), h: ['중심에서 현에 내린 수선은 현을 이등분', `현의 절반 $= \\sqrt{${r}^2 - ${c1[1]}^2}$`], s: `$2\\sqrt{${r * r} - ${c1[1] * c1[1]}} = ${c1[0]}$`, p: '절반만 구하고 2배를 하지 않는 실수.', v: { f: 2, r, d: c1[1] } };
});
X('T32-61-04', { pid: '117', name: '두 접선과 중심각의 관계', d: 3, rate: 60 }, R => {
    const f = R.int(0, 2);
    const th = R.int(25, 77) * 2;
    if (f === 0)
        return { q: `원 $O$ 밖의 점 $P$에서 그은 두 접선의 접점을 $A$, $B$라 하자. 작은 호 $AB$에 대한 중심각 $\\angle AOB$의 크기가 $${th}^{\\circ}$일 때, $\\angle APO$의 크기를 구하시오.`, a: `${(180 - th) / 2}^{\\circ}`, x: xs(`${(180 - th) / 2}^{\\circ}`, [`${180 - th}^{\\circ}`, `${th / 2}^{\\circ}`, `${90 - th / 2 + 10}^{\\circ}`, `${th}^{\\circ}`]),
            h: ['사각형 $PAOB$에서 $\\angle A = \\angle B = 90^{\\circ}$', '$\\overline{OP}$는 $\\angle APB$를 이등분'], s: `$\\angle APB = 180 - ${th} = ${180 - th}^{\\circ}$ → $\\angle APO = ${(180 - th) / 2}^{\\circ}$`, p: '$\\angle APB$에서 멈추는 실수.', v: { f, th } };
    const ap = (180 - th) / 2;
    if (f === 1)
        return { q: `원 $O$ 밖의 점 $P$에서 그은 두 접선의 접점을 $A$, $B$라 하자. $\\angle APO = ${ap}^{\\circ}$일 때, $\\angle AOB$(작은 호에 대한 중심각)의 크기를 구하시오.`, a: `${th}^{\\circ}`, x: xs(`${th}^{\\circ}`, [`${180 - ap}^{\\circ}`, `${2 * ap}^{\\circ}`, `${90 - ap}^{\\circ}`, `${360 - th}^{\\circ}`]), h: ['$\\angle APB = 2\\angle APO$', '$\\angle AOB = 180^{\\circ} - \\angle APB$'], s: `$\\angle APB = ${2 * ap}^{\\circ}$ → $\\angle AOB = ${th}^{\\circ}$`, p: '$\\angle AOB = 2\\angle APO$로 보는 실수.', v: { f, ap } };
    return { q: `원 $O$ 밖의 점 $P$에서 그은 두 접선의 접점을 $A$, $B$라 하자. $\\angle AOB = ${th}^{\\circ}$일 때, $\\angle AOP$의 크기를 구하시오.`, a: `${th / 2}^{\\circ}`, x: xs(`${th / 2}^{\\circ}`, [`${(180 - th) / 2}^{\\circ}`, `${th}^{\\circ}`, `${180 - th}^{\\circ}`, `${90 - th / 4}^{\\circ}`]), h: ['$\\triangle AOP \\equiv \\triangle BOP$ (RHS)', '$\\overline{OP}$는 $\\angle AOB$도 이등분'], s: `$\\angle AOP = ${th} \\div 2 = ${th / 2}^{\\circ}$`, p: '$\\angle APO$와 혼동하는 실수.', v: { f: 2, th } };
});
U('중3-2', 'Ⅵ. 원의 성질', '2. 원주각', '기하');
S('네 점이 한 원 위에 있을 조건 (v2.3)', '원주각의 역: 두 점 $C$, $D$가 직선 $AB$의 같은 쪽에 있고 $\\angle ACB = \\angle ADB$이면 네 점은 한 원 위에 있다\n대각의 합이 $180^{\\circ}$인 사각형은 원에 내접한다\n한 외각의 크기가 그 내대각의 크기와 같으면 원에 내접한다');
T('네 점이 한 원 위에 있을 조건', { d: 3, rate: 58, since: V, pid: '057' }, (R, o) => {
    const f = form(o);
    if (f === 0) {
        const th = R.int(25, 70);
        const kind = R.pick(['same', 'diff', 'opp']);
        const th2 = kind === 'diff' ? th + R.nz(-8, 8) : th;
        const at = kind === 'same' ? '한 원 위에 있다' : '한 원 위에 있다고 할 수 없다';
        return { q: `서로 다른 네 점 $A$, $B$, $C$, $D$에서 두 점 $C$, $D$는 직선 $AB$의 ${kind === 'opp' ? '서로 반대쪽' : '같은 쪽'}에 있고 $\\angle ACB = ${th}^{\\circ}$, $\\angle ADB = ${th2}^{\\circ}$이다. 네 점에 대한 설명으로 옳은 것을 고르시오.`, at, choiceOnly: true, x: [at === '한 원 위에 있다' ? '한 원 위에 있다고 할 수 없다' : '한 원 위에 있다', '항상 정사각형을 이룬다', '네 점은 한 직선 위에 있다', '$\\overline{AB}$는 지름이다'],
            h: ['원주각의 성질의 역: 같은 쪽 + 같은 크기', kind === 'opp' ? '반대쪽에 있으면 대각의 합이 $180^{\\circ}$인지 확인' : '각의 크기가 같은지 확인'], s: kind === 'same' ? `같은 쪽에서 $\\angle ACB = \\angle ADB$ → 한 원 위` : kind === 'diff' ? '두 각의 크기가 다름 → 한 원 위라고 할 수 없음' : `반대쪽이면 두 각의 합이 $180^{\\circ}$여야 하는데 $${2 * th}^{\\circ}$ → 한 원 위라고 할 수 없음`, p: '"같은 쪽" 조건을 확인하지 않는 실수.', v: { f, kind, th, th2 } };
    }
    if (f === 1) {
        for (let t = 0; t < 30; t++) {
            const x = R.int(5, 30), a = R.int(2, 4), b = R.int(-10, 20), c = R.int(1, a - 1), d = (a - c) * x + b;
            const v = a * x + b;
            if (v < 15 || v > 85)
                continue;
            return { q: `두 점 $C$, $D$가 직선 $AB$의 같은 쪽에 있고 $\\angle ACB = (${a}x ${sg(b)})^{\\circ}$, $\\angle ADB = (${c === 1 ? '' : c}x ${sg(d)})^{\\circ}$이다. 네 점 $A$, $B$, $C$, $D$가 한 원 위에 있도록 하는 $x$의 값을 구하시오.`.replace(' + 0)', ')'), a: `${x}`, x: xs(x, [v, x + 1, x - 1, Math.round((180 - b - d) / (a + c))]), h: ['원주각의 성질의 역: 두 각이 같으면 한 원 위', `$${a}x ${sg(b)} = ${c}x ${sg(d)}$`], s: `$x = ${x}$`, p: '두 각의 합을 $180^{\\circ}$로 놓는 실수 (같은 쪽).', v: { f, a, b, c, d } };
        }
        return null;
    }
    const th = R.int(20, 60), al = R.int(20, 60);
    return { q: `네 점 $A$, $B$, $C$, $D$에서 두 점 $C$, $D$는 직선 $AB$의 같은 쪽에 있고 $\\angle ACB = \\angle ADB = ${th}^{\\circ}$이다. $\\angle CAD = ${al}^{\\circ}$일 때, $\\angle CBD$의 크기를 구하시오.`, a: `${al}^{\\circ}`, x: xs(`${al}^{\\circ}`, [`${th}^{\\circ}`, `${180 - al}^{\\circ}`, `${al + th}^{\\circ}`, `${180 - th - al}^{\\circ}`]), h: ['먼저 네 점이 한 원 위에 있음을 확인', '$\\angle CAD$와 $\\angle CBD$는 같은 호 $CD$에 대한 원주각'], s: `한 원 위 → $\\angle CBD = \\angle CAD = ${al}^{\\circ}$`, p: '주어진 각 $' + th + '^{\\circ}$를 답하는 실수.', v: { f: 2, al } };
});
X('T32-62-02', { pid: '056', name: '원에 내접할 조건', d: 2, rate: 68 }, R => {
    const f = R.int(0, 2);
    const A = R.int(50, 130);
    if (f === 0)
        return { q: `볼록사각형 $ABCD$에서 $\\angle A = ${A}^{\\circ}$이다. 네 꼭짓점이 한 원 위에 있으려면 $\\angle C$의 크기는 얼마여야 하는지 구하시오.`, a: `${180 - A}^{\\circ}`, x: xs(`${180 - A}^{\\circ}`, [`${A}^{\\circ}`, `${360 - A}^{\\circ}`, `${90 - A > 0 ? 90 - A : A - 90}^{\\circ}`, `${(180 - A) / 2}^{\\circ}`]), h: ['원에 내접하는 사각형의 대각의 합은 $180^{\\circ}$', '역: 대각의 합이 $180^{\\circ}$이면 원에 내접'], s: `$\\angle C = 180 - ${A} = ${180 - A}^{\\circ}$`, p: '대각이 같다고 보는 실수.', v: { f, A } };
    if (f === 1)
        return { q: `사각형 $ABCD$에서 $\\angle A = ${A}^{\\circ}$이다. 꼭짓점 $C$에서의 외각의 크기가 얼마일 때 이 사각형이 원에 내접하는지 구하시오.`, a: `${A}^{\\circ}`, x: xs(`${A}^{\\circ}`, [`${180 - A}^{\\circ}`, `${360 - A}^{\\circ}`, `${A / 2}^{\\circ}`, `${90}^{\\circ}`]), h: ['$\\angle C$의 외각 $= 180^{\\circ} - \\angle C$', '내접하면 $\\angle C = 180^{\\circ} - \\angle A$'], s: `외각 $= 180 - (180 - ${A}) = ${A}^{\\circ}$ (= 내대각 $\\angle A$)`, p: '외각을 $\\angle C$로 보는 실수.', v: { f, A } };
    for (let t = 0; t < 30; t++) {
        const x = R.int(10, 40), a = R.int(2, 4), b = R.int(-10, 30), c = R.int(1, 4);
        const d = 180 - a * x - b - c * x;
        if (a * x + b < 30 || c * x + d < 30)
            continue;
        return { q: `사각형 $ABCD$에서 $\\angle A = (${a}x ${sg(b)})^{\\circ}$, $\\angle C = (${c === 1 ? '' : c}x ${sg(d)})^{\\circ}$이다. 이 사각형이 원에 내접하도록 하는 $x$의 값을 구하시오.`.replace(' + 0)', ')'), a: `${x}`, x: xs(x, [x + 1, x - 1, Math.round((d - b) / (a - c || 1)), a * x + b]), h: ['대각의 합 $= 180^{\\circ}$'], s: `$(${a} + ${c})x + ${b + d} = 180$ → $x = ${x}$`, p: '두 각을 같게 놓는 실수.', v: { f: 2, a, b, c, d } };
    }
    return null;
});
X('T32-62-01', { pid: '118', name: '같은 현과 원주각·중심각', d: 3, rate: 60 }, R => {
    const f = R.int(0, 2);
    const al = R.int(10, 70) * 2;
    if (f === 0)
        return { q: `한 원 위의 세 점 $A$, $B$, $C$에서 $\\overline{AB} = \\overline{AC}$이고 $\\angle BAC = ${al}^{\\circ}$이다. 작은 호 $AB$에 대한 중심각의 크기를 구하시오.`, a: `${180 - al}^{\\circ}`, x: xs(`${180 - al}^{\\circ}`, [`${(180 - al) / 2}^{\\circ}`, `${2 * al}^{\\circ}`, `${al}^{\\circ}`, `${360 - 2 * al}^{\\circ}`]), h: ['$\\triangle ABC$는 이등변삼각형 → $\\angle ACB = \\dfrac{180 - ' + al + '}{2}$', '호 $AB$에 대한 원주각은 $\\angle ACB$ → 중심각은 그 2배'], s: `$\\angle ACB = ${(180 - al) / 2}^{\\circ}$ → 중심각 $${180 - al}^{\\circ}$`, p: '원주각을 그대로 답하는 실수.', v: { f, al } };
    if (f === 1)
        return { q: `한 원 위의 세 점 $A$, $B$, $C$에서 $\\overline{AB} = \\overline{AC}$이고 $\\angle BAC = ${al}^{\\circ}$이다. 점 $A$를 포함하지 않는 호 $BC$에 대한 중심각의 크기를 구하시오.`, a: `${2 * al}^{\\circ}`, x: xs(`${2 * al}^{\\circ}`, [`${al}^{\\circ}`, `${180 - al}^{\\circ}`, `${360 - 2 * al}^{\\circ}`, `${al / 2}^{\\circ}`]), h: ['호 $BC$에 대한 원주각은 $\\angle BAC$'], s: `$2\\times${al} = ${2 * al}^{\\circ}$`, p: '반대쪽 호의 중심각을 답하는 실수.', v: { f, al } };
    const be = 180 - al;
    return { q: `한 원 위의 세 점 $A$, $B$, $C$에서 $\\overline{AB} = \\overline{AC}$이고 작은 호 $AB$에 대한 중심각의 크기가 $${be}^{\\circ}$이다. $\\angle BAC$의 크기를 구하시오.`, a: `${al}^{\\circ}`, x: xs(`${al}^{\\circ}`, [`${be / 2}^{\\circ}`, `${180 - be / 2}^{\\circ}`, `${be}^{\\circ}`, `${(180 - be) * 2}^{\\circ}`]), h: [`$\\angle ACB = ${be / 2}^{\\circ}$`, '이등변삼각형의 꼭지각'], s: `$\\angle ABC = \\angle ACB = ${be / 2}^{\\circ}$ → $\\angle BAC = 180 - ${be} = ${al}^{\\circ}$`, p: '중심각의 절반을 답하는 실수.', v: { f: 2, be } };
});
U('중3-2', 'Ⅶ. 통계', '1. 산포도', '조합');
X('T32-71-03', { pid: '115', name: '퍼진 정도가 다른 두 자료의 표준편차', d: 3, rate: 60 }, R => {
    const f = R.int(0, 2);
    const m = R.int(5, 20), d = R.int(1, 3), k = R.int(2, 5);
    const A = [m - d, m, m + d], B = [m - k * d, m, m + k * d];
    if (f === 0)
        return { q: `두 자료 A: $${A.join(',\\ ')}$, B: $${B.join(',\\ ')}$에서 B의 표준편차는 A의 표준편차의 몇 배인지 구하시오.`, a: `${k}`, x: xs(k, [k * k, k + 1, 2 * k, 1]), h: ['두 자료의 평균은 같다', `편차가 각각 $${k}$배`], s: `편차 A: $\\pm${d}, 0$, B: $\\pm${k * d}, 0$ → 표준편차 $${k}$배`, p: '분산의 비 $' + k * k + '$배와 혼동하는 실수.', v: { f, d, k } };
    if (f === 1)
        return { q: `두 자료 A: $${A.join(',\\ ')}$, B: $${B.join(',\\ ')}$에서 B의 분산은 A의 분산의 몇 배인지 구하시오.`, a: `${k * k}`, x: xs(k * k, [k, 2 * k, k * k + 1, k + 1]), h: ['분산은 편차 제곱의 평균', `편차가 $${k}$배 → 제곱은 $${k * k}$배`], s: `$${k}^2 = ${k * k}$배`, p: '표준편차의 비와 혼동하는 실수.', v: { f, d, k } };
    const c = R.int(-9, 9);
    return { q: `어떤 자료의 표준편차가 $${d}$일 때, 각 변량에 $${-k}$를 곱하고 $${c}$를 더한 자료의 표준편차를 구하시오.`, a: `${k * d}`, x: xs(k * d, [-k * d, k * d + c, k * k * d, k * d * d]), h: ['더하는 수는 퍼진 정도에 영향 없음', '곱하는 수의 절댓값만큼 배'], s: `$|${-k}|\\times${d} = ${k * d}$`, p: '표준편차를 음수로 답하는 실수.', v: { f: 2, d, k } };
});
X('T32-71-05', { pid: '116', name: '편차에서 원래 변량 복원', d: 3, rate: 60 }, R => {
    const f = R.int(0, 2);
    for (let t = 0; t < 40; t++) {
        const n = R.int(4, 6), ds = Array.from({ length: n - 1 }, () => R.int(-5, 5));
        const a = -ds.reduce((p, q) => p + q, 0);
        if (Math.abs(a) > 8)
            continue;
        const M = R.int(8, 30);
        const all = [...ds, 'a'];
        if (f === 0)
            return { q: `변량 $${n}$개의 편차가 $${all.join(',\\ ')}$이고 평균이 $${M}$일 때, 편차 $a$에 대응하는 원래 변량을 구하시오.`, a: `${M + a}`, x: xs(M + a, [a, M - a, M, M + a + 1]), h: ['편차의 합은 $0$', '변량 = 평균 + 편차'], s: `$a = ${a}$ → $${M} + (${a}) = ${M + a}$`, p: '편차 $a$를 그대로 답하는 실수.', v: { f, ds, M } };
        if (f === 1) {
            const i = R.int(0, n - 2), xi = M + ds[i];
            return { q: `어떤 자료의 편차가 $${all.join(',\\ ')}$이다. 편차가 $${ds[i]}$인 변량이 $${xi}$일 때, 이 자료의 평균을 구하시오.`, a: `${M}`, x: xs(M, [xi + ds[i], xi, M + a, M + 1]), h: ['평균 = 변량 − 편차'], s: `$${xi} - (${ds[i]}) = ${M}$`, p: '편차를 더하는 실수.', v: { f, ds, i, xi } };
        }
        const i = R.int(0, n - 2), xi = M + ds[i];
        return { q: `어떤 자료의 편차가 $${all.join(',\\ ')}$이고, 편차가 $${ds[i]}$인 변량이 $${xi}$일 때, 편차 $a$에 대응하는 변량을 구하시오.`, a: `${M + a}`, x: xs(M + a, [a, xi + a, M, M - a]), h: ['편차 합 $0$에서 $a$', '평균 = (주어진 변량) − (그 편차)'], s: `$a = ${a}$, 평균 $${M}$ → $${M + a}$`, p: '평균을 구하지 않고 $' + xi + '$에 $a$를 더하는 실수.', v: { f: 2, ds, i, xi } };
    }
    return null;
});
U('중3-2', 'Ⅶ. 통계', '2. 상관관계', '조합');
function scatterSet(R) {
    for (let t = 0; t < 40; t++) {
        const m = R.nz(-3, 4), b = R.int(-4, 6);
        const pts = [1, 2, 3, 4, 5].map(x => [x, m * x + b]);
        const bi = R.int(0, 4);
        const wrongY = pts[bi][1] + R.nz(-6, 6);
        if (wrongY === pts[bi][1])
            continue;
        const shown = pts.map((p, i) => (i === bi ? [p[0], wrongY] : p));
        const fig = plot({ xmin: 0, xmax: 6, ymin: Math.min(0, ...shown.map(p => p[1])) - 1, ymax: Math.max(...shown.map(p => p[1])) + 1, xstep: 1, ystep: Math.max(...shown.map(p => Math.abs(p[1]))) > 12 ? 4 : 2, dots: shown });
        return { m, b, pts, bi, wrongY, shown, fig, P: p => `(${p[0]}, ${p[1]})`, eq: `y = ${m === 1 ? '' : m === -1 ? '-' : m}x ${sg(b)}`.replace(' + 0', '') };
    }
    return null;
}
X('T32-72-02', { pid: '060', name: '산점도에서 벗어난 점 찾기', d: 2, rate: 68 }, R => {
    const f = R.int(0, 2);
    const D = scatterSet(R);
    if (!D)
        return null;
    const { m, b, shown, bi, fig, P } = D;
    if (f === 0)
        return { q: `다섯 점 $${shown.map(P).join(',\\ ')}$ 중 한 점을 지우면 나머지 네 점이 한 직선 위에 놓인다. 지워야 할 점을 고르시오.`, at: `$${P(shown[bi])}$`, choiceOnly: true, fig, x: shown.filter((_, i) => i !== bi).map(p => `$${P(p)}$`),
            h: ['이웃한 점 사이의 기울기를 차례로 구해 보세요.', '한 점만 기울기 규칙을 깨뜨립니다.'], s: `나머지 네 점은 $${D.eq}$ 위 → 지울 점 $${P(shown[bi])}$`, p: '가장 크거나 작은 값을 무조건 이상점으로 보는 실수.', v: { f, shown } };
    if (f === 1)
        return { q: `다섯 점 $${shown.map(P).join(',\\ ')}$ 중 한 점을 지웠더니 나머지 네 점이 한 직선 위에 놓였다. 이 직선의 기울기를 구하시오.`, a: `${m}`, fig, x: xs(m, [-m, m + 1, b, m * 2]), h: ['먼저 지워야 할 점을 찾으세요.', '나머지 점에서 $\\dfrac{y의 증가량}{x의 증가량}$'], s: `벗어난 점 $${P(shown[bi])}$을 지우면 기울기 $${m}$`, p: '벗어난 점까지 포함해 기울기를 구하는 실수.', v: { f, shown } };
    const above = shown[bi][1] > m * shown[bi][0] + b;
    const at = above ? '직선보다 위쪽' : '직선보다 아래쪽';
    return { q: `다섯 점 $${shown.map(P).join(',\\ ')}$ 중 네 점은 한 직선 위에 있다. 나머지 한 점은 그 직선보다 위쪽과 아래쪽 중 어디에 있는지 고르시오.`, at, choiceOnly: true, fig, x: [above ? '직선보다 아래쪽' : '직선보다 위쪽', '직선 위', '알 수 없다', '원점'], h: ['네 점이 놓인 직선의 식을 구하세요.', '나머지 점의 $x$좌표를 넣어 직선의 $y$값과 비교'], s: `직선 $${D.eq}$에서 $x = ${shown[bi][0]}$일 때 $y = ${m * shown[bi][0] + b}$, 점의 $y$좌표 $${shown[bi][1]}$ → ${at}`, p: '부호를 반대로 비교하는 실수.', v: { f: 2, shown } };
});
X('T32-72-02', { pid: '114', name: '잘못 입력한 좌표 고치기', d: 2, rate: 68 }, R => {
    const f = R.int(0, 2);
    const D = scatterSet(R);
    if (!D)
        return null;
    const { m, b, pts, bi, wrongY, shown, fig, P } = D;
    if (f === 0)
        return { q: `산점도에 점 $${shown.map(P).join(',\\ ')}$을 찍었는데 한 점의 $y$좌표를 잘못 입력하였다. 잘못 입력한 점의 $y$좌표를 바르게 고치면 다섯 점이 한 직선 위에 놓인다. 바르게 고친 $y$좌표를 구하시오.`, a: `${pts[bi][1]}`, fig, x: xs(pts[bi][1], [wrongY, pts[bi][1] + m, pts[bi][1] - m, -pts[bi][1]]), h: ['나머지 점들이 놓인 직선의 식을 구하세요.', '잘못 입력된 점의 $x$좌표를 대입'], s: `$${D.eq}$에 $x = ${pts[bi][0]}$ → $${pts[bi][1]}$`, p: '평균값으로 고치는 실수.', v: { f, shown } };
    if (f === 1)
        return { q: `표에 입력한 자료 $${shown.map(P).join(',\\ ')}$ 중 한 점을 잘못 입력했다. 그 점을 고치면 다섯 점이 모두 놓이는 직선의 식을 구하시오.`, a: D.eq, fig, x: xs(D.eq, [`y = ${m + 1}x ${sg(b)}`, `y = ${m}x ${sg(b + 1)}`, `y = ${-m}x ${sg(b)}`, `y = ${m}x ${sg(-b)}`]), h: ['네 점이 이루는 규칙: $x$가 1 증가할 때 $y$의 증가량', '$x = 0$일 때의 $y$ (절편)'], s: `기울기 $${m}$, $y$절편 $${b}$ → $${D.eq}$`, p: '잘못 찍은 점까지 포함해 기울기를 구하는 실수.', v: { f, shown } };
    const at = m > 0 ? '양의 상관관계' : '음의 상관관계';
    return { q: `표에 입력한 자료 $${shown.map(P).join(',\\ ')}$ 중 잘못 입력한 한 점의 $y$좌표를 고쳐 다섯 점이 한 직선 위에 놓이게 하였다. 고친 뒤의 산점도가 나타내는 상관관계를 고르시오.`, at, choiceOnly: true, fig, x: [m > 0 ? '음의 상관관계' : '양의 상관관계', '상관관계가 없다', '알 수 없다', '원점을 지나는 관계만 상관관계이다'], h: ['고친 뒤 점들이 놓인 직선의 기울기 부호', '기울기 양수 → $x$가 커질 때 $y$도 커짐'], s: `기울기 $${m}$ → ${at}`, p: '잘못 입력된 점 하나 때문에 상관관계를 반대로 판단하는 실수.', v: { f: 2, shown, m } };
});
X('T32-72-01', { pid: '113', name: '상관관계와 인과관계 구별', d: 2, rate: 64 }, R => {
    const f = R.int(0, 2);
    if (f === 0) {
        const pair = R.pick([['기온', '음료 판매량'], ['공부 시간', '시험 점수'], ['키', '몸무게'], ['운동 시간', '수면 시간']]);
        return { q: `${pair[0]}과 ${pair[1]} 사이에 양의 상관관계가 있는 산점도를 얻었다. 이 산점도만으로 "${pair[1]}이 늘어나는 것은 ${pair[0]} 때문이다"라고 결론 내릴 수 있는지 고르시오.`, at: '아니요, 상관관계만으로 원인과 결과를 정할 수 없다', choiceOnly: true,
            x: ['예, 양의 상관관계이므로 원인이다', '예, 점들이 직선에 가까우면 원인이다', '아니요, 음의 상관관계여야 원인이다', '예, 자료가 많으면 항상 원인이다'], h: ['상관관계: 함께 변하는 경향', '인과관계: 한쪽이 다른 쪽을 일으킴 — 실험 등 다른 근거가 필요'], s: '산점도는 함께 변하는 경향만 보여 줍니다. 원인을 단정하려면 다른 요인을 통제한 근거가 필요합니다.', p: '상관관계를 인과관계로 해석하는 실수.', v: { f } };
    }
    if (f === 1)
        return { q: '여름철 어느 지역에서 아이스크림 판매량과 물놀이 사고 건수 사이에 양의 상관관계가 나타났다. 이 관계를 가장 잘 설명하는 것을 고르시오.', at: '기온이라는 공통 요인이 두 변량에 함께 영향을 주었을 수 있다', choiceOnly: true,
            x: ['아이스크림을 먹으면 물놀이 사고가 난다', '물놀이 사고가 나면 아이스크림이 팔린다', '두 변량은 음의 상관관계이다', '상관관계가 있으므로 판매를 금지해야 한다'], h: ['두 변량을 함께 움직이게 하는 제3의 요인을 생각해 보세요.'], s: '더운 날씨가 두 변량을 함께 늘렸을 수 있습니다(공통 원인). 상관관계는 인과관계가 아닙니다.', p: '한 변량이 다른 변량의 원인이라고 바로 결론 내리는 실수.', v: { f } };
    return { q: '다음 중 상관관계에 대한 설명으로 옳은 것을 고르시오.', at: '양의 상관관계가 있어도 한 변량이 다른 변량의 원인이라고 단정할 수 없다', choiceOnly: true,
        x: ['양의 상관관계가 있으면 한 변량이 다른 변량의 원인이다', '음의 상관관계가 있으면 두 변량은 관계가 없다', '산점도의 점이 흩어져 있을수록 상관관계가 강하다', '상관관계가 없으면 두 변량의 평균이 같다'], h: ['점들이 한 직선 가까이 모여 있을수록 상관관계가 강합니다.', '상관관계 ≠ 인과관계'], s: '상관관계는 함께 변하는 경향일 뿐, 원인과 결과를 정해 주지 않습니다.', p: '상관관계를 인과관계로 해석하는 실수.', v: { f: 2 } };
});
U('중3-2', 'Ⅶ. 통계', '3. 상자그림', '조합');
S('사분위수와 상자그림 (2022 개정)', '이 앱의 사분위수 계산법(고정): 자료를 크기순으로 늘어놓고 중앙값을 기준으로 아래쪽 절반·위쪽 절반으로 나눈 뒤, 각 절반의 중앙값을 $Q_1$, $Q_3$로 한다 (자료가 홀수 개이면 중앙값은 양쪽 절반에서 제외)\n다섯 수 요약: 최솟값, $Q_1$, 중앙값, $Q_3$, 최댓값 (양 끝 수염 = 최솟값·최댓값)\n사분위범위 $= Q_3 - Q_1$: 가운데 50%가 퍼진 정도\n상자그림으로는 평균을 알 수 없다');
export function quart(arr) { const a = [...arr].sort((x, y) => x - y), n = a.length; const med = s => (s.length % 2 ? s[(s.length - 1) / 2] : (s[s.length / 2 - 1] + s[s.length / 2]) / 2); const lo = a.slice(0, Math.floor(n / 2)), hi = a.slice(Math.ceil(n / 2)); return { min: a[0], q1: med(lo), med: med(a), q3: med(hi), max: a[n - 1], sorted: a }; }
function boxSvg(rows) {
    const lo = Math.min(...rows.map(r => r[1][0])), hi = Math.max(...rows.map(r => r[1][4]));
    const L = 40, W = 240, X = v => L + ((v - lo) / (hi - lo || 1)) * W;
    let g = '';
    rows.forEach(([nm, f5], i) => { const y = 30 + i * 50; g += txt(18, y + 4, nm, 12) + ln([X(f5[0]), y], [X(f5[1]), y]) + ln([X(f5[3]), y], [X(f5[4]), y]) + `<rect x="${X(f5[1]).toFixed(1)}" y="${y - 12}" width="${(X(f5[3]) - X(f5[1])).toFixed(1)}" height="24" fill="#e8edf5" stroke="#111" stroke-width="1.5"/>` + ln([X(f5[2]), y - 12], [X(f5[2]), y + 12], 'stroke-width="2.5"') + ln([X(f5[0]), y - 7], [X(f5[0]), y + 7]) + ln([X(f5[4]), y - 7], [X(f5[4]), y + 7]); });
    const yb = 30 + rows.length * 50 - 20;
    g += ln([L, yb], [L + W, yb]);
    const st = Math.max(1, Math.ceil((hi - lo) / 10));
    for (let v = Math.floor(lo); v <= hi; v += st)
        g += `<line x1="${X(v).toFixed(1)}" y1="${yb - 3}" x2="${X(v).toFixed(1)}" y2="${yb + 3}" stroke="#111"/>` + txt(X(v), yb + 14, v, 10);
    return svg(g, 300, yb + 24);
}
const qCode = T('사분위수와 사분위범위', { d: 3, rate: 60, core: 1, since: V, pid: '058', tag: '2022 개정' }, (R, o) => {
    const f = form(o);
    const n = f === 2 ? R.pick([9, 11]) : R.pick([8, 10]);
    const data = R.shuffle(Array.from({ length: 40 }, (_, i) => i + 1)).slice(0, n).sort((a, b) => a - b);
    const q = quart(data);
    const body = `크기순으로 정렬된 자료 $${data.join(',\\ ')}$`;
    const how = '(중앙값을 기준으로 나눈 아래쪽 절반·위쪽 절반의 중앙값을 각각 $Q_1$, $Q_3$로 한다.)';
    if (f === 0)
        return { q: `${body}에서 사분위범위 $Q_3 - Q_1$을 구하시오. ${how}`, a: dec(q.q3 - q.q1), x: xs(dec(q.q3 - q.q1), [dec(q.max - q.min), dec(q.q3 - q.med), dec(q.med - q.q1), dec(q.q3 - q.q1 + 1)]), h: [`자료 $${n}$개 → 아래쪽 절반 $${data.slice(0, n / 2).join(', ')}$`, '각 절반의 중앙값'], s: `$Q_1 = ${dec(q.q1)}$, $Q_3 = ${dec(q.q3)}$ → $${dec(q.q3 - q.q1)}$`, p: '범위(최댓값 − 최솟값)와 혼동하는 실수.', v: { f, data } };
    if (f === 1)
        return { q: `${body}에서 제1사분위수 $Q_1$을 구하시오. ${how}`, a: dec(q.q1), x: xs(dec(q.q1), [dec(q.med), dec(q.q3), String(data[Math.floor(n / 4)]), dec(q.q1 + 1)]), h: ['먼저 중앙값으로 자료를 반으로', '아래쪽 절반의 중앙값'], s: `아래쪽 절반 $${data.slice(0, n / 2).join(', ')}$ → $Q_1 = ${dec(q.q1)}$`, p: '전체 자료의 1/4 번째 값을 그대로 고르는 실수.', v: { f, data } };
    return { q: `${body}(자료 $${n}$개)에서 제3사분위수 $Q_3$을 구하시오. ${how} 자료가 홀수 개이므로 중앙값은 양쪽 절반에서 제외한다.`, a: dec(q.q3), x: xs(dec(q.q3), [dec(q.med), dec(quart([...data.slice((n - 1) / 2)]).med), dec(q.q1), dec(q.q3 + 1)]), h: [`중앙값은 $${q.med}$ (가운데)`, `위쪽 절반 $${data.slice((n + 1) / 2).join(', ')}$`], s: `$Q_3 = ${dec(q.q3)}$`, p: '중앙값까지 위쪽 절반에 넣는 실수.', v: { f: 2, data } };
});
X(qCode, { pid: '111', name: '원자료로 상자그림 다섯 수 만들기', d: 3, rate: 58, tag: '2022 개정' }, R => {
    const f = R.int(0, 2);
    const n = R.pick([8, 9, 10, 11]);
    const data = R.shuffle(Array.from({ length: 30 }, (_, i) => i + 1)).slice(0, n);
    const q = quart(data);
    const head = `자료 $${data.join(',\\ ')}$로 상자그림을 그리려고 한다. (중앙값을 기준으로 나눈 아래쪽·위쪽 절반의 중앙값을 $Q_1$, $Q_3$로 하며, 자료가 홀수 개이면 중앙값은 양쪽 절반에서 제외한다.)`;
    const five = `${q.min},\\ ${dec(q.q1)},\\ ${dec(q.med)},\\ ${dec(q.q3)},\\ ${q.max}`;
    if (f === 0)
        return { q: `${head} 최솟값, $Q_1$, 중앙값, $Q_3$, 최댓값을 차례로 쓰시오.`, a: five, x: xs(five, [`${q.min},\\ ${dec(q.q1)},\\ ${dec((q.min + q.max) / 2)},\\ ${dec(q.q3)},\\ ${q.max}`, `${data[0]},\\ ${dec(q.q1)},\\ ${dec(q.med)},\\ ${dec(q.q3)},\\ ${data[n - 1]}`, `${q.min},\\ ${dec(q.med)},\\ ${dec(q.q1)},\\ ${dec(q.q3)},\\ ${q.max}`]),
            h: ['먼저 크기순으로 정렬', `정렬: $${q.sorted.join(', ')}$`], s: `정렬 $${q.sorted.join(', ')}$ → 다섯 수 $${five}$`, p: '정렬하지 않고 처음·마지막 값을 최솟값·최댓값으로 쓰는 실수.', v: { f, data } };
    if (f === 1)
        return { q: `${head} 중앙값을 구하시오.`, a: dec(q.med), x: xs(dec(q.med), [String(data[Math.floor(n / 2)]), dec(q.q1), dec(q.q3), dec(data.reduce((a, b) => a + b, 0) / n, 2)]), h: ['정렬부터', n % 2 ? '가운데 하나' : '가운데 두 값의 평균'], s: `정렬 $${q.sorted.join(', ')}$ → 중앙값 $${dec(q.med)}$`, p: '정렬하지 않은 자료의 가운데 값을 고르는 실수.', v: { f, data } };
    return { q: `${head} 사분위범위를 구하시오.`, a: dec(q.q3 - q.q1), x: xs(dec(q.q3 - q.q1), [dec(q.max - q.min), dec(q.q3 - q.q1 + 1), dec(q.med - q.q1), dec(q.q3 - q.med)]), h: ['정렬 → 다섯 수 요약', '$Q_3 - Q_1$'], s: `$${dec(q.q3)} - ${dec(q.q1)} = ${dec(q.q3 - q.q1)}$`, p: '범위를 답하는 실수.', v: { f: 2, data } };
});
const boxCode = T('상자그림 비교와 해석', { d: 3, rate: 60, core: 1, since: V, pid: '059', tag: '2022 개정' }, (R, o) => {
    const f = form(o);
    for (let t = 0; t < 40; t++) {
        const mk = () => { const a = [R.int(0, 6)]; for (let i = 0; i < 4; i++)
            a.push(a[i] + R.int(1, 8)); return a; };
        const A = mk(), B = mk();
        const iA = A[3] - A[1], iB = B[3] - B[1], rA = A[4] - A[0], rB = B[4] - B[0];
        if (iA === iB || rA === rB)
            continue;
        const fig = boxSvg([['A', A], ['B', B]]);
        const head = `두 집단의 다섯 수 요약(최솟값, $Q_1$, 중앙값, $Q_3$, 최댓값)이 A $= (${A.join(', ')})$, B $= (${B.join(', ')})$이다.`;
        if (f === 0) {
            const at = iA < iB ? 'A' : 'B';
            return { q: `${head} 가운데 50%의 자료가 퍼진 구간이 더 짧은 집단을 고르시오.`, at, choiceOnly: true, fig, x: [at === 'A' ? 'B' : 'A', '두 집단이 같다', '알 수 없다', '최솟값이 작은 집단'],
                h: ['가운데 50% = 상자의 길이 = 사분위범위', `A: $${A[3]} - ${A[1]}$, B: $${B[3]} - ${B[1]}$`], s: `사분위범위 A $${iA}$, B $${iB}$ → ${at}`, p: '전체 범위(수염 끝)로 비교하는 실수.', v: { f, A, B } };
        }
        if (f === 1) {
            const at = rA > rB ? 'A' : 'B';
            return { q: `${head} 자료 전체의 범위가 더 넓은 집단을 고르시오.`, at, choiceOnly: true, fig, x: [at === 'A' ? 'B' : 'A', '두 집단이 같다', '알 수 없다', '사분위범위가 넓은 집단'], h: ['범위 = 최댓값 − 최솟값 (수염 양 끝)'], s: `범위 A $${rA}$, B $${rB}$ → ${at}`, p: '상자 길이로 범위를 판단하는 실수.', v: { f, A, B } };
        }
        return { q: `${head} 두 집단의 사분위범위의 차를 구하시오.`, a: `${Math.abs(iA - iB)}`, fig, x: xs(Math.abs(iA - iB), [Math.abs(rA - rB), Math.abs(A[2] - B[2]), iA + iB, Math.abs(iA - iB) + 1]), h: ['각 집단의 $Q_3 - Q_1$'], s: `$|${iA} - ${iB}| = ${Math.abs(iA - iB)}$`, p: '중앙값의 차를 구하는 실수.', v: { f: 2, A, B } };
    }
    return null;
});
X(boxCode, { pid: '112', name: '상자그림으로 알 수 없는 것', d: 3, rate: 56, tag: '2022 개정' }, R => {
    const f = R.int(0, 2);
    if (f === 0)
        return { q: '양 끝이 최솟값과 최댓값인 상자그림만 주어졌다. 다음 중 일반적으로 확정할 수 없는 값을 고르시오.', at: '산술평균', choiceOnly: true, x: ['범위', '중앙값', '사분위범위', '최댓값'], h: ['상자그림은 다섯 개의 수만 보여 줍니다.', '개별 자료의 합을 알 수 있나요?'], s: '다섯 수가 같아도 나머지 자료값이 달라 합이 달라질 수 있습니다 → 평균은 확정할 수 없습니다.', p: '중앙값과 평균을 같은 것으로 보는 실수.', v: { f } };
    if (f === 1)
        return { q: '상자그림에서 확실하게 알 수 있는 것을 고르시오.', at: '자료의 약 50%가 상자 안(Q₁ 이상 Q₃ 이하)에 있다', choiceOnly: true, x: ['자료의 평균', '자료의 최빈값', '자료의 개수', '각 자료값의 정확한 크기'], h: ['상자 = $Q_1$부터 $Q_3$까지'], s: '상자는 가운데 약 50%의 자료가 놓인 구간입니다. 평균·최빈값·자료 개수는 상자그림만으로 알 수 없습니다.', p: '상자그림에서 자료 개수를 읽으려는 실수.', v: { f } };
    for (let t = 0; t < 40; t++) {
        const base = [];
        let v = R.int(1, 4);
        for (let i = 0; i < 11; i++) {
            base.push(v);
            v += R.int(1, 3);
        }
        const q = quart(base);
        const j = R.pick([3, 4]);
        if (base[j] + 1 >= base[j + 1] || base[j] + 1 >= q.med)
            continue;
        const B = [...base];
        B[j] += 1;
        const q2 = quart(B);
        if (['min', 'q1', 'med', 'q3', 'max'].some(k => q[k] !== q2[k]))
            continue;
        return { q: `두 자료 A: $${base.join(',\\ ')}$, B: $${B.join(',\\ ')}$의 상자그림은 똑같다. 두 자료의 평균의 차를 구하시오. (사분위수는 홀수 개 자료에서 중앙값을 제외한 양쪽 절반의 중앙값)`, a: fr(1, 11).tex(), x: xs(fr(1, 11).tex(), ['0', '1', fr(1, 10).tex(), fr(2, 11).tex()]), h: ['다섯 수 요약이 같아도 합이 다를 수 있습니다.', '두 자료에서 다른 값은 하나뿐'], s: `합의 차 $1$ → 평균의 차 $\\dfrac{1}{11}$ → 상자그림만으로 평균을 확정할 수 없다는 반례`, p: '상자그림이 같으면 평균도 같다고 보는 실수.', v: { f: 2, base, B } };
    }
    return null;
});
X(boxCode, { pid: '120', name: '불가능한 다섯 수 요약 찾기', d: 3, rate: 58, tag: '2022 개정' }, R => {
    const f = R.int(0, 2);
    for (let t = 0; t < 40; t++) {
        const a = [R.int(0, 5)];
        for (let i = 0; i < 4; i++)
            a.push(a[i] + R.int(1, 6));
        const NM = ['최솟값', '$Q_1$', '중앙값', '$Q_3$', '최댓값'];
        if (f <= 1) {
            const bad = f === 0 ? [a[0], a[2], a[1], a[3], a[4]] : [a[0], a[1], a[3], a[2], a[4]];
            const at = f === 0 ? '$Q_1$이 중앙값보다 크다' : '중앙값이 $Q_3$보다 크다';
            return { q: `상자그림의 다섯 수(최솟값, $Q_1$, 중앙값, $Q_3$, 최댓값)를 차례로 $${bad.join(',\\ ')}$로 입력했다. 이 입력의 오류를 바르게 설명한 것을 고르시오.`, at, choiceOnly: true, x: ['최솟값이 최댓값보다 크다', f === 0 ? '중앙값이 $Q_3$보다 크다' : '$Q_1$이 중앙값보다 크다', '사분위범위가 음수일 수는 없다는 점 말고는 오류가 없다', '오류가 없다'],
                h: ['다섯 수는 항상 크기순: 최솟값 ≤ $Q_1$ ≤ 중앙값 ≤ $Q_3$ ≤ 최댓값', '이웃한 두 값을 차례로 비교'], s: `${f === 0 ? `$Q_1 = ${bad[1]}$ > 중앙값 $${bad[2]}$` : `중앙값 $${bad[2]}$ > $Q_3 = ${bad[3]}$`} → 순서가 맞지 않습니다.`, p: '값의 크기 순서 조건을 확인하지 않는 실수.', v: { f, bad } };
        }
        const cnt = a[4] - a[2] + 1;
        return { q: `다섯 수 요약이 최솟값 $${a[0]}$, $Q_1 = ${a[1]}$, 중앙값 $${a[2]}$, $Q_3 = x$, 최댓값 $${a[4]}$이 되도록 할 때, 가능한 자연수 $x$의 개수를 구하시오.`, a: u(cnt, '개'), x: xs(u(cnt, '개'), [u(cnt - 2, '개'), u(cnt + 1, '개'), u(a[4] - a[1] + 1, '개'), u(cnt - 1, '개')]), h: ['중앙값 ≤ $Q_3$ ≤ 최댓값'], s: `$${a[2]} \\le x \\le ${a[4]}$ → $${cnt}$개`, p: '등호를 빼는 실수.', v: { f: 2, a } };
    }
    return null;
});
