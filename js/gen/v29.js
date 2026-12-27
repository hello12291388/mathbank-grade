import { X, gcd } from './core.js';
import { u, xs, range } from './v23-lib.js';
const fac = n => { const m = {}; for (let p = 2; p * p <= n; p++)
    while (n % p === 0) {
        m[p] = (m[p] || 0) + 1;
        n /= p;
    } if (n > 1)
    m[n] = (m[n] || 0) + 1; return m; };
const facTex = n => Object.entries(fac(n)).map(([p, e]) => (e > 1 ? `${p}^{${e}}` : p)).join(' \\times ');
const nd = n => Object.values(fac(n)).reduce((a, e) => a * (e + 1), 1), core = n => Object.entries(fac(n)).reduce((a, [p, e]) => (e % 2 ? a * +p : a), 1), isP = n => nd(n) === 2, only25 = n => { while (n % 2 === 0)
    n /= 2; while (n % 5 === 0)
    n /= 5; return n === 1; };
const finite = (a, b) => only25(b / gcd(a, b));
const digits = (a, b, n) => { let r = a % b, d = 0; const o = []; for (let i = 0; i < n; i++) {
    r *= 10;
    d = Math.floor(r / b);
    o.push(d);
    r %= b;
} return o; };
const cyc = (a, b) => { const seen = new Map(); let r = a % b, i = 0; while (r && !seen.has(r)) {
    seen.set(r, i++);
    r = (r * 10) % b;
} return r ? [seen.get(r), i - seen.get(r)] : [i, 0]; };
const repTex = (a, b) => { const [p, c] = cyc(a, b), d = digits(a, b, p + c).join(''), t = d.slice(p); return `0.${d.slice(0, p)}${c === 1 ? `\\dot{${t}}` : `\\dot{${t[0]}}${t.slice(1, -1)}\\dot{${t.at(-1)}}`}`; };
X('T11-11-01', { name: '약수가 2개인 수의 개수', d: 2, rate: 70 }, R => {
    const a = R.int(1, 7) * 10, b = a + R.pick([10, 20, 30]), L = range(a + 1, b - 1).filter(isP);
    if (L.length < 2)
        return null;
    return { q: `$${a}$보다 크고 $${b}$보다 작은 자연수 중에서 약수가 $2$개인 수는 모두 몇 개인지 구하시오.`, a: u(L.length, '개'), x: xs(u(L.length, '개'), [u(L.length + 1, '개'), u(L.length - 1, '개'), u(L.length + 2, '개'), u(b - a - 1 - L.length, '개')]), h: ['약수가 $1$과 자기 자신뿐인 수를 무엇이라 할까요?', '약수가 $2$개인 수는 소수입니다.'], s: `약수가 $2$개인 수는 소수 → $${L.join(', ')}$ → $${L.length}$개`, p: '$1$은 약수가 $1$개라 소수가 아닙니다. 끝의 두 수는 범위에 들어가지 않습니다.', v: { a, b } };
});
X('T11-11-02', { name: '거듭제곱을 10으로 나눈 나머지', d: 3, rate: 58 }, R => {
    const a = R.pick([2, 3, 7, 8, 12, 13, 17]), n = R.int(15, 99), c = [1, 2, 3, 4].map(k => a ** k % 10), r = c[(n - 1) % 4];
    return { q: `$${a}^{${n}}$을 $10$으로 나누었을 때의 나머지를 구하시오.`, a: `${r}`, x: xs(r, [...c, a % 10 * 2 % 10, (r + 5) % 10]), h: ['$10$으로 나눈 나머지는 일의 자리의 숫자와 같습니다.', `$${a}, ${a}^2, ${a}^3, \\cdots$의 일의 자리의 숫자를 차례로 적어 보세요.`], s: `일의 자리의 숫자는 $${c.join(', ')}$이 되풀이됩니다. $${n} = 4 \\times ${Math.floor(n / 4)}${n % 4 ? ` + ${n % 4}` : ''}$이므로 나머지는 $${r}$`, p: '지수를 $4$로 나눈 나머지가 $0$일 때 첫째 수를 고르는 실수.', v: { a, n } };
});
X('T11-11-02', { name: '연속한 자연수의 곱을 소인수분해', d: 3, rate: 55 }, R => {
    const n = R.int(7, 10), e = { 2: 0, 3: 0, 5: 0, 7: 0 };
    for (let k = 2; k <= n; k++)
        for (const [p, m] of Object.entries(fac(k)))
            e[p] += m;
    const kind = 1, v = kind ? e[2] + e[3] + e[5] - 7 : e[2] + e[3] + e[5] + 7;
    return { q: `$1 \\times 2 \\times 3 \\times \\cdots \\times ${n}$을 소인수분해하면 $2^{a} \\times 3^{b} \\times 5^{c} \\times d$이다. $d$가 $5$보다 큰 소수일 때, 자연수 $a, b, c, d$에 대하여 $a + b + c ${kind ? '-' : '+'} d$의 값을 구하시오.`, a: `${v}`, x: xs(v, [v + 1, v - 1, v + 2, e[2] + e[3] + e[5]]), h: ['$4, 6, 8, 9, 10$처럼 소수가 아닌 수를 각각 소인수분해하세요.', '같은 소인수끼리 모아 지수를 더합니다.'], s: `$= 2^{${e[2]}} \\times 3^{${e[3]}} \\times 5^{${e[5]}} \\times 7$ → $a = ${e[2]}, b = ${e[3]}, c = ${e[5]}, d = 7$ → $${v}$`, p: '$4 = 2^2$, $8 = 2^3$에서 $2$를 한 번만 세는 실수.', v: { n, kind } };
});
X('T11-11-04', { name: '나누어떨어지게 하는 자연수의 개수', d: 2, rate: 66 }, R => { const n = R.pick([2, 3]) ** 2 * R.pick([5, 7, 25, 49]) * R.pick([1, 2, 3]); const k = nd(n); return { q: `$\\dfrac{${n}}{n}$이 자연수가 되도록 하는 자연수 $n$은 모두 몇 개인지 구하시오.`, a: u(k, '개'), x: xs(u(k, '개'), [u(k - 1, '개'), u(k + 1, '개'), u(k - 2, '개'), u(Object.values(fac(n)).reduce((a, b) => a + b, 0), '개')]), h: [`$${n}$을 나누어떨어지게 하는 수는 $${n}$의 무엇일까요?`, `$${n} = ${facTex(n)}$`], s: `$n$은 $${n}$의 약수 → $${n} = ${facTex(n)}$ → $${Object.values(fac(n)).map(e => `(${e} + 1)`).join('')} = ${k}$개`, p: '$1$과 자기 자신을 빼고 세는 실수.', v: { n } }; });
X('T11-11-05', { name: '제곱수가 되게 하는 두 번째로 작은 수', d: 3, rate: 54 }, R => {
    const n = R.pick([2, 3, 6, 5, 10, 7, 14, 15]) * R.pick([1, 4, 9, 25, 49]) * R.pick([1, 4]);
    if (n < 20 || n > 1000)
        return null;
    const c = core(n), v = 4 * c;
    return { q: `$${n}$에 자연수를 곱하여 어떤 자연수의 제곱이 되게 하려고 한다. 곱할 수 있는 자연수 중에서 두 번째로 작은 수를 구하시오.`, a: `${v}`, x: xs(v, [c, 2 * c, 3 * c, 9 * c]), h: [`$${n} = ${facTex(n)}$`, '모든 소인수의 지수가 짝수가 되어야 합니다.', `곱할 수는 $${c} \\times (자연수)^2$ 꼴`], s: `곱할 수는 $${c} \\times 1^2, ${c} \\times 2^2, \\cdots$ → 두 번째로 작은 수는 $${v}$`, p: `가장 작은 수 $${c}$를 답하거나 $${c}$의 $2$배를 답하는 실수.`, v: { n } };
});
X('T11-11-05', { name: '제곱수가 되게 하는 세 자리 수의 개수', d: 4, rate: 42 }, R => {
    const n = R.pick([2, 3, 5, 6, 7, 10, 15, 21]) * R.pick([4, 9, 36, 25, 16]);
    const c = core(n), L = [];
    for (let k = 1; c * k * k < 1000; k++)
        if (c * k * k >= 100)
            L.push(c * k * k);
    if (L.length < 2)
        return null;
    const v = L.length;
    return { q: `$${n}$에 자연수 $x$를 곱하면 어떤 자연수의 제곱이 된다. 이를 만족시키는 세 자리 자연수 $x$는 모두 몇 개인지 구하시오.`, a: u(v, '개'), x: xs(u(v, '개'), [u(v + 1, '개'), u(v - 1, '개'), u(v + 2, '개'), u(v + 3, '개')]), h: [`$${n} = ${facTex(n)}$`, `$x = ${c} \\times (자연수)^2$ 꼴`], s: `$x = ${c}k^2$이고 $100 \\le ${c}k^2 \\le 999$ → $x = ${L.join(', ')}$ → $${v}$개`, p: '두 자리 수나 네 자리 수까지 세는 실수.', v: { n } };
});
X('T11-11-06', { name: '약수의 개수가 같은 두 수', d: 3, rate: 56 }, R => {
    const [p, q, r] = R.shuffle([2, 3, 5, 7]), x = R.int(1, 5), A = R.pick([72, 96, 108, 200, 392, 288, 144, 400, 675, 48, 80, 112, 162, 324, 432, 648, 24, 54, 135, 60, 90, 84, 120, 180, 240, 360]);
    if (nd(A) !== 4 * (x + 1))
        return null;
    const pq = [p, q].sort((a, b) => a - b);
    return { q: `$${A}$의 약수의 개수와 $${pq[0]} \\times ${pq[1]} \\times ${r}^{x}$의 약수의 개수가 같을 때, 자연수 $x$의 값을 구하시오.`, a: `${x}`, x: xs(x, [x + 1, x + 2, x - 1 || x + 3, x + 4]), h: [`$${A} = ${facTex(A)}$`, `$${pq[0]} \\times ${pq[1]} \\times ${r}^{x}$의 약수의 개수는 $(1 + 1)(1 + 1)(x + 1)$`], s: `$${nd(A)} = 4(x + 1)$ → $x = ${x}$`, p: '지수에 $1$을 더하지 않고 곱하는 실수.', v: { A, x } };
});
X('T21-11-02', { name: '두 분수 사이의 유한소수', d: 3, rate: 52 }, R => {
    const N = R.pick([30, 60, 42, 70, 45, 90, 36, 84]), D = [2, 3, 4, 5, 6, 7, 9].filter(d => N % d === 0), a = R.pick(D), b = R.pick(D), lo = N / a, k = R.int(1, b - 1), hi = (N * k) / b;
    if (hi - lo < 6 || gcd(k, b) > 1)
        return null;
    const L = range(lo + 1, hi - 1).filter(x => finite(x, N)), v = L.length, no = R.int(0, 1);
    if (v < 2)
        return null;
    const w = no ? hi - lo - 1 - v : v;
    return { q: `$\\dfrac{1}{${a}}$과 $\\dfrac{${k}}{${b}}$ 사이에 있는 분수 중에서 분모가 $${N}$이고 유한소수로 나타낼 수 ${no ? '없는' : '있는'} 분수는 모두 몇 개인지 구하시오. (단, 분자는 자연수이다.)`, a: u(w, '개'), x: xs(u(w, '개'), [u(w + 1, '개'), u(w - 1, '개'), u(hi - lo - 1 - w, '개'), u(w + 2, '개')]), h: [`$\\dfrac{1}{${a}} = \\dfrac{${lo}}{${N}}$, $\\dfrac{${k}}{${b}} = \\dfrac{${hi}}{${N}}$`, '기약분수로 고쳤을 때 분모의 소인수가 $2$나 $5$뿐이어야 유한소수입니다.'], s: `분자는 $${lo + 1}$부터 $${hi - 1}$까지 $${hi - lo - 1}$개. 유한소수가 되는 분자는 $${L.join(', ')}$의 $${v}$개${no ? ` → $${hi - lo - 1} - ${v} = ${w}$개` : ''}`, p: '양 끝의 두 분수까지 세는 실수.', v: { N, lo, hi, no } };
});
X('T21-11-03', { name: '순환마디의 숫자의 개수', d: 2, rate: 68 }, R => {
    const f = () => { const b = R.pick([3, 6, 7, 9, 11, 12, 13, 15, 18, 22, 27, 30, 33, 37, 41]), a = R.int(1, b - 1); return gcd(a, b) === 1 ? [a, b] : null; }, A = f(), B = f();
    if (!A || !B || A[1] === B[1])
        return null;
    const x = cyc(...A)[1], y = cyc(...B)[1], v = x + y;
    return { q: `두 분수 $\\dfrac{${A[0]}}{${A[1]}}$, $\\dfrac{${B[0]}}{${B[1]}}$을 소수로 나타낼 때, 순환마디를 이루는 숫자의 개수를 각각 $x$, $y$라 하자. $x + y$의 값을 구하시오.`, a: `${v}`, x: xs(v, [v + 1, v - 1 || v + 3, v + 2, x * y]), h: ['분자를 분모로 나누면서 같은 나머지가 다시 나오는 곳을 찾으세요.', '소수점 아래에서 되풀이되지 않는 숫자는 순환마디가 아닙니다.'], s: `$${repTex(...A)}$ → $x = ${x}$, $${repTex(...B)}$ → $y = ${y}$ → $x + y = ${v}$`, p: '되풀이되기 전의 숫자까지 순환마디로 세는 실수.', v: { A, B } };
});
X('T21-11-03', { name: '여러 자리의 숫자의 합', d: 3, rate: 60 }, R => {
    const b = R.pick([7, 13, 27, 37, 41, 21]), a = R.int(1, b - 1), g = R.int(3, 9), P = [g, 2 * g, 3 * g];
    if (gcd(a, b) > 1)
        return null;
    const D = digits(a, b, 3 * g), t = P.map(i => D[i - 1]), v = t[0] + t[1] + t[2], c = cyc(a, b)[1];
    if (g % c === 0)
        return null;
    return { q: `분수 $\\dfrac{${a}}{${b}}$를 소수로 나타낼 때, 소수점 아래 $n$번째 자리의 숫자를 $x_n$이라 하자. $x_{${P[0]}} + x_{${P[1]}} + x_{${P[2]}}$의 값을 구하시오.`, a: `${v}`, x: xs(v, [v + 1, v - 1, v + 3, D[0] + D[1] + D[2]]), h: [`$\\dfrac{${a}}{${b}} = ${repTex(a, b)}$`, `순환마디의 숫자가 $${c}$개이므로 자리 번호를 $${c}$로 나눈 나머지를 봅니다.`], s: `$x_{${P[0]}} = ${t[0]}, x_{${P[1]}} = ${t[1]}, x_{${P[2]}} = ${t[2]}$ → $${v}$`, p: '나머지가 $0$일 때 순환마디의 첫 숫자를 고르는 실수 (마지막 숫자입니다).', v: { a, b, P } };
});
X('T21-11-03', { name: '두 분수의 n번째 자리 숫자', d: 4, rate: 48 }, R => {
    const f = () => { const b = R.pick([7, 13, 27, 37, 41, 11]), a = R.int(1, b - 1); return [a, b]; }, A = f(), B = f(), n = R.pick([50, 100, 200, 500, 1000, 2000]) + R.int(0, 6);
    if (A[1] === B[1])
        return null;
    const x = digits(...A, n).at(-1), y = digits(...B, n).at(-1);
    if (!x)
        return null;
    const v = 10 * x + y, cs = [cyc(...A)[1], cyc(...B)[1]];
    return { q: `두 분수 $\\dfrac{${A[0]}}{${A[1]}}$, $\\dfrac{${B[0]}}{${B[1]}}$을 소수로 나타낼 때, 소수점 아래 $${n}$번째 자리의 숫자를 각각 $a$, $b$라 하자. $10a + b$의 값을 구하시오.`, a: `${v}`, x: xs(v, [10 * y + x, x + y, v + 1, v + 10]), h: [`$${repTex(...A)}$, $${repTex(...B)}$`, `순환마디의 숫자는 각각 $${cs[0]}$개, $${cs[1]}$개`], s: `$${n}$을 $${cs[0]}$으로 나눈 나머지 $${n % cs[0]}$ → $a = ${x}$, $${cs[1]}$로 나눈 나머지 $${n % cs[1]}$ → $b = ${y}$ → $${v}$`, p: '$a$와 $b$의 자리를 바꾸는 실수.', v: { A, B, n } };
});
const SQ = [4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144, 169, 196, 225, 256, 289, 324], SQ4 = [16, 81, 256, 625];
X('T31-11-01', { name: '양의 제곱근과 음의 제곱근', d: 2, rate: 74 }, R => { const A = R.pick(SQ), B = R.pick(SQ); if (A === B)
    return null; const a = Math.sqrt(A), b = Math.sqrt(B), v = a + b; return { q: `$${A}$의 양의 제곱근을 $a$, $${B}$의 음의 제곱근을 $b$라 할 때, $a - b$의 값을 구하시오.`, a: `${v}`, x: xs(v, [a - b, -v, b - a, v + 1]), h: ['$b$는 음수입니다.', `$a = ${a}$, $b = -${b}$`], s: `$${a} - (-${b}) = ${v}$`, p: '$b$를 양수로 두고 빼는 실수.', v: { A, B } }; });
