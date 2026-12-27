import { U, S, T, X, fr, gcd, svg, lab, txt, dot, texSqrtN } from './core.js';
import { u, xs, dec, lcm2, plot } from './v23-lib.js';
const V = '2.3';
const form = o => (o.k === 1 ? 1 : o.k === 2 ? 2 : 0);
const sgn = (n, first = false) => (first ? (n < 0 ? `-${Math.abs(n)}` : `${n}`) : n < 0 ? `- ${Math.abs(n)}` : `+ ${n}`);
const term = (c, v, first = false) => { if (c === 0)
    return ''; const a = Math.abs(c); const body = `${a === 1 ? '' : a}${v}`; return first ? `${c < 0 ? '-' : ''}${body}` : `${c < 0 ? '-' : '+'} ${body}`; };
const lin2 = (a, b, c = null) => [term(a, 'x', true), term(b, 'y', !a), c != null && c !== 0 ? sgn(c) : ''].filter(Boolean).join(' ') || '0';
U('중2-1', 'Ⅰ. 수와 식의 계산', '1. 유리수와 순환소수', '정수');
X('T21-11-02', { pid: '030', name: '유한소수의 소수점 아래 자릿수', d: 3, rate: 60 }, R => {
    const f = R.int(0, 2);
    for (let t = 0; t < 80; t++) {
        const p = R.int(0, 4), q = R.int(0, 3), k = R.pick([1, 3, 7, 9, 11, 13, 21, 27]), g = R.pick([1, 3, 7]);
        if (p === q && p === 0)
            continue;
        if (gcd(k, 10) !== 1)
            continue;
        const den = 2 ** p * 5 ** q, num = k * g, D = den * g;
        if (num >= 10 * D)
            continue;
        const digits = Math.max(p, q);
        const val = num / D;
        if (f === 0)
            return { q: `분수 $\\dfrac{${num}}{${D}}$을 유한소수로 나타낼 때, 소수점 아래 숫자는 최소 몇 자리인지 구하시오.`, a: u(digits, '자리'), x: xs(u(digits, '자리'), [u(p + q, '자리'), u(Math.min(p, q) || digits + 1, '자리'), u(digits + 1, '자리'), u(String(D).length, '자리')]),
                h: ['먼저 기약분수로 고치세요.', '분모를 $2^a\\times5^b$ 꼴로 → $10^n$ 꼴로 만들려면 $n = \\max(a, b)$'], s: `$\\dfrac{${num}}{${D}} = \\dfrac{${k}}{${den}} = \\dfrac{${k}}{2^{${p}}\\times5^{${q}}}$ → 분모를 $10^{${digits}}$로 → $${dec(val, 8)}$ → $${digits}$자리`, p: '분모의 소인수 지수를 더하는 실수 ($a + b$).', v: { f, num, D } };
        if (f === 1) {
            const pr = R.pick([3, 7, 11]);
            const D2 = den * pr;
            const a = pr;
            return { q: `분수 $\\dfrac{a}{${D2}}$을 소수로 나타내면 유한소수가 된다. $a$가 가장 작은 자연수일 때, 이 유한소수의 소수점 아래 자릿수를 구하시오.`, a: u(digits, '자리'), x: xs(u(digits, '자리'), [u(p + q, '자리'), u(digits + 1, '자리'), u(String(D2).length, '자리'), u(Math.max(0, digits - 1), '자리')]),
                h: [`분모의 $${pr}$을 약분할 수 있어야 합니다 → $a = ${pr}$`, `$\\dfrac{${pr}}{${D2}} = \\dfrac{1}{${den}}$`], s: `$a = ${pr}$, $\\dfrac{1}{${den}} = ${dec(1 / den, 8)}$ → $${digits}$자리`, p: '$a$의 값을 답하는 실수.', v: { f, den, pr } };
        }
        return { q: `$\\dfrac{${num}}{${D}}\\times10^{m}$이 자연수가 되게 하는 가장 작은 자연수 $m$의 값을 구하시오.`, a: `${digits}`, x: xs(digits, [p + q, digits + 1, Math.max(0, digits - 1), String(D).length]),
            h: ['기약분수로 고친 뒤 분모의 2와 5의 지수를 보세요.', '$10^m$이 분모를 모두 없애야 합니다.'], s: `$\\dfrac{${k}}{2^{${p}}\\times5^{${q}}}$ → $10^{${digits}}$을 곱하면 자연수 → $m = ${digits}$`, p: '기약분수로 고치지 않아 다른 소인수까지 없애려는 실수.', v: { f, num, D } };
    }
    return null;
});
X('T21-11-03', { pid: '084', name: '순환마디가 늦게 시작하는 소수', d: 3, rate: 56 }, R => {
    const f = R.int(0, 2);
    const A = f === 2 ? `${R.int(1, 9)}${R.int(0, 9)}` : `${R.int(1, 9)}`;
    const B = f === 2 ? `${R.int(1, 9)}${R.int(0, 9)}${R.int(0, 9)}` : `${R.int(1, 9)}${R.int(0, 9)}`;
    if (new Set(B).size === 1 || B[0] === A.at(-1) && B.length === 2 && B[1] === A.at(-1))
        return null;
    const dig = n => (n <= A.length ? +A[n - 1] : +B[(n - A.length - 1) % B.length]);
    const shown = `0.${A}${B}${B}${B.slice(0, 1)}\\cdots`;
    const dotTex = `0.${A}\\dot{${B[0]}}${B.length === 3 ? B[1] : ''}\\dot{${B.at(-1)}}`;
    const N = R.int(9, 40);
    if (f === 1) {
        const val = dig(N);
        return { q: `순환소수 $${dotTex} = ${shown}$에서 소수점 아래 $${N}$번째 자리의 숫자를 구하시오.`, a: `${val}`, x: xs(val, [+B[(N - 1) % B.length], +B[N % B.length], +A[0], 9 - val]),
            h: [`소수점 아래 처음 $${A.length}$자리는 반복되지 않습니다.`, `$${N} - ${A.length} = ${N - A.length}$번째 순환마디 숫자`], s: `$(${N - A.length} - 1) \\div ${B.length}$의 나머지 $${(N - A.length - 1) % B.length}$ → 순환마디의 $${((N - A.length - 1) % B.length) + 1}$번째 숫자 $${val}$`, p: '반복되지 않는 앞부분을 빼지 않고 나누는 실수.', v: { f, A, B, N } };
    }
    let sum = 0;
    for (let i = 1; i <= N; i++)
        sum += dig(i);
    let wrong = 0;
    for (let i = 1; i <= N; i++)
        wrong += +B[(i - 1) % B.length];
    return { q: `순환소수 $${dotTex} = ${shown}$에서 소수점 아래 첫째 자리부터 $${N}$번째 자리까지의 숫자의 합을 구하시오.`, a: `${sum}`, x: xs(sum, [wrong, sum + +B[0], sum - +A[0], sum + 1]),
        h: [`앞의 $${A.length}$자리는 따로 더하세요.`, `나머지 $${N - A.length}$자리는 마디 $${B}$의 반복 + 남는 자리`], s: `앞부분 합 $${[...A].reduce((s, c) => s + +c, 0)}$ + 마디 $${Math.floor((N - A.length) / B.length)}$번 × $${[...B].reduce((s, c) => s + +c, 0)}$ + 나머지 자리 → $${sum}$`, p: '첫 자리부터 마디가 반복된다고 보는 실수.', v: { f, A, B, N } };
});
U('중2-1', 'Ⅰ. 수와 식의 계산', '2. 식의 계산', '대수');
X('T21-12-01', { pid: '083', name: '지수법칙의 오류와 반례', d: 2, rate: 68 }, R => {
    const f = R.int(0, 2);
    const m = R.int(2, 5), n = R.int(2, 4);
    const L = R.pick(['a', 'x']);
    if (m * n === m + n)
        return null;
    if (f === 0)
        return { q: `$${L} \\ne 0$일 때, 다음 중 항상 성립한다고 할 수 없는 것을 고르시오.`, at: `$${L}^{${m}} + ${L}^{${n}} = ${L}^{${m + n}}$`, choiceOnly: true,
            x: [`$${L}^{${m}} \\times ${L}^{${n}} = ${L}^{${m + n}}$`, `$(${L}^{${m}})^{${n}} = ${L}^{${m * n}}$`, `$${L}^{${m + n}} \\div ${L}^{${n}} = ${L}^{${m}}$`, `$(2${L})^{${n}} = ${2 ** n}${L}^{${n}}$`],
            h: ['지수법칙은 곱셈·나눗셈·거듭제곱에 대한 규칙입니다.', `$${L} = 1$을 넣어 보세요.`], s: `$${L} = 1$이면 $1 + 1 = 2 \\ne 1 = 1^{${m + n}}$ → 덧셈에는 지수법칙이 없습니다.`, p: '덧셈에서도 지수를 더하는 실수.', v: { f } };
    if (f === 1)
        return { q: '다음 중 옳은 것을 고르시오.', at: `$(${L}^{${m}})^{${n}} = ${L}^{${m * n}}$`, choiceOnly: true,
            x: [`$${L}^{${m}} \\times ${L}^{${n}} = ${L}^{${m * n}}$`, `$(${L}^{${m}})^{${n}} = ${L}^{${m + n}}$`, `$${L}^{${m}} + ${L}^{${m}} = ${L}^{${2 * m}}$`, `$${L}^{${m * n}} \\div ${L}^{${n}} = ${L}^{${m}}$`].filter(z => z !== `$(${L}^{${m}})^{${n}} = ${L}^{${m * n}}$`),
            h: ['$a^m\\times a^n = a^{m+n}$, $(a^m)^n = a^{mn}$, $a^m \\div a^n = a^{m-n}$', '같은 수를 더하면 계수가 바뀝니다: $a^m + a^m = 2a^m$'], s: `$(${L}^{${m}})^{${n}} = ${L}^{${m}\\times${n}} = ${L}^{${m * n}}$`, p: '곱셈과 거듭제곱의 지수 규칙을 바꿔 쓰는 실수.', v: { f } };
    const p = R.int(2, 3), q = R.int(2, 4);
    if (p ** q === p * q)
        return null;
    return { q: `$(a^{${p}})^{${q}} = a^{m}$, $a^{${p}^{${q}}} = a^{n}$일 때, $n - m$의 값을 구하시오.`, a: `${p ** q - p * q}`, x: xs(p ** q - p * q, [0, p ** q, p * q, p + q]),
        h: ['$(a^p)^q = a^{pq}$', '$a^{p^q}$는 지수가 $p^q$'], s: `$m = ${p * q}$, $n = ${p}^{${q}} = ${p ** q}$ → $${p ** q - p * q}$`, p: '두 식을 같다고 보는 실수.', v: { f, p, q } };
});
U('중2-1', 'Ⅱ. 부등식과 연립방정식', '1. 일차부등식', '대수');
X('T21-21-01', { pid: '085', name: '문자로 곱하고 나눈 식의 대소', d: 2, rate: 66 }, R => {
    const f = R.int(0, 2);
    const k = R.int(1, 9);
    if (f === 0)
        return { q: `$a < b$이고 $c < 0$일 때, $ac - ${k}$와 $bc - ${k}$의 대소를 비교한 것으로 옳은 것을 고르시오.`, at: `$ac - ${k} > bc - ${k}$`, choiceOnly: true, x: [`$ac - ${k} < bc - ${k}$`, `$ac - ${k} = bc - ${k}$`, '알 수 없다', '$c$의 값에 따라 다르다'],
            h: ['음수를 곱하면 부등호 방향이 바뀝니다.', `$a < b$ → $ac > bc$`], s: `$c < 0$ → $ac > bc$ → 양변에서 $${k}$를 빼도 방향 유지 → $ac - ${k} > bc - ${k}$`, p: '음수를 곱할 때 부등호 방향을 바꾸지 않는 실수.', v: { f } };
    if (f === 1)
        return { q: `$a < b$이고 $c > 0$일 때, $-\\dfrac{a}{c} + ${k}$와 $-\\dfrac{b}{c} + ${k}$ 중 더 큰 것을 고르시오.`, at: `$-\\dfrac{a}{c} + ${k}$`, choiceOnly: true, x: [`$-\\dfrac{b}{c} + ${k}$`, '두 값이 같다', '알 수 없다', '$c$의 값에 따라 다르다'],
            h: ['$c > 0$으로 나누면 방향 유지', '$-1$을 곱하면 방향이 바뀝니다'], s: `$\\dfrac ac < \\dfrac bc$ → $-\\dfrac ac > -\\dfrac bc$ → 큰 쪽은 $-\\dfrac{a}{c} + ${k}$`, p: '$-$ 부호를 무시하는 실수.', v: { f } };
    const m = R.int(2, 6);
    return { q: `$a < b$일 때, $-${m}a + ${k}$와 $-${m}b + ${k}$의 차 $(-${m}a + ${k}) - (-${m}b + ${k})$의 부호를 고르시오.`, at: '양수', choiceOnly: true, x: ['음수', '0', '알 수 없다', 'a, b의 부호에 따라 다르다'],
        h: ['차를 정리하면 $' + m + '(b - a)$', '$b - a > 0$'], s: `$(-${m}a + ${k}) - (-${m}b + ${k}) = ${m}(b - a) > 0$ → 양수`, p: '$a$, $b$의 부호를 알아야 한다고 생각하는 실수.', v: { f, m } };
});
X('T21-21-03', { pid: '024', name: '정수해의 개수로 상수 정하기', d: 4, rate: 46 }, R => {
    const f = R.int(0, 2);
    const p = R.int(2, 5), n = R.int(2, 5);
    if (f === 0) {
        const as = [];
        for (let a = n * p + 1; a <= (n + 1) * p; a++)
            as.push(a);
        const s = as.reduce((x, y) => x + y, 0);
        return { q: `부등식 $${p}x < a$를 만족시키는 자연수 $x$가 정확히 $${n}$개일 때, 가능한 정수 $a$의 값의 합을 구하시오.`, a: `${s}`, x: xs(s, [s - as[as.length - 1], s + n * p, as[0], (n + 1) * p]),
            h: [`$x < \\dfrac{a}{${p}}$인 자연수가 $1, 2, \\dots, ${n}$`, `$${n} < \\dfrac{a}{${p}} \\le ${n + 1}$ — 등호 위치에 주의`], s: `$${n * p} < a \\le ${(n + 1) * p}$ → $a = ${as.join(', ')}$ → 합 $${s}$`, p: `$a = ${n * p}$을 포함하거나 $${(n + 1) * p}$을 빼는 실수 (경계값 대입 확인).`, v: { f, p, n } };
    }
    if (f === 1) {
        const top = (n + 1) * p - 1;
        return { q: `부등식 $${p}x - a \\le 0$을 만족시키는 자연수 $x$가 $${n}$개일 때, 정수 $a$의 최댓값을 구하시오.`, a: `${top}`, x: xs(top, [top + 1, n * p, (n + 1) * p, top - 1]),
            h: [`$x \\le \\dfrac{a}{${p}}$`, `$${n} \\le \\dfrac{a}{${p}} < ${n + 1}$`], s: `$${n * p} \\le a < ${(n + 1) * p}$ → 최댓값 $${top}$`, p: `$a = ${(n + 1) * p}$이면 $x = ${n + 1}$도 해가 됨을 놓치는 실수.`, v: { f, p, n } };
    }
    const M = R.int(6, 12);
    const a = M - n;
    return { q: `정수 $a$에 대하여 부등식 $x > a$를 만족시키는 정수 $x$ 중 $${M}$ 이하인 것이 정확히 $${n}$개이다. $a$의 값을 구하시오.`, a: `${a}`, x: xs(a, [a + 1, a - 1, M - n + 1, n]),
        h: [`$x = a + 1, a + 2, \\dots, ${M}$`, `개수 $= ${M} - a$`], s: `$${M} - a = ${n}$ → $a = ${a}$`, p: '$a$ 자신도 해에 포함하는 실수.', v: { f, M, n } };
});
X('T21-21-04', { pid: '025', name: '요금제 비교와 손익분기', d: 3, rate: 58 }, R => {
    const f = R.int(0, 2);
    for (let t = 0; t < 60; t++) {
        const a = R.int(1, 5) * 1000, b = a + R.int(1, 6) * 500, p = R.int(3, 8) * 10, q = p - R.int(1, 5) * 10;
        if (q <= 0)
            continue;
        const th = (b - a) / (p - q);
        if (f === 0) {
            const nmin = Math.floor(th) + 1;
            return { q: `휴대 전화 요금제 A는 기본요금 $${a}$원에 통화 1분마다 $${p}$원, 요금제 B는 기본요금 $${b}$원에 1분마다 $${q}$원이다. A의 요금이 B보다 비싸지는 통화 시간은 최소 몇 분인지 자연수로 구하시오.`, a: u(nmin, '분'), x: xs(u(nmin, '분'), [u(Math.ceil(th), '분'), u(nmin + 1, '분'), u(Math.round((b - a) / p), '분'), u(Math.max(1, nmin - 1), '분')]),
                h: ['통화 시간을 $x$분으로 놓고 두 요금을 식으로', `$${a} + ${p}x > ${b} + ${q}x$`], s: `$${p - q}x > ${b - a}$ → $x > ${dec(th, 3)}$ → 최소 $${nmin}$분`, p: Number.isInteger(th) ? `$x = ${th}$일 때는 두 요금이 같아 '비싸지지' 않습니다.` : '부등식의 해를 반올림하는 실수.', v: { f, a, b, p, q } };
        }
        if (f === 1) {
            const mx = Number.isInteger(th) ? th - 1 : Math.floor(th);
            if (mx < 1)
                continue;
            return { q: `요금제 A는 기본요금 $${a}$원에 1분마다 $${p}$원, 요금제 B는 기본요금 $${b}$원에 1분마다 $${q}$원이다. A가 B보다 저렴하려면 통화 시간은 최대 몇 분이어야 하는지 자연수로 구하시오.`, a: u(mx, '분'), x: xs(u(mx, '분'), [u(mx + 1, '분'), u(Math.ceil(th), '분'), u(Math.max(1, mx - 1), '분'), u(Math.round(b / q), '분')]),
                h: [`$${a} + ${p}x < ${b} + ${q}x$`, '등호가 없어야 "저렴"'], s: `$x < ${dec(th, 3)}$ → 최대 $${mx}$분`, p: '같은 요금이 되는 경우까지 포함하는 실수.', v: { f, a, b, p, q } };
        }
        const c = R.int(5, 15) * 100, e = c + R.int(1, 6) * 100, d = R.int(2, 6) * 1000;
        const th2 = d / (e - c);
        const n = Math.floor(th2) + 1;
        return { q: `인터넷 쇼핑몰은 물건 한 개에 $${c}$원이고 배송비 $${d}$원이 한 번 붙는다. 동네 가게는 한 개에 $${e}$원이고 배송비가 없다. 몇 개 이상 살 때 인터넷 쇼핑몰이 더 저렴한지 구하시오.`, a: u(n, '개'), x: xs(u(n, '개'), [u(Math.ceil(th2), '개') === u(n, '개') ? u(n + 2, '개') : u(Math.ceil(th2), '개'), u(n + 1, '개'), u(Math.max(1, n - 1), '개'), u(Math.round(d / c), '개')]),
            h: ['$x$개를 산다고 하면 각 비용은?', `$${c}x + ${d} < ${e}x$`], s: `$${e - c}x > ${d}$ → $x > ${dec(th2, 3)}$ → $${n}$개 이상`, p: '배송비를 한 개마다 붙이는 실수.', v: { f: 2, c, e, d } };
    }
    return null;
});
U('중2-1', 'Ⅱ. 부등식과 연립방정식', '2. 연립일차방정식', '대수');
S('연립방정식의 활용 (v2.3)', '농도: 소금의 양 = 소금물의 양 × 농도/100, 섞기 전후 소금의 양과 소금물의 양이 각각 보존\n증가·감소: 올해 = 작년 × (1 ± 비율), 변화량끼리의 식 $0.1x - 0.05y = 6$ 처럼 세우면 간단\n미지수가 2개인 일차방정식의 해: 조건(자연수·음이 아닌 정수)에 맞는 순서쌍만 센다');
T('연립방정식 활용: 농도', { d: 3, rate: 56, core: 1, since: V, pid: '022' }, (R, o) => {
    const f = form(o);
    for (let t = 0; t < 120; t++) {
        const p1 = R.int(2, 10), p2 = p1 + R.int(2, 12), W = R.int(2, 12) * 50, y = R.int(1, W / 50 - 1) * 50, x = W - y;
        const salt = p1 * x + p2 * y;
        if (salt % W)
            continue;
        const p = salt / W;
        if (!Number.isInteger(p) || p <= p1 || p >= p2)
            continue;
        if (f === 0)
            return { q: `$${p1}\\%$의 소금물과 $${p2}\\%$의 소금물을 섞어서 $${p}\\%$의 소금물 $${W}\\,\\text{g}$을 만들었다. 섞은 $${p2}\\%$의 소금물은 몇 g인지 구하시오.`, a: u(y, 'g'), x: xs(u(y, 'g'), [u(x, 'g'), u(W / 2, 'g'), u(y + 50, 'g'), u(Math.round((W * p) / p2), 'g')]),
                h: [`$${p1}\\%$를 $x\\,\\text{g}$, $${p2}\\%$를 $y\\,\\text{g}$`, '소금물의 양: $x + y = ' + W + '$', `소금의 양: $\\dfrac{${p1}}{100}x + \\dfrac{${p2}}{100}y = \\dfrac{${p}}{100}\\times${W}$`], s: `$x + y = ${W}$, $${p1}x + ${p2}y = ${p * W}$ → $y = ${y}$`, p: '농도를 그대로 더해 평균 내는 실수.', v: { f, p1, p2, p, W } };
        if (f === 1)
            return { q: `$${p1}\\%$의 소금물 $${x}\\,\\text{g}$에 $${p2}\\%$의 소금물을 섞었더니 $${p}\\%$의 소금물이 되었다. 섞은 $${p2}\\%$ 소금물의 양을 구하시오.`, a: u(y, 'g'), x: xs(u(y, 'g'), [u(W, 'g'), u(x, 'g'), u(y + 50, 'g'), u(Math.abs(x - y) || y + 100, 'g')]),
                h: ['섞은 양을 $y\\,\\text{g}$으로', `$\\dfrac{${p1}}{100}\\times${x} + \\dfrac{${p2}}{100}y = \\dfrac{${p}}{100}(${x} + y)$`], s: `$${p1 * x} + ${p2}y = ${p}(${x} + y)$ → $${p2 - p}y = ${(p - p1) * x}$ → $y = ${y}$`, p: '전체 양을 $' + x + '$으로 고정하는 실수.', v: { f, p1, p2, p, x } };
        const A = p1, B = p2;
        if ((A + 2 * B) % 3 || (2 * A + B) % 3)
            continue;
        const P = (A + 2 * B) / 3, Q = (2 * A + B) / 3;
        return { q: `두 소금물 A, B를 $1 : 2$의 비율로 섞으면 $${P}\\%$, $2 : 1$의 비율로 섞으면 $${Q}\\%$의 소금물이 된다. 소금물 A의 농도를 구하시오.`, a: `${A}\\%`, x: xs(`${A}\\%`, [`${B}\\%`, `${(P + Q) / 2}\\%`, `${Math.abs(P - Q)}\\%`, `${A + 1}\\%`]),
            h: ['A의 농도 $a\\%$, B의 농도 $b\\%$', `$1:2$로 $300\\,\\text{g}$ 섞는다고 하면 $\\dfrac{a\\cdot100 + b\\cdot200}{300} = ${P}$`], s: `$a + 2b = ${3 * P}$, $2a + b = ${3 * Q}$ → $a = ${A}$, $b = ${B}$`, p: 'A, B의 비율을 반대로 대입하는 실수.', v: { f, P, Q } };
    }
    return null;
});
T('연립방정식 활용: 증가와 감소', { d: 3, rate: 54, core: 1, since: V, pid: '023' }, (R, o) => {
    const f = form(o);
    for (let t = 0; t < 120; t++) {
        const N = R.int(20, 60) * 10, x = R.int(5, N / 10 - 5) * 10, y = N - x, a = R.pick([5, 10, 15, 20]), b = R.pick([5, 10, 15, 20]);
        const d = (a * x - b * y) / 100;
        if (!Number.isInteger(d) || d === 0)
            continue;
        const up = d > 0;
        const head = `어느 학교의 작년 학생 수는 $${N}$명이었다. 올해는 작년보다 남학생이 $${a}\\%$ 증가하고 여학생이 $${b}\\%$ 감소하여 전체 학생 수가 $${Math.abs(d)}$명 ${up ? '증가' : '감소'}하였다.`;
        if (f === 0)
            return { q: `${head} 작년 남학생 수를 구하시오.`, a: u(x, '명'), x: xs(u(x, '명'), [u(y, '명'), u((x * (100 + a)) / 100, '명'), u(N / 2, '명'), u(x + 10, '명')]),
                h: ['작년 남학생 $x$명, 여학생 $y$명', `$x + y = ${N}$`, `변화량: $\\dfrac{${a}}{100}x - \\dfrac{${b}}{100}y = ${d}$`], s: `$x + y = ${N}$, $${a}x - ${b}y = ${d * 100}$ → $x = ${x}$, $y = ${y}$`, p: '올해 인원수로 식을 세워 작년 인원을 구하지 않는 실수.', v: { f, N, a, b, d } };
        if (f === 1) {
            const thisM = (x * (100 + a)) / 100;
            if (!Number.isInteger(thisM))
                continue;
            return { q: `${head} 올해 남학생 수를 구하시오.`, a: u(thisM, '명'), x: xs(u(thisM, '명'), [u(x, '명'), u((y * (100 - b)) / 100, '명'), u(thisM + 10, '명'), u(N + d - thisM, '명') === u(thisM, '명') ? u(thisM - 10, '명') : u(N + d - thisM, '명')]),
                h: ['먼저 작년 남학생 수를 구하세요.', `올해 남학생 $= x\\times\\dfrac{${100 + a}}{100}$`], s: `작년 남학생 $${x}$명 → 올해 $${x}\\times${dec((100 + a) / 100)} = ${thisM}$명`, p: '작년 남학생 수를 답하는 실수.', v: { f, N, a, b, d } };
        }
        const S0 = R.int(10, 50) * 1000, A = R.int(2, S0 / 1000 - 2) * 1000, B = S0 - A;
        const dd = (a * A - b * B) / 100;
        if (!Number.isInteger(dd) || dd === 0)
            continue;
        return { q: `두 물건 A, B의 가격의 합은 $${S0}$원이었다. A의 가격을 $${a}\\%$ 올리고 B의 가격을 $${b}\\%$ 내렸더니 두 가격의 합이 $${S0 + dd}$원이 되었다. 처음 A의 가격을 구하시오.`, a: u(A, '원'), x: xs(u(A, '원'), [u(B, '원'), u((A * (100 + a)) / 100, '원'), u(S0 / 2, '원'), u(A + 1000, '원')]),
            h: ['처음 가격 A $x$원, B $y$원', `$x + y = ${S0}$`, `$\\dfrac{${a}}{100}x - \\dfrac{${b}}{100}y = ${dd}$`], s: `$${a}x - ${b}y = ${dd * 100}$ → $x = ${A}$`, p: '바뀐 가격을 답하는 실수.', v: { f: 2, S0, a, b, dd } };
    }
    return null;
});
T('미지수가 2개인 일차방정식의 해', { d: 2, rate: 68, since: V, pid: '087' }, (R, o) => {
    const f = form(o);
    for (let t = 0; t < 60; t++) {
        const a = R.int(1, 5), b = R.int(1, 5), c = R.int(8, 30);
        if (a === b && a > 1)
            continue;
        const sols = z => { const r = []; for (let x = z; a * x <= c; x++) {
            const rem = c - a * x;
            if (rem % b === 0 && rem / b >= z)
                r.push([x, rem / b]);
        } return r; };
        if (f === 0) {
            const s = sols(0);
            if (s.length < 2)
                continue;
            return { q: `일차방정식 $${a === 1 ? '' : a}x + ${b === 1 ? '' : b}y = ${c}$을 만족시키는 음이 아닌 정수 $x$, $y$의 순서쌍 $(x, y)$의 개수를 구하시오.`, a: u(s.length, '개'), x: xs(u(s.length, '개'), [u(sols(1).length, '개'), u(s.length + 1, '개'), u(Math.max(0, s.length - 1), '개'), u(Math.floor(c / a) + 1, '개')]),
                h: ['$y$(또는 $x$)에 $0, 1, 2, \\dots$를 차례로 넣어 보세요.', '나머지 문자도 음이 아닌 정수인지 확인'], s: `$${s.map(([x, y]) => `(${x}, ${y})`).join(', ')}$ → $${s.length}$개`, p: '$0$을 빼고 세는 실수.', v: { f, a, b, c, z: 0 } };
        }
        if (f === 1) {
            const s = sols(1);
            if (s.length < 1)
                continue;
            return { q: `일차방정식 $${a === 1 ? '' : a}x + ${b === 1 ? '' : b}y = ${c}$을 만족시키는 자연수 $x$, $y$의 순서쌍 $(x, y)$의 개수를 구하시오.`, a: u(s.length, '개'), x: xs(u(s.length, '개'), [u(sols(0).length, '개'), u(s.length + 1, '개'), u(Math.max(0, s.length - 1), '개') === u(s.length, '개') ? u(s.length + 2, '개') : u(Math.max(0, s.length - 1), '개')]),
                h: ['자연수는 $1$부터', '$x = 1, 2, \\dots$를 넣어 $y$가 자연수인지 확인'], s: `$${s.map(([x, y]) => `(${x}, ${y})`).join(', ') || '없음'}$ → $${s.length}$개`, p: '$0$을 자연수로 세는 실수.', v: { f, a, b, c, z: 1 } };
        }
        if (c % (a + b))
            continue;
        const k = c / (a + b);
        return { q: `일차방정식 $${a === 1 ? '' : a}x + ${b === 1 ? '' : b}y = ${c}$의 해 중에서 $x$와 $y$의 값이 같은 해를 $(p, p)$라 할 때, $p$의 값을 구하시오.`, a: `${k}`, x: xs(k, [c / a, c / b, k + 1, c]), h: ['$x = y = p$를 대입', `$${a + b}p = ${c}$`], s: `$${a}p + ${b}p = ${c}$ → $p = ${k}$`, p: '한 계수로만 나누는 실수.', v: { f, a, b, c } };
    }
    return null;
});
X('T21-22-01', { pid: '021', name: 'A = B = C 꼴의 연립방정식', d: 3, rate: 60 }, R => {
    const f = R.int(0, 2);
    for (let t = 0; t < 80; t++) {
        const x = R.nz(-6, 8), y = R.nz(-6, 8);
        const a1 = R.nz(-3, 3), b1 = R.nz(-3, 3), a2 = R.nz(-4, 4), c2 = R.int(-9, 9);
        const K = a1 * x + b1 * y;
        if (a2 * x + c2 !== K)
            continue;
        if (f === 0)
            return { q: `$${lin2(a1, b1)} = ${lin2(a2, 0, c2)} = ${K}$일 때, $xy$의 값을 구하시오.`, a: `${x * y}`, x: xs(x * y, [x + y, x * y + 1, -x * y, x - y]),
                h: ['A = B = C는 A = C, B = C 두 식으로 나눠 풀면 간단', `$${lin2(a2, 0, c2)} = ${K}$에서 $x$ 먼저`], s: `$${lin2(a2, 0, c2)} = ${K}$ → $x = ${x}$, $${lin2(a1, b1)} = ${K}$ → $y = ${y}$ → $xy = ${x * y}$`, p: '세 식을 한꺼번에 더하는 등 식을 잘못 나누는 실수.', v: { f, a1, b1, a2, c2, K } };
        const a3 = R.nz(-3, 3), b3 = R.nz(-3, 3), c3 = R.int(-9, 9);
        const L3 = a3 * x + b3 * y + c3, L1 = a1 * x + b1 * y;
        if (L1 !== L3)
            continue;
        const a4 = R.nz(-3, 3), c4 = L1 - a4 * x;
        const A1 = a1 - a3, B1 = b1 - b3, A2 = a1 - a4, B2 = b1;
        if (A1 * B2 - A2 * B1 === 0)
            continue;
        if (f === 1)
            return { q: `$${lin2(a1, b1)} = ${lin2(a3, b3, c3)} = ${lin2(a4, 0, c4)}$일 때, $x + y$의 값을 구하시오.`, a: `${x + y}`, x: xs(x + y, [x * y, x - y, x + y + 1, -(x + y)]),
                h: ['세 식 중 두 쌍을 골라 연립방정식을 세우세요.', '미지수가 하나뿐인 식을 포함시키면 계산이 쉬워집니다.'], s: `연립하면 $x = ${x}$, $y = ${y}$ → $x + y = ${x + y}$`, p: '두 식만 쓰고 세 번째 식을 확인하지 않는 실수.', v: { f, a1, b1, a3, b3, c3, a4, c4 } };
        const m = R.int(1, 4), n = R.int(1, 5);
        if (m === n)
            continue;
        const X0 = m * R.int(1, 4) * (R.next() < 0.5 ? 1 : -1), Y0 = (X0 / m) * n;
        const s = X0 + Y0;
        return { q: `$x : y = ${m} : ${n}$이고 $${lin2(a1, b1)} = ${a1 * X0 + b1 * Y0}$일 때, $xy$의 값을 구하시오.`, a: `${X0 * Y0}`, x: xs(X0 * Y0, [s, X0 * Y0 + 1, -X0 * Y0, m * n]),
            h: ['비례식 → $' + n + 'x = ' + m + 'y$', '두 식을 연립'], s: `$x = ${m}k$, $y = ${n}k$로 놓으면 $${a1 * m + b1 * n}k = ${a1 * X0 + b1 * Y0}$ → $k = ${X0 / m}$ → $x = ${X0}$, $y = ${Y0}$`, p: '비례식을 $' + m + 'x = ' + n + 'y$로 잘못 바꾸는 실수.', v: { f, m, n, a1, b1, K: a1 * X0 + b1 * Y0 } };
    }
    return null;
});
X('T21-22-01', { pid: '089', name: '두 식을 더하고 빼서 바로 구하기', d: 3, rate: 62 }, R => {
    const f = R.int(0, 2);
    for (let t = 0; t < 60; t++) {
        const x = R.nz(-6, 9), y = R.nz(-6, 9), a = R.int(2, 9), b = R.int(1, 8);
        if (a === b)
            continue;
        const P = a * x + b * y, Q = b * x + a * y;
        const sys = `$\\begin{cases} ${lin2(a, b)} = ${P} \\\\ ${lin2(b, a)} = ${Q} \\end{cases}$`;
        if (f === 0)
            return { q: `연립방정식 ${sys}에서 $x$, $y$의 값을 각각 구하지 않고 $x + y$의 값을 구하시오.`, a: `${x + y}`, x: xs(x + y, [x - y, (P + Q) / 2, P - Q, x * y]), h: ['두 식을 더해 보세요.', `$${a + b}(x + y) = ${P + Q}$`], s: `두 식을 더하면 $${a + b}x + ${a + b}y = ${P + Q}$ → $x + y = ${x + y}$`, p: '더한 뒤 계수로 나누지 않는 실수.', v: { f, a, b, P, Q } };
        if (f === 1)
            return { q: `연립방정식 ${sys}에서 $x - y$의 값을 구하시오.`, a: `${x - y}`, x: xs(x - y, [x + y, P - Q, (P - Q) / 2 === x - y ? x - y + 1 : (P - Q) / 2, y - x]), h: ['두 식을 빼 보세요.', `$${a - b}(x - y) = ${P - Q}$`], s: `(첫 식) − (둘째 식): $${a - b}(x - y) = ${P - Q}$ → $x - y = ${x - y}$`, p: '빼는 순서를 바꿔 부호가 반대가 되는 실수.', v: { f, a, b, P, Q } };
        return { q: `연립방정식 ${sys}에서 $x^2 - y^2$의 값을 구하시오.`, a: `${x * x - y * y}`, x: xs(x * x - y * y, [(x + y) ** 2, (x - y) ** 2, x * x + y * y, y * y - x * x]), h: ['$x^2 - y^2 = (x + y)(x - y)$', '두 식의 합과 차를 이용'], s: `$x + y = ${x + y}$, $x - y = ${x - y}$ → $${x * x - y * y}$`, p: '$(x - y)^2$과 혼동하는 실수.', v: { f, a, b, P, Q } };
    }
    return null;
});
X('T21-22-02', { pid: '029', name: '계수를 잘못 보고 구한 해', d: 4, rate: 46 }, R => {
    const f = R.int(0, 2);
    for (let t = 0; t < 120; t++) {
        const a = R.nz(-6, 8), b = R.nz(-6, 8), c = R.int(-20, 30);
        const x1 = R.nz(-5, 6), y1 = R.nz(-5, 6), x2 = R.nz(-5, 6), y2 = R.nz(-5, 6);
        if (x1 === x2 && y1 === y2)
            continue;
        if (f <= 1) {
            const ap = (c - b * y1) / x1, bp = (c - a * x2) / y2;
            if (!Number.isInteger(ap) || !Number.isInteger(bp) || ap === a || bp === b)
                continue;
            const ask = f === 0 ? a + b : a * b;
            return { q: `일차방정식 $ax + by = ${c}$에서 $a$만 $${ap}$로 잘못 보고 풀어 해 $(${x1}, ${y1})$을, $b$만 $${bp}$로 잘못 보고 풀어 해 $(${x2}, ${y2})$를 얻었다. 상수 $a$, $b$에 대하여 ${f === 0 ? '$a + b$' : '$ab$'}의 값을 구하시오.`, a: `${ask}`, x: xs(ask, [ap + bp, ap * bp, a - b, f === 0 ? a * b : a + b]),
                h: ['$a$를 잘못 본 해는 올바른 $b$를 만족합니다.', `$${ap}\\times(${x1}) + b\\times(${y1}) = ${c}$에서 $b$`, `$a\\times(${x2}) + ${bp}\\times(${y2}) = ${c}$에서 $a$`], s: `$b = ${b}$, $a = ${a}$ → ${f === 0 ? `$a + b = ${a + b}$` : `$ab = ${a * b}$`}`, p: '잘못 본 값을 그대로 답에 쓰는 실수.', v: { f, c, ap, bp, x1, y1, x2, y2 } };
        }
        const c1 = a * x2 - y2, c2 = x1 + b * y1;
        if (Math.abs(c1) > 40 || Math.abs(c2) > 40)
            continue;
        return { q: `연립방정식 $\\begin{cases} ax - y = ${c1} \\\\ x + by = ${c2} \\end{cases}$에서 $a$를 잘못 보고 풀었더니 해가 $(${x1}, ${y1})$이었고, $b$를 잘못 보고 풀었더니 해가 $(${x2}, ${y2})$이었다. 상수 $a$, $b$에 대하여 $a + b$의 값을 구하시오.`, a: `${a + b}`, x: xs(a + b, [a - b, a * b, -(a + b), a + b + 1]),
            h: ['$a$를 잘못 본 해는 $a$가 없는 둘째 식을 만족', '$b$를 잘못 본 해는 첫째 식을 만족'], s: `$${x1} + b\\times(${y1}) = ${c2}$ → $b = ${b}$\n$a\\times(${x2}) - (${y2}) = ${c1}$ → $a = ${a}$ → $a + b = ${a + b}$`, p: '잘못 본 해를 두 식 모두에 대입하는 실수.', v: { f: 2, c1, c2, x1, y1, x2, y2 } };
    }
    return null;
});
X('T21-22-02', { pid: '088', name: '해가 자연수일 조건으로 상수 찾기', d: 4, rate: 44 }, R => {
    const f = R.int(0, 2);
    const S0 = R.int(6, 16);
    if (f <= 1) {
        const ks = [];
        for (let y = 1; y < S0; y++) {
            const x = S0 - y;
            if (x > y)
                ks.push(x - y);
        }
        const sum = ks.reduce((a, b) => a + b, 0);
        if (f === 0)
            return { q: `연립방정식 $\\begin{cases} x + y = ${S0} \\\\ x - y = k \\end{cases}$의 해 $x$, $y$가 모두 자연수이고 $x > y$일 때, 가능한 상수 $k$의 값의 합을 구하시오.`, a: `${sum}`, x: xs(sum, [sum + S0, ks.length, sum - ks[0], (S0 - 1) * S0 / 2]),
                h: ['$x = \\dfrac{' + S0 + ' + k}{2}$, $y = \\dfrac{' + S0 + ' - k}{2}$', '$x$, $y$가 자연수 → $k$의 홀짝과 범위', '$x > y$ → $k > 0$'], s: `$k = ${ks.join(', ')}$ → 합 $${sum}$`, p: '$k$가 $' + S0 + '$과 홀짝이 같아야 함을 놓치는 실수.', v: { f, S0 } };
        return { q: `연립방정식 $\\begin{cases} x + y = ${S0} \\\\ x - y = k \\end{cases}$의 해 $x$, $y$가 모두 자연수이고 $x > y$일 때, 가능한 상수 $k$의 개수를 구하시오.`, a: u(ks.length, '개'), x: xs(u(ks.length, '개'), [u(ks.length + 1, '개'), u(S0 - 1, '개'), u(Math.max(1, ks.length - 1), '개'), u(S0, '개')]),
            h: ['$y$에 $1, 2, 3, \\dots$를 넣어 보세요.', '$x > y$인 경우만'], s: `$k = ${ks.join(', ')}$ → $${ks.length}$개`, p: '$x = y$인 경우($k = 0$)를 포함하는 실수.', v: { f, S0 } };
    }
    return { q: `연립방정식 $\\begin{cases} x + y = ${S0} \\\\ x - 2y = k \\end{cases}$의 해 $x$, $y$가 모두 자연수일 때, 상수 $k$의 최댓값을 구하시오.`, a: `${S0 - 3}`, x: xs(S0 - 3, [S0 - 2, S0, S0 - 6, S0 - 1]),
        h: ['$x = ' + S0 + ' - y$를 대입하면 $k = ' + S0 + ' - 3y$', '$y$가 가장 작은 자연수일 때 $k$가 최대'], s: `$y = 1$, $x = ${S0 - 1}$ → $k = ${S0 - 3}$`, p: '$y = 0$을 넣는 실수.', v: { f: 2, S0 } };
});
X('T21-22-05', { pid: '090', name: '배와 강물의 속력', d: 3, rate: 56 }, R => {
    const f = R.int(0, 2);
    for (let t = 0; t < 80; t++) {
        const v = R.int(6, 20), w = R.int(1, 5);
        if (w >= v)
            continue;
        const t1 = R.int(1, 4), D = (v + w) * t1;
        const t2 = fr(D, v - w);
        if (t2.d > 2 || (v - w) * 3 < v + w)
            continue;
        const head = `배가 강을 따라 $${D}\\,\\text{km}$ 내려가는 데 $${t1}$시간, 같은 거리를 거슬러 올라가는 데 $${dec(t2.n / t2.d)}$시간이 걸렸다. (배 자체의 속력과 강물의 속력은 각각 일정하다.)`;
        if (f === 0)
            return { q: `${head} 강물의 속력은 시속 몇 km인지 구하시오.`, a: u(w, 'km/h'), x: xs(u(w, 'km/h'), [u(v, 'km/h'), u(2 * w, 'km/h'), u(v + w, 'km/h'), u(w + 1, 'km/h')]),
                h: ['배 자체 속력 $x$, 강물 속력 $y$', `내려갈 때 $x + y = ${v + w}$, 올라갈 때 $x - y = ${v - w}$`], s: `$x + y = ${v + w}$, $x - y = ${v - w}$ → $y = ${w}$`, p: '두 속력의 차 $' + 2 * w + '$를 강물 속력으로 쓰는 실수 (절반이어야 함).', v: { f, D, t1, t2: t2.n / t2.d } };
        if (f === 1)
            return { q: `${head} 잔잔한 물에서 배 자체의 속력은 시속 몇 km인지 구하시오.`, a: u(v, 'km/h'), x: xs(u(v, 'km/h'), [u(w, 'km/h'), u(v + w, 'km/h'), u(v - w, 'km/h'), u(v + 1, 'km/h')]),
                h: ['내려갈 때의 속력 = 배 + 강물', '두 속력의 평균이 배 자체의 속력'], s: `$\\dfrac{${v + w} + ${v - w}}{2} = ${v}$`, p: '내려갈 때의 속력을 답하는 실수.', v: { f, D, t1, t2: t2.n / t2.d } };
        return { q: `잔잔한 물에서 배 자체의 속력은 시속 $${v}\\,\\text{km}$, 강물의 속력은 시속 $${w}\\,\\text{km}$였다. 강물의 속력이 $2$배가 된 뒤에도 같은 거리를 거슬러 올라가는 시간을 그대로 유지하려면 배 자체의 속력을 시속 몇 km로 해야 하는지 구하시오.`, a: u(v + w, 'km/h'), x: xs(u(v + w, 'km/h'), [u(v + 2 * w, 'km/h'), u(2 * v, 'km/h'), u(v, 'km/h'), u(v - w, 'km/h')]),
            h: ['거슬러 올라갈 때의 실제 속력 = 배 − 강물', `지금 실제 속력 $= ${v} - ${w} = ${v - w}$`, `새 속력 $x$: $x - ${2 * w} = ${v - w}$`], s: `$x = ${v - w} + ${2 * w} = ${v + w}$`, p: '강물이 늘어난 만큼(' + 2 * w + ')을 그대로 더하는 실수.', v: { f: 2, v, w } };
    }
    return null;
});
U('중2-1', 'Ⅲ. 일차함수', '1. 일차함수와 그래프', '대수');
S('함수와 일차함수의 그래프 (v2.3)', '함수: $x$의 값 하나에 $y$의 값이 오직 하나 대응\n$y = ax + b$: $a > 0$이면 오른쪽 위로, $a < 0$이면 오른쪽 아래로 / $b$는 $y$절편\n두 직선 $y = ax + b$, $y = cx + d$: $a = c$, $b \\ne d$ → 평행, $a = c$, $b = d$ → 일치');
T('함수의 뜻', { d: 2, rate: 70, since: V, pid: '026' }, (R, o) => {
    const f = form(o);
    if (f === 0) {
        const k = R.int(2, 6);
        const NF = R.pick([['자연수 $x$의 약수 $y$', '$x = 6$이면 $y$는 $1, 2, 3, 6$'], ['자연수 $x$보다 작은 소수 $y$', '$x = 6$이면 $y$는 $2, 3, 5$'], ['절댓값이 $x$인 정수 $y$', '$x = 3$이면 $y$는 $3, -3$'], ['자연수 $x$의 배수 $y$', '$x = 2$이면 $y$는 $2, 4, 6, \\dots$']]);
        return { q: `다음 중 $y$가 $x$의 함수가 아닌 것을 고르시오. (단, $x$는 $${k}$ 이상의 자연수)`, at: NF[0], choiceOnly: true,
            x: [`자연수 $x$의 ${k}배인 수 $y$`, `자연수 $x$보다 ${k} 큰 수 $y$`, `자연수 $x$를 ${k}로 나눈 나머지 $y$`, `한 변의 길이가 $x$인 정사각형의 둘레 $y$`],
            h: ['$x$ 하나를 정했을 때 $y$가 하나로 정해지는지 확인', '$x$에 구체적인 값을 넣어 보세요.'], s: `${NF[1]} → $y$가 여러 개 → 함수가 아닙니다.`, p: '"대응한다"만 보고 모두 함수라고 판단하는 실수.', v: { f, nf: NF[0] } };
    }
    if (f === 1) {
        const k = R.int(3, 7), m = R.int(10, 60), n = R.int(10, 60);
        return { q: `함수 $f(x) = (x$를 $${k}$로 나눈 나머지$)$에 대하여 $f(${m}) + f(${n})$의 값을 구하시오.`, a: `${(m % k) + (n % k)}`, x: xs((m % k) + (n % k), [((m + n) % k), Math.floor(m / k) + Math.floor(n / k), (m % k) * (n % k), (m % k) + (n % k) + 1]),
            h: ['$f(' + m + ')$는 $' + m + '$을 $' + k + '$로 나눈 나머지', '몫이 아니라 나머지'], s: `$f(${m}) = ${m % k}$, $f(${n}) = ${n % k}$ → 합 $${(m % k) + (n % k)}$`, p: '몫을 구하는 실수.', v: { f, k, m, n } };
    }
    const xsv = R.shuffle([1, 2, 3, 4, 5]).slice(0, 4);
    const dupX = R.pick(xsv);
    const pairs = xsv.map(x => [x, R.int(1, 6)]);
    let y2 = R.int(1, 6);
    const y1 = pairs.find(p => p[0] === dupX)[1];
    if (y2 === y1)
        y2 = (y1 % 6) + 1;
    pairs.push([dupX, y2]);
    const triple = R.next() < 0.35;
    if (triple) {
        let y3 = R.int(1, 6);
        if (y3 === y1 || y3 === y2)
            y3 = ((Math.max(y1, y2)) % 6) + 1;
        if (y3 === y1 || y3 === y2)
            return null;
        pairs.push([dupX, y3]);
    }
    const ans = triple ? 0 : 2;
    const sh = R.shuffle(pairs);
    return { q: `$x$에서 $y$로의 대응 $${sh.map(([a, b]) => `(${a}, ${b})`).join(',\\ ')}$에서 순서쌍을 하나만 지워 $y$가 $x$의 함수가 되게 하는 방법은 몇 가지인지 구하시오.`, a: u(ans, '가지'), x: xs(u(ans, '가지'), [u(1, '가지'), u(2, '가지'), u(3, '가지'), u(pairs.length, '가지')]),
        h: ['같은 $x$에 대응하는 $y$가 둘 이상인 곳을 찾으세요.', '하나만 지워서 그런 곳이 모두 사라지는지 확인'], s: triple ? `$x = ${dupX}$에 $y$가 3개 → 하나만 지워서는 함수가 될 수 없음 → $0$가지` : `$x = ${dupX}$에 대응하는 $(${dupX}, ${y1})$, $(${dupX}, ${y2})$ 중 하나를 지우면 됨 → $2$가지`, p: '$y$가 같은 순서쌍($x$는 다름)을 문제로 보는 실수 — 여러 $x$가 같은 $y$에 대응하는 것은 괜찮습니다.', v: { f, pairs: sh } };
});
const QUAD = ['제1사분면', '제2사분면', '제3사분면', '제4사분면'];
const notPassed = (a, b) => (a > 0 && b > 0 ? 3 : a > 0 && b < 0 ? 1 : a < 0 && b > 0 ? 2 : 0);
T('일차함수의 그래프와 계수의 부호', { d: 3, rate: 58, core: 1, since: V, pid: '027' }, (R, o) => {
    const f = form(o);
    const a = R.sign(), b = R.sign();
    const dA = a > 0 ? '오른쪽 위로 향하고' : '오른쪽 아래로 향하고', dB = b > 0 ? '$y$축의 양의 부분' : '$y$축의 음의 부분';
    if (f === 0) {
        const ni = notPassed(a, b);
        return { q: `일차함수 $y = ax + b$의 그래프가 ${dA} ${dB}과 만난다. 이 그래프가 지나지 않는 사분면을 고르시오.`, at: QUAD[ni], choiceOnly: true, x: QUAD.filter((_, i) => i !== ni).concat(['모든 사분면을 지난다']),
            h: [`기울기 $a ${a > 0 ? '> 0' : '< 0'}$, $y$절편 $b ${b > 0 ? '> 0' : '< 0'}$`, '대략적인 그래프를 그려 보세요.'], s: `$a ${a > 0 ? '>' : '<'} 0$, $b ${b > 0 ? '>' : '<'} 0$ → ${QUAD[ni]}를 지나지 않음`, p: '$y$절편의 부호를 $x$절편과 혼동하는 실수.', v: { f, a, b } };
    }
    if (f === 1) {
        const ni = notPassed(b, a);
        return { q: `일차함수 $y = ax + b$의 그래프가 제${notPassed(a, b) + 1}사분면을 지나지 않는다. (단, $a \\ne 0$, $b \\ne 0$) 이때 일차함수 $y = bx + a$의 그래프가 지나지 않는 사분면을 고르시오.`, at: QUAD[ni], choiceOnly: true, x: QUAD.filter((_, i) => i !== ni).concat(['모든 사분면을 지난다']),
            h: ['먼저 $a$, $b$의 부호를 구하세요.', '$y = bx + a$는 기울기가 $b$, $y$절편이 $a$'], s: `$a ${a > 0 ? '>' : '<'} 0$, $b ${b > 0 ? '>' : '<'} 0$ → $y = bx + a$: 기울기 ${b > 0 ? '양' : '음'}, $y$절편 ${a > 0 ? '양' : '음'} → ${QUAD[ni]}를 지나지 않음`, p: '$a$와 $b$의 역할이 바뀐 것을 놓치는 실수.', v: { f, a, b } };
    }
    const p = R.int(1, 5), q = R.int(0, 5);
    return { q: `일차함수 $y = (k - ${p})x + k ${q ? `+ ${q}` : ''}$의 그래프가 제3사분면을 지나지 않도록 하는 정수 $k$의 개수를 구하시오.`, a: u(p + q, '개'), x: xs(u(p + q, '개'), [u(p + q + 1, '개'), u(p + q - 1, '개'), u(p, '개'), u(q + 1, '개')]),
        h: ['제3사분면을 지나지 않으려면 기울기 $< 0$, $y$절편 $\\ge 0$', '일차함수이므로 기울기 $\\ne 0$'], s: `$k - ${p} < 0$, $k + ${q} \\ge 0$ → $${-q} \\le k < ${p}$ → $${p + q}$개`, p: '$y$절편이 $0$인 경우(원점을 지남)를 빼는 실수.', v: { f: 2, p, q } };
});
X('T21-31-01', { pid: '081', name: '두 절편으로 직선의 식 구하기', d: 2, rate: 72 }, R => {
    const f = R.int(0, 2);
    const p = R.nz(-8, 8), q = R.nz(-8, 8);
    const m = fr(-q, p);
    const eq = `y = ${m.eq(1) ? '' : m.eq(-1) ? '-' : m.tex()}x ${q < 0 ? '-' : '+'} ${Math.abs(q)}`;
    if (f === 0)
        return { q: `$x$절편이 $${p}$, $y$절편이 $${q}$인 직선을 그래프로 하는 일차함수의 식을 구하시오.`, a: eq, x: xs(eq, [`y = ${fr(q, p).tex()}x ${q < 0 ? '-' : '+'} ${Math.abs(q)}`, `y = ${fr(-p, q).tex()}x ${p < 0 ? '-' : '+'} ${Math.abs(p)}`, `y = ${m.tex()}x ${q < 0 ? '+' : '-'} ${Math.abs(q)}`, `y = ${fr(-q, p).tex()}x ${p < 0 ? '-' : '+'} ${Math.abs(p)}`]),
            h: [`두 점 $(${p}, 0)$, $(0, ${q})$를 지납니다.`, `기울기 $= \\dfrac{${q} - 0}{0 - (${p})}$`], s: `기울기 $${m.tex()}$, $y$절편 $${q}$ → $${eq}$`, p: '기울기의 부호를 반대로 구하는 실수 ($\\frac{q}{p}$).', v: { f, p, q } };
    if (f === 1) {
        const mm = fr(R.nz(-4, 4), R.pick([1, 1, 2, 3]));
        const b = mm.mul(-p);
        return { q: `기울기가 $${mm.tex()}$이고 $x$절편이 $${p}$인 직선의 $y$절편을 구하시오.`, a: b.tex(), x: xs(b.tex(), [mm.mul(p).tex(), fr(p).div(mm).tex(), fr(-p).tex(), b.add(1).tex()]),
            h: [`$y = ${mm.tex()}x + b$에 $(${p}, 0)$ 대입`, `$0 = ${mm.tex()}\\times(${p}) + b$`], s: `$b = ${b.tex()}$`, p: '$x$절편을 그대로 $y$절편으로 쓰는 실수.', v: { f, p, mn: mm.n, md: mm.d } };
    }
    return { q: `일차함수 $y = ax + b$의 그래프의 $x$절편이 $${p}$, $y$절편이 $${q}$일 때, $y = bx + a$의 그래프의 $x$절편을 구하시오.`, a: m.div(-q).tex(), x: xs(m.div(-q).tex(), [fr(p).tex(), fr(-q, m.n).tex(), m.div(q).tex(), fr(q, p).tex()]),
        h: [`$a = ${m.tex()}$, $b = ${q}$`, `$y = ${q}x + ${m.tex()}$에서 $y = 0$`], s: `$0 = ${q}x + ${m.tex()}$ → $x = ${m.div(-q).tex()}$`, p: '$a$, $b$를 바꾸지 않고 원래 절편을 답하는 실수.', v: { f: 2, p, q } };
});
X('T21-31-01', { pid: '086', name: '증가량으로 함숫값 구하기', d: 2, rate: 70 }, R => {
    const f = R.int(0, 2);
    for (let t = 0; t < 60; t++) {
        const dx = R.int(2, 6), dy = R.nz(-12, 12);
        const m = fr(dy, dx);
        const x1 = R.int(-3, 5), y1 = R.int(-9, 12), x2 = x1 + R.int(2, 8);
        const y2 = m.mul(x2 - x1).add(y1);
        if (y2.d !== 1)
            continue;
        const inc = `$x$의 값이 $${dx}$만큼 증가할 때 $y$의 값은 $${Math.abs(dy)}$만큼 ${dy > 0 ? '증가' : '감소'}`;
        if (f === 0)
            return { q: `일차함수 $y = f(x)$에서 ${inc}한다. $f(${x1}) = ${y1}$일 때, $f(${x2})$의 값을 구하시오.`, a: `${y2.n}`, x: xs(y2.n, [y1 + dy, y1 - m.mul(x2 - x1).n, m.mul(x2).add(y1).tex(), y2.n + dy]),
                h: ['기울기 $= \\dfrac{y의 증가량}{x의 증가량}$', `$x$가 $${x1}$에서 $${x2}$로 $${x2 - x1}$ 증가`], s: `기울기 $${m.tex()}$ → $f(${x2}) = ${y1} + ${m.tex()}\\times${x2 - x1} = ${y2.n}$`, p: '증가량 $' + dy + '$를 그대로 한 번만 더하는 실수.', v: { f, dx, dy, x1, y1, x2 } };
        if (f === 1) {
            const target = y2.n;
            return { q: `일차함수 $y = f(x)$에서 ${inc}한다. $f(${x1}) = ${y1}$일 때, $f(k) = ${target}$을 만족시키는 $k$의 값을 구하시오.`, a: `${x2}`, x: xs(x2, [x1 + dx, x2 + 1, -x2, x2 - x1]),
                h: [`$y$가 $${target - y1}$만큼 변하려면 $x$는?`, `$x$의 증가량 $= \\dfrac{${target - y1}}{${m.tex()}}$`], s: `$\\dfrac{${target - y1}}{${m.tex()}} = ${x2 - x1}$ → $k = ${x1} + ${x2 - x1} = ${x2}$`, p: '$x$의 증가량을 $k$로 답하는 실수.', v: { f, dx, dy, x1, y1, target } };
        }
        const x3 = x2 + R.int(1, 4), y3 = m.mul(x3 - x1).add(y1);
        if (y3.d !== 1)
            continue;
        return { q: `일차함수 $y = f(x)$에 대하여 $f(${x1}) = ${y1}$, $f(${x2}) = ${y2.n}$일 때, $f(${x3})$의 값을 구하시오.`, a: `${y3.n}`, x: xs(y3.n, [y2.n + (y2.n - y1), y3.n + 1, m.mul(x3).tex(), y2.n]),
            h: ['두 점으로 기울기를 구하세요.', '구한 기울기로 한 점에서 출발'], s: `기울기 $${m.tex()}$ → $f(${x3}) = ${y2.n} + ${m.tex()}\\times${x3 - x2} = ${y3.n}$`, p: '두 함숫값의 차를 기울기로 쓰는 실수.', v: { f: 2, x1, y1, x2, y2: y2.n, x3 } };
    }
    return null;
});
T('두 직선의 평행과 일치', { d: 2, rate: 70, core: 1, since: V, pid: '082' }, (R, o) => {
    const f = form(o);
    if (f === 0) {
        for (let t = 0; t < 40; t++) {
            const p = R.int(2, 3), q = R.int(-5, 5), k = R.nz(-6, 6), m = p * k + q, b1 = R.nz(-9, 9), b2 = R.nz(-9, 9);
            if (b1 === b2)
                continue;
            return { q: `두 일차함수 $y = (${p}k ${q < 0 ? '-' : '+'} ${Math.abs(q)})x ${b1 < 0 ? '-' : '+'} ${Math.abs(b1)}$와 $y = ${m}x ${b2 < 0 ? '-' : '+'} ${Math.abs(b2)}$의 그래프가 평행할 때, 상수 $k$의 값을 구하시오.`.replace('( ', '(').replace(' + 0)', ')'), a: `${k}`, x: xs(k, [k + 1, -k, m, (m + q) / p]),
                h: ['평행 → 기울기는 같고 $y$절편은 다르다', `$${p}k ${q < 0 ? '-' : '+'} ${Math.abs(q)} = ${m}$`], s: `$k = ${k}$ ($y$절편 $${b1} \\ne ${b2}$ 확인)`, p: '$y$절편까지 같게 놓는 실수.', v: { f, p, q, m } };
        }
        return null;
    }
    if (f === 1) {
        const a = R.int(-6, 6), b = R.nz(-6, 6), c = R.int(1, 3);
        const s1 = a + 1, i2 = c * b;
        return { q: `두 일차함수 $y = (a + 1)x + ${c === 1 ? '' : c}b$와 $y = ${s1}x ${i2 < 0 ? '-' : '+'} ${Math.abs(i2)}$의 그래프가 일치할 때, 상수 $a$, $b$에 대하여 $a + b$의 값을 구하시오.`, a: `${a + b}`, x: xs(a + b, [s1 + i2, a - b, s1 + b, a + i2]),
            h: ['일치 → 기울기와 $y$절편이 모두 같다', `$a + 1 = ${s1}$, $${c === 1 ? '' : c}b = ${i2}$`], s: `$a = ${a}$, $b = ${b}$ → $a + b = ${a + b}$`, p: '평행 조건(절편이 다름)과 혼동하는 실수.', v: { f, s1, c, i2 } };
    }
    for (let t = 0; t < 40; t++) {
        const c = R.nz(-4, 4), d = R.int(1, 3), e = R.nz(-5, 5);
        const a = -2 * c * 1;
        if (e === 2)
            continue;
        return { q: `두 직선 $ax - 2y ${e < 0 ? '-' : '+'} ${Math.abs(e)} = 0$과 $${c === 1 ? '' : c === -1 ? '-' : c}x + y - 1 = 0$이 서로 평행할 때, 상수 $a$의 값을 구하시오.`, a: `${a}`, x: xs(a, [-a, c, -c, 2 * c + 1]), h: ['두 식을 $y = mx + n$ 꼴로', `$y = \\dfrac{a}{2}x ${e < 0 ? '-' : '+'} ${fr(Math.abs(e), 2).tex()}$, $y = ${-c === 1 ? '' : -c === -1 ? '-' : -c}x + 1$`], s: `$\\dfrac a2 = ${-c}$ → $a = ${a}$ (절편이 다름 확인)`, p: '$x$의 계수끼리 바로 같게 놓는 실수.', v: { f: 2, c, e } };
    }
    return null;
});
U('중2-1', 'Ⅲ. 일차함수', '2. 일차함수와 일차방정식의 관계', '대수');
X('T21-32-01', { pid: '028', name: '그래프의 위아래로 부등식 풀기', d: 3, rate: 60 }, R => {
    const f = R.int(0, 2);
    for (let t = 0; t < 60; t++) {
        const a1 = R.nz(-3, 3), a2 = R.nz(-3, 3);
        if (a1 === a2)
            continue;
        const xi = R.int(-4, 5), yi = R.int(-6, 8);
        const b1 = yi - a1 * xi, b2 = yi - a2 * xi;
        const L1 = `y = ${term(a1, 'x', true)} ${sgn(b1)}`.replace(' + 0', '').replace(' - 0', ''), L2 = `y = ${term(a2, 'x', true)} ${sgn(b2)}`.replace(' + 0', '').replace(' - 0', '');
        const gt = a1 > a2 ? `x > ${xi}` : `x < ${xi}`;
        const fig = plot({ xmin: -6, xmax: 6, ymin: -8, ymax: 10, xstep: 2, ystep: 2, lines: [[[-6, a1 * -6 + b1], [6, a1 * 6 + b1]].map(([x, y]) => [x, Math.max(-8, Math.min(10, y))]), [[-6, a2 * -6 + b2], [6, a2 * 6 + b2]].map(([x, y]) => [x, Math.max(-8, Math.min(10, y))])], dots: [[xi, yi]] });
        if (Math.abs(yi) > 8)
            continue;
        if (f === 0)
            return { q: `두 직선 $${L1}$과 $${L2}$에 대하여, 첫째 직선이 둘째 직선보다 위쪽에 있는 $x$의 값의 범위를 구하시오.`, a: gt, x: xs(gt, [a1 > a2 ? `x < ${xi}` : `x > ${xi}`, `x > ${yi}`, `x < ${yi}`, a1 > a2 ? `x \\ge ${xi}` : `x \\le ${xi}`]),
                h: ['먼저 교점의 $x$좌표를 구하세요.', '교점 오른쪽에서는 기울기가 큰 직선이 위에 있습니다.'], s: `교점 $x = ${xi}$, 기울기 $${a1}$ ${a1 > a2 ? '>' : '<'} $${a2}$ → $${gt}$`, p: '교점의 $y$좌표로 범위를 쓰는 실수.', v: { f, a1, b1, a2, b2 } };
        if (f === 1) {
            const lt = a1 > a2 ? `x < ${xi}` : `x > ${xi}`;
            return { q: `일차부등식 $${term(a1, 'x', true)} ${sgn(b1)} < ${term(a2, 'x', true)} ${sgn(b2)}$의 해를 두 일차함수의 그래프를 이용하여 구하시오.`.replace(' + 0 <', ' <').replace(' - 0 <', ' <').replace(/ [+-] 0\$/, '$'), a: lt, fig, x: xs(lt, [gt, `x < ${yi}`, `x > ${yi}`, `x = ${xi}`]),
                h: [`$y = ${term(a1, 'x', true)} ${sgn(b1)}$의 그래프가 아래에 있는 부분`, '교점을 기준으로 나뉩니다.'], s: `교점 $(${xi}, ${yi})$, 첫 그래프가 아래 → $${lt}$`, p: '부등호 방향을 반대로 읽는 실수.', v: { f, a1, b1, a2, b2 } };
        }
        const n = a1 > a2 ? xi + 1 : null;
        if (n == null)
            continue;
        return { q: `두 직선 $${L1}$과 $${L2}$에 대하여, 첫째 직선이 둘째 직선보다 위쪽에 있게 하는 정수 $x$ 중 가장 작은 값을 구하시오.`, a: `${n}`, x: xs(n, [xi, xi - 1, n + 1, yi]), h: ['교점의 $x$좌표 $' + 'x_0$를 구하고 범위를 정하세요.', '교점 자체는 위쪽이 아님 (같은 높이)'], s: `$x > ${xi}$ → 가장 작은 정수 $${n}$`, p: '교점의 $x$좌표를 포함하는 실수.', v: { f: 2, a1, b1, a2, b2 } };
    }
    return null;
});
U('중2-2', 'Ⅳ. 도형의 성질', '1. 삼각형의 성질', '기하');
S('직각삼각형의 합동 (v2.3)', 'RHA 합동: 빗변의 길이와 한 예각의 크기가 각각 같다\nRHS 합동: 빗변의 길이와 다른 한 변의 길이가 각각 같다\n각의 이등분선 위의 점에서 두 변까지의 거리는 같다 (RHA)');
T('직각삼각형의 합동 조건', { d: 2, rate: 68, core: 1, since: V, pid: '031' }, (R, o) => {
    const f = form(o);
    if (f === 0) {
        const kind = R.pick(['RHA', 'RHS']);
        return { q: `$\\angle C = \\angle F = 90^{\\circ}$인 두 직각삼각형 $ABC$, $DEF$에서 $\\overline{AB} = \\overline{DE}$이고 ${kind === 'RHA' ? '$\\angle A = \\angle D$' : '$\\overline{BC} = \\overline{EF}$'}이다. 두 삼각형이 합동임을 보일 때 이용하는 합동 조건을 고르시오.`, at: `${kind} 합동`, choiceOnly: true,
            x: [kind === 'RHA' ? 'RHS 합동' : 'RHA 합동', 'SAS 합동', 'ASA 합동', 'SSS 합동'], h: ['$\\overline{AB}$, $\\overline{DE}$는 직각의 대변 → 빗변', kind === 'RHA' ? '빗변과 한 예각' : '빗변과 다른 한 변'], s: `직각(R) · 빗변(H) · ${kind === 'RHA' ? '한 예각(A)' : '다른 한 변(S)'}이 같으므로 ${kind} 합동`, p: '빗변이 아닌 변을 빗변으로 착각하는 실수.', v: { f, kind } };
    }
    if (f === 1) {
        const x = R.int(2, 9), p = R.int(2, 4), q = R.int(-3, 5), r = p * x + q - x;
        if (p * x + q <= 0)
            return null;
        const th = R.int(20, 70);
        return { q: `$\\angle C = \\angle F = 90^{\\circ}$인 두 직각삼각형 $ABC$, $DEF$에서 $\\overline{AB} = \\overline{DE}$, $\\angle A = \\angle D = ${th}^{\\circ}$, $\\overline{BC} = ${p}x ${q < 0 ? '-' : '+'} ${Math.abs(q)}$, $\\overline{EF} = x + ${r}$일 때, $x$의 값을 구하시오.`, a: `${x}`, x: xs(x, [x + 1, p * x + q, x - 1, r]),
            h: ['RHA 합동 → 대응변의 길이가 같다', `$\\overline{BC} = \\overline{EF}$`], s: `$${p}x ${q < 0 ? '-' : '+'} ${Math.abs(q)} = x + ${r}$ → $x = ${x}$`, p: '변의 길이를 답하는 실수.', v: { f, p, q, r } };
    }
    const x = R.int(2, 9), p = R.int(2, 3), q = R.int(-2, 6), r = (p - 1) * x + q;
    if (p * x + q <= 0)
        return null;
    return { q: `$\\angle XOY$의 이등분선 위의 한 점 $P$에서 두 변 $OX$, $OY$에 내린 수선의 발을 각각 $A$, $B$라 하자. $\\overline{OA} = ${p}x ${q < 0 ? '-' : '+'} ${Math.abs(q)}$, $\\overline{OB} = x + ${r}$일 때, $\\overline{OA}$의 길이를 구하시오.`, a: `${p * x + q}`, x: xs(p * x + q, [x, r, 2 * (p * x + q), p * x + q + 1]),
        h: ['$\\triangle AOP$와 $\\triangle BOP$는 빗변 $OP$ 공통, 한 예각이 같음', 'RHA 합동 → $\\overline{OA} = \\overline{OB}$'], s: `$${p}x ${q < 0 ? '-' : '+'} ${Math.abs(q)} = x + ${r}$ → $x = ${x}$ → $\\overline{OA} = ${p * x + q}$`, p: '$x$의 값을 답하는 실수.', v: { f: 2, p, q, r } };
});
X('T22-41-02', { pid: '034', name: '직각삼각형 빗변의 중점', d: 2, rate: 70 }, R => {
    const f = R.int(0, 2);
    if (f === 0) {
        const c = R.int(3, 20) * 2;
        return { q: `$\\angle A = 90^{\\circ}$인 직각삼각형 $ABC$에서 $\\overline{BC} = ${c}$이고 점 $M$은 $\\overline{BC}$의 중점이다. $\\overline{AM}$의 길이를 구하시오.`, a: `${c / 2}`, x: xs(c / 2, [c, c / 4, c / 2 + 1, c - 1]),
            h: ['직각삼각형의 외심은 빗변의 중점', '$\\overline{MA} = \\overline{MB} = \\overline{MC}$ (외접원의 반지름)'], s: `$\\overline{AM} = \\dfrac12\\overline{BC} = ${c / 2}$`, p: '빗변 전체 길이를 답하는 실수.', v: { f, c } };
    }
    if (f === 1) {
        const th = R.int(20, 70);
        return { q: `$\\angle A = 90^{\\circ}$인 직각삼각형 $ABC$에서 점 $M$은 $\\overline{BC}$의 중점이고 $\\angle B = ${th}^{\\circ}$이다. $\\angle AMC$의 크기를 구하시오.`, a: `${2 * th}^{\\circ}`, x: xs(`${2 * th}^{\\circ}`, [`${th}^{\\circ}`, `${180 - 2 * th}^{\\circ}`, `${90 - th}^{\\circ}`, `${180 - th}^{\\circ}`]),
            h: ['$\\overline{MA} = \\overline{MB}$ → $\\triangle MAB$는 이등변삼각형', '$\\angle AMC$는 $\\triangle MAB$의 외각'], s: `$\\angle MAB = \\angle B = ${th}^{\\circ}$ → $\\angle AMC = ${th} + ${th} = ${2 * th}^{\\circ}$`, p: '$\\angle AMB$를 답하는 실수.', v: { f, th } };
    }
    const x = R.int(2, 8), a = R.int(2, 4), b = R.int(1, 9);
    const AM = a * x + b, BC = 2 * AM;
    const c = R.int(a * 2 + 1, a * 2 + 4), d = BC - c * x;
    return { q: `$\\angle A = 90^{\\circ}$인 직각삼각형 $ABC$에서 점 $M$은 빗변 $BC$의 중점이다. $\\overline{AM} = ${a}x + ${b}$, $\\overline{BC} = ${c}x ${d < 0 ? '-' : '+'} ${Math.abs(d)}$일 때, $\\overline{BC}$의 길이를 구하시오.`, a: `${BC}`, x: xs(BC, [AM, x, BC + 2, 2 * BC]), h: ['$\\overline{BC} = 2\\overline{AM}$', `$${c}x ${d < 0 ? '-' : '+'} ${Math.abs(d)} = 2(${a}x + ${b})$`], s: `$x = ${x}$ → $\\overline{BC} = ${BC}$`, p: '$\\overline{BC} = \\overline{AM}$으로 놓는 실수.', v: { f: 2, a, b, c, d } };
});
U('중2-2', 'Ⅳ. 도형의 성질', '2. 사각형의 성질', '기하');
S('평행사변형이 되는 조건과 여러 가지 사각형 (v2.3)', '평행사변형이 되는 조건: 두 쌍의 대변이 각각 평행 · 두 쌍의 대변의 길이가 각각 같음 · 두 쌍의 대각의 크기가 각각 같음 · 두 대각선이 서로를 이등분 · 한 쌍의 대변이 평행하고 그 길이가 같음\n평행사변형 + 대각선 길이 같음 → 직사각형, + 대각선 수직 → 마름모, + 둘 다 → 정사각형');
T('평행사변형이 되는 조건', { d: 3, rate: 60, core: 1, since: V, pid: '032' }, (R, o) => {
    const f = form(o);
    if (f === 0) {
        const pairA = R.next() < 0.5;
        const [P1, P2] = pairA ? ['AB', 'CD'] : ['AD', 'BC'];
        const [Q1, Q2] = pairA ? ['AD', 'BC'] : ['AB', 'DC'];
        return { q: `볼록사각형 $ABCD$에서 $\\overline{${P1}} \\parallel \\overline{${P2}}$이다. 다음 중 하나만 더 주어질 때 $\\square ABCD$가 반드시 평행사변형이 되는 것을 고르시오.`, at: `$\\overline{${P1}} = \\overline{${P2}}$`, choiceOnly: true,
            x: [`$\\overline{${Q1}} = \\overline{${Q2}}$`, '$\\overline{AC} = \\overline{BD}$', pairA ? '$\\angle A = \\angle B$' : '$\\angle A = \\angle D$', pairA ? '$\\angle C = \\angle D$' : '$\\angle B = \\angle C$'],
            h: ['"한 쌍의 대변이 평행하고 그 길이가 같으면" 평행사변형', '나머지 조건은 등변사다리꼴에서도 성립하지 않는지 확인'], s: `평행한 대변의 길이가 같으면 평행사변형. $\\overline{${Q1}} = \\overline{${Q2}}$, 대각선의 길이가 같음, 밑각이 같음은 등변사다리꼴에서도 성립합니다.`, p: '평행하지 않은 대변의 길이가 같으면 된다고 보는 실수.', v: { f, pairA } };
    }
    if (f === 1) {
        const a = R.int(3, 9), b = R.int(4, 10), th = R.int(50, 80);
        return { q: '다음 중 $\\square ABCD$가 평행사변형이라고 할 수 없는 것을 고르시오. ($O$는 두 대각선의 교점)', at: `$\\overline{AB} \\parallel \\overline{DC}$, $\\overline{AD} = \\overline{BC} = ${b}$`, choiceOnly: true,
            x: [`$\\overline{AB} = \\overline{DC} = ${a}$, $\\overline{AD} = \\overline{BC} = ${b}$`, `$\\angle A = \\angle C = ${180 - th}^{\\circ}$, $\\angle B = \\angle D = ${th}^{\\circ}$`, `$\\overline{OA} = \\overline{OC} = ${a}$, $\\overline{OB} = \\overline{OD} = ${b}$`, `$\\overline{AB} \\parallel \\overline{DC}$, $\\overline{AB} = \\overline{DC} = ${a}$`],
            h: ['평행사변형이 되는 다섯 가지 조건과 비교', '평행한 변과 길이가 같은 변이 같은 쌍인지 확인'], s: '평행한 쌍($\\overline{AB}$, $\\overline{DC}$)과 길이가 같은 쌍($\\overline{AD}$, $\\overline{BC}$)이 다르면 등변사다리꼴일 수 있습니다.', p: '조건의 짝을 확인하지 않는 실수.', v: { f } };
    }
    const x = R.int(2, 9), y = R.int(2, 9), a = R.int(2, 4), b = R.int(2, 4);
    const AB = x + 5, CDc = a * x + (AB - a * x), AD = y + 2, BC = b * y + (AD - b * y);
    return { q: `$\\square ABCD$에서 $\\overline{AB} = x + 5$, $\\overline{CD} = ${a}x ${AB - a * x < 0 ? '-' : '+'} ${Math.abs(AB - a * x)}$, $\\overline{AD} = y + 2$, $\\overline{BC} = ${b}y ${AD - b * y < 0 ? '-' : '+'} ${Math.abs(AD - b * y)}$이다. $\\square ABCD$가 평행사변형이 되도록 하는 $x + y$의 값을 구하시오.`, a: `${x + y}`, x: xs(x + y, [x * y, AB + AD, x - y, x + y + 1]),
        h: ['두 쌍의 대변의 길이가 각각 같으면 평행사변형', '$\\overline{AB} = \\overline{CD}$, $\\overline{AD} = \\overline{BC}$'], s: `$x = ${x}$, $y = ${y}$ → $x + y = ${x + y}$`, p: '이웃한 변끼리 같게 놓는 실수.', v: { f: 2, a, c1: AB - a * x, b, c2: AD - b * y } };
});
const QPROP = [
    { name: '평행사변형', props: ['두 쌍의 대변이 각각 평행하다', '두 대각선이 서로를 이등분한다'], not: ['두 대각선의 길이가 같다', '두 대각선이 서로 수직이다', '네 변의 길이가 모두 같다', '네 내각의 크기가 모두 같다'] },
    { name: '직사각형', props: ['두 대각선의 길이가 같다', '두 대각선이 서로를 이등분한다', '네 내각의 크기가 모두 같다'], not: ['두 대각선이 서로 수직이다', '네 변의 길이가 모두 같다'] },
    { name: '마름모', props: ['두 대각선이 서로 수직이다', '두 대각선이 서로를 이등분한다', '네 변의 길이가 모두 같다'], not: ['두 대각선의 길이가 같다', '네 내각의 크기가 모두 같다'] },
];
T('여러 가지 사각형 사이의 관계', { d: 2, rate: 66, core: 1, since: V, pid: '033' }, (R, o) => {
    const f = form(o);
    if (f === 0) {
        const C = R.pick([['두 대각선의 길이가 같고 서로 수직이다', '정사각형'], ['두 대각선의 길이가 같다', '직사각형'], ['두 대각선이 서로 수직이다', '마름모'], ['한 내각의 크기가 $90^{\\circ}$이다', '직사각형'], ['이웃하는 두 변의 길이가 같다', '마름모'], ['한 내각이 $90^{\\circ}$이고 이웃하는 두 변의 길이가 같다', '정사각형']]);
        return { q: `평행사변형 $ABCD$가 다음 조건을 만족할 때, 가장 구체적인 사각형의 이름을 고르시오.\n조건: ${C[0]}.`, at: C[1], choiceOnly: true, x: ['평행사변형', '직사각형', '마름모', '정사각형', '등변사다리꼴'].filter(z => z !== C[1]),
            h: ['대각선의 길이가 같으면 → 직사각형, 대각선이 수직이면 → 마름모', '두 조건을 모두 만족하면?'], s: `평행사변형 + ${C[0]} → ${C[1]}`, p: '더 넓은 범위의 이름(평행사변형)을 답하는 실수.', v: { f, ans: C[1] } };
    }
    if (f === 1) {
        const from = R.pick([['직사각형', '두 대각선이 서로 수직이다', ['두 대각선의 길이가 같다', '두 쌍의 대변이 각각 평행하다', '네 내각의 크기가 모두 같다', '두 대각선이 서로를 이등분한다']], ['마름모', '두 대각선의 길이가 같다', ['두 대각선이 서로 수직이다', '네 변의 길이가 모두 같다', '두 대각선이 서로를 이등분한다', '두 쌍의 대변이 각각 평행하다']]]);
        return { q: `${from[0]}${from[0] === '마름모' ? '가' : '이'} 정사각형이 되기 위한 조건을 고르시오.`, at: from[1], choiceOnly: true, x: from[2], h: [`${from[0]}이 이미 가진 성질은 조건이 될 수 없습니다.`, '정사각형 = 직사각형이면서 마름모'], s: `${from[0]}에 '${from[1]}' 조건이 더해지면 정사각형`, p: `${from[0]}이 원래 가진 성질을 조건으로 고르는 실수.`, v: { f, from: from[0] } };
    }
    const Q = R.pick(QPROP);
    const all = R.shuffle([...Q.props, ...Q.not]).slice(0, 5);
    const cnt = all.filter(z => Q.props.includes(z)).length;
    const KR = ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ'];
    return { q: `다음 중 ${Q.name}의 성질인 것은 모두 몇 개인지 구하시오.\n${all.map((z, i) => `${KR[i]}. ${z}`).join('\n')}`, a: u(cnt, '개'), x: xs(u(cnt, '개'), [u(cnt + 1, '개'), u(Math.max(0, cnt - 1), '개'), u(5 - cnt, '개'), u(5, '개')]),
        h: [`${Q.name}의 정의와 성질을 떠올리세요.`, '특수한 사각형(정사각형 등)에서만 성립하는 성질은 제외'], s: `${all.map((z, i) => `${KR[i]} ${Q.props.includes(z) ? '○' : '×'}`).join(', ')} → $${cnt}$개`, p: '특수한 경우의 그림만 보고 일반적인 성질로 판단하는 실수.', v: { f: 2, q: Q.name, all } };
});
U('중2-2', 'Ⅴ. 도형의 닮음과 피타고라스 정리', '1. 도형의 닮음', '기하');
S('삼각형의 닮음 조건 (v2.3)', 'SSS 닮음: 세 쌍의 대응변의 길이의 비가 같다\nSAS 닮음: 두 쌍의 대응변의 길이의 비가 같고 그 끼인각이 같다\nAA 닮음: 두 쌍의 대응각의 크기가 각각 같다\n닮음 기호 $\\triangle ABC \\sim \\triangle DEF$ — 꼭짓점은 쓴 순서대로 대응');
const simCode = T('삼각형의 닮음 조건', { d: 3, rate: 60, core: 1, since: V, pid: '035' }, (R, o) => {
    const f = form(o);
    if (f === 0) {
        const kind = R.pick(['SAS', 'SSS', 'AA']);
        const a = R.int(2, 6), b = R.int(3, 8), k = R.pick([2, 3, fr(5, 2), fr(3, 2)]);
        const K = fr(1).mul(k);
        const th = R.int(30, 110);
        const sc = n => K.mul(n).tex();
        let cond;
        if (kind === 'SAS')
            cond = `두 변의 길이가 $${a}$, $${b}$이고 그 끼인각이 $${th}^{\\circ}$인 삼각형과, 두 변의 길이가 $${sc(a)}$, $${sc(b)}$이고 그 끼인각이 $${th}^{\\circ}$인 삼각형`;
        else if (kind === 'SSS') {
            const c = R.int(Math.abs(a - b) + 1, a + b - 1);
            cond = `세 변의 길이가 $${a}, ${b}, ${c}$인 삼각형과 $${sc(a)}, ${sc(b)}, ${sc(c)}$인 삼각형`;
        }
        else {
            const th2 = R.int(20, 150 - th);
            cond = `두 각의 크기가 $${th}^{\\circ}$, $${th2}^{\\circ}$인 삼각형과 두 각의 크기가 $${th2}^{\\circ}$, $${180 - th - th2}^{\\circ}$인 삼각형`;
        }
        return { q: `${cond}이 서로 닮음일 때 이용하는 닮음 조건을 고르시오.`, at: `${kind} 닮음`, choiceOnly: true, x: ['SSS 닮음', 'SAS 닮음', 'AA 닮음', 'RHS 합동', 'ASA 합동'].filter(z => z !== `${kind} 닮음`).slice(0, 4),
            h: ['주어진 것이 변의 비인지, 각인지 확인', kind === 'AA' ? '세 번째 각을 계산해 보세요.' : `대응변의 비 $${a} : ${sc(a)}$와 $${b} : ${sc(b)}$를 비교`], s: kind === 'AA' ? '두 삼각형의 세 각을 모두 구해 보면 두 쌍 이상의 각이 같음 → AA 닮음' : `대응변의 비가 모두 $1 : ${K.tex()}$${kind === 'SAS' ? '이고 끼인각이 같음' : ''} → ${kind} 닮음`, p: '합동 조건과 닮음 조건을 혼동하는 실수.', v: { f, kind } };
    }
    if (f === 1) {
        for (let t = 0; t < 30; t++) {
            const a = R.int(2, 8), b = R.int(2, 9), k = R.pick([fr(3, 2), fr(2), fr(5, 2), fr(3), fr(4, 3)]);
            const D = k.mul(a), Fv = k.mul(b);
            if (D.d !== 1 || Fv.d !== 1 || a === b)
                continue;
            return { q: `$\\triangle ABC \\sim \\triangle DEF$ (SAS 닮음)이고 $\\overline{AB} = ${a}$, $\\overline{AC} = ${b}$, $\\overline{DE} = ${D.n}$일 때, $\\overline{DF}$의 길이를 구하시오.`, a: `${Fv.n}`, x: xs(Fv.n, [b + (D.n - a), D.n, Math.round((a * b) / D.n), Fv.n + 1]),
                h: ['닮음비 $= \\overline{AB} : \\overline{DE}$', '$\\overline{AC} : \\overline{DF}$도 같은 비'], s: `닮음비 $${a} : ${D.n}$ → $\\overline{DF} = ${b}\\times\\dfrac{${D.n}}{${a}} = ${Fv.n}$`, p: '길이의 차를 더하는 실수 (닮음은 비).', v: { f, a, b, D: D.n } };
        }
        return null;
    }
    for (let t = 0; t < 60; t++) {
        const AD = R.int(2, 8), AC = R.int(AD + 2, 16), k = fr(AD, AC);
        const AE = R.int(2, 9);
        const AB = fr(AE).div(k);
        if (AB.d !== 1 || AB.n <= AE)
            continue;
        const BC = R.int(4, 20);
        const DE = fr(BC).mul(k);
        if (DE.d !== 1)
            continue;
        return { q: `$\\triangle ABC$의 두 변 $AB$, $AC$ 위에 각각 점 $E$, $D$가 있다. $\\overline{AD} = ${AD}$, $\\overline{AC} = ${AC}$, $\\overline{AE} = ${AE}$, $\\overline{AB} = ${AB.n}$, $\\overline{BC} = ${BC}$일 때, $\\overline{DE}$의 길이를 구하시오.`, a: `${DE.n}`, x: xs(DE.n, [fr(BC * AE, AB.n).d === 1 ? fr(BC * AE, AB.n).n : DE.n + 1, BC / 2, DE.n + 2, BC - DE.n]),
            h: ['$\\angle A$가 공통인 두 삼각형 $\\triangle ADE$와 $\\triangle ACB$를 비교', `$\\overline{AD} : \\overline{AC} = ${AD} : ${AC}$, $\\overline{AE} : \\overline{AB} = ${AE} : ${AB.n}$`, '대응 순서: $D \\leftrightarrow C$, $E \\leftrightarrow B$'], s: `$\\triangle ADE \\sim \\triangle ACB$ (SAS 닮음, 닮음비 $${k.tex()}$) → $\\overline{DE} = ${BC}\\times${k.tex()} = ${DE.n}$`, p: '$\\overline{AD} : \\overline{AB}$로 대응을 잘못 잡는 실수.', v: { f: 2, AD, AC, AE, AB: AB.n, BC } };
    }
    return null;
});
X(simCode, { pid: '091', name: '닮음 기호의 대응 순서', d: 2, rate: 68 }, R => {
    const f = R.int(0, 2);
    const perm = R.shuffle([0, 1, 2]);
    const L2 = ['D', 'E', 'F'];
    const right = perm.map(i => L2[i]).join('');
    const map = { A: right[0], B: right[1], C: right[2] };
    for (let t = 0; t < 40; t++) {
        const k = R.pick([fr(3, 2), fr(2), fr(1, 2), fr(4, 3), fr(5, 2)]);
        const S0 = { AB: R.int(2, 10), BC: R.int(2, 10), CA: R.int(2, 10) };
        if (new Set(Object.values(S0)).size < 3)
            continue;
        const T0 = Object.fromEntries(Object.entries(S0).map(([s, v]) => [map[s[0]] + map[s[1]], k.mul(v)]));
        if (Object.values(T0).some(v => v.d !== 1))
            continue;
        const given = R.pick(['AB', 'BC', 'CA']), ask = R.pick(['AB', 'BC', 'CA'].filter(s => s !== given));
        const gT = map[given[0]] + map[given[1]], aT = map[ask[0]] + map[ask[1]];
        if (f === 0)
            return { q: `$\\triangle ABC \\sim \\triangle ${right}$이고 $\\overline{${given}} = ${S0[given]}$, $\\overline{${gT}} = ${T0[gT].n}$, $\\overline{${ask}} = ${S0[ask]}$일 때, $\\overline{${aT}}$의 길이를 구하시오.`, a: `${T0[aT].n}`, x: xs(T0[aT].n, [S0[ask], S0[ask] + T0[gT].n - S0[given], fr(S0[ask]).div(k).tex(), T0[aT].n + 1]),
                h: ['닮음 기호의 꼭짓점 순서대로 대응', `$${given} \\leftrightarrow ${gT}$, $${ask} \\leftrightarrow ${aT}$`], s: `닮음비 $${S0[given]} : ${T0[gT].n}$ → $\\overline{${aT}} = ${S0[ask]}\\times${k.tex()} = ${T0[aT].n}$`, p: '알파벳 순서로 대응시키는 실수.', v: { f, right, S0, given, ask, gv: T0[gT].n } };
        if (f === 1) {
            const a = R.int(30, 80), b = R.int(30, 80), c = 180 - a - b;
            if (c < 15 || a === b || b === c || a === c)
                continue;
            const vtx = R.pick([0, 1, 2]);
            const ang = [a, b, c][vtx];
            return { q: `$\\triangle ABC \\sim \\triangle ${right}$이고 $\\angle A = ${a}^{\\circ}$, $\\angle B = ${b}^{\\circ}$일 때, $\\angle ${right[vtx]}$의 크기를 구하시오.`, a: `${ang}^{\\circ}`, x: xs(`${ang}^{\\circ}`, [a, b, c].map(v => `${v}^{\\circ}`).concat([`${180 - ang}^{\\circ}`])), h: ['닮은 도형의 대응각의 크기는 같습니다.', `$\\angle ${right[vtx]}$는 $\\angle ${'ABC'[vtx]}$에 대응`], s: `$\\angle ${right[vtx]} = \\angle ${'ABC'[vtx]} = ${ang}^{\\circ}$`, p: '닮음비를 각에도 곱하는 실수.', v: { f, right, a, b, vtx } };
        }
        const per = S0.AB + S0.BC + S0.CA, per2 = k.mul(per);
        return { q: `$\\triangle ABC \\sim \\triangle ${right}$이고 $\\overline{${given}} = ${S0[given]}$, $\\overline{${gT}} = ${T0[gT].n}$이다. $\\triangle ABC$의 둘레의 길이가 $${per}$일 때, $\\triangle ${right}$의 둘레의 길이를 구하시오.`, a: per2.tex(), x: xs(per2.tex(), [String(per + T0[gT].n - S0[given]), fr(per).div(k).tex(), k.mul(k).mul(per).tex(), String(per)]),
            h: ['닮은 도형의 둘레의 비 = 닮음비', `닮음비 $${S0[given]} : ${T0[gT].n}$`], s: `$${per}\\times${k.tex()} = ${per2.tex()}$`, p: '넓이의 비처럼 제곱하는 실수.', v: { f: 2, per, sv: S0[given], tv: T0[gT].n } };
    }
    return null;
});
X('T22-51-01', { pid: '036', name: '축척과 실제 넓이', d: 3, rate: 56 }, R => {
    const f = R.int(0, 2);
    const s0 = R.pick([1000, 2000, 5000, 10000, 20000, 25000, 50000]);
    if (f === 0) {
        const a = R.int(1, 12);
        const m = s0 / 100;
        const real = a * m * m;
        return { q: `축척이 $1 : ${s0}$인 지도에서 넓이가 $${a}\\,\\text{cm}^2$인 땅의 실제 넓이는 몇 $\\text{m}^2$인지 구하시오.`, a: u(real, 'm^2').replace('\\text{m^2}', '\\text{m}^2'), x: xs(`${real}\\,\\text{m}^2`, [`${a * m}\\,\\text{m}^2`, `${a * s0}\\,\\text{m}^2`, `${real / 100}\\,\\text{m}^2`, `${real * 100}\\,\\text{m}^2`]),
            h: [`지도 $1\\,\\text{cm}$ = 실제 $${s0}\\,\\text{cm} = ${m}\\,\\text{m}$`, '넓이의 비는 닮음비의 제곱'], s: `$${a}\\times${m}^2 = ${real}\\,\\text{m}^2$`, p: '넓이에 축척을 한 번만 곱하는 실수.', v: { f, s0, a } };
    }
    if (f === 1) {
        const km = R.int(1, 9) * (s0 >= 10000 ? 1 : 0.1);
        const cm = (km * 100000) / s0;
        if (!Number.isFinite(cm) || cm > 100)
            return null;
        return { q: `축척이 $1 : ${s0}$인 지도에서 실제 거리 $${dec(km)}\\,\\text{km}$는 몇 cm로 나타나는지 구하시오.`, a: u(dec(cm), 'cm'), x: xs(u(dec(cm), 'cm'), [u(dec(cm * 10), 'cm'), u(dec(cm / 10), 'cm'), u(dec(km * s0 / 1000), 'cm'), u(dec(cm + 1), 'cm')]),
            h: ['단위를 cm로 통일', `$${dec(km)}\\,\\text{km} = ${dec(km * 100000)}\\,\\text{cm}$`], s: `$${dec(km * 100000)} \\div ${s0} = ${dec(cm)}\\,\\text{cm}$`, p: 'km → cm 변환(×100000)을 틀리는 실수.', v: { f, s0, km } };
    }
    const A = R.int(1, 30) * 100;
    const m = s0 / 100;
    const map = A / (m * m);
    if (map * 100 !== Math.round(map * 100))
        return null;
    return { q: `실제 넓이가 $${A}\\,\\text{m}^2$인 공원을 축척 $1 : ${s0}$인 지도에 나타내면 넓이는 몇 $\\text{cm}^2$인지 구하시오.`, a: `${dec(map)}\\,\\text{cm}^2`, x: xs(`${dec(map)}\\,\\text{cm}^2`, [`${dec(A / m)}\\,\\text{cm}^2`, `${dec(map * 100)}\\,\\text{cm}^2`, `${dec(map / 100)}\\,\\text{cm}^2`, `${dec(A / s0)}\\,\\text{cm}^2`]),
        h: [`실제 $1\\,\\text{m}$는 지도에서 $\\dfrac{100}{${s0}}\\,\\text{cm}$`, '넓이는 그 제곱을 곱함'], s: `$${A}\\times\\left(\\dfrac{1}{${m}}\\right)^2 = ${dec(map)}\\,\\text{cm}^2$`, p: '제곱을 빠뜨리는 실수.', v: { f: 2, s0, A } };
});
X('T22-51-01', { pid: '098', name: '그림자로 높이 재기', d: 3, rate: 62 }, R => {
    const f = R.int(0, 2);
    for (let t = 0; t < 60; t++) {
        const h1 = R.pick([1, 1.2, 1.5, 2]), s1 = R.pick([0.8, 1, 1.5, 2, 2.5, 3]), s2 = R.int(4, 30);
        const H = (h1 * s2) / s1;
        if (Math.abs(H * 10 - Math.round(H * 10)) > 1e-9)
            continue;
        if (f === 0)
            return { q: `평지에서 같은 시각에 길이가 $${h1}\\,\\text{m}$인 막대를 수직으로 세웠더니 그림자의 길이가 $${s1}\\,\\text{m}$였고, 수직으로 서 있는 나무의 그림자는 $${s2}\\,\\text{m}$였다. 나무의 높이를 구하시오.`, a: u(dec(H), 'm'), x: xs(u(dec(H), 'm'), [u(dec((s1 * s2) / h1), 'm'), u(dec(s2 - s1 + h1), 'm'), u(dec(H + 1), 'm'), u(dec(s2 * h1), 'm')]),
                h: ['햇빛은 평행 → 막대와 나무가 만드는 직각삼각형은 AA 닮음', '(높이) : (그림자) 가 같다'], s: `$${h1} : ${s1} = x : ${s2}$ → $x = ${dec(H)}$`, p: '비례식의 순서를 뒤집는 실수.', v: { f, h1, s1, s2 } };
        if (f === 1) {
            const H2 = R.int(3, 20);
            const sh = (H2 * s1) / h1;
            if (Math.abs(sh * 10 - Math.round(sh * 10)) > 1e-9)
                continue;
            return { q: `같은 시각에 높이 $${h1}\\,\\text{m}$인 막대의 그림자 길이가 $${s1}\\,\\text{m}$이다. 높이가 $${H2}\\,\\text{m}$인 깃대의 그림자 길이를 구하시오.`, a: u(dec(sh), 'm'), x: xs(u(dec(sh), 'm'), [u(dec((H2 * h1) / s1), 'm'), u(dec(H2 + s1 - h1), 'm'), u(dec(sh + 1), 'm'), u(H2, 'm')]),
                h: ['높이와 그림자의 비는 일정', `$${h1} : ${s1} = ${H2} : x$`], s: `$x = ${H2}\\times\\dfrac{${s1}}{${h1}} = ${dec(sh)}$`, p: '높이를 그림자로 착각하는 실수.', v: { f, h1, s1, H2 } };
        }
        const d = R.int(4, 20), w = R.pick([1, 1.5, 2, 2.5, 3]);
        const H3 = (h1 * d) / s1 + w;
        if (Math.abs(H3 * 10 - Math.round(H3 * 10)) > 1e-9)
            continue;
        return { q: `나무에서 $${d}\\,\\text{m}$ 떨어진 곳에 수직인 벽이 있어 나무의 그림자가 땅에 $${d}\\,\\text{m}$, 벽에 $${w}\\,\\text{m}$ 높이까지 생겼다. 같은 시각 길이 $${h1}\\,\\text{m}$인 막대의 그림자가 $${s1}\\,\\text{m}$일 때, 나무의 높이를 구하시오.`, a: u(dec(H3), 'm'), x: xs(u(dec(H3), 'm'), [u(dec((h1 * d) / s1), 'm'), u(dec((h1 * (d + w)) / s1), 'm'), u(dec(H3 + w), 'm'), u(dec(d + w), 'm')]),
            h: ['벽에 생긴 그림자는 나무의 위쪽 일부가 그대로 옮겨진 것', '땅의 그림자 부분만 비례로 계산하고 벽 높이를 더함'], s: `땅 그림자에 해당하는 높이 $${dec((h1 * d) / s1)}$ + 벽 $${w}$ = $${dec(H3)}$`, p: '벽의 그림자 길이를 땅의 그림자에 더해 비례식을 세우는 실수.', v: { f: 2, h1, s1, d, w } };
    }
    return null;
});
U('중2-2', 'Ⅴ. 도형의 닮음과 피타고라스 정리', '3. 피타고라스 정리', '기하');
S('입체도형의 겉면 최단 거리 (v2.3)', '겉면을 따라가는 최단 경로는 전개도에서 두 점을 잇는 선분\n직육면체 $a \\times b \\times c$의 마주 보는 두 꼭짓점: $(a + b)^2 + c^2$, $(a + c)^2 + b^2$, $(b + c)^2 + a^2$ 중 가장 작은 값의 제곱근');
T('입체도형 겉면의 최단 거리', { d: 4, rate: 44, since: V, pid: '037' }, (R, o) => {
    const f = form(o);
    if (f === 1) {
        const a = R.int(2, 12);
        return { q: `한 모서리의 길이가 $${a}$인 정육면체의 한 꼭짓점에서 가장 먼 꼭짓점까지 겉면을 따라 갈 때의 최단 거리를 구하시오.`, a: `${a}\\sqrt{5}`, x: xs(`${a}\\sqrt{5}`, [`${a}\\sqrt{3}`, `${a}\\sqrt{2}`, `${3 * a}`, `${2 * a}`]),
            h: ['전개도에서 두 면을 펼쳐 놓으면 가로 $2a$, 세로 $a$인 직사각형', '대각선의 길이'], s: `$\\sqrt{(${a} + ${a})^2 + ${a}^2} = ${a}\\sqrt5$`, p: '공간 대각선 $' + a + '\\sqrt3$을 답하는 실수 (겉면을 따라가야 함).', v: { f, a } };
    }
    for (let t = 0; t < 40; t++) {
        const [a, b, c] = [R.int(1, 8), R.int(1, 8), R.int(2, 14)].sort((x, y) => x - y);
        if (a === b && b === c)
            continue;
        const cand = [(a + b) ** 2 + c * c, (a + c) ** 2 + b * b, (b + c) ** 2 + a * a];
        const mn = Math.min(...cand);
        if (f === 0)
            return { q: `가로, 세로, 높이가 각각 $${a}$, $${b}$, $${c}$인 직육면체의 한 꼭짓점에서 마주 보는 꼭짓점(가장 먼 꼭짓점)까지 겉면을 따라 가는 최단 거리를 구하시오.`, a: texSqrtN(mn), x: xs(texSqrtN(mn), [texSqrtN(a * a + b * b + c * c), texSqrtN(Math.max(...cand)), texSqrtN(cand.find(v => v !== mn) || mn + 1), `${a + b + c}`]),
                h: ['겉면 경로는 두 면을 지나며, 펼치면 직각삼각형의 빗변', '펼치는 방법이 세 가지 — 모두 계산해 비교', `$(${a} + ${b})^2 + ${c}^2$, $(${a} + ${c})^2 + ${b}^2$, $(${b} + ${c})^2 + ${a}^2$`], s: `세 값 $${cand.join(', ')}$ 중 최솟값 $${mn}$ → $${texSqrtN(mn)}$`, p: '공간 대각선(직육면체 내부)을 답하거나 한 가지 전개만 계산하는 실수.', v: { f, a, b, c } };
        return { q: `가로, 세로, 높이가 각각 $${a}$, $${b}$, $${c}$인 직육면체의 한 꼭짓점에서 가장 먼 꼭짓점까지 겉면을 따라 가는 최단 거리를 $l$이라 할 때, $l^2$의 값을 구하시오.`, a: `${mn}`, x: xs(mn, [a * a + b * b + c * c, Math.max(...cand), cand.find(v => v !== mn) || mn + 1, (a + b + c) ** 2]), h: ['펼치는 세 가지 방법을 비교', '가장 짧은 두 모서리의 합을 한 변으로'], s: `$\\min(${cand.join(', ')}) = ${mn}$`, p: '가장 긴 모서리 둘을 더하는 실수.', v: { f: 2, a, b, c } };
    }
    return null;
});
X('T22-53-05', { pid: '092', name: '세 변으로 예각·직각·둔각 판별', d: 4, rate: 50, noAuto: true, tag: '심화 배치 검토' }, R => {
    const f = R.int(0, 2);
    for (let t = 0; t < 60; t++) {
        const [a, b, c] = [R.int(2, 12), R.int(2, 12), R.int(2, 15)].sort((x, y) => x - y);
        if (c >= a + b)
            continue;
        const d = c * c - (a * a + b * b);
        if (f === 0) {
            const k = d === 0 ? '직각삼각형' : d > 0 ? '둔각삼각형' : '예각삼각형';
            return { q: `세 변의 길이가 $${a}$, $${b}$, $${c}$인 삼각형은 어떤 삼각형인지 고르시오.`, at: k, choiceOnly: true, x: ['예각삼각형', '직각삼각형', '둔각삼각형', '삼각형이 될 수 없다', '정삼각형'].filter(z => z !== k).slice(0, 4),
                h: ['가장 긴 변의 제곱과 나머지 두 변의 제곱의 합을 비교', `$${c}^2$와 $${a}^2 + ${b}^2$`], s: `$${c * c}$ ${d > 0 ? '>' : d < 0 ? '<' : '='} $${a * a + b * b}$ → ${k}`, p: '가장 긴 변이 아닌 변으로 비교하는 실수.', v: { f, a, b, c } };
        }
        if (a === b && f === 1)
            continue;
        const lo = Math.ceil(Math.sqrt(a * a + b * b) + 1e-9), cntObt = Math.max(0, a + b - 1 - Math.max(lo, b) + 1);
        let obt = 0, acu = 0;
        for (let x = b; x < a + b; x++) {
            if (x * x > a * a + b * b)
                obt++;
            else if (x * x < a * a + b * b)
                acu++;
        }
        if (f === 1)
            return { q: `세 변의 길이가 $${a}$, $${b}$, $x$인 삼각형에서 $x$가 가장 긴 변의 길이일 때, 이 삼각형이 둔각삼각형이 되도록 하는 자연수 $x$의 개수를 구하시오.`, a: u(obt, '개'), x: xs(u(obt, '개'), [u(obt + 1, '개'), u(acu, '개'), u(a + b - b, '개'), u(Math.max(0, obt - 1), '개')]),
                h: ['삼각형 조건: $x < ' + (a + b) + '$', `둔각: $x^2 > ${a}^2 + ${b}^2 = ${a * a + b * b}$`], s: `$${a * a + b * b} < x^2$, $${b} \\le x < ${a + b}$ → $${obt}$개`, p: '삼각형이 되는 조건($x < a + b$)을 빠뜨리는 실수.', v: { f, a, b } };
        return { q: `세 변의 길이가 $${a}$, $${b}$, $x$인 삼각형에서 $x$가 가장 긴 변의 길이일 때, 이 삼각형이 예각삼각형이 되도록 하는 자연수 $x$의 개수를 구하시오.`, a: u(acu, '개'), x: xs(u(acu, '개'), [u(acu + 1, '개'), u(obt, '개'), u(Math.max(0, acu - 1), '개'), u(a + b - b, '개')]),
            h: [`$x \\ge ${b}$ (가장 긴 변)`, `예각: $x^2 < ${a * a + b * b}$`], s: `$${b} \\le x$, $x^2 < ${a * a + b * b}$ → $${acu}$개`, p: '$x$가 가장 긴 변이라는 조건을 놓치는 실수.', v: { f: 2, a, b } };
    }
    return null;
});
U('중2-2', 'Ⅵ. 확률', '1. 경우의 수', '조합');
S('합의 법칙과 곱의 법칙 (v2.3)', '동시에 일어나지 않는 두 경우 → 더한다(합의 법칙)\n잇달아 일어나는 두 경우 → 곱한다(곱의 법칙)\n길 찾기: (거쳐 가는 길의 수의 곱) + (다른 경로)');
T('합의 법칙과 곱의 법칙', { d: 2, rate: 70, core: 1, since: V, pid: '040' }, (R, o) => {
    const f = form(o);
    const m = R.int(2, 5), n = R.int(2, 5), k = R.int(1, 4);
    const fig = svg(dot([30, 100]) + dot([150, 40]) + dot([270, 100]) + lab(30, 122, 'A') + lab(150, 30, 'B') + lab(270, 122, 'C') + `<path d="M30 100 Q90 50 150 40" fill="none" stroke="#111"/>` + `<path d="M150 40 Q210 50 270 100" fill="none" stroke="#111"/>` + `<path d="M30 100 Q150 160 270 100" fill="none" stroke="#111" stroke-dasharray="5 4"/>` + txt(80, 60, `${m}가지`) + txt(220, 60, `${n}가지`) + txt(150, 145, `직행 ${k}가지`), 300, 170);
    if (f === 0)
        return { q: `A 지점에서 B 지점으로 가는 길이 $${m}$가지, B에서 C로 가는 길이 $${n}$가지, A에서 C로 바로 가는 길이 $${k}$가지 있다. A에서 C로 가는 방법(B를 한 번 거치거나 바로 가기)은 모두 몇 가지인지 구하시오.`, a: u(m * n + k, '가지'), fig, x: xs(u(m * n + k, '가지'), [u(m + n + k, '가지'), u(m * n * k, '가지'), u(m * n, '가지'), u((m + k) * n, '가지')]),
            h: ['B를 거치는 경우: 잇달아 → 곱', '바로 가는 경우와는 동시에 일어나지 않음 → 더함'], s: `$${m}\\times${n} + ${k} = ${m * n + k}$`, p: '모두 더하거나 모두 곱하는 실수.', v: { f, m, n, k } };
    if (f === 1)
        return { q: `A에서 B로 가는 길이 $${m}$가지, B에서 C로 가는 길이 $${n}$가지이다. A에서 B를 거쳐 C까지 갔다가 다시 B를 거쳐 A로 돌아오는데, 갈 때 지난 길은 돌아올 때 다시 지나지 않는 방법의 수를 구하시오.`, a: u(m * n * (n - 1) * (m - 1), '가지'), x: xs(u(m * n * (n - 1) * (m - 1), '가지'), [u((m * n) ** 2, '가지'), u(m * n * 2, '가지'), u(m * n * (m * n - 1), '가지'), u((m - 1) * (n - 1), '가지')]),
            h: ['갈 때: $' + m + '\\times' + n + '$', '돌아올 때 각 구간에서 하나씩 줄어듦'], s: `$${m}\\times${n}\\times${n - 1}\\times${m - 1} = ${m * n * (n - 1) * (m - 1)}$`, p: '돌아올 때도 같은 수로 곱하는 실수.', v: { f, m, n } };
    const p2 = R.int(2, 4), q2 = R.int(2, 4);
    return { q: `A에서 C로 가는 데 B를 거치는 방법은 A→B $${m}$가지, B→C $${n}$가지이고, D를 거치는 방법은 A→D $${p2}$가지, D→C $${q2}$가지이다. B와 D를 동시에 거치는 길은 없을 때, A에서 C로 가는 방법의 수를 구하시오.`, a: u(m * n + p2 * q2, '가지'), x: xs(u(m * n + p2 * q2, '가지'), [u(m * n * p2 * q2, '가지'), u(m + n + p2 + q2, '가지'), u((m + p2) * (n + q2), '가지'), u(m * n, '가지')]),
        h: ['두 경로는 동시에 일어나지 않음 → 각각 구해 더함', '각 경로 안에서는 곱의 법칙'], s: `$${m}\\times${n} + ${p2}\\times${q2} = ${m * n + p2 * q2}$`, p: '네 수를 모두 곱하는 실수.', v: { f: 2, m, n, p2, q2 } };
});
U('중2-2', 'Ⅵ. 확률', '2. 확률', '조합');
S('확률의 뜻과 계산 (v2.3)', '상대도수와 확률: 시행 횟수를 늘리면 상대도수는 일정한 값(확률)에 가까워진다\n$P(A \\text{ 또는 } B) = P(A) + P(B) - P(A \\text{ 와 } B \\text{ 동시})$ — 중복은 한 번 빼기\n복원 추출: 두 번째도 처음과 같은 확률 / 비복원: 전체와 해당 개수가 줄어듦');
T('상대도수와 확률', { d: 2, rate: 70, since: V, pid: '093' }, (R, o) => {
    const f = form(o);
    if (f === 0) {
        const N = R.pick([100, 200, 400, 500]), k = R.int(Math.round(N * 0.4), Math.round(N * 0.6));
        const d = Math.abs(k / N - 0.5);
        return { q: `동전 한 개를 $${N}$번 던졌더니 앞면이 $${k}$번 나왔다. 이 실험에서 앞면이 나온 상대도수와 공정한 동전에서 앞면이 나올 이론적 확률의 차의 절댓값을 구하시오.`, a: dec(d), x: xs(dec(d), [dec(k / N), dec(Math.abs(k - N / 2)), dec(d * 100), dec(d + 0.1)]),
            h: [`상대도수 $= \\dfrac{${k}}{${N}}$`, '이론적 확률 $= \\dfrac12$'], s: `$|${dec(k / N)} - 0.5| = ${dec(d)}$`, p: '횟수의 차를 답하는 실수.', v: { f, N, k } };
    }
    if (f === 1) {
        const N = R.pick([60, 120, 300, 600]), face = R.int(1, 6), k = Math.round(N / 6) + R.int(-8, 8);
        const d = fr(k, N).sub(fr(1, 6));
        return { q: `주사위 한 개를 $${N}$번 던졌더니 $${face}$의 눈이 $${k}$번 나왔다. ($${face}$의 눈이 나온 상대도수) $-$ ($${face}$의 눈이 나올 이론적 확률)을 기약분수로 구하시오.`, a: d.tex(), x: xs(d.tex(), [fr(k, N).tex(), d.neg().tex(), fr(k - N / 6, 6).tex(), fr(1, 6).tex()]),
            h: [`상대도수 $\\dfrac{${k}}{${N}}$`, '이론적 확률 $\\dfrac16$'], s: `$\\dfrac{${k}}{${N}} - \\dfrac16 = ${d.tex()}$`, p: '빼는 순서를 바꾸는 실수.', v: { f, N, k } };
    }
    return { q: '공정한 주사위를 던지는 횟수를 점점 늘려 갈 때, 1의 눈이 나오는 상대도수에 대한 설명으로 옳은 것을 고르시오.', at: '$\\dfrac16$에 가까워진다.', choiceOnly: true, x: ['항상 정확히 $\\dfrac16$이다.', '$0$에 가까워진다.', '던질수록 커진다.', '$1$에 가까워진다.'],
        h: ['큰 수의 법칙: 시행을 많이 하면 상대도수 ≈ 확률', '적은 횟수에서는 확률과 다를 수 있음'], s: '시행 횟수가 많아지면 상대도수는 이론적 확률 $\\dfrac16$에 가까워집니다. 하지만 정확히 같다고 보장되지는 않습니다.', p: '상대도수가 항상 확률과 같다고 생각하는 실수.', v: { f } };
});
T('중복을 뺀 사건의 확률', { d: 3, rate: 60, since: V, pid: '094' }, (R, o) => {
    const f = form(o);
    for (let t = 0; t < 40; t++) {
        const N = R.pick([20, 24, 30, 36, 40, 50, 60]), a = R.int(2, 6), b = R.int(3, 9);
        if (a === b || b % a === 0 || a % b === 0)
            continue;
        const na = Math.floor(N / a), nb = Math.floor(N / b), nab = Math.floor(N / lcm2(a, b));
        if (f === 0) {
            const p = fr(na + nb - nab, N);
            return { q: `$1$부터 $${N}$까지의 자연수가 하나씩 적힌 카드 $${N}$장 중 한 장을 뽑을 때, $${a}$의 배수 또는 $${b}$의 배수가 나올 확률을 구하시오.`, a: p.tex(), x: xs(p.tex(), [fr(na + nb, N).tex(), fr(nab, N).tex(), fr(na, N).add(fr(nb, N)).tex(), fr(N - na - nb + nab, N).tex()]),
                h: [`$${a}$의 배수 $${na}$개, $${b}$의 배수 $${nb}$개`, `두 수의 공배수(${lcm2(a, b)}의 배수)는 두 번 셈 → 빼기`], s: `$\\dfrac{${na} + ${nb} - ${nab}}{${N}} = ${p.tex()}$`, p: '공배수를 두 번 세는 실수.', v: { f, N, a, b } };
        }
        if (f === 1) {
            const p = fr(na - nab, N);
            return { q: `$1$부터 $${N}$까지의 자연수 중 하나를 뽑을 때, $${a}$의 배수이지만 $${b}$의 배수는 아닌 수가 나올 확률을 구하시오.`, a: p.tex(), x: xs(p.tex(), [fr(na, N).tex(), fr(na - nb, N).tex(), fr(nab, N).tex(), fr(na + nb - nab, N).tex()]),
                h: [`$${a}$의 배수 중 $${lcm2(a, b)}$의 배수를 빼세요.`], s: `$\\dfrac{${na} - ${nab}}{${N}} = ${p.tex()}$`, p: '$' + b + '$의 배수 전체를 빼는 실수.', v: { f, N, a, b } };
        }
        const p = fr(N - (na + nb - nab), N);
        return { q: `$1$부터 $${N}$까지의 자연수 중 하나를 뽑을 때, $${a}$의 배수도 $${b}$의 배수도 아닌 수가 나올 확률을 구하시오.`, a: p.tex(), x: xs(p.tex(), [fr(N - na - nb, N).tex(), fr(na + nb - nab, N).tex(), fr(N - na, N).tex(), fr(nab, N).tex()]),
            h: ['여사건: 1 − P(a의 배수 또는 b의 배수)', '중복 빼기 잊지 말기'], s: `$1 - \\dfrac{${na + nb - nab}}{${N}} = ${p.tex()}$`, p: '공배수를 빼지 않아 너무 작게 나오는 실수.', v: { f: 2, N, a, b } };
    }
    return null;
});
X('T22-62-05', { pid: '038', name: '가위바위보의 확률', d: 3, rate: 56 }, R => {
    const f = R.int(0, 2);
    const n = R.pick([2, 3]);
    const all = [];
    const gen = (k, cur) => { if (k === 0) {
        all.push(cur);
        return;
    } for (const h of [0, 1, 2])
        gen(k - 1, [...cur, h]); };
    gen(n, []);
    const winners = hs => { const s = new Set(hs); if (s.size !== 2)
        return []; const [x, y] = [...s]; const win = (x + 1) % 3 === y ? y : x; return hs.map((h, i) => (h === win ? i : -1)).filter(i => i >= 0); };
    if (f === 0 && n === 3) {
        const c = all.filter(h => winners(h).length === 1).length;
        const p = fr(c, all.length);
        return { q: '세 사람이 가위바위보를 한 번 할 때, 정확히 한 사람만 이길 확률을 구하시오. (각자 가위, 바위, 보를 낼 확률은 같다.)', a: p.tex(), x: xs(p.tex(), [fr(1, 9).tex(), fr(2, 9).tex(), fr(1, 27).tex(), fr(2, 3).tex()]),
            h: ['전체 경우의 수 $3^3 = 27$', '이기는 한 사람을 고르고(3), 그 사람이 낸 것(3) → 나머지 둘은 지는 손 하나로 정해짐'], s: `$\\dfrac{3\\times3}{27} = ${p.tex()}$`, p: '이기는 사람만 고르고 낸 손 모양을 세지 않는 실수.', v: { f, n } };
    }
    if (f === 1 || (f === 0 && n === 2)) {
        const c = all.filter(h => winners(h).length === 0).length;
        const p = fr(c, all.length);
        return { q: `${n === 2 ? '두' : '세'} 사람이 가위바위보를 한 번 할 때, 승부가 나지 않을(비길) 확률을 구하시오.`, a: p.tex(), x: xs(p.tex(), [fr(1, 3).tex() === p.tex() ? fr(1, 9).tex() : fr(1, 3).tex(), fr(n, 3 ** n).tex(), fr(2, 3).tex(), fr(1, 27).tex()]),
            h: [n === 2 ? '두 사람이 같은 것을 내면 비김' : '모두 같은 것을 내거나 모두 다른 것을 내면 비김', `전체 $3^${n} = ${3 ** n}$`], s: `비기는 경우 $${c}$가지 → $${p.tex()}$`, p: n === 3 ? '세 사람이 모두 다를 때도 비긴다는 것을 놓치는 실수.' : '전체 경우의 수를 3으로 보는 실수.', v: { f: 1, n } };
    }
    const c = all.filter(h => winners(h).includes(0) && winners(h).length >= 1).length;
    const p = fr(c, all.length);
    return { q: `${n === 2 ? '두' : '세'} 사람 A${n === 3 ? ', B, C' : ', B'}가 가위바위보를 한 번 할 때, A가 이기는 사람에 포함될 확률을 구하시오.`, a: p.tex(), x: xs(p.tex(), [fr(1, n).tex(), fr(1, 3).tex(), fr(2, 9).tex(), fr(4, 9).tex()]),
        h: ['A가 낸 손을 고정하고 나머지 사람들의 경우를 세어 보세요.', '두 종류의 손만 나오고 A가 이기는 쪽이어야 함'], s: `조건을 만족하는 경우 $${c}$가지 / $${3 ** n}$ → $${p.tex()}$`, p: '비기는 경우를 A의 승리에 포함하는 실수.', v: { f: 2, n } };
});
X('T22-62-02', { pid: '039', name: '고른 막대로 삼각형이 될 확률', d: 3, rate: 56 }, R => {
    const f = R.int(0, 2);
    for (let t = 0; t < 40; t++) {
        const k = f === 1 ? 5 : 4;
        const L = R.shuffle([2, 3, 4, 5, 6, 7, 8, 9, 10]).slice(0, k).sort((a, b) => a - b);
        const tri = (a, b, c) => { const [x, y, z] = [a, b, c].sort((p, q) => p - q); return x + y > z; };
        if (f <= 1) {
            let tot = 0, ok = 0;
            for (let i = 0; i < k; i++)
                for (let j = i + 1; j < k; j++)
                    for (let l = j + 1; l < k; l++) {
                        tot++;
                        if (tri(L[i], L[j], L[l]))
                            ok++;
                    }
            if (ok === 0 || ok === tot)
                continue;
            const p = fr(ok, tot);
            return { q: `길이가 $${L.join(',\\ ')}$인 막대 ${k}개 중 3개를 같은 확률로 골랐을 때, 세 막대로 삼각형을 만들 수 있을 확률을 구하시오.`, a: p.tex(), x: xs(p.tex(), [fr(tot - ok, tot).tex(), fr(ok, tot + 1).tex(), fr(ok - 1 || 1, tot).tex(), fr(1, 2).tex()]),
                h: [`3개를 고르는 경우의 수 $= ${tot}$`, '가장 긴 막대 < 나머지 두 막대의 합'], s: `삼각형이 되는 경우 $${ok}$가지 → $\\dfrac{${ok}}{${tot}} = ${p.tex()}$`, p: '가장 긴 막대와 두 막대의 합이 같을 때도 삼각형이 된다고 보는 실수.', v: { f, L } };
        }
        const fx = R.int(4, 9);
        let tot = 0, ok = 0;
        for (let i = 0; i < k; i++)
            for (let j = i + 1; j < k; j++) {
                tot++;
                if (tri(fx, L[i], L[j]))
                    ok++;
            }
        if (ok === 0 || ok === tot || L.includes(fx))
            continue;
        const p = fr(ok, tot);
        return { q: `길이가 $${fx}$인 막대가 하나 있다. 길이가 $${L.join(',\\ ')}$인 막대 중 2개를 같은 확률로 골라 이 막대와 함께 삼각형을 만들 수 있을 확률을 구하시오.`, a: p.tex(), x: xs(p.tex(), [fr(tot - ok, tot).tex(), fr(ok, 4).tex(), fr(1, 2).tex(), fr(ok + 1, tot).tex()]),
            h: [`2개를 고르는 경우 $${tot}$가지`, '세 변의 길이 조건 확인'], s: `$\\dfrac{${ok}}{${tot}} = ${p.tex()}$`, p: '고정된 막대가 가장 긴 변이 아닐 때를 놓치는 실수.', v: { f: 2, L, fx } };
    }
    return null;
});
X('T22-62-02', { pid: '096', name: '확률로 공의 개수 거꾸로 구하기', d: 3, rate: 60 }, R => {
    const f = R.int(0, 2);
    for (let t = 0; t < 40; t++) {
        const w = R.int(2, 9), x = R.int(1, 12);
        const p = fr(w, w + x);
        if (f === 0)
            return { q: `흰 공 $${w}$개와 검은 공 몇 개가 들어 있는 주머니에서 공을 한 개 꺼낼 때 흰 공일 확률이 $${p.tex()}$이다. 검은 공은 몇 개인지 구하시오.`, a: u(x, '개'), x: xs(u(x, '개'), [u(p.d, '개'), u(p.d - p.n, '개'), u(w + x, '개'), u(x + 1, '개')]),
                h: ['검은 공 $x$개', `$\\dfrac{${w}}{${w} + x} = ${p.tex()}$`], s: `$${w}\\times${p.d} = ${p.n}(${w} + x)$ → $x = ${x}$`, p: '기약분수의 분모를 전체 개수로 보는 실수.', v: { f, w, pn: p.n, pd: p.d } };
        if (f === 1) {
            const k = R.int(1, 5);
            const p2 = fr(w + k, w + k + x);
            if (p2.eq(p))
                continue;
            return { q: `흰 공 $${w}$개와 검은 공 몇 개가 들어 있는 주머니에 흰 공 $${k}$개를 더 넣었더니 흰 공을 꺼낼 확률이 $${p2.tex()}$가 되었다. 처음 검은 공의 개수를 구하시오.`, a: u(x, '개'), x: xs(u(x, '개'), [u(p2.d - p2.n, '개'), u(x + k, '개'), u(Math.max(1, x - k), '개'), u(p2.d, '개')]),
                h: ['검은 공 수는 그대로', `$\\dfrac{${w + k}}{${w + k} + x} = ${p2.tex()}$`], s: `$x = ${x}$`, p: '검은 공도 늘었다고 보는 실수.', v: { f, w, k, pn: p2.n, pd: p2.d } };
        }
        const m = R.int(2, 4);
        return { q: `흰 공 $${w}$개와 검은 공 몇 개가 들어 있는 주머니에서 한 개를 꺼낼 때, 검은 공일 확률이 흰 공일 확률의 $${m}$배이다. 검은 공은 몇 개인지 구하시오.`, a: u(m * w, '개'), x: xs(u(m * w, '개'), [u(w + m, '개'), u(m, '개'), u((m + 1) * w, '개'), u(w, '개')]),
            h: ['확률의 분모가 같으므로 개수의 비', '검은 공 수 = 흰 공 수 × ' + m], s: `$${m}\\times${w} = ${m * w}$`, p: '전체 개수를 답하는 실수.', v: { f: 2, w, m } };
    }
    return null;
});
const SUMC = s => { let c = 0; for (let a = 1; a <= 6; a++)
    for (let b = 1; b <= 6; b++)
        if (a + b === s)
            c++; return c; };
