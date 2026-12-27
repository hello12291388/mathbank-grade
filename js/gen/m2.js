import { U, S, T, LG, fr, gcd, C, sum, sg, lead, poly, lin, mono, deg, svg, lab, txt, ln, TRIPLES } from './core.js';
U('중2-1', 'Ⅰ. 수와 식의 계산', '1. 유리수와 순환소수', '정수');
S('순환소수와 유한소수', '기약분수의 분모의 소인수가 $2$나 $5$뿐 → 유한소수\n$0.a\\dot{b}\\dot{c} = \\dfrac{abc - a}{990}$ (순환마디 자릿수만큼 9, 비순환 자릿수만큼 0)');
const dot1 = s => s.length === 1 ? `\\dot{${s}}` : `\\dot{${s[0]}}${s.slice(1, -1)}\\dot{${s[s.length - 1]}}`;
T('순환소수를 분수로 나타내기', { d: 1, rate: 83, core: 1, calc: 1 }, (R, o) => {
    const ip = R.int(0, o.k === 2 ? 3 : 1), nr = o.k === 0 ? R.pick(['', String(R.int(1, 9))]) : String(R.int(1, 9));
    const rp = String(R.int(o.k === 2 ? 10 : 1, o.k === 2 ? 99 : 9));
    if (/^(\d)\1$/.test(rp))
        return null;
    const all = BigInt(`${ip}${nr}${rp}`), sub = BigInt(`${ip}${nr}` || '0');
    const den = Number('9'.repeat(rp.length) + '0'.repeat(nr.length));
    const v = fr(Number(all - sub), den);
    const dec = `${ip}.${nr}${dot1(rp)}`;
    return { q: `순환소수 $${dec}$를 기약분수로 나타내시오.`, a: v.tex(), x: [fr(Number(all), den).tex(), fr(Number(all - sub), den * 10).tex(), v.add(fr(1, den)).tex(), fr(Number(all - sub), Number('9'.repeat(rp.length + nr.length))).tex()], h: ['분모: 순환마디 자릿수만큼 9, 소수점 아래 비순환 자릿수만큼 0', `분자: (전체 숫자) − (순환하지 않는 부분) = $${all} - ${sub}$`, '약분 잊지 말기'], s: `$\\dfrac{${all} - ${sub}}{${den}} = \\dfrac{${all - sub}}{${den}} = ${v.tex()}$`, p: '분자에서 비순환 부분을 빼지 않는 실수.' };
});
T('유한소수가 되도록 하는 수', { d: 2, rate: 74, core: 1 }, (R, o) => {
    const a = R.int(0, 3), b = R.int(0, 2), m = R.pick([3, 7, 9, 21, 11]);
    const N = 2 ** a * 5 ** b * m;
    if (o.k === 1) {
        const lo = R.int(1, 30), hi = lo + R.int(40, 90);
        const c = Math.floor(hi / m) - Math.floor((lo - 1) / m);
        return { q: `분수 $\\dfrac{x}{${N}}$를 소수로 나타내면 유한소수가 될 때, $${lo}$ 이상 $${hi}$ 이하의 자연수 $x$의 개수를 구하시오.`, a: `${c}`, x: [c + 1, c - 1 || c + 2, Math.floor((hi - lo) / 3), c * 2], h: [`$${N} = ${[a ? `2^{${a}}` : '', b ? `5^{${b}}` : '', m].filter(Boolean).join('\\times')}$`, `$x$는 $${m}$의 배수`, '범위 안 배수의 개수'], s: `$x$는 $${m}$의 배수 → ${c}개`, p: `$${m}$을 소인수분해해야 하는 경우(예: 9, 21)를 놓치는 실수.` };
    }
    return { q: `분수 $\\dfrac{a}{${N}}$를 소수로 나타내면 유한소수가 될 때, 가장 작은 자연수 $a$의 값을 구하시오.`, a: `${m}`, x: [m * 2, N, 2 ** a * 5 ** b, m + 1], h: ['분모를 소인수분해', '2와 5 이외의 소인수를 약분해야 한다', `$a$는 $${m}$의 배수`], s: `$${N} = ${[a ? `2^{${a}}` : '', b ? `5^{${b}}` : '', m].filter(Boolean).join('\\times')}$ → $a = ${m}$`, p: '분모 전체를 답으로 쓰는 실수.' };
});
T('순환소수의 n번째 자리 숫자', { d: 3, rate: 62 }, (R, o) => {
    const den = R.pick([7, 13, 27, 37, 11]), num = R.int(1, den - 1);
    if (gcd(num, den) !== 1)
        return null;
    const digits = [];
    let r = num;
    for (let i = 0; i < 40; i++) {
        r *= 10;
        digits.push(Math.floor(r / den));
        r %= den;
    }
    let per = 1;
    while (per < 20 && !digits.slice(0, 20).every((d, i) => d === digits[i % per]))
        per++;
    const n = R.int(30, o.k === 2 ? 2026 : 100);
    const dg = digits[(n - 1) % per];
    if (o.k === 1) {
        const sumN = sum(Array.from({ length: n }, (_, i) => digits[i % per]));
        return { q: `분수 $\\dfrac{${num}}{${den}}$을 소수로 나타낼 때, 소수점 아래 첫째 자리부터 제$${n}$자리까지의 숫자의 합을 구하시오.`, a: `${sumN}`, x: [sumN + dg, sumN - dg, sum(digits.slice(0, per)) * Math.floor(n / per), sumN + 1], h: [`순환마디: $${digits.slice(0, per).join('')}$ (${per}자리)`, `$${n} = ${per}\\times${Math.floor(n / per)} + ${n % per}$`, '마디의 합 × 반복 횟수 + 나머지'], s: `마디 합 $${sum(digits.slice(0, per))}$ × ${Math.floor(n / per)} + 앞 ${n % per}자리 합 = ${sumN}`, p: '나머지 자리의 숫자를 잘못 고르는 실수.' };
    }
    return { q: `분수 $\\dfrac{${num}}{${den}}$을 소수로 나타낼 때, 소수점 아래 $${n}$번째 자리의 숫자를 구하시오.`, a: `${dg}`, x: [digits[n % per], digits[(n + 1) % per], (dg + 1) % 10, digits[0]], h: ['나눗셈으로 순환마디를 찾자', `순환마디 $${digits.slice(0, per).join('')}$, ${per}자리`, `$${n} \\div ${per}$의 나머지 $${n % per}$`], s: `나머지 ${n % per || per} → 마디의 ${n % per || per}번째 숫자 $${dg}$`, p: '나머지가 0이면 마디의 마지막 숫자!' };
});
U('중2-1', 'Ⅰ. 수와 식의 계산', '2. 식의 계산', '대수');
S('지수법칙과 다항식의 계산', '$a^m a^n = a^{m+n}$, $(a^m)^n = a^{mn}$, $(ab)^n = a^n b^n$\n$a^m \\div a^n = a^{m-n}$ ($m > n$)\n괄호 앞 $-$: 모든 항의 부호를 바꾼다.');
T('지수법칙 계산', { d: 1, rate: 84, core: 1, calc: 1 }, LG('exp-law', 1, 2, 2));
T('지수가 미지수인 등식', { d: 3, rate: 60 }, LG('exp-law', 3, 3, 4));
T('거듭제곱 수의 자릿수', { d: 3, rate: 58, core: 1 }, (R, o) => {
    const a = R.int(4, 15), b = a + R.int(1, 6), c = R.pick([1, 3, 7, 9]);
    const n = String(BigInt(2) ** BigInt(a) * BigInt(5) ** BigInt(b) * BigInt(c)).length;
    return { q: `$2^{${a}}\\times5^{${b}}${c > 1 ? `\\times${c}` : ''}$은 몇 자리의 자연수인지 구하시오.`, a: `${n}`, x: [n + 1, n - 1, a + b, b + 1], h: ['$2\\times5 = 10$ 짝을 만들자', `$10^{${a}}\\times5^{${b - a}}${c > 1 ? `\\times${c}` : ''}$`, `$5^{${b - a}}${c > 1 ? `\\times${c}` : ''} = ${5 ** (b - a) * c}$`], s: `$= ${5 ** (b - a) * c}\\times10^{${a}}$ → $${String(5 ** (b - a) * c).length} + ${a} = ${n}$자리`, p: '$a + b$자리로 답하는 실수.' };
});
T('단항식의 곱셈과 나눗셈', { d: 2, rate: 76, core: 1, calc: 1 }, (R, o) => {
    const c1 = R.nz(-4, 4), e1 = R.int(1, 3), f1 = R.int(1, 3), k = R.int(2, 3), c2 = R.nz(-6, 6), e2 = R.int(1, 4), f2 = R.int(0, 2), c3 = R.nz(-3, 3), e3 = R.int(0, 2), f3 = R.int(1, 2);
    const C0 = fr(c1 ** k * c3, c2), X = e1 * k - e2 + e3, Y = f1 * k - f2 + f3;
    if (X < 0 || Y < 0)
        return null;
    return { q: `$(${mono(c1, { x: e1, y: f1 })})^{${k}} \\div ${mono(c2, { x: e2, y: f2 }).startsWith('-') ? `(${mono(c2, { x: e2, y: f2 })})` : mono(c2, { x: e2, y: f2 })} \\times ${mono(c3, { x: e3, y: f3 }).startsWith('-') ? `(${mono(c3, { x: e3, y: f3 })})` : mono(c3, { x: e3, y: f3 })}$를 간단히 하시오.`, a: mono(C0, { x: X, y: Y }), x: [mono(C0.neg(), { x: X, y: Y }), mono(C0, { x: X + 1, y: Y }), mono(fr(c1 * k * c3, c2), { x: X, y: Y }), mono(C0, { x: X, y: Y + 1 })], h: ['괄호의 거듭제곱 먼저: 계수도 거듭제곱', '나눗셈은 역수의 곱', '계수끼리, 문자끼리 계산'], s: `$(${mono(c1, { x: e1, y: f1 })})^{${k}} = ${mono(c1 ** k, { x: e1 * k, y: f1 * k })}$\n$= ${mono(C0, { x: X, y: Y })}$`, p: '거듭제곱에서 계수를 빠뜨리는 실수.' };
});
T('다항식의 덧셈과 뺄셈', { d: 1, rate: 83, calc: 1 }, (R, o) => {
    const A = [R.nz(-5, 5), R.nz(-7, 7), R.int(-9, 9)], B = [R.nz(-5, 5), R.nz(-7, 7), R.int(-9, 9)], k = o.k === 2 ? R.int(2, 3) : 1;
    const Rr = A.map((a, i) => a * k - B[i]);
    if (Rr[0] === 0)
        return null;
    return { q: `$${k > 1 ? k : ''}(${poly(A)}) - (${poly(B)})$를 간단히 하면 $ax^2 + bx + c$일 때, $a + b + c$의 값을 구하시오.`, a: `${sum(Rr)}`, x: [sum(A.map((a, i) => a * k + B[i])), sum(Rr) + 2 * B[2], -sum(Rr), sum(Rr) + 1], h: ['괄호를 풀 때 빼는 쪽은 부호를 모두 바꾼다', '동류항끼리 정리', `결과: $${poly(Rr)}$`], s: `$${poly(Rr)}$ → $${Rr.join(' + ').replace(/\+ -/g, '- ')} = ${sum(Rr)}$`, p: '두 번째 괄호의 상수항 부호를 그대로 두는 실수.' };
});
T('다항식과 단항식의 곱셈·나눗셈', { d: 2, rate: 75, calc: 1 }, (R, o) => {
    const m = R.nz(-4, 4), a = R.nz(-5, 5), b = R.nz(-5, 5), c = R.int(-6, 6);
    if (o.k === 1) {
        const d = R.nz(-3, 3);
        const P = [a * d, b * d];
        return { q: `$(${lin([[P[0] * 2, 'x^{2}y'], [P[1] * 2, 'xy^{2}']])}) \\div ${d < 0 ? `(${mono(2 * d, { x: 1, y: 1 })})` : mono(2 * d, { x: 1, y: 1 })}$를 간단히 하시오.`, a: lin([[a, 'x'], [b, 'y']]), x: [lin([[-a, 'x'], [-b, 'y']]), lin([[a, 'y'], [b, 'x']]), lin([[a * 2, 'x'], [b, 'y']]), lin([[a, 'x'], [-b, 'y']])], h: ['각 항을 단항식으로 나눈다', '계수끼리, 문자끼리', '부호 주의'], s: `$= ${lin([[a, 'x'], [b, 'y']])}$`, p: '첫 항만 나누는 실수.' };
    }
    return { q: `$${m === -1 ? '-' : m}x(${lin([[a, 'x'], [b, 'y'], [c, '']])})$를 전개하시오.`, a: lin([[m * a, 'x^{2}'], [m * b, 'xy'], [m * c, 'x']]), x: [lin([[m * a, 'x^{2}'], [b, 'xy'], [c, 'x']]), lin([[m * a, 'x'], [m * b, 'xy'], [m * c, 'x']]), lin([[-m * a, 'x^{2}'], [-m * b, 'xy'], [-m * c, 'x']]), lin([[m * a, 'x^{2}'], [m * b, 'y'], [m * c, '']])], h: ['분배법칙: 각 항에 곱한다', `$${m}x \\times ${lead(a, 'x')}$`, '부호와 지수 확인'], s: `$= ${lin([[m * a, 'x^{2}'], [m * b, 'xy'], [m * c, 'x']])}$`, p: '상수항에 $x$를 곱하지 않는 실수.' };
});
T('식의 대입', { d: 2, rate: 73 }, (R, o) => {
    const A = [R.nz(-3, 4), R.nz(-3, 3)], B = [R.nz(-3, 3), R.nz(-4, 4)], p = R.nz(-3, 3), q = R.nz(-3, 3);
    const X = p * A[0] - q * B[0], Y = p * A[1] - q * B[1];
    return { q: `$A = ${lin([[A[0], 'x'], [A[1], 'y']])}$, $B = ${lin([[B[0], 'x'], [B[1], 'y']])}$일 때, $${lead(p, 'A')} ${sg(-q, 'B')}$를 $x, y$에 대한 식으로 나타내면 $ax + by$이다. $a - b$의 값을 구하시오.`, a: `${X - Y}`, x: [X + Y, Y - X, p * A[0] + q * B[0] - Y, X - Y + 2], h: ['$A$, $B$에 괄호를 씌워 대입', `$${p}(${lin([[A[0], 'x'], [A[1], 'y']])}) ${q >= 0 ? '-' : '+'} ${Math.abs(q)}(${lin([[B[0], 'x'], [B[1], 'y']])})$`, '전개 후 동류항 정리'], s: `$= ${lin([[X, 'x'], [Y, 'y']])}$ → $a - b = ${X - Y}$`, p: '괄호 없이 대입해 일부 항만 곱하는 실수.' };
});
U('중2-1', 'Ⅱ. 부등식과 연립방정식', '1. 일차부등식', '대수');
S('일차부등식', '양변에 음수를 곱하거나 나누면 부등호 방향이 바뀐다.\n$a < x < b$이면 $pa + q < px + q < pb + q$ ($p > 0$)');
T('부등식의 성질과 식의 값의 범위', { d: 2, rate: 72, core: 1 }, (R, o) => {
    const lo = R.int(-6, 0), hi = R.int(1, 6), p = R.nz(-4, 4), q = R.int(-6, 6);
    const A = p * lo + q, B = p * hi + q;
    const mn = Math.min(A, B), mx = Math.max(A, B);
    const loIn = p > 0 ? true : false;
    const cnt = mx - mn;
    return { q: `$${lo} \\le x < ${hi}$일 때, $${lead(p, 'x')} ${sg(q)}$의 값이 될 수 있는 정수의 개수를 구하시오.`, a: `${cnt}`, x: [cnt + 1, cnt - 1, hi - lo, cnt + 2], h: ['각 변에 같은 수를 곱하고 더한다', p < 0 ? '음수를 곱하면 부등호 방향이 바뀐다!' : '양수를 곱하면 방향 유지', `${loIn ? `$${A} \\le ${lead(p, 'x')} ${sg(q)} < ${B}$` : `$${B} < ${lead(p, 'x')} ${sg(q)} \\le ${A}$`}`], s: `범위: ${loIn ? `$${A} \\le y < ${B}$` : `$${B} < y \\le ${A}$`} → 정수 ${cnt}개`, p: '음수를 곱할 때 부등호 방향과 등호 위치를 함께 바꾸지 않는 실수.' };
});
T('일차부등식의 풀이', { d: 1, rate: 82, core: 1, calc: 1 }, LG('ineq', 1, 2, 2));
T('해가 주어진 부등식의 계수', { d: 3, rate: 56 }, LG('ineq', 3, 3, 4));
T('일차부등식의 활용', { d: 3, rate: 62, core: 1 }, (R, o) => {
    const a = R.int(6, 12) * 100, b = R.int(3, a / 100 - 1) * 100, n = R.int(12, 25), M = b * n + (a - b) * R.int(3, n - 2) + R.int(0, a - b - 1);
    const mx = Math.floor((M - b * n) / (a - b));
    if (o.k === 1) {
        const fee = R.int(3, 8) * 1000, d = R.pick([20, 25, 30]), m = R.int(20, 40);
        const min = Math.floor(m * (100 - d) / 100) + 1;
        return { q: `어느 박물관의 입장료는 한 사람당 $${fee}$원이고, $${m}$명 이상의 단체는 입장료의 $${d}\\%$를 할인해 준다. $${m}$명 미만의 단체가 입장할 때, 몇 명 이상이면 $${m}$명의 단체 입장권을 사는 것이 유리한지 구하시오.`, a: `${min}명`, x: [`${min - 1}명`, `${min + 1}명`, `${m - 1}명`, `${Math.floor(m * d / 100)}명`], h: ['$x$명의 입장료 > 단체 입장료', `$${fee}x > ${fee}\\times${m}\\times\\dfrac{${100 - d}}{100}$`, `$x > ${fr(m * (100 - d), 100).tex()}$`], s: `$x > ${fr(m * (100 - d), 100).tex()}$ → 최소 ${min}명`, p: '"유리하다"는 등호를 포함하지 않는다 (같으면 차이 없음).' };
    }
    return { q: `한 개에 $${a}$원인 사과와 한 개에 $${b}$원인 귤을 합하여 $${n}$개 사려고 한다. 전체 금액이 $${M}$원 이하가 되게 하려면 사과는 최대 몇 개까지 살 수 있는지 구하시오.`, a: `${mx}개`, x: [`${mx + 1}개`, `${mx - 1}개`, `${n - mx}개`, `${Math.floor(M / a)}개`], h: [`사과 $x$개, 귤 $(${n} - x)$개`, `$${a}x + ${b}(${n} - x) \\le ${M}$`, `$${a - b}x \\le ${M - b * n}$`], s: `$x \\le ${fr(M - b * n, a - b).tex()}$ → 최대 ${mx}개`, p: '"이하"이므로 정수 부분까지 가능.' };
});
U('중2-1', 'Ⅱ. 부등식과 연립방정식', '2. 연립일차방정식', '대수');
S('연립방정식', '가감법·대입법으로 한 문자를 소거\n$\\dfrac{a}{a\'} = \\dfrac{b}{b\'} = \\dfrac{c}{c\'}$ → 해가 무수히 많다\n$\\dfrac{a}{a\'} = \\dfrac{b}{b\'} \\ne \\dfrac{c}{c\'}$ → 해가 없다');
T('연립방정식의 풀이', { d: 1, rate: 82, core: 1, calc: 1 }, LG('simul', 1, 2, 2));
T('해가 주어진 연립방정식의 계수', { d: 3, rate: 58 }, LG('simul', 3, 3, 4));
T('해가 무수히 많은·없는 연립방정식', { d: 3, rate: 60, core: 1 }, (R, o) => {
    const k = R.nz(-3, 3), a = R.nz(-4, 4), b = R.nz(-4, 4), c = R.int(-6, 6);
    if (o.k === 1) {
        return { q: `연립방정식 $\\begin{cases} ${lead(a, 'x')} ${sg(b, 'y')} = ${c} \\\\ ${lead(k * a, 'x')} + my = n \\end{cases}$의 해가 없을 때, 상수 $m$의 값과 $n$이 될 수 없는 값의 합을 구하시오.`, a: `${k * b + k * c}`, x: [k * b, k * c, k * b - k * c, b + c], h: ['해가 없다 = 두 직선이 평행', `$x$의 계수 비가 $${k}$배 → $m = ${k * b}$`, `$n = ${k * c}$이면 일치 (해 무수히) → 제외`], s: `$m = ${k * b}$, $n \\ne ${k * c}$ → 합 $${k * b + k * c}$`, p: '해가 무수히 많을 조건과 혼동.' };
    }
    return { q: `연립방정식 $\\begin{cases} ${lead(a, 'x')} ${sg(b, 'y')} = ${c} \\\\ px ${sg(k * b, 'y')} = q \\end{cases}$의 해가 무수히 많을 때, 상수 $p, q$에 대하여 $p + q$의 값을 구하시오.`, a: `${k * a + k * c}`, x: [k * a - k * c, a + c, k * a, k * c], h: ['해가 무수히 많다 = 두 식이 같은 직선', `$y$의 계수 비 $= ${k}$`, `$p = ${k * a}$, $q = ${k * c}$`], s: `둘째 식 = 첫째 식 × ${k} → $p = ${k * a},\\ q = ${k * c}$ → $${k * a + k * c}$`, p: '해가 없을 조건(상수항만 다름)과 혼동.' };
});
T('연립방정식 활용: 자릿수', { d: 3, rate: 64 }, (R, o) => {
    const a = R.int(1, 8), b = R.int(a + 1, 9);
    return { q: `두 자리 자연수의 각 자리 숫자의 합은 $${a + b}$이고, 십의 자리 숫자와 일의 자리 숫자를 바꾼 수는 처음 수보다 $${9 * (b - a)}$만큼 크다. 처음 수를 구하시오.`, a: `${10 * a + b}`, x: [10 * b + a, 10 * a + b + 9, a * b, 10 * (a + 1) + b - 1], h: ['처음 수 $10x + y$', `$x + y = ${a + b}$`, `$(10y + x) - (10x + y) = ${9 * (b - a)}$`], s: `$y - x = ${b - a}$, $x + y = ${a + b}$ → $x = ${a}, y = ${b}$ → $${10 * a + b}$`, p: '바뀐 수를 답하는 실수.' };
});
T('연립방정식 활용: 거리·속력', { d: 3, rate: 60, core: 1 }, (R, o) => {
    const v1 = R.int(2, 5), v2 = R.int(v1 + 2, 12), t1 = fr(R.int(1, 4), 2), t2 = fr(R.int(1, 4), 2);
    const D = t1.mul(v1).add(t2.mul(v2)), T0 = t1.add(t2);
    return { q: `$${D.tex()}\\,\\text{km}$ 떨어진 곳까지 가는데 처음에는 시속 $${v1}\\,\\text{km}$로 걷다가 나중에는 시속 $${v2}\\,\\text{km}$로 달려서 모두 $${T0.tex()}$시간이 걸렸다. 걸어간 거리를 구하시오.`, a: `${t1.mul(v1).tex()}\\,\\text{km}`, x: [`${t2.mul(v2).tex()}\\,\\text{km}`, `${t1.tex()}\\,\\text{km}`, `${t1.mul(v2).tex()}\\,\\text{km}`, `${D.sub(1).tex()}\\,\\text{km}`], h: ['걸은 거리 $x$, 달린 거리 $y$', `$x + y = ${D.tex()}$`, `$\\dfrac{x}{${v1}} + \\dfrac{y}{${v2}} = ${T0.tex()}$`], s: `연립하여 풀면 $x = ${t1.mul(v1).tex()},\\ y = ${t2.mul(v2).tex()}$`, p: '시간 식에서 속력을 곱하는 실수.' };
});
T('연립방정식 활용: 개수와 금액', { d: 2, rate: 70 }, (R, o) => {
    const a = R.int(3, 9) * 100, b = R.int(a / 100 + 1, 15) * 100, x = R.int(2, 12), y = R.int(2, 12);
    return { q: `한 개에 $${a}$원인 연필과 한 개에 $${b}$원인 볼펜을 합하여 $${x + y}$개를 사고 $${a * x + b * y}$원을 냈다. 볼펜은 몇 개 샀는지 구하시오.`, a: `${y}`, x: [x, y + 1, y - 1 || y + 2, x + y], h: ['연필 $x$, 볼펜 $y$개', `$x + y = ${x + y}$`, `$${a}x + ${b}y = ${a * x + b * y}$`], s: `$(${b} - ${a})y = ${a * x + b * y} - ${a}\\times${x + y}$ → $y = ${y}$`, p: '연필 개수를 답하는 실수.' };
});
U('중2-1', 'Ⅲ. 일차함수', '1. 일차함수와 그래프', '대수');
S('일차함수의 그래프', '$y = ax + b$: 기울기 $a$, $y$절편 $b$, $x$절편 $-\\dfrac{b}{a}$\n기울기 $= \\dfrac{y\\text{의 증가량}}{x\\text{의 증가량}}$\n$y$축 방향 $k$만큼 평행이동: $y = ax + b + k$');
T('함숫값과 일차함수의 식', { d: 1, rate: 85, calc: 1 }, (R, o) => {
    const a = R.nz(-4, 4), b = R.int(-8, 8), p = R.int(-5, 5), q = R.int(-5, 5);
    if (p === q)
        return null;
    const r = R.int(-6, 6);
    return { q: `일차함수 $f(x) = ax + b$에 대하여 $f(${p}) = ${a * p + b}$, $f(${q}) = ${a * q + b}$일 때, $f(${r})$의 값을 구하시오.`, a: `${a * r + b}`, x: [a * r - b, -a * r + b, a + b + r, a * r + b + a], h: ['두 식을 연립', `$a = \\dfrac{${a * q + b} - (${a * p + b})}{${q} - (${p})} = ${a}$`, `$b = ${b}$`], s: `$f(x) = ${poly([a, b])}$ → $f(${r}) = ${a * r + b}$`, p: '기울기 계산에서 순서를 바꿔 부호가 틀리는 실수.' };
});
T('두 점을 지나는 직선의 절편', { d: 2, rate: 78, core: 1 }, LG('linear-func', 1, 2, 2));
T('평행이동과 지나는 점', { d: 2, rate: 74 }, (R, o) => {
    const a = R.nz(-4, 4), b = R.int(-6, 6), k = R.nz(-7, 7), p = R.int(-4, 4), q = a * p + b + k;
    return { q: `일차함수 $y = ${poly([a, b])}$의 그래프를 $y$축의 방향으로 $k$만큼 평행이동한 그래프가 점 $(${p}, ${q})$를 지날 때, $k$의 값을 구하시오.`, a: `${k}`, x: [-k, k + a, q - b, k - 1], h: ['평행이동한 식 $y = ' + poly([a, b]) + ' + k$', `점을 대입: $${q} = ${a * p} ${sg(b)} + k$`, '$k$ 정리'], s: `$${q} = ${a * p + b} + k$ → $k = ${k}$`, p: '$x$축 방향 평행이동과 혼동.' };
});
T('그래프와 좌표축으로 둘러싸인 넓이', { d: 3, rate: 62, core: 1 }, LG('linear-func', 3, 3, 3));
T('넓이를 이등분하는 직선', { d: 4, rate: 42 }, LG('linear-func', 4, 4, 4));
T('세 점이 한 직선 위에 있을 조건', { d: 2, rate: 72 }, (R, o) => {
    const m = R.nz(-3, 3), b = R.int(-5, 5), xs = R.shuffle([-3, -1, 0, 1, 2, 4, 5]).slice(0, 3).sort((a, c) => a - c);
    const ys = xs.map(x => m * x + b);
    return { q: `세 점 $(${xs[0]}, ${ys[0]})$, $(${xs[1]}, k)$, $(${xs[2]}, ${ys[2]})$가 한 직선 위에 있을 때, $k$의 값을 구하시오.`, a: `${ys[1]}`, x: [ys[1] + m, ys[1] - 1, -ys[1], ys[0] + ys[2]], h: ['어느 두 점의 기울기나 같다', `기울기 $= \\dfrac{${ys[2]} - (${ys[0]})}{${xs[2]} - (${xs[0]})} = ${m}$`, `$\\dfrac{k - (${ys[0]})}{${xs[1]} - (${xs[0]})} = ${m}$`], s: `$k = ${ys[0]} + ${m}\\times${xs[1] - xs[0]} = ${ys[1]}$`, p: '기울기 계산의 분자·분모 순서 불일치.' };
});
U('중2-1', 'Ⅲ. 일차함수', '2. 일차함수와 일차방정식의 관계', '대수');
S('직선의 방정식과 교점', '$ax + by + c = 0$ 의 그래프 = 직선\n두 직선의 교점 = 연립방정식의 해\n$x = p$: $y$축에 평행, $y = q$: $x$축에 평행');
T('두 직선의 교점', { d: 2, rate: 76, core: 1 }, (R, o) => {
    const x0 = R.int(-4, 4), y0 = R.int(-4, 4), m1 = R.nz(-3, 3), m2 = R.nz(-3, 3);
    if (m1 === m2)
        return null;
    const b1 = y0 - m1 * x0, b2 = y0 - m2 * x0;
    return { q: `두 직선 $y = ${poly([m1, b1])}$, $y = ${poly([m2, b2])}$의 교점의 좌표를 $(p, q)$라 할 때, $p + q$의 값을 구하시오.`, a: `${x0 + y0}`, x: [x0 - y0, x0 + y0 + 1, y0, b1 + b2], h: ['교점 = 연립방정식의 해', `$${poly([m1, b1])} = ${poly([m2, b2])}$`, `$x = ${x0}$`], s: `$x = ${x0}$, $y = ${y0}$ → $${x0 + y0}$`, p: '교점의 $x$좌표만 답하는 실수.', fig: { type: 'plot', value: `${m1}x+${b1}; ${m2}x+${b2}`.replace(/\+-/g, '-'), xmin: x0 - 5, xmax: x0 + 5, points: [[x0, y0, `(${x0},${y0})`]] } };
});
T('두 직선과 x축으로 둘러싸인 넓이', { d: 3, rate: 58, core: 1 }, (R, o) => {
    const x0 = R.int(-2, 3), y0 = R.int(2, 6) * R.sign();
    const r1 = x0 - R.int(1, 5), r2 = x0 + R.int(1, 5);
    const m1 = fr(y0, x0 - r1), m2 = fr(y0, x0 - r2);
    if (!m1.isInt() || !m2.isInt())
        return null;
    const b1 = -m1.v * r1, b2 = -m2.v * r2;
    const A = fr(Math.abs(y0) * (r2 - r1), 2);
    return { q: `두 직선 $y = ${poly([m1.v, b1])}$, $y = ${poly([m2.v, b2])}$와 $x$축으로 둘러싸인 삼각형의 넓이를 구하시오.`, a: A.tex(), x: [A.mul(2).tex(), fr(Math.abs(y0) * (r2 - r1), 4).tex(), A.add(Math.abs(y0)).tex(), fr(Math.abs(b1 - b2), 2).tex()], h: ['각 직선의 $x$절편 = 밑변의 양 끝', `$x$절편: $${r1}$, $${r2}$ → 밑변 $${r2 - r1}$`, `교점의 $y$좌표 $${y0}$ = 높이`], s: `$\\dfrac12\\times${r2 - r1}\\times${Math.abs(y0)} = ${A.tex()}$`, p: '교점의 $x$좌표를 높이로 쓰는 실수.', fig: { type: 'plot', value: `${m1.v}x+${b1}; ${m2.v}x+${b2}`.replace(/\+-/g, '-'), xmin: r1 - 2, xmax: r2 + 2 } };
});
T('좌표축에 평행한 직선과 넓이', { d: 2, rate: 75 }, (R, o) => {
    const a = R.int(-5, 0), b = R.int(1, 6), c = R.int(-4, 0), d = R.int(1, 5);
    if (o.k === 1) {
        return { ...(() => { const c0 = R.nz(-6, 6), K = c0 + 1; return { q: `두 점 $(${a}, k ${sg(1)})$, $(${b}, 2k ${sg(-c0)})$를 지나는 직선이 $x$축에 평행할 때, 상수 $k$의 값을 구하시오.`, a: `${K}`, x: [-K, K + 1, c0, K - 2], h: ['$x$축에 평행 → $y$좌표가 같다', `$k + 1 = 2k ${sg(-c0)}$`, '정리'], s: `$k = ${K}$`, p: '$x$좌표를 같다고 놓는 실수.' }; })() };
    }
    return { q: `네 직선 $x = ${a}$, $x = ${b}$, $y = ${c}$, $y = ${d}$로 둘러싸인 도형의 넓이를 구하시오.`, a: `${(b - a) * (d - c)}`, x: [(b + a) * (d + c), (b - a) + (d - c), (b - a) * (d - c) * 2, Math.abs(b * d - a * c)], h: ['$x = p$는 $y$축에 평행한 직선', '직사각형이 생긴다', `가로 $${b - a}$, 세로 $${d - c}$`], s: `$${b - a}\\times${d - c} = ${(b - a) * (d - c)}$`, p: '좌표값을 길이로 바로 쓰는 실수.' };
});
T('일차함수의 활용', { d: 2, rate: 70, core: 1 }, (R, o) => {
    const L = R.int(10, 30) * 10, k = R.pick([2, 4, 5, 8, 10]), t = R.int(5, L / k - 1);
    if (o.k === 1) {
        const h0 = R.int(10, 25), r = R.pick([2, 3, 4]), m = R.int(5, 20);
        return { q: `길이가 $${h0}\\,\\text{cm}$인 양초에 불을 붙이면 $${r}$분마다 $1\\,\\text{cm}$씩 짧아진다. 불을 붙인 지 $x$분 후 양초의 길이를 $y\\,\\text{cm}$라 할 때, $${m}$분 후 양초의 길이를 구하시오.`, a: `${fr(h0 * r - m, r).tex()}\\,\\text{cm}`, x: [`${h0 - m}\\,\\text{cm}`, `${fr(h0 * r + m, r).tex()}\\,\\text{cm}`, `${h0 - r * m}\\,\\text{cm}`, `${fr(m, r).tex()}\\,\\text{cm}`], h: ['1분에 $\\dfrac{1}{' + r + '}$cm씩 짧아진다', `$y = ${h0} - \\dfrac{1}{${r}}x$`, `$x = ${m}$ 대입`], s: `$y = ${h0} - \\dfrac{${m}}{${r}} = ${fr(h0 * r - m, r).tex()}$`, p: '분당 감소량을 $r$로 착각.' };
    }
    return { q: `물 $${L}\\,\\text{L}$가 들어 있는 물통에서 1분에 $${k}\\,\\text{L}$씩 물이 빠져나간다. $x$분 후 남은 물의 양을 $y\\,\\text{L}$라 할 때, 남은 물이 $${L - k * t}\\,\\text{L}$가 되는 것은 몇 분 후인지 구하시오.`, a: `${t}분 후`.replace('분 후', '\\text{분 후}'), x: [`${t + 1}\\text{분 후}`, `${L / k}\\text{분 후}`, `${(L - k * t) / k}\\text{분 후}`, `${t - 1}\\text{분 후}`], h: ['$y = ' + L + ' - ' + k + 'x$', `$${L - k * t} = ${L} - ${k}x$`, '$x$에 대해 풀기'], s: `$${k}x = ${k * t}$ → $x = ${t}$`, p: '남은 양과 빠진 양을 혼동.' };
});
U('중2-2', 'Ⅳ. 도형의 성질', '1. 삼각형의 성질', '기하');
S('이등변삼각형·외심·내심', '이등변삼각형의 두 밑각은 같다.\n외심 $O$: $\\angle BOC = 2\\angle A$, $\\angle OBC + \\angle A = 90^{\\circ}$ (예각삼각형)\n내심 $I$: $\\angle BIC = 90^{\\circ} + \\dfrac12\\angle A$, $S = \\dfrac12 r(a+b+c)$');
T('이등변삼각형의 각', { d: 2, rate: 76, core: 1 }, (R, o) => {
    const A = R.int(2, 14) * 10;
    const Bb = (180 - A) / 2;
    if (o.k === 1) {
        const x = R.int(10, 25);
        const sv = svg(ln([20, 170], [240, 170]) + ln([20, 170], [120, 60]) + ln([120, 60], [160, 170]) + ln([160, 170], [210, 90]) + lab(12, 182, 'A') + lab(120, 50, 'B') + lab(160, 186, 'C') + lab(216, 84, 'D'));
        return { q: `그림에서 $\\overline{AB} = \\overline{BC} = \\overline{CD}$이고 $\\angle A = ${x}^{\\circ}$일 때, $\\angle DCE$ (점 $E$는 $\\overline{AC}$의 연장선 위)의 크기를 구하시오.`, a: `${3 * x}${deg}`, x: [`${2 * x}${deg}`, `${4 * x}${deg}`, `${180 - 3 * x}${deg}`, `${x}${deg}`], h: ['이등변삼각형의 밑각이 같음을 반복', '$\\angle BCA = ' + x + '^{\\circ}$, 외각 $\\angle CBD$...', '$\\angle CBD = 2x$, $\\angle CDB = 2x$ → $\\angle DCE = 3x$'], s: `$\\angle DCE = \\angle A + \\angle ADC = ${x} + ${2 * x} = ${3 * x}^{\\circ}$`, p: '외각의 성질을 한 번만 쓰는 실수.', fig: { type: 'svg', value: sv } };
    }
    const ask = o.k === 2 ? 'bisect' : 'base';
    if (ask === 'bisect') {
        const v = 180 - Bb / 2 - Bb;
        return { q: `$\\overline{AB} = \\overline{AC}$인 이등변삼각형 $ABC$에서 $\\angle A = ${A}^{\\circ}$이다. $\\angle B$의 이등분선이 $\\overline{AC}$와 만나는 점을 $D$라 할 때, $\\angle BDC$의 크기를 구하시오.`, a: `${v}${deg}`, x: [`${Bb}${deg}`, `${180 - v}${deg}`, `${v + 5}${deg}`, `${A + Bb / 2}${deg}`], h: [`$\\angle B = \\angle C = ${Bb}^{\\circ}$`, `$\\angle DBC = ${Bb / 2}^{\\circ}$`, '$\\triangle DBC$의 내각의 합'], s: `$180 - ${Bb / 2} - ${Bb} = ${v}^{\\circ}$`, p: '$\\angle ABD$와 $\\angle DBC$ 혼동.' };
    }
    return { q: `$\\overline{AB} = \\overline{AC}$인 이등변삼각형 $ABC$에서 $\\angle A = ${A}^{\\circ}$일 때, $\\angle B$의 크기를 구하시오.`, a: `${Bb}${deg}`, x: [`${A}${deg}`, `${180 - A}${deg}`, `${90 - A / 2 + 10}${deg}`, `${A / 2}${deg}`], h: ['두 밑각은 같다', `$2\\angle B = 180 - ${A}$`, '나누기 2'], s: `$\\angle B = \\dfrac{180 - ${A}}{2} = ${Bb}^{\\circ}$`, p: '꼭지각과 밑각 혼동.' };
});
T('삼각형의 외심', { d: 3, rate: 64, core: 1 }, (R, o) => {
    const x = R.int(10, 40), y = R.int(10, 40);
    if (x + y >= 85)
        return null;
    const z = 90 - x - y;
    if (o.k === 1) {
        const A = R.int(4, 8) * 10;
        return { q: `$\\triangle ABC$의 외심을 $O$라 할 때, $\\angle A = ${A}^{\\circ}$이면 $\\angle OBC$의 크기를 구하시오. (단, $\\triangle ABC$는 예각삼각형)`, a: `${90 - A}${deg}`, x: [`${A}${deg}`, `${2 * A}${deg}`, `${180 - 2 * A}${deg}`, `${A / 2}${deg}`], h: ['$\\angle BOC = 2\\angle A$', '$\\triangle OBC$는 이등변삼각형 ($OB = OC$)', `$\\dfrac{180 - ${2 * A}}{2}$`], s: `$\\angle BOC = ${2 * A}^{\\circ}$ → $\\angle OBC = ${90 - A}^{\\circ}$`, p: '외심과 내심의 성질 혼동.' };
    }
    return { q: `$\\triangle ABC$의 외심을 $O$라 하자. $\\angle OAB = ${x}^{\\circ}$, $\\angle OBC = ${y}^{\\circ}$일 때, $\\angle OCA$의 크기를 구하시오.`, a: `${z}${deg}`, x: [`${180 - x - y}${deg}`, `${x + y}${deg}`, `${90 - x}${deg}`, `${2 * z}${deg}`], h: ['$OA = OB = OC$ → 이등변삼각형 3개', '세 쌍의 같은 각의 합 $\\times2 = 180^{\\circ}$', `$${x} + ${y} + \\angle OCA = 90$`], s: `$\\angle OCA = 90 - ${x} - ${y} = ${z}^{\\circ}$`, p: '합을 180°로 놓는 실수.' };
});
T('삼각형의 내심', { d: 3, rate: 62, core: 1 }, (R, o) => {
    const A = R.int(3, 12) * 10;
    if (o.k === 1) {
        const [a, b, c] = R.pick(TRIPLES.slice(0, 6));
        return { q: `세 변의 길이가 $${a}, ${b}, ${c}$인 직각삼각형의 내접원의 반지름의 길이를 구하시오.`, a: `${(a + b - c) / 2}`, x: [fr(a * b, a + b + c).tex(), (a + b + c) / 4, c / 2, (a + b - c)], h: ['넓이 $= \\dfrac12 r(a + b + c)$', `넓이 $= ${a * b / 2}$, 둘레 $${a + b + c}$`, '직각삼각형: $r = \\dfrac{a + b - c}{2}$'], s: `$${a * b / 2} = \\dfrac12 r\\times${a + b + c}$ → $r = ${(a + b - c) / 2}$`, p: '$\\frac12$을 빠뜨려 반지름을 반으로 구하는 실수.' };
    }
    return { q: `$\\triangle ABC$의 내심을 $I$라 할 때, $\\angle A = ${A}^{\\circ}$이면 $\\angle BIC$의 크기를 구하시오.`, a: `${90 + A / 2}${deg}`, x: [`${2 * A}${deg}`, `${90 - A / 2}${deg}`, `${180 - A}${deg}`, `${90 + A}${deg}`], h: ['$\\angle IBC + \\angle ICB = \\dfrac12(\\angle B + \\angle C)$', `$= \\dfrac12(180 - ${A})$`, '$\\angle BIC = 90^{\\circ} + \\dfrac12\\angle A$'], s: `$90 + ${A / 2} = ${90 + A / 2}^{\\circ}$`, p: '외심 공식 $2\\angle A$와 혼동.' };
});
T('내심과 외심의 비교', { d: 4, rate: 46 }, (R, o) => {
    const A = R.int(4, 8) * 10;
    const d = 90 + A / 2 - 2 * A;
    return { q: `예각삼각형 $ABC$에서 $\\angle A = ${A}^{\\circ}$이고 내심을 $I$, 외심을 $O$라 할 때, $\\angle BIC - \\angle BOC$의 값을 구하시오.`, a: `${d}${deg}`, x: [`${-d}${deg}`, `${90 + A / 2}${deg}`, `${2 * A}${deg}`, `${d + 10}${deg}`], h: ['$\\angle BIC = 90 + \\dfrac12\\angle A$', '$\\angle BOC = 2\\angle A$', '두 값의 차'], s: `$${90 + A / 2} - ${2 * A} = ${d}$`, p: '두 공식을 뒤바꾸는 실수.' };
});
U('중2-2', 'Ⅳ. 도형의 성질', '2. 사각형의 성질', '기하');
S('평행사변형과 여러 가지 사각형', '평행사변형: 대변·대각이 같고, 대각선이 서로를 이등분\n이웃한 두 각의 합 $= 180^{\\circ}$\n$\\overline{AD}\\parallel\\overline{BC}$ → $\\triangle ABC = \\triangle DBC$ (밑변·높이 같음)');
T('평행사변형의 각', { d: 1, rate: 85, core: 1 }, (R, o) => {
    const p = R.int(1, 5), q = R.int(1, 5);
    if (p === q || 180 % (p + q))
        return null;
    const A = 180 * p / (p + q);
    return { q: `평행사변형 $ABCD$에서 $\\angle A : \\angle B = ${p} : ${q}$일 때, $\\angle ${o.k === 1 ? 'D' : 'C'}$의 크기를 구하시오.`, a: `${o.k === 1 ? 180 - A : A}${deg}`, x: [`${o.k === 1 ? A : 180 - A}${deg}`, `${360 * p / (p + q)}${deg}`, `${90}${deg}`, `${A / 2}${deg}`], h: ['이웃한 두 각의 합 $180^{\\circ}$', `$\\angle A = 180\\times\\dfrac{${p}}{${p + q}} = ${A}^{\\circ}$`, '대각의 크기는 같다'], s: `$\\angle A = ${A}^{\\circ}$, $\\angle B = ${180 - A}^{\\circ}$ → $\\angle ${o.k === 1 ? 'D' : 'C'} = ${o.k === 1 ? 180 - A : A}^{\\circ}$`, p: '$\\angle C$를 $\\angle B$와 같다고 착각.' };
});
T('평행사변형의 대각선', { d: 2, rate: 76 }, (R, o) => {
    const x = R.int(2, 9), a = R.int(2, 4), b = R.int(1, 6), c = a - 1, d = a * x + b - c * x;
    if (c < 1)
        return null;
    return { q: `평행사변형 $ABCD$의 두 대각선의 교점을 $O$라 하자. $\\overline{AO} = ${a}x ${sg(b)}$, $\\overline{CO} = ${lead(c, 'x')} ${sg(d)}$일 때, $\\overline{AC}$의 길이를 구하시오.`, a: `${2 * (a * x + b)}`, x: [a * x + b, 2 * (a * x + b) + 2, x, 2 * x], h: ['대각선은 서로를 이등분', `$${a}x ${sg(b)} = ${lead(c, 'x')} ${sg(d)}$`, `$x = ${x}$`], s: `$x = ${x}$ → $\\overline{AO} = ${a * x + b}$ → $\\overline{AC} = ${2 * (a * x + b)}$`, p: '$\\overline{AO}$를 답하는 실수.' };
});
T('사다리꼴의 넓이 비', { d: 4, rate: 44, core: 1 }, (R, o) => {
    const p = R.int(1, 4), q = R.int(p + 1, 6), S0 = R.int(1, 6) * p * p;
    const AOB = fr(S0 * q, p), BOC = fr(S0 * q * q, p * p), tot = fr(S0).add(AOB.mul(2)).add(BOC);
    return { q: `$\\overline{AD} \\parallel \\overline{BC}$인 사다리꼴 $ABCD$에서 두 대각선의 교점을 $O$라 하자. $\\overline{AD} : \\overline{BC} = ${p} : ${q}$이고 $\\triangle AOD$의 넓이가 $${S0}$일 때, 사다리꼴 $ABCD$의 넓이를 구하시오.`, a: tot.tex(), x: [BOC.tex(), fr(S0).add(BOC).tex(), tot.sub(AOB).tex(), fr(S0 * (p + q), p).tex()], h: ['$\\triangle AOD \\sim \\triangle COB$, 닮음비 $' + p + ':' + q + '$', `$\\triangle COB = ${BOC.tex()}$ (넓이비 ${p * p}:${q * q})`, `$\\triangle AOB = \\triangle COD = ${AOB.tex()}$ (높이 같고 밑변비 ${p}:${q})`], s: `$${S0} + 2\\times${AOB.tex()} + ${BOC.tex()} = ${tot.tex()}$`, p: '$\\triangle AOB$의 넓이를 넓이비로 구하는 실수 (길이비로 구해야 함).' };
});
T('마름모의 대각선과 넓이', { d: 2, rate: 74 }, (R, o) => {
    const [a, b, c] = R.pick(TRIPLES.slice(0, 6));
    return o.k === 1 ? { q: `한 변의 길이가 $${c}$이고 한 대각선의 길이가 $${2 * a}$인 마름모의 넓이를 구하시오.`, a: `${2 * a * b}`, x: [a * b, 4 * a * b, c * c, 2 * a * c], h: ['대각선은 서로를 수직이등분', `대각선의 절반 $${a}$, 변 $${c}$ → 다른 절반 $${b}$`, '넓이 $= \\dfrac12 d_1 d_2$'], s: `$\\dfrac12\\times${2 * a}\\times${2 * b} = ${2 * a * b}$`, p: '대각선의 곱을 2로 나누지 않는 실수.' }
        : { q: `두 대각선의 길이가 $${2 * a}$, $${2 * b}$인 마름모의 둘레의 길이와 넓이의 합을 구하시오.`, a: `${4 * c + 2 * a * b}`, x: [4 * c + 4 * a * b, 2 * c + 2 * a * b, 4 * (a + b) + 2 * a * b, 4 * c + a * b], h: ['대각선은 서로를 수직이등분', `한 변 $= \\sqrt{${a}^2 + ${b}^2} = ${c}$`, '넓이 $= \\dfrac12 d_1 d_2$'], s: `둘레 $${4 * c}$, 넓이 $${2 * a * b}$ → $${4 * c + 2 * a * b}$`, p: '대각선 전체 길이로 피타고라스를 쓰는 실수.' };
});
U('중2-2', 'Ⅴ. 도형의 닮음과 피타고라스 정리', '1. 도형의 닮음', '기하');
S('닮음비·넓이비·부피비', '닮음비 $m : n$ → 넓이비 $m^2 : n^2$, 부피비 $m^3 : n^3$\n직각삼각형의 닮음: $\\overline{AB}^2 = \\overline{BH}\\cdot\\overline{BC}$, $\\overline{AH}^2 = \\overline{BH}\\cdot\\overline{HC}$');
T('닮음비와 넓이·부피의 비', { d: 2, rate: 72, core: 1 }, (R, o) => {
    const m = R.int(1, 4), n = R.int(m + 1, 6);
    if (gcd(m, n) !== 1)
        return null;
    const S1 = R.int(2, 9) * m * m;
    const V1 = R.int(1, 5) * m ** 3;
    return o.k === 1 ? { q: `닮음비가 $${m} : ${n}$인 두 원기둥에서 작은 원기둥의 부피가 $${V1}\\pi$일 때, 큰 원기둥의 부피를 구하시오.`, a: `${V1 / m ** 3 * n ** 3}\\pi`, x: [`${V1 / m * n}\\pi`, `${V1 / m ** 2 * n ** 2}\\pi`, `${V1 * n}\\pi`, `${V1 / m ** 3 * n ** 3 * 2}\\pi`], h: ['부피비 = 닮음비의 세제곱', `$${m ** 3} : ${n ** 3}$`, '비례식'], s: `$${V1}\\pi\\times\\dfrac{${n ** 3}}{${m ** 3}} = ${V1 / m ** 3 * n ** 3}\\pi$`, p: '제곱비를 쓰는 실수.' }
        : { q: `닮은 두 삼각형의 닮음비가 $${m} : ${n}$이고 작은 삼각형의 넓이가 $${S1}$일 때, 큰 삼각형의 넓이를 구하시오.`, a: `${S1 / m / m * n * n}`, x: [S1 / m * n, S1 / m ** 2 * n ** 3 / n, S1 * n, S1 / m / m * n * n + S1], h: ['넓이비 = 닮음비의 제곱', `$${m * m} : ${n * n}$`, `$${S1}\\times\\dfrac{${n * n}}{${m * m}}$`], s: `$${S1 / m / m * n * n}$`, p: '닮음비 그대로 곱하는 실수.' };
});
T('직각삼각형의 닮음 (수선)', { d: 3, rate: 60, core: 1 }, (R, o) => {
    const k = R.int(1, 2);
    const [a, b, c] = R.pick(TRIPLES.slice(0, 5)).map(v => v * k);
    const BH = fr(a * a, c), HC = fr(b * b, c), AH = fr(a * b, c);
    return o.k === 1 ? { q: `$\\angle A = 90^{\\circ}$인 직각삼각형 $ABC$에서 꼭짓점 $A$에서 빗변에 내린 수선의 발을 $H$라 하자. $\\overline{BH} = ${BH.tex()}$, $\\overline{HC} = ${HC.tex()}$일 때, $\\overline{AH}$의 길이를 구하시오.`, a: AH.tex(), x: [BH.add(HC).tex(), fr(a, 1).tex(), AH.mul(2).tex(), HC.sub(BH).tex()], h: ['$\\triangle HBA \\sim \\triangle HAC$', '$\\overline{AH}^2 = \\overline{BH}\\cdot\\overline{HC}$', `$= ${BH.mul(HC).tex()}$`], s: `$\\overline{AH}^2 = ${BH.tex()}\\times${HC.tex()} = ${AH.mul(AH).tex()}$ → $\\overline{AH} = ${AH.tex()}$`, p: '$\\overline{AB}^2$ 공식과 혼동.' }
        : { q: `$\\angle A = 90^{\\circ}$인 직각삼각형 $ABC$에서 $\\overline{AB} = ${a}$, $\\overline{BC} = ${c}$이다. 꼭짓점 $A$에서 $\\overline{BC}$에 내린 수선의 발을 $H$라 할 때, $\\overline{BH}$의 길이를 구하시오.`, a: BH.tex(), x: [HC.tex(), AH.tex(), fr(a, 2).tex(), fr(a * c, b).tex()], h: ['$\\triangle ABC \\sim \\triangle HBA$', '$\\overline{AB}^2 = \\overline{BH}\\times\\overline{BC}$', `$${a * a} = \\overline{BH}\\times${c}$`], s: `$\\overline{BH} = \\dfrac{${a * a}}{${c}} = ${BH.tex()}$`, p: '대응변을 잘못 짝짓는 실수.' };
});
T('평행선과 삼각형의 선분 비', { d: 2, rate: 74, core: 1 }, LG('similar', 2, 3, 3));
T('닮음과 넓이 (사다리꼴)', { d: 4, rate: 45 }, LG('similar', 4, 4, 5));
U('중2-2', 'Ⅴ. 도형의 닮음과 피타고라스 정리', '2. 평행선과 선분의 길이의 비', '기하');
S('중점연결정리·각의 이등분선·무게중심', '중점연결정리: $\\overline{MN} \\parallel \\overline{BC}$, $\\overline{MN} = \\dfrac12\\overline{BC}$\n각의 이등분선: $\\overline{BD} : \\overline{DC} = \\overline{AB} : \\overline{AC}$\n무게중심 $G$: 중선을 $2 : 1$로 나눔, $\\triangle GBC = \\dfrac13\\triangle ABC$');
T('삼각형의 중점연결정리', { d: 2, rate: 76 }, (R, o) => {
    const a = R.int(4, 16), b = R.int(4, 16), c = R.int(Math.abs(a - b) + 1, a + b - 1);
    return o.k === 1 ? { q: `두 대각선의 길이가 $${a}$, $${b}$인 사각형 $ABCD$의 네 변의 중점을 차례로 이어 만든 사각형의 둘레의 길이를 구하시오.`, a: `${a + b}`, x: [2 * (a + b), (a + b) / 2, a * b / 2, a + b + 2], h: ['삼각형 $ABC$, $ACD$ … 로 나누어 중점연결정리', '각 변 = 대각선의 절반', `$2\\times\\left(\\dfrac{${a}}{2} + \\dfrac{${b}}{2}\\right)$`], s: `$${a} + ${b} = ${a + b}$`, p: '대각선의 합의 2배로 계산하는 실수.' }
        : { q: `세 변의 길이가 $${a}, ${b}, ${c}$인 삼각형의 각 변의 중점을 연결하여 만든 삼각형의 둘레의 길이를 구하시오.`, a: fr(a + b + c, 2).tex(), x: [`${a + b + c}`, fr(a + b + c, 4).tex(), fr(a + b + c, 3).tex(), fr(a + b + c + 2, 2).tex()], h: ['중점을 이은 선분 = 마주 보는 변의 절반', '세 변 모두 절반', '둘레도 절반'], s: `$\\dfrac{${a + b + c}}{2} = ${fr(a + b + c, 2).tex()}$`, p: '넓이처럼 $\\frac14$로 줄이는 실수.' };
});
T('평행선 사이의 선분의 길이의 비', { d: 2, rate: 72 }, (R, o) => {
    const a = R.int(2, 9), b = R.int(2, 9), c = R.int(2, 12);
    const x = fr(b * c, a);
    return { q: `세 평행선 $l, m, n$이 두 직선과 만나서 한 직선 위에 생긴 선분의 길이가 차례로 $${a}$, $${b}$이고, 다른 직선 위에 생긴 선분의 길이가 차례로 $${c}$, $x$이다. $x$의 값을 구하시오.`, a: x.tex(), x: [fr(a * c, b).tex(), fr(a * b, c).tex(), x.add(1).tex(), `${a + b - c}`], h: ['평행선 사이의 선분의 비는 같다', `$${a} : ${b} = ${c} : x$`, `$${a}x = ${b * c}$`], s: `$x = ${x.tex()}$`, p: '비의 순서를 뒤집는 실수.' };
});
T('각의 이등분선의 성질', { d: 3, rate: 60, core: 1 }, (R, o) => {
    const b = R.int(3, 9), c = R.int(3, 12), a = R.int(Math.abs(b - c) + 1, b + c - 1);
    if (o.k === 1) {
        if (c <= b)
            return null;
        const ex = fr(a * b, c - b);
        return { q: `$\\triangle ABC$에서 $\\overline{AB} = ${c}$, $\\overline{AC} = ${b}$, $\\overline{BC} = ${a}$이다. $\\angle A$의 외각의 이등분선이 $\\overline{BC}$의 연장선과 만나는 점을 $D$라 할 때, $\\overline{CD}$의 길이를 구하시오.`, a: ex.tex(), x: [fr(a * c, c - b).tex(), fr(a * b, b + c).tex(), ex.add(a).tex(), fr(a * c, b + c).tex()], h: ['외각의 이등분선: $\\overline{BD} : \\overline{CD} = \\overline{AB} : \\overline{AC}$', `$(${a} + x) : x = ${c} : ${b}$`, `$${c}x = ${b}(${a} + x)$`], s: `$${c - b}x = ${a * b}$ → $x = ${ex.tex()}$`, p: '내각의 이등분선과 같은 공식(내분)으로 계산하는 실수.' };
    }
    const BD = fr(a * c, b + c);
    return { q: `$\\triangle ABC$에서 $\\overline{AB} = ${c}$, $\\overline{AC} = ${b}$, $\\overline{BC} = ${a}$이다. $\\angle A$의 이등분선이 $\\overline{BC}$와 만나는 점을 $D$라 할 때, $\\overline{BD}$의 길이를 구하시오.`, a: BD.tex(), x: [fr(a * b, b + c).tex(), fr(a, 2).tex(), BD.add(1).tex(), fr(c * b, a).tex()], h: ['$\\overline{BD} : \\overline{DC} = \\overline{AB} : \\overline{AC}$', `$= ${c} : ${b}$`, `$\\overline{BD} = ${a}\\times\\dfrac{${c}}{${b + c}}$`], s: `$\\overline{BD} = ${BD.tex()}$`, p: '비를 $\\overline{AC} : \\overline{AB}$로 뒤집는 실수.' };
});
T('삼각형의 무게중심', { d: 3, rate: 63, core: 1 }, (R, o) => {
    const m = R.int(2, 10) * 3, S0 = R.int(2, 12) * 6;
    return o.k === 1 ? { q: `$\\triangle ABC$의 넓이가 $${S0}$이고 무게중심을 $G$라 할 때, $\\triangle GAB$와 $\\triangle GBD$의 넓이의 합을 구하시오. (단, $D$는 $\\overline{BC}$의 중점)`, a: `${S0 / 3 + S0 / 6}`, x: [S0 / 3, S0 / 2, S0 / 6 * 3 + 1, S0 / 6], h: ['무게중심은 삼각형을 넓이가 같은 6개로 나눈다', `한 조각 $= ${S0 / 6}$`, '$\\triangle GAB$는 2조각, $\\triangle GBD$는 1조각'], s: `$${S0 / 3} + ${S0 / 6} = ${S0 / 2}$`, p: '3등분과 6등분을 혼동.' }
        : { q: `$\\triangle ABC$의 중선 $\\overline{AD}$의 길이가 $${m}$이고 무게중심을 $G$라 할 때, $\\overline{AG} - \\overline{GD}$의 값을 구하시오.`, a: `${m / 3}`, x: [2 * m / 3, m / 2, m, m / 6], h: ['$\\overline{AG} : \\overline{GD} = 2 : 1$', `$\\overline{AG} = ${2 * m / 3}$`, `$\\overline{GD} = ${m / 3}$`], s: `$${2 * m / 3} - ${m / 3} = ${m / 3}$`, p: '비를 $1 : 2$로 뒤집는 실수.' };
});
U('중2-2', 'Ⅴ. 도형의 닮음과 피타고라스 정리', '3. 피타고라스 정리', '기하');
S('피타고라스 정리', '$\\angle C = 90^{\\circ}$ ⇔ $a^2 + b^2 = c^2$\n좌표평면의 두 점 사이 거리 $\\sqrt{(x_2-x_1)^2 + (y_2-y_1)^2}$\n직육면체 대각선 $\\sqrt{a^2+b^2+c^2}$');
T('직각삼각형의 변과 넓이', { d: 1, rate: 85, core: 1, calc: 1 }, LG('pythag', 1, 2, 2));
T('두 점 사이의 거리', { d: 2, rate: 78 }, LG('pythag', 3, 3, 3));
T('직육면체의 대각선', { d: 3, rate: 66 }, LG('pythag', 4, 4, 4));
T('종이 접기와 피타고라스', { d: 5, rate: 30 }, LG('pythag', 5, 5, 5));
T('직각삼각형이 되는 조건', { d: 3, rate: 58 }, (R, o) => {
    const a = R.int(2, 8), b = R.int(a + 1, 12);
    return { q: `세 변의 길이가 $${a}, ${b}, x$인 삼각형이 직각삼각형이 되도록 하는 모든 $x^2$의 값의 합을 구하시오.`, a: `${2 * b * b}`, x: [a * a + b * b, b * b - a * a, 2 * a * a, a * a + 2 * b * b], h: ['$x$가 빗변인 경우와 아닌 경우로 나누자', `$x^2 = ${a}^2 + ${b}^2 = ${a * a + b * b}$`, `$x^2 = ${b}^2 - ${a}^2 = ${b * b - a * a}$`], s: `$${a * a + b * b} + ${b * b - a * a} = ${2 * b * b}$`, p: `가장 긴 변이 $${b}$인 경우를 빠뜨리는 실수.` };
});
U('중2-2', 'Ⅵ. 확률', '1. 경우의 수', '조합');
S('경우의 수', '합의 법칙(동시에 일어나지 않을 때 더하기), 곱의 법칙(동시에·연이어 → 곱하기)\n$n$명 일렬: $n!$, 이웃 → 묶어서 $(n-1)!\\times2$\n대표 2명(순서 X): $\\dfrac{n(n-1)}{2}$, 회장·부회장(순서 O): $n(n-1)$');
T('주사위의 눈의 합·곱', { d: 1, rate: 84, calc: 1 }, (R, o) => {
    const kind = o.k === 1 ? 'prod' : 'sum';
    const t = kind === 'sum' ? R.int(3, 11) : R.pick([4, 6, 12, 18, 24, 36]);
    let c = 0;
    if (o.k === 2) {
        const k = R.int(5, 9);
        for (let a = 1; a <= 6; a++)
            for (let b = 1; b <= 6; b++)
                if (a + b <= k)
                    c++;
        return { q: `서로 다른 두 개의 주사위를 동시에 던질 때, 나오는 두 눈의 수의 합이 $${k}$ 이하인 경우의 수를 구하시오.`, a: `${c}`, x: [c + 1, c - 1, 36 - c, k * 2], h: ['합이 2, 3, … 인 경우를 각각 세자', '합이 $s$인 경우: $s - 1$가지 ($s \\le 7$)', '모두 더한다'], s: `합 2~${k}: 합계 ${c}가지`, p: '순서쌍을 하나로 세는 실수.' };
    }
    for (let a = 1; a <= 6; a++)
        for (let b = 1; b <= 6; b++)
            if (kind === 'sum' ? a + b === t : a * b === t)
                c++;
    return { q: `서로 다른 두 개의 주사위를 동시에 던질 때, 나오는 두 눈의 수의 ${kind === 'sum' ? '합' : '곱'}이 $${t}$인 경우의 수를 구하시오.`, a: `${c}`, x: [c + 1, c * 2, c - 1 || c + 2, 6], h: ['순서쌍 $(a, b)$로 나열', '두 주사위는 서로 다르다', '빠짐없이 세기'], s: `${c}가지`, p: '$(1, 3)$과 $(3, 1)$을 같은 것으로 세는 실수.' };
});
T('한 줄로 세우기 (이웃)', { d: 2, rate: 74, core: 1 }, LG('counting', 1, 2, 2));
T('이웃하지 않게 세우기', { d: 3, rate: 60 }, LG('counting', 3, 3, 3));
T('카드로 자연수 만들기', { d: 3, rate: 58, core: 1 }, LG('counting', 4, 4, 4));
T('대표 뽑기', { d: 2, rate: 75, core: 1 }, (R, o) => {
    const n = R.int(5, 10), m = R.int(3, 7);
    if (o.k === 1)
        return { q: `남학생 $${n}$명, 여학생 $${m}$명 중에서 회장 $1$명, 부회장 $1$명을 뽑을 때, 회장과 부회장의 성별이 다른 경우의 수를 구하시오.`, a: `${2 * n * m}`, x: [n * m, (n + m) * (n + m - 1), C(n + m, 2), 2 * n * m - n], h: ['(남, 여) 또는 (여, 남)', `남 회장·여 부회장: $${n}\\times${m}$`, '두 경우를 더한다'], s: `$${n * m}\\times2 = ${2 * n * m}$`, p: '순서를 고려하지 않아 반만 세는 실수.' };
    if (o.k === 2)
        return { q: `남학생 $${n}$명, 여학생 $${m}$명 중에서 대표 $3$명을 뽑을 때, 여학생이 적어도 한 명 포함되는 경우의 수를 구하시오.`, a: `${C(n + m, 3) - C(n, 3)}`, x: [C(n + m, 3), C(m, 3), m * C(n + m - 1, 2), C(n + m, 3) - C(m, 3)], h: ['여사건: 모두 남학생', `전체 $_{${n + m}}C_3 = ${C(n + m, 3)}$`, `모두 남 $_{${n}}C_3 = ${C(n, 3)}$`], s: `$${C(n + m, 3)} - ${C(n, 3)} = ${C(n + m, 3) - C(n, 3)}$`, p: '여학생 1명을 먼저 뽑고 나머지 2명을 뽑으면 중복이 생긴다.' };
    return { q: `$${n}$명의 후보 중에서 대표 $2$명을 뽑는 경우의 수를 $a$, 회장 $1$명과 부회장 $1$명을 뽑는 경우의 수를 $b$라 할 때, $a + b$의 값을 구하시오.`, a: `${C(n, 2) + n * (n - 1)}`, x: [2 * C(n, 2), 2 * n * (n - 1), C(n, 2) + n, n * (n - 1)], h: ['자격이 같으면 순서 없음 → ÷2', `$a = \\dfrac{${n}\\times${n - 1}}{2}$`, `$b = ${n}\\times${n - 1}$`], s: `$a = ${C(n, 2)}$, $b = ${n * (n - 1)}$ → $${C(n, 2) + n * (n - 1)}$`, p: '대표 2명을 뽑을 때 2로 나누지 않는 실수.' };
});
T('원탁에 앉기 (원순열)', { d: 4, rate: 44 }, LG('counting', 5, 5, 5));
T('영역 색칠하기', { d: 3, rate: 55 }, (R, o) => {
    const k = R.int(3, 7);
    const form = o.k;
    if (form === 1) {
        const v = k * (k - 1) * (k - 2) * (k - 2);
        const sv = svg(`<rect x="30" y="30" width="200" height="140" fill="none" stroke="#111" stroke-width="1.5"/><line x1="130" y1="30" x2="130" y2="170" stroke="#111"/><line x1="30" y1="100" x2="230" y2="100" stroke="#111"/><circle cx="130" cy="100" r="35" fill="#fff" stroke="#111" stroke-width="1.5"/>` + txt(80, 70, 'A', 14) + txt(180, 70, 'B', 14) + txt(80, 140, 'D', 14) + txt(180, 140, 'C', 14) + txt(130, 105, 'E', 14));
        return { q: `그림의 $A, B, C, D, E$ 다섯 영역을 서로 다른 $${k}$가지 색으로 칠하려고 한다. 같은 색을 여러 번 써도 되지만 이웃한 영역은 서로 다른 색을 칠할 때, 칠하는 방법의 수를 구하시오. ($E$는 나머지 네 영역과 모두 이웃하고, $A$-$B$-$C$-$D$-$A$ 순으로 이웃한다.)`, a: `${k * chromCycle(k - 1)}`, x: [k * (k - 1) ** 4, k * (k - 1) * (k - 2) ** 3, v, k ** 5], h: ['가장 많이 이웃한 $E$부터', `$E$: ${k}가지, 나머지 4영역은 $E$의 색 제외 $${k - 1}$가지로 원형(사이클) 칠하기`, '$A$와 $C$가 같은 색인 경우 / 다른 경우로 나누자'], s: `$E$: $${k}$가지 × (나머지 ${k - 1}색으로 4개 사이클 칠하기 $${chromCycle(k - 1)}$가지) $= ${k * chromCycle(k - 1)}$`, p: '$A$와 $C$가 같은 색일 수 있음을 놓치는 실수.', fig: { type: 'svg', value: sv } };
    }
    const v = k * (k - 1) ** 3;
    return { q: `일렬로 이웃한 네 영역 $A, B, C, D$를 서로 다른 $${k}$가지 색으로 칠하려고 한다. 같은 색을 여러 번 써도 되지만 이웃한 영역은 서로 다른 색을 칠할 때, 칠하는 방법의 수를 구하시오.`, a: `${v}`, x: [k * (k - 1) * (k - 2) * (k - 3) || k ** 3, k ** 4, k * (k - 1) * (k - 2) ** 2, v + k], h: ['$A$부터 차례로', `$A$: ${k}가지`, `$B, C, D$: 바로 앞 영역의 색만 피하면 됨 → 각 $${k - 1}$가지`], s: `$${k}\\times${k - 1}^3 = ${v}$`, p: '서로 다른 색만 써야 한다고 착각하는 실수.' };
});
function chromCycle(c) { return (c - 1) ** 4 + (c - 1); }
U('중2-2', 'Ⅵ. 확률', '2. 확률', '조합');
S('확률의 계산', '$P(A) = \\dfrac{\\text{사건 }A\\text{의 경우의 수}}{\\text{모든 경우의 수}}$, $0 \\le P \\le 1$\n여사건: $P(\\text{적어도}) = 1 - P(\\text{모두 아님})$\n독립: $P(A\\text{ 그리고 }B) = P(A)\\times P(B)$');
T('주사위 확률', { d: 1, rate: 82, core: 1, calc: 1 }, LG('prob', 1, 2, 2));
T('같은 색을 꺼낼 확률', { d: 3, rate: 60 }, LG('prob', 3, 3, 3));
T('적어도 한 번일 확률', { d: 3, rate: 62, core: 1 }, LG('prob', 4, 4, 4));
T('번갈아 던지는 게임', { d: 5, rate: 28 }, LG('prob', 5, 5, 5));
T('독립 사건의 확률', { d: 3, rate: 60, core: 1 }, (R, o) => {
    const p = fr(R.int(1, 4), 5), q = fr(R.int(1, 3), 4);
    const one = p.mul(fr(1).sub(q)).add(fr(1).sub(p).mul(q));
    const atl = fr(1).sub(fr(1).sub(p).mul(fr(1).sub(q)));
    return o.k === 1 ? { q: `A, B 두 사람이 어떤 문제를 맞힐 확률이 각각 $${p.tex()}$, $${q.tex()}$일 때, 두 사람 중 한 사람만 맞힐 확률을 구하시오.`, a: one.tex(), x: [atl.tex(), p.mul(q).tex(), p.add(q).tex(), fr(1).sub(one).tex()], h: ['A만 맞히는 경우 + B만 맞히는 경우', `$${p.tex()}\\times${fr(1).sub(q).tex()}$`, `$${fr(1).sub(p).tex()}\\times${q.tex()}$`], s: `$${one.tex()}$`, p: '두 확률을 그냥 더하는 실수.' }
        : { q: `A, B 두 사람이 어떤 목표물을 명중시킬 확률이 각각 $${p.tex()}$, $${q.tex()}$일 때, 두 사람이 동시에 한 발씩 쏘아 목표물이 명중될 확률을 구하시오.`, a: atl.tex(), x: [p.mul(q).tex(), p.add(q).tex(), one.tex(), fr(1).sub(p.mul(q)).tex()], h: ['"명중된다" = 적어도 한 명이 맞힘', '여사건: 둘 다 못 맞힘', `$1 - ${fr(1).sub(p).tex()}\\times${fr(1).sub(q).tex()}$`], s: `$1 - ${fr(1).sub(p).mul(fr(1).sub(q)).tex()} = ${atl.tex()}$`, p: '$p + q$로 더하면 1을 넘을 수도 있다.' };
});
T('연속하여 꺼내는 확률 (비복원)', { d: 3, rate: 58 }, (R, o) => {
    const r = R.int(2, 6), w = R.int(2, 6), N = r + w;
    const nr = fr(r, N).mul(fr(w, N - 1));
    const wr = fr(r, N).mul(fr(w, N));
    return o.k === 1 ? { q: `빨간 공 $${r}$개, 흰 공 $${w}$개가 들어 있는 주머니에서 공을 한 개 꺼내 색을 확인하고 다시 넣은 후 한 개를 더 꺼낼 때, 첫 번째는 빨간 공, 두 번째는 흰 공이 나올 확률을 구하시오.`, a: wr.tex(), x: [nr.tex(), fr(r * w, N * N).mul(2).tex(), fr(r + w, N * N).tex(), fr(w, N).tex()], h: ['꺼낸 공을 다시 넣는다 → 전체 개수 그대로', `$\\dfrac{${r}}{${N}}\\times\\dfrac{${w}}{${N}}$`, '곱한다'], s: `$${wr.tex()}$`, p: '두 번째 분모를 1 줄이는 실수 (복원이므로 그대로).' }
        : { q: `빨간 공 $${r}$개, 흰 공 $${w}$개가 들어 있는 주머니에서 공을 한 개씩 두 번 꺼낼 때(꺼낸 공은 다시 넣지 않는다), 첫 번째는 빨간 공, 두 번째는 흰 공이 나올 확률을 구하시오.`, a: nr.tex(), x: [wr.tex(), nr.mul(2).tex(), fr(w, N - 1).tex(), fr(r, N).tex()], h: ['첫 번째: $\\dfrac{' + r + '}{' + N + '}$', `두 번째: 공이 ${N - 1}개 남음`, `$\\dfrac{${r}}{${N}}\\times\\dfrac{${w}}{${N - 1}}$`], s: `$${nr.tex()}$`, p: '두 번째 분모를 줄이지 않는 실수.' };
});