X('T31-11-01', { name: '제곱한 수와 근호 안의 수의 제곱근', d: 2, rate: 66 }, R => { const n = R.int(2, 15), M = R.pick(SQ4), r = Math.round(M ** 0.25), v = n - r; return { q: `$(-${n})^2$의 양의 제곱근을 $A$, $\\sqrt{${M}}$의 음의 제곱근을 $B$라 할 때, $A + B$의 값을 구하시오.`, a: `${v}`, x: xs(v, [n + r, -n - r, n - r * r, r - n]), h: [`$(-${n})^2 = ${n * n}$`, `$\\sqrt{${M}} = ${r * r}$이므로 $${r * r}$의 제곱근을 구합니다.`], s: `$A = ${n}$, $B = -${r}$ → $A + B = ${v}$`, p: `$\\sqrt{${M}}$의 제곱근을 $${M}$의 제곱근으로 착각하는 실수.`, v: { n, M } }; });
X('T31-11-01', { name: '제곱근의 제곱', d: 2, rate: 72 }, R => { const a = R.int(2, 30), b = R.int(2, 30); if (a === b || SQ.includes(a) || SQ.includes(b))
    return null; const v = a - b; return { q: `$${a}$의 제곱근을 $a$, $${b}$의 제곱근을 $b$라 할 때, $a^2 - b^2$의 값을 구하시오.`, a: `${v}`, x: xs(v, [-v, a + b, a * a - b * b, v + 1]), h: ['$x$가 $k$의 제곱근이면 $x^2 = k$'], s: `$a^2 = ${a}$, $b^2 = ${b}$ → $${v}$`, p: '제곱근을 구한 뒤 다시 제곱하면서 부호를 틀리는 실수.', v: { a, b } }; });