X('T22-62-01', { pid: '097', name: '게임의 공정성 비교', d: 3, rate: 58 }, R => {
    const f = R.int(0, 2);
    for (let t = 0; t < 40; t++) {
        const s1 = R.int(3, 11), s2 = R.int(3, 11);
        if (s1 === s2)
            continue;
        const c1 = SUMC(s1), c2 = SUMC(s2);
        if (c1 === c2)
            continue;
        if (f === 0) {
            const d = fr(c1 - c2, 36);
            return { q: `서로 다른 주사위 두 개를 던져 눈의 합이 $${s1}$이면 A가 이기고 $${s2}$이면 B가 이기며 나머지는 비긴다. (A가 이길 확률) $-$ (B가 이길 확률)을 구하시오.`, a: d.tex(), x: xs(d.tex(), [d.neg().tex(), fr(c1, 36).tex(), fr(Math.abs(s1 - s2), 36).tex(), fr(c1 + c2, 36).tex()]),
                h: [`합이 $${s1}$인 경우와 $${s2}$인 경우를 순서쌍으로 세세요.`, '전체 $36$가지'], s: `$${c1}$가지, $${c2}$가지 → $\\dfrac{${c1} - ${c2}}{36} = ${d.tex()}$`, p: '합의 차이로 유리함을 판단하는 실수.', v: { f, s1, s2 } };
        }
        if (f === 1) {
            const win = c1 > c2 ? 'A' : 'B';
            return { q: `서로 다른 주사위 두 개를 던져 눈의 합이 $${s1}$이면 A가, $${s2}$이면 B가 이긴다. 더 유리한 사람을 고르시오.`, at: win, choiceOnly: true, x: [win === 'A' ? 'B' : 'A', '두 사람이 같다', '알 수 없다', '주사위를 던질 때마다 다르다'],
                h: ['각 합이 나오는 경우의 수를 비교', '합 $7$에 가까울수록 경우가 많음'], s: `$${s1}$: $${c1}$가지, $${s2}$: $${c2}$가지 → ${win}가 유리`, p: '큰 합이 더 잘 나온다고 생각하는 실수.', v: { f, s1, s2 } };
        }
        if (s1 === 7)
            continue;
        return { q: `서로 다른 주사위 두 개를 던져 눈의 합이 $${s1}$이면 A가 이긴다. B가 이기는 합을 $${s1}$이 아닌 수 하나로 정할 때, 게임이 공정해지도록 하는 수를 구하시오.`, a: `${14 - s1}`, x: xs(14 - s1, [s1 + 1, 7, 12 - s1, 13 - s1]),
            h: [`합이 $${s1}$인 경우는 $${SUMC(s1)}$가지`, '같은 경우의 수를 가진 다른 합을 찾으세요 (합 $7$을 중심으로 대칭)'], s: `$${s1}$과 $${14 - s1}$은 모두 $${SUMC(s1)}$가지 → $${14 - s1}$`, p: '합이 하나 큰 수를 고르는 실수.', v: { f: 2, s1 } };
    }
    return null;
});
X('T22-62-06', { pid: '095', name: '복원·비복원 추출 비교', d: 3, rate: 58 }, R => {
    const f = R.int(0, 2);
    const r = R.int(2, 5), b = R.int(1, 4), n = r + b;
    const wr = fr(r * r, n * n), wo = fr(r * (r - 1), n * (n - 1));
    if (f === 0)
        return { q: `빨간 공 $${r}$개, 파란 공 $${b}$개가 들어 있는 주머니에서 공을 한 개씩 두 번 꺼낸다. 두 번 모두 빨간 공일 확률을 꺼낸 공을 다시 넣는 경우와 넣지 않는 경우에서 각각 구해, (넣는 경우) $-$ (넣지 않는 경우)의 값을 구하시오.`, a: wr.sub(wo).tex(), x: xs(wr.sub(wo).tex(), [wo.sub(wr).tex(), wr.tex(), wo.tex(), fr(r, n).tex()]),
            h: [`넣는 경우: $\\dfrac{${r}}{${n}}\\times\\dfrac{${r}}{${n}}$`, `넣지 않는 경우: $\\dfrac{${r}}{${n}}\\times\\dfrac{${r - 1}}{${n - 1}}$`], s: `$${wr.tex()} - ${wo.tex()} = ${wr.sub(wo).tex()}$`, p: '넣지 않을 때도 분모를 그대로 두는 실수.', v: { f, r, b } };
    if (f === 1) {
        const p = fr(1).sub(wo);
        return { q: `빨간 공 $${r}$개, 파란 공 $${b}$개가 들어 있는 주머니에서 꺼낸 공을 다시 넣지 않고 한 개씩 두 번 꺼낼 때, 적어도 한 번은 파란 공이 나올 확률을 구하시오.`, a: p.tex(), x: xs(p.tex(), [fr(1).sub(wr).tex(), wo.tex(), fr(b, n).tex(), fr(b * (b - 1), n * (n - 1)).tex()]),
            h: ['"적어도" → 1 − (모두 빨강)', `모두 빨강 $= \\dfrac{${r}}{${n}}\\times\\dfrac{${r - 1}}{${n - 1}}$`], s: `$1 - ${wo.tex()} = ${p.tex()}$`, p: '복원 추출로 계산하는 실수.', v: { f, r, b } };
    }
    const w2 = fr(r * b, n * n), o2 = fr(r * b, n * (n - 1));
    return { q: `빨간 공 $${r}$개, 파란 공 $${b}$개에서 한 개씩 두 번 꺼낼 때, 첫 번째는 빨간 공, 두 번째는 파란 공일 확률을 꺼낸 공을 넣지 않는 경우와 넣는 경우에서 각각 구해 그 차 (넣지 않는 경우) $-$ (넣는 경우)를 구하시오.`, a: o2.sub(w2).tex(), x: xs(o2.sub(w2).tex(), [w2.sub(o2).tex(), o2.tex(), w2.tex(), fr(b, n).tex()]),
        h: ['넣지 않으면 두 번째의 전체 개수가 1 줄어듦', '파란 공 개수는 그대로'], s: `$${o2.tex()} - ${w2.tex()} = ${o2.sub(w2).tex()}$`, p: '두 번째에 파란 공 수까지 줄이는 실수.', v: { f: 2, r, b } };
});