X('T31-11-01', { name: '제곱근이 정해진 값이 되는 수', d: 3, rate: 56 }, R => { const m = R.pick([2, 3, 4, 5]), c = R.int(1, 9), b = R.nz(-9, 9); if ((c - b) % m || (-c - b) % m)
    return null; const p = (c - b) / m, q = (-c - b) / m, v = p + q; return { q: `$\\sqrt{(${m}a ${b < 0 ? '-' : '+'} ${Math.abs(b)})^2} = ${c}$를 만족시키는 모든 수 $a$의 값의 합을 구하시오.`, a: `${v}`, x: xs(v, [p, q, -v, p - q]), h: [`$\\sqrt{A^2} = ${c}$이면 $A = ${c}$ 또는 $A = -${c}$`], s: `$${m}a ${b < 0 ? '-' : '+'} ${Math.abs(b)} = \\pm ${c}$ → $a = ${p}$ 또는 $a = ${q}$ → 합 $${v}$`, p: '$A = -$의 경우를 빠뜨리는 실수.', v: { m, b, c } }; });
X('T31-11-02', { name: '자연수가 되게 하는 두 번째로 작은 수', d: 3, rate: 58 }, R => { const n = R.pick([2, 3, 5, 6, 7, 10]) * R.pick([1, 4, 9, 16, 25, 36]); if (n < 8)
    return null; const c = core(n), v = 4 * c; return { q: `$\\sqrt{${n}n}$이 자연수가 되도록 하는 자연수 $n$의 값 중에서 두 번째로 작은 수를 구하시오.`, a: `${v}`, x: xs(v, [c, 2 * c, 9 * c, 3 * c]), h: [`$${n} = ${facTex(n)}$`, `$n = ${c} \\times (자연수)^2$ 꼴`], s: `$n = ${c}, ${v}, ${9 * c}, \\cdots$ → 두 번째로 작은 수는 $${v}$`, p: '가장 작은 수를 답하는 실수.', v: { n } }; });
X('T31-11-02', { name: '근호 밖으로 꺼낸 꼴로 만들기', d: 4, rate: 44 }, R => {
    const k = R.pick([2, 3, 5, 6, 7]), n = R.pick([2, 3, 5, 6, 7, 10]) * R.pick([4, 9, 16, 25, 36]);
    let m = 0, t = 0;
    for (m = 1; m < 5000; m++)
        if ((n * m) % k === 0 && Number.isInteger(Math.sqrt((n * m) / k))) {
            t = Math.sqrt((n * m) / k);
            break;
        }
    if (!t || m === 1 || m > 120)
        return null;
    const v = m + t;
    return { q: `$\\sqrt{${n}m} = n\\sqrt{${k}}$를 만족시키는 자연수 $m$, $n$에 대하여 $m + n$의 값 중 가장 작은 값을 구하시오.`, a: `${v}`, x: xs(v, [v + 1, m, t, m * t]), h: [`$${n} = ${facTex(n)}$`, `양변을 제곱하면 $${n}m = ${k}n^2$`, `$${n}m$을 소인수분해했을 때 $${k}$를 뺀 나머지가 제곱수여야 합니다.`], s: `가장 작은 $m = ${m}$일 때 $\\sqrt{${n * m}} = ${t}\\sqrt{${k}}$ → $m + n = ${v}$`, p: `$\\sqrt{${n}m}$을 자연수로 만드는 $m$을 구하는 실수.`, v: { N: n, k } };
});
X('T31-11-03', { name: '가장 큰 정수가 되게 하는 수', d: 3, rate: 60 }, R => { const n = R.int(30, 320), r = Math.floor(Math.sqrt(n - 1)), v = n - r * r; if (Number.isInteger(Math.sqrt(n)))
    return null; return { q: `$\\sqrt{${n} - x}$가 가장 큰 정수가 되도록 하는 자연수 $x$의 값을 구하시오.`, a: `${v}`, x: xs(v, [v + 1, n - (r - 1) ** 2, r, v - 1 || v + 2]), h: [`$${n}$보다 작은 제곱수 중 가장 큰 수를 찾으세요.`, `$${r}^2 = ${r * r}$`], s: `$${n} - x = ${r * r}$ → $x = ${v}$`, p: `가장 큰 정수 $${r}$을 답하는 실수.`, v: { n } }; });
X('T31-11-03', { name: '정수가 되게 하는 수의 합', d: 4, rate: 46 }, R => {
    const b = R.pick([2, 3, 5, 6, 8, 10, 12, 18]), a = R.pick([36, 64, 72, 81, 100, 120, 144, 150, 180, 196, 225]), L = [];
    for (let n = 1; a - b * n >= 0; n++)
        if (Number.isInteger(Math.sqrt(a - b * n)))
            L.push(n);
    if (L.length < 2 || L.length > 6)
        return null;
    const v = L.reduce((p, q) => p + q, 0), z = a % b === 0;
    return { q: `$\\sqrt{${a} - ${b}n}$이 정수가 되도록 하는 모든 자연수 $n$의 값의 합을 구하시오.`, a: `${v}`, x: xs(v, [z ? v - a / b : v + 1, v - L[0], L.length, v + 2]), h: [`$${a} - ${b}n$은 $${a}$보다 작은 $0$ 또는 제곱수여야 합니다.`, '$0$도 정수입니다.'], s: `$n = ${L.join(', ')}$ → 합 $${v}$`, p: '$\\sqrt{0} = 0$도 정수라는 것을 빠뜨리는 실수.', v: { a, b } };
});
