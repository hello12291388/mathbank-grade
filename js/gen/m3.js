import { U, S, T, LG, F, fr, gcd, sum, sg, lead, poly, sqrtSimp, texSqrt, texSqrtN, fracSqrt, deg, svg, lab, ln, circ, polar, TRIPLES } from './core.js';
U('중3-1', 'Ⅰ. 실수와 그 계산', '1. 제곱근과 실수', '대수');
S('제곱근의 성질과 대소', '$\\sqrt{a^2} = |a|$, $(\\sqrt a)^2 = a$ ($a \\ge 0$)\n$\\sqrt{A}$가 자연수 ⇔ $A$가 제곱수\n$n < \\sqrt{x} < n+1$ → 정수 부분 $n$, 소수 부분 $\\sqrt x - n$');
T('제곱근의 성질 계산', { d: 1, rate: 84, core: 1, calc: 1 }, (R, o) => {
    const a = R.nz(-9, 9), b = R.int(2, 9), c = R.nz(-8, 8), d = R.int(2, 6);
    const v = Math.abs(a) - b + Math.abs(c) * (o.k === 2 ? d : 1);
    return { q: `다음을 계산하시오.\n$$\\sqrt{(${a})^2} - (-\\sqrt{${b}})^2 + ${o.k === 2 ? `${d}\\sqrt{${c * c}}` : `\\sqrt{(${c})^2}`}$$`, a: `${v}`, x: [a - b + c, Math.abs(a) + b + Math.abs(c), v - 2 * Math.abs(c), -v], h: ['$\\sqrt{a^2} = |a|$ (항상 0 이상)', `$(-\\sqrt{${b}})^2 = ${b}$`, '부호에 주의해서 계산'], s: `$${Math.abs(a)} - ${b} + ${Math.abs(c) * (o.k === 2 ? d : 1)} = ${v}$`, p: '$\\sqrt{(-3)^2} = -3$으로 계산하는 실수.' };
});
T('근호 안을 제곱수로 만들기', { d: 2, rate: 74, core: 1 }, (R, o) => {
    const base = R.pick([12, 18, 20, 24, 28, 45, 50, 54, 63, 72, 75, 90, 98]);
    const [out, inn] = sqrtSimp(base);
    if (o.k === 1) {
        const k = R.int(1, 3);
        return { q: `$\\sqrt{\\dfrac{${base}}{x}}$가 자연수가 되도록 하는 자연수 $x$의 개수를 구하시오.`, a: `${(() => { let c = 0; for (let x = 1; x <= base; x++)
                if (base % x === 0 && Number.isInteger(Math.sqrt(base / x)))
                    c++; return c; })()}`, x: [1, 2, 4, 5], h: ['$\\dfrac{' + base + '}{x}$가 제곱수', `$${base} = ${inn}\\times${out}^2$`, `$x = ${inn}\\times(\\text{${out}의 약수})^2$ 꼴`], s: `$\\dfrac{${base}}{x} = m^2$ ($m$은 $${out}$의 약수) → 개수 = $${out}$의 약수의 개수` + (k ? '' : ''), p: `$x = ${base}$ (결과 1)도 포함!` };
    }
    const lim = o.k === 2 ? 100 : 0;
    if (lim) {
        let c = 0;
        for (let m = 1; inn * m * m <= lim; m++)
            c++;
        return { q: `$\\sqrt{${base}x}$가 자연수가 되도록 하는 $${lim}$ 이하의 자연수 $x$의 개수를 구하시오.`, a: `${c}`, x: [c + 1, c - 1 || c + 2, Math.floor(lim / inn), inn], h: [`$${base} = ${out}^2\\times${inn}$`, `$x = ${inn}\\times m^2$`, `$${inn}m^2 \\le ${lim}$`], s: `$x = ${inn}m^2$, $m = 1, \\dots, ${c}$ → ${c}개`, p: '$m$의 범위를 잘못 정하는 실수.' };
    }
    return { q: `$\\sqrt{${base}x}$가 자연수가 되도록 하는 가장 작은 자연수 $x$의 값을 구하시오.`, a: `${inn}`, x: [base, inn * 2, out, inn * out], h: ['근호 안이 제곱수가 되어야 한다', `$${base} = ${out}^2\\times${inn}$`, `지수가 홀수인 소인수를 곱한다`], s: `$x = ${inn}$ → $\\sqrt{${base * inn}} = ${out * inn}$`, p: '근호 안 전체를 곱하는 실수.' };
});
T('근호 안의 수가 정수가 될 조건', { d: 3, rate: 60 }, (R, o) => {
    const A = R.int(30, 200);
    let c = 0;
    for (let x = 1; x <= A; x++)
        if (Number.isInteger(Math.sqrt(A - x)))
            c++;
    let mx = 0;
    for (let x = 1; x <= A; x++)
        if (Number.isInteger(Math.sqrt(A - x)))
            mx = Math.max(mx, Math.sqrt(A - x));
    return o.k === 1 ? { q: `$\\sqrt{${A} - x}$가 자연수가 되도록 하는 자연수 $x$ 중 가장 작은 값을 구하시오.`, a: `${A - mx * mx === 0 ? A - (mx - 1) ** 2 : A - mx * mx}`, x: [A - (mx + 1) ** 2 < 0 ? A - (mx - 1) ** 2 + 1 : A - (mx + 1) ** 2, A - mx * mx + 1, mx, A], h: ['$' + A + ' - x$가 제곱수', `$${A}$보다 작은 가장 큰 제곱수`, '그 제곱수를 빼자'], s: `가장 큰 제곱수 $${A - mx * mx === 0 ? (mx - 1) ** 2 : mx * mx}$ → $x = ${A - mx * mx === 0 ? A - (mx - 1) ** 2 : A - mx * mx}$`, p: '0은 자연수가 아님에 주의 (근호 값이 자연수).' }
        : { q: `$\\sqrt{${A} - x}$가 정수가 되도록 하는 자연수 $x$의 개수를 구하시오.`, a: `${c}`, x: [c - 1, c + 1, Math.floor(Math.sqrt(A)), c + 2], h: ['$' + A + ' - x$가 $0$ 또는 제곱수', `$${A} - x \\le ${A - 1}$`, '0도 정수!'], s: `$${A} - x \\in \\{0, 1, 4, \\dots\\}$ → ${c}개`, p: '$0$을 빠뜨리는 실수.' };
});
T('무리수의 정수 부분과 소수 부분', { d: 3, rate: 58, core: 1 }, (R, o) => {
    const n = R.pick([2, 3, 5, 6, 7, 8, 10, 11, 12, 13, 14, 15, 17, 18, 19, 20, 22, 23]);
    const a = Math.floor(Math.sqrt(n));
    if (o.k === 1) {
        const k = R.int(a + 1, a + 5);
        const ip = Math.floor(k - Math.sqrt(n));
        const b = `${k - ip} - \\sqrt{${n}}`;
        const B = k - ip;
        return { q: `$${k} - \\sqrt{${n}}$의 정수 부분을 $p$, 소수 부분을 $q$라 할 때, $(q - ${B})^2 + p$의 값을 구하시오.`, a: `${n + ip}`, x: [n - ip, n, ip, n + ip + 1], h: [`$${a} < \\sqrt{${n}} < ${a + 1}$`, `$${k - a - 1} < ${k} - \\sqrt{${n}} < ${k - a}$ → $p = ${ip}$`, `$q = ${b}$`], s: `$q - ${B} = -\\sqrt{${n}}$ → $(q - ${B})^2 = ${n}$\n$${n} + ${ip} = ${n + ip}$`, p: '음수를 빼는 방향의 범위를 뒤집는 실수.' };
    }
    return { q: `$\\sqrt{${n}}$의 정수 부분을 $a$, 소수 부분을 $b$라 할 때, $b^2 + 2ab$의 값을 구하시오.`, a: `${n - a * a}`, x: [n, n + a * a, a * a, n - a], h: [`$${a}^2 < ${n} < ${a + 1}^2$ → $a = ${a}$`, `$b = \\sqrt{${n}} - ${a}$`, '$b^2 + 2ab = (a + b)^2 - a^2$'], s: `$(a + b)^2 - a^2 = ${n} - ${a * a} = ${n - a * a}$`, p: '$b$를 소수로 근사해서 계산하는 실수.' };
});
T('무리수 찾기', { d: 1, rate: 86 }, (R, o) => {
    const pool = [['\\sqrt{16}', 0], ['\\sqrt{0.04}', 0], ['\\pi', 1], ['\\sqrt{12}', 1], ['0.\\dot{3}', 0], ['-\\sqrt{25}', 0], ['\\sqrt{\\dfrac{4}{9}}', 0], ['\\sqrt{7}', 1], ['1 + \\sqrt{2}', 1], ['\\sqrt{0.4}', 1], ['\\dfrac{\\sqrt{3}}{3}', 1], ['\\sqrt{1.44}', 0], ['2.1010010001\\cdots', 1], ['\\sqrt{(-3)^2}', 0]];
    const pick = R.shuffle(pool).slice(0, o.k === 2 ? 8 : 6);
    const c = pick.filter(x => x[1]).length;
    if (!c)
        return null;
    return { q: `다음 수 중 무리수의 개수를 구하시오.\n$$${pick.map(x => x[0]).join(',\\quad ')}$$`, a: `${c}`, x: [c + 1, c - 1 || c + 2, pick.length - c, c + 2], h: ['근호를 벗길 수 있으면 유리수', '순환소수는 유리수', '$\\sqrt{0.4} = \\sqrt{\\dfrac{2}{5}}$는 제곱수가 아니다'], s: `무리수: $${pick.filter(x => x[1]).map(x => x[0]).join(', ')}$ (${c}개)`, p: '$\\sqrt{0.4}$와 $\\sqrt{0.04}$를 혼동.' };
});
U('중3-1', 'Ⅰ. 실수와 그 계산', '2. 근호를 포함한 식의 계산', '대수');
S('근호의 계산', '$\\sqrt a\\sqrt b = \\sqrt{ab}$, $\\sqrt{a^2 b} = a\\sqrt b$\n분모의 유리화: $\\dfrac{a}{\\sqrt b} = \\dfrac{a\\sqrt b}{b}$, $\\dfrac{1}{\\sqrt a + \\sqrt b} = \\dfrac{\\sqrt a - \\sqrt b}{a - b}$');
T('근호의 덧셈과 뺄셈', { d: 1, rate: 82, core: 1, calc: 1 }, LG('sqrt-calc', 1, 2, 2));
T('분모의 유리화', { d: 2, rate: 74, core: 1, calc: 1 }, LG('sqrt-calc', 3, 3, 4));
T('근호의 곱셈과 나눗셈', { d: 1, rate: 83, calc: 1 }, (R, o) => {
    const a = R.int(2, 15), b = R.int(2, 15), c = R.pick([2, 3, 5, 6]);
    const num = a * b * (o.k === 2 ? 16 : 1);
    if ((num * c) % c)
        return null;
    const [O, I] = sqrtSimp(num);
    const v = fr(O, 1);
    const res = fracSqrt(fr(O, c), I * c);
    const [o2, i2] = sqrtSimp(I * c);
    const final = fracSqrt(fr(O * o2, c), i2);
    return { q: `$${o.k === 2 ? '2' : ''}\\sqrt{${a}}\\times${o.k === 2 ? '2' : ''}\\sqrt{${b}}\\div\\sqrt{${c}}$를 간단히 하시오.`.replace(/(\d)\\sqrt\{(\d+)\}\\times(\d)\\sqrt/, '$1\\sqrt{$2}\\times$3\\sqrt'), a: final, x: [fracSqrt(fr(O * o2, 1), i2), texSqrtN(num * c), fracSqrt(fr(O * o2, c * c), i2), fracSqrt(fr(O * o2 * 2, c), i2)], h: ['$\\sqrt a\\sqrt b = \\sqrt{ab}$', `$= \\dfrac{\\sqrt{${num}}}{\\sqrt{${c}}}$`, '분모를 유리화하고 근호를 간단히'], s: `$\\dfrac{${texSqrtN(num)}}{\\sqrt{${c}}} = ${final}$` + (v && res ? '' : ''), p: '근호 밖의 수를 근호 안으로 넣으며 제곱을 빠뜨리는 실수.' };
});
T('곱셈공식을 이용한 근호 계산', { d: 2, rate: 72, core: 1 }, (R, o) => {
    const a = R.int(1, 6), b = R.pick([2, 3, 5, 6, 7]);
    if (o.k === 1) {
        const c = R.int(1, 5);
        const v = fr(1, a * a - b);
        if (a * a === b)
            return null;
        return { q: `$x = ${a} + \\sqrt{${b}}$일 때, $x^2 - ${2 * a}x$의 값을 구하시오.`, a: `${b - a * a}`, x: [b + a * a, b, a * a - b, 2 * b], h: ['$x - ' + a + ' = \\sqrt{' + b + '}$', '양변을 제곱', `$x^2 - ${2 * a}x + ${a * a} = ${b}$`], s: `$x^2 - ${2 * a}x = ${b} - ${a * a} = ${b - a * a}$` + (c && v ? '' : ''), p: '직접 대입하면 계산이 길어진다.' };
    }
    const p = a * a + b, q = 2 * a;
    return { q: `$(${a} + \\sqrt{${b}})^2 ${o.k === 2 ? `- (${a} - \\sqrt{${b}})^2` : ''}$을 계산하면 $p + q\\sqrt{${b}}$일 때, 유리수 $p, q$에 대하여 $p + q$의 값을 구하시오.`, a: o.k === 2 ? `${4 * a}` : `${p + q}`, x: o.k === 2 ? [2 * a, 4 * a + 2 * b, 0, 2 * p] : [a * a + b, p + a, a + b + q, p + 2 * q], h: ['$(a + b)^2 = a^2 + 2ab + b^2$', `$= ${a * a} + ${2 * a}\\sqrt{${b}} + ${b}$`, '유리수 부분과 무리수 부분'], s: o.k === 2 ? `차 $= 4\\times${a}\\sqrt{${b}}$ → $p = 0, q = ${4 * a}$` : `$${p} + ${q}\\sqrt{${b}}$ → $${p + q}$`, p: '중간항 $2ab$를 빠뜨리는 실수.' };
});
U('중3-1', 'Ⅱ. 다항식의 곱셈과 인수분해', '1. 다항식의 곱셈', '대수');
S('곱셈공식', '$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$\n$(a + b)(a - b) = a^2 - b^2$\n$(ax + b)(cx + d) = acx^2 + (ad + bc)x + bd$\n$a^2 + b^2 = (a + b)^2 - 2ab$');
T('곱셈공식으로 전개하기', { d: 1, rate: 84, core: 1, calc: 1 }, (R, o) => {
    const a = R.nz(-4, 5), b = R.nz(-7, 7), c = R.nz(-4, 5), d = R.nz(-7, 7);
    const P = [a * c, a * d + b * c, b * d];
    if (P[1] === 0)
        return null;
    return { q: `$(${poly([a, b])})(${poly([c, d])})$를 전개하면 $Ax^2 + Bx + C$일 때, $A + B + C$의 값을 구하시오.`, a: `${sum(P)}`, x: [a * c + b * d, sum(P) - 2 * P[1], a * d + b * c, sum(P) + 1], h: ['$x^2$ 계수: $' + a * c + '$', '$x$ 계수: 바깥쪽 곱 + 안쪽 곱', `$= ${a * d} + ${b * c}$`], s: `$${poly(P)}$ → $${sum(P)}$\n(검산: $x = 1$ 대입 → $(${a + b})(${c + d}) = ${(a + b) * (c + d)}$)`, p: '$x$의 계수를 한쪽 곱만 쓰는 실수.' };
});
T('곱셈공식의 변형', { d: 2, rate: 72, core: 1 }, (R, o) => {
    const s = R.nz(-7, 7), p = R.nz(-9, 9);
    const qs = { a2b2: ['a^2 + b^2', s * s - 2 * p], d2: ['(a - b)^2', s * s - 4 * p], frac: ['\\dfrac{b}{a} + \\dfrac{a}{b}', fr(s * s - 2 * p, p)] };
    const key = o.k === 2 ? 'frac' : o.k === 1 ? 'd2' : 'a2b2';
    const [ex, v] = qs[key];
    return { q: `$a + b = ${s}$, $ab = ${p}$일 때, $${ex}$의 값을 구하시오.`, a: F.of(v).tex(), x: [`${s * s + 2 * p}`, `${s * s}`, F.of(v).neg().tex(), `${s * s - p}`], h: ['$a^2 + b^2 = (a + b)^2 - 2ab$', '$(a - b)^2 = (a + b)^2 - 4ab$', '구하는 식을 $a + b$, $ab$로 표현'], s: `$${ex} = ${F.of(v).tex()}$`, p: '$(a + b)^2 = a^2 + b^2$으로 착각하는 실수.' };
});
T('x + 1/x 꼴의 식의 값', { d: 3, rate: 62 }, (R, o) => {
    const k = R.int(3, 7);
    return o.k === 1 ? { q: `$x - \\dfrac1x = ${k}$일 때, $x^2 + \\dfrac{1}{x^2}$의 값을 구하시오.`, a: `${k * k + 2}`, x: [k * k - 2, k * k, k * k + 4, 2 * k], h: ['양변을 제곱', '$\\left(x - \\dfrac1x\\right)^2 = x^2 - 2 + \\dfrac1{x^2}$', '$+2$'], s: `$${k * k} + 2 = ${k * k + 2}$`, p: '부호를 바꿔 $-2$로 처리.' }
        : { q: `$x + \\dfrac1x = ${k}$일 때, $x^2 + \\dfrac{1}{x^2}${o.k === 2 ? ' + x^3 + \\dfrac{1}{x^3}' : ''}$의 값을 구하시오.`, a: `${k * k - 2 + (o.k === 2 ? k ** 3 - 3 * k : 0)}`, x: [k * k + 2, k * k, k * k - 4, 2 * k], h: ['양변을 제곱하자', '$\\left(x + \\dfrac1x\\right)^2 = x^2 + 2 + \\dfrac{1}{x^2}$', o.k === 2 ? '$x^3 + \\dfrac1{x^3} = \\left(x + \\dfrac1x\\right)^3 - 3\\left(x + \\dfrac1x\\right)$' : '$-2$'], s: `$x^2 + \\dfrac{1}{x^2} = ${k * k - 2}$` + (o.k === 2 ? `, $x^3 + \\dfrac{1}{x^3} = ${k ** 3 - 3 * k}$ → $${k * k - 2 + k ** 3 - 3 * k}$` : ''), p: '중간항 $2$를 빼먹는 실수.' };
});
T('곱셈공식을 이용한 수의 계산', { d: 1, rate: 86, calc: 1 }, (R, o) => {
    const base = R.pick([50, 100, 200, 1000]), d = R.int(1, 9);
    return o.k === 1 ? { q: `곱셈공식을 이용하여 $${base - d}^2$을 계산하시오.`, a: `${(base - d) ** 2}`, x: [base * base - d * d, (base - d) ** 2 + 2 * d, base * base - 2 * base * d, (base - d) ** 2 - 1], h: [`$(${base} - ${d})^2$`, '$(a - b)^2 = a^2 - 2ab + b^2$', `$${base * base} - ${2 * base * d} + ${d * d}$`], s: `$${(base - d) ** 2}$`, p: '$b^2$을 빼는 실수.' }
        : { q: `곱셈공식을 이용하여 $${base + d}\\times${base - d}$를 계산하시오.`, a: `${base * base - d * d}`, x: [base * base + d * d, base * base - 2 * d, base * base, base * base - d * d - 1], h: ['$(a + b)(a - b) = a^2 - b^2$', `$a = ${base}, b = ${d}$`, `$${base * base} - ${d * d}$`], s: `$${base * base} - ${d * d} = ${base * base - d * d}$`, p: '$b^2$를 더하는 실수.' };
});
U('중3-1', 'Ⅱ. 다항식의 곱셈과 인수분해', '2. 인수분해', '대수');
S('인수분해 공식', '공통인수로 묶기 → 공식 적용\n$a^2 \\pm 2ab + b^2 = (a \\pm b)^2$, $a^2 - b^2 = (a + b)(a - b)$\n$x^2 + (a + b)x + ab = (x + a)(x + b)$\n완전제곱식: $x^2 + px + q$에서 $q = \\left(\\dfrac p2\\right)^2$');
T('완전제곱식이 될 조건', { d: 2, rate: 72, core: 1 }, (R, o) => {
    const a = R.int(1, 4), b = R.int(1, 7);
    if (o.k === 1)
        return { q: `$${a * a === 1 ? '' : a * a}x^2 + kx + ${b * b}$이 완전제곱식이 되도록 하는 양수 $k$의 값을 구하시오.`, a: `${2 * a * b}`, x: [a * b, 4 * a * b, a * a + b * b, b * b], h: ['$(ax + b)^2 = a^2x^2 + 2abx + b^2$', `$= (${a === 1 ? '' : a}x + ${b})^2$`, `$k = 2\\times${a}\\times${b}$`], s: `$k = ${2 * a * b}$`, p: '2를 곱하는 것을 잊는 실수.' };
    return { q: `$x^2 ${sg(2 * b, 'x')} + k$가 완전제곱식이 되도록 하는 상수 $k$의 값을 구하시오.`, a: `${b * b}`, x: [b, 2 * b * b, 4 * b * b, b * b + 1], h: ['$x$의 계수의 절반의 제곱', `$\\left(\\dfrac{${2 * b}}{2}\\right)^2$`, '계산'], s: `$k = ${b * b}$`, p: '절반을 하지 않고 제곱하는 실수.' };
});
T('x²+bx+c의 인수분해', { d: 1, rate: 82, core: 1, calc: 1 }, LG('factor', 1, 2, 2));
T('ax²+bx+c의 인수분해', { d: 2, rate: 70, core: 1, calc: 1 }, LG('factor', 3, 3, 3));
T('치환을 이용한 인수분해', { d: 4, rate: 46 }, LG('factor', 4, 4, 4));
T('a²−b² 꼴의 인수분해', { d: 1, rate: 84, calc: 1 }, (R, o) => {
    const a = R.int(1, 6), b = R.int(1, 7), c = R.int(1, 5);
    if (o.k === 1) {
        const big = R.int(30, 80), sm = R.int(10, big - 1);
        return { q: `인수분해 공식을 이용하여 $${big}^2 - ${sm}^2$을 계산하시오.`, a: `${big * big - sm * sm}`, x: [(big - sm) ** 2, big * big + sm * sm, (big + sm) * 2, big * big - sm * sm + 10], h: ['$a^2 - b^2 = (a + b)(a - b)$', `$(${big} + ${sm})(${big} - ${sm})$`, `$${big + sm}\\times${big - sm}$`], s: `$${big * big - sm * sm}$`, p: '각각 제곱해서 빼면 계산 실수가 잦다.' };
    }
    return { q: `$${a * a === 1 ? '' : a * a}x^2 - ${b * b}y^2$을 인수분해하시오.`, a: `(${a === 1 ? '' : a}x + ${b === 1 ? '' : b}y)(${a === 1 ? '' : a}x - ${b === 1 ? '' : b}y)`, x: [`(${a === 1 ? '' : a}x - ${b === 1 ? '' : b}y)^2`, `(${a * a === 1 ? '' : a * a}x + ${b}y)(x - ${b}y)`, `(${a === 1 ? '' : a}x + ${b === 1 ? '' : b}y)^2`, `(${b === 1 ? '' : b}x + ${a === 1 ? '' : a}y)(${b === 1 ? '' : b}x - ${a === 1 ? '' : a}y)`], h: ['$A^2 - B^2$ 꼴', `$A = ${a === 1 ? '' : a}x,\\ B = ${b === 1 ? '' : b}y$`, '$(A + B)(A - B)$'], s: `$(${a === 1 ? '' : a}x)^2 - (${b === 1 ? '' : b}y)^2 = (${a === 1 ? '' : a}x + ${b === 1 ? '' : b}y)(${a === 1 ? '' : a}x - ${b === 1 ? '' : b}y)$` + (c ? '' : ''), p: '완전제곱식과 혼동.' };
});
T('인수분해를 이용한 식의 값', { d: 3, rate: 60 }, (R, o) => {
    const b = R.pick([2, 3, 5, 6, 7]), a = R.int(1, 5);
    const x = `${a} + \\sqrt{${b}}`, y = `${a} - \\sqrt{${b}}`;
    return { q: `$x = ${x}$, $y = ${y}$일 때, $x^2 - y^2 ${o.k === 1 ? '+ 2xy' : ''}$의 값을 구하시오.`.replace(' + 2xy', o.k === 1 ? '' : '').replace('x^2 - y^2 $', o.k === 1 ? 'x^2y + xy^2$' : 'x^2 - y^2$'), a: o.k === 1 ? `${2 * a * (a * a - b)}` : `${4 * a}\\sqrt{${b}}`, x: o.k === 1 ? [2 * a * (a * a + b), a * a - b, 2 * a, 4 * a * (a * a - b)] : [`${2 * a}\\sqrt{${b}}`, `${4 * a}`, `${4 * a * b}`, `${2 * a * a}`], h: [o.k === 1 ? '$xy(x + y)$로 인수분해' : '$(x + y)(x - y)$로 인수분해', `$x + y = ${2 * a}$, $x - y = 2\\sqrt{${b}}$`, `$xy = ${a * a - b}$`], s: o.k === 1 ? `$xy(x + y) = ${a * a - b}\\times${2 * a} = ${2 * a * (a * a - b)}$` : `$${2 * a}\\times2\\sqrt{${b}} = ${4 * a}\\sqrt{${b}}$`, p: '직접 대입하면 계산이 길고 실수가 잦다.' };
});
U('중3-1', 'Ⅲ. 이차방정식', '1. 이차방정식과 그 풀이', '대수');
S('이차방정식의 풀이', '$AB = 0 \\Rightarrow A = 0$ 또는 $B = 0$\n근의 공식: $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$\n중근 ⇔ 완전제곱식 ⇔ $b^2 - 4ac = 0$');
T('인수분해로 이차방정식 풀기', { d: 1, rate: 84, core: 1, calc: 1 }, (R, o) => {
    const r1 = R.nz(-8, 8), r2 = R.nz(-8, 8);
    if (r1 === r2)
        return null;
    const a = o.k === 2 ? R.int(2, 3) : 1;
    return { q: `이차방정식 $${a === 1 ? '' : a}x^2 ${sg(-a * (r1 + r2), 'x')} ${sg(a * r1 * r2)} = 0$의 두 근 중 큰 근을 $\\alpha$, 작은 근을 $\\beta$라 할 때, $\\alpha - \\beta$의 값을 구하시오.`.replace('  ', ' '), a: `${Math.abs(r1 - r2)}`, x: [r1 + r2, Math.abs(r1 + r2) + 1, r1 * r2, Math.abs(r1 - r2) + 2], h: ['인수분해', `$${a === 1 ? '' : a}(x ${sg(-r1)})(x ${sg(-r2)}) = 0$`, `$x = ${r1}$ 또는 $x = ${r2}$`], s: `두 근 $${r1}, ${r2}$ → $${Math.max(r1, r2)} - (${Math.min(r1, r2)}) = ${Math.abs(r1 - r2)}$`, p: '인수의 부호를 그대로 근으로 쓰는 실수.' };
});
T('한 근이 주어질 때 다른 근', { d: 2, rate: 74, core: 1 }, (R, o) => {
    const r1 = R.nz(-6, 6), r2 = R.nz(-6, 6);
    const a = -(r1 + r2), c = r1 * r2;
    return { q: `이차방정식 $x^2 + ax ${sg(c)} = 0$의 한 근이 $${r1}$일 때, 상수 $a$의 값과 다른 한 근의 합을 구하시오.`, a: `${a + r2}`, x: [a - r2, r2, a, -a + r2], h: ['근을 대입하면 등식 성립', `$${r1 * r1} + ${r1 < 0 ? `(${r1})` : r1}a ${sg(c)} = 0$`, `$a = ${a}$`], s: `$a = ${a}$ → $x^2 ${sg(a, 'x')} ${sg(c)} = (x ${sg(-r1)})(x ${sg(-r2)})$ → 다른 근 $${r2}$\n합 $${a + r2}$`, p: '두 근의 곱 관계를 이용하면 빠르다 ($r_1 r_2 = c$).' };
});
T('근의 공식', { d: 2, rate: 70, core: 1, calc: 1 }, (R, o) => {
    const a = R.int(1, 3), b = R.int(-9, 9), c = R.int(-6, 6);
    const D = b * b - 4 * a * c;
    if (D <= 0 || Number.isInteger(Math.sqrt(D)))
        return null;
    const [O, I] = sqrtSimp(D);
    const g = gcd(gcd(Math.abs(b), O), 2 * a);
    const p = -b / g, q = O / g, r = 2 * a / g;
    if (r === 1)
        return null;
    return { q: `이차방정식 $${a === 1 ? '' : a}x^2 ${sg(b, 'x')} ${sg(c)} = 0$의 해가 $x = \\dfrac{A \\pm ${q === 1 ? '' : 'B'}\\sqrt{${I}}}{${r === 1 ? 'C' : 'C'}}$ (기약 형태)일 때, $A + ${q === 1 ? '' : 'B + '}C$의 값을 구하시오.`.replace('A + C', 'A + C'), a: `${p + (q === 1 ? 0 : q) + r}`, x: [p + q + r + 1, -p + (q === 1 ? 0 : q) + r, p + r, p + (q === 1 ? 0 : q) + 2 * a], h: ['근의 공식', `$x = \\dfrac{${-b} \\pm \\sqrt{${D}}}{${2 * a}}$`, `$\\sqrt{${D}} = ${texSqrt(O, I)}$, 약분`], s: `$x = \\dfrac{${p} \\pm ${q === 1 ? '' : q}\\sqrt{${I}}}{${r}}$ → $${p + (q === 1 ? 0 : q) + r}$`, p: '분모 $2a$의 2를 빠뜨리는 실수.' };
});
T('중근을 가질 조건', { d: 2, rate: 73 }, (R, o) => {
    const m = R.nz(-7, 7);
    if (o.k === 1) {
        const k = R.int(1, 6);
        return { q: `이차방정식 $x^2 - 2kx + ${k} + ${k * k - k} = 0$이 중근을 가질 때, 양수 $k$의 값과 그 중근의 합을 구하시오.`.replace(`${k} + ${k * k - k}`, `k + ${k * k - k}`), a: `${2 * k}`, x: [k, k * k, 3 * k, k + 1], h: ['판별식 $= 0$', `$k^2 - (k + ${k * k - k}) = 0$`, '중근 $= k$'], s: `$k^2 - k - ${k * k - k} = 0$ → $k = ${k}$, 중근 $x = ${k}$ → $${2 * k}$`, p: '음수 해를 버리지 않는 실수.' };
    }
    return { q: `이차방정식 $x^2 ${sg(2 * m, 'x')} + k = 0$이 중근을 가질 때, 상수 $k$의 값과 그 중근의 합을 구하시오.`, a: `${m * m - m}`, x: [m * m + m, m * m, -m, 2 * m * m], h: ['완전제곱식이 되어야 한다', `$k = \\left(\\dfrac{${2 * m}}{2}\\right)^2 = ${m * m}$`, `$(x ${sg(m)})^2 = 0$ → $x = ${-m}$`], s: `$k = ${m * m}$, 중근 $${-m}$ → $${m * m - m}$`, p: '중근의 부호를 반대로 쓰는 실수.' };
});
U('중3-1', 'Ⅲ. 이차방정식', '2. 근과 계수의 관계와 활용', '대수');
S('이차방정식의 활용', '두 근 $\\alpha, \\beta$: $\\alpha + \\beta = -\\dfrac ba$, $\\alpha\\beta = \\dfrac ca$\n활용: 미지수 → 방정식 → 풀기 → **조건에 맞는 해만 선택**');
T('근과 계수의 관계', { d: 3, rate: 62, core: 1 }, LG('quad-eq', 2, 3, 3));
T('두 근의 차와 계수', { d: 4, rate: 46 }, LG('quad-eq', 4, 4, 4));
T('두 근으로 새 이차방정식 만들기', { d: 5, rate: 30 }, LG('quad-eq', 5, 5, 5));
T('연속하는 자연수의 활용', { d: 2, rate: 73, core: 1 }, (R, o) => {
    const n = R.int(4, 15);
    if (o.k === 1) {
        return { q: `연속하는 두 짝수의 곱이 $${2 * n * (2 * n + 2)}$일 때, 두 짝수의 합을 구하시오.`, a: `${4 * n + 2}`, x: [4 * n, 4 * n + 4, 2 * n, 2 * n + 2], h: ['두 짝수 $x, x + 2$', `$x(x + 2) = ${2 * n * (2 * n + 2)}$`, '양수 해만'], s: `$x = ${2 * n}$ → $${2 * n} + ${2 * n + 2} = ${4 * n + 2}$`, p: '음수 해를 버리지 않는 실수.' };
    }
    const S0 = (n - 1) ** 2 + n * n + (n + 1) ** 2;
    return { q: `연속하는 세 자연수의 제곱의 합이 $${S0}$일 때, 세 수의 합을 구하시오.`, a: `${3 * n}`, x: [3 * n + 3, 3 * n - 3, n, 3 * n + 1], h: ['가운데 수를 $x$로', '$(x-1)^2 + x^2 + (x+1)^2 = 3x^2 + 2$', `$3x^2 = ${S0 - 2}$`], s: `$x^2 = ${n * n}$, $x = ${n}$ → $${3 * n}$`, p: '$x = -' + n + '$은 자연수가 아니다.' };
});
T('도형의 넓이 활용', { d: 3, rate: 60, core: 1 }, (R, o) => {
    const a = R.int(10, 30), b = R.int(8, a), x = R.int(1, Math.min(a, b) / 3 | 0 || 1);
    const S0 = (a - x) * (b - x);
    return { q: `가로 $${a}\\,\\text{m}$, 세로 $${b}\\,\\text{m}$인 직사각형 모양의 땅에 폭이 일정한 길을 가로, 세로로 하나씩 내었더니 길을 제외한 땅의 넓이가 $${S0}\\,\\text{m}^2$가 되었다. 길의 폭을 구하시오.`, a: `${x}\\,\\text{m}`, x: [`${x + 1}\\,\\text{m}`, `${a + b - x}\\,\\text{m}`, `${x * 2}\\,\\text{m}`, `${a - b}\\,\\text{m}`], h: ['길을 한쪽으로 모으자', `$(${a} - x)(${b} - x) = ${S0}$`, `조건 $0 < x < ${b}$`], s: `$x^2 - ${a + b}x + ${a * b - S0} = 0$ → $x = ${x}$ (또는 $${a + b - x}$, 부적합)`, p: '큰 해를 버리지 않는 실수.' };
});
U('중3-1', 'Ⅳ. 이차함수', '1. 이차함수와 그래프', '대수');
S('이차함수의 그래프', '$y = a(x - p)^2 + q$: 꼭짓점 $(p, q)$, 축 $x = p$\n$y = ax^2 + bx + c$ → 꼭짓점 $x = -\\dfrac{b}{2a}$\n$y = ax^2$를 $x$축 $p$, $y$축 $q$만큼 평행이동 → $y = a(x-p)^2 + q$');
T('꼭짓점의 좌표', { d: 2, rate: 74, core: 1 }, LG('quad-func', 2, 3, 3));
T('이차함수의 평행이동', { d: 2, rate: 74 }, (R, o) => {
    const a = R.nz(-3, 3), p = R.nz(-4, 4), q = R.int(-6, 6), x0 = R.int(-3, 4), k = a * (x0 - p) ** 2 + q;
    return { q: `이차함수 $y = ${a === 1 ? '' : a === -1 ? '-' : a}x^2$의 그래프를 $x$축의 방향으로 $${p}$만큼, $y$축의 방향으로 $${q}$만큼 평행이동한 그래프가 점 $(${x0}, k)$를 지날 때, $k$의 값을 구하시오.`, a: `${k}`, x: [a * (x0 + p) ** 2 + q, a * (x0 - p) ** 2 - q, k + a, a * x0 * x0 + q], h: [`$y = ${a === 1 ? '' : a === -1 ? '-' : a}(x ${sg(-p)})^2 ${sg(q)}$`, `$x = ${x0}$ 대입`, '계산'], s: `$k = ${a}\\times(${x0 - p})^2 ${sg(q)} = ${k}$`, p: '$x$축 방향 이동에서 부호를 반대로 쓰는 실수.' };
});
T('이차함수의 식 구하기', { d: 3, rate: 62, core: 1 }, (R, o) => {
    const a = R.nz(-3, 3), p = R.nz(-3, 3), q = R.int(-6, 6), r = p + R.nz(-3, 3), s = a * (r - p) ** 2 + q;
    const t = R.int(-3, 3);
    if (o.k === 1) {
        const x1 = R.nz(-4, 1), x2 = x1 + R.int(1, 5);
        const A = R.nz(-2, 2), yi = A * x1 * x2;
        return { q: `이차함수의 그래프가 $x$축과 두 점 $(${x1}, 0)$, $(${x2}, 0)$에서 만나고 $y$축과 점 $(0, ${yi})$에서 만날 때, 이 그래프의 꼭짓점의 $y$좌표를 구하시오.`, a: fr(-A * (x2 - x1) ** 2, 4).tex(), x: [fr(A * (x2 - x1) ** 2, 4).tex(), `${yi}`, fr(-A * (x2 - x1) ** 2, 2).tex(), `${x1 + x2}`], h: [`$y = a(x ${sg(-x1)})(x ${sg(-x2)})$`, `$(0, ${yi})$ 대입 → $a = ${A}$`, `꼭짓점 $x = ${fr(x1 + x2, 2).tex()}$`], s: `$a = ${A}$, 꼭짓점의 $y$좌표 $= ${fr(-A * (x2 - x1) ** 2, 4).tex()}$`, p: '두 근 형태를 쓰지 않고 연립하면 계산이 길다.', fig: { type: 'plot', value: poly([A, -A * (x1 + x2), A * x1 * x2]).replace(/[{}\s]/g, ''), xmin: x1 - 2, xmax: x2 + 2 } };
    }
    return { q: `꼭짓점의 좌표가 $(${p}, ${q})$이고 점 $(${r}, ${s})$를 지나는 포물선을 그래프로 하는 이차함수 $y = f(x)$에 대하여 $f(${t})$의 값을 구하시오.`, a: `${a * (t - p) ** 2 + q}`, x: [a * (t + p) ** 2 + q, a * (t - p) ** 2 - q, (t - p) ** 2 + q, a * t * t + q], h: [`$y = a(x ${sg(-p)})^2 ${sg(q)}$`, `점 대입 → $a = ${a}$`, `$x = ${t}$ 대입`], s: `$a = ${a}$, $f(${t}) = ${a * (t - p) ** 2 + q}$`, p: '꼭짓점 식에서 $p$의 부호 실수.' };
});
T('그래프와 축이 만드는 삼각형 넓이', { d: 3, rate: 58, core: 1 }, (R, o) => {
    const r1 = R.int(-5, 2), r2 = r1 + 2 * R.int(1, 3), a = R.nz(-2, 2);
    const p = (r1 + r2) / 2, q = a * (p - r1) * (p - r2);
    const P = [a, -a * (r1 + r2), a * r1 * r2];
    const area = fr(Math.abs(q) * (r2 - r1), 2);
    if (o.k === 1) {
        const yc = P[2];
        const A2 = fr(Math.abs(yc) * (r2 - r1), 2);
        if (!yc)
            return null;
        return { q: `이차함수 $y = ${poly(P)}$의 그래프가 $x$축과 만나는 두 점을 $A, B$, $y$축과 만나는 점을 $C$라 할 때, $\\triangle ABC$의 넓이를 구하시오.`, a: A2.tex(), x: [area.tex(), A2.mul(2).tex(), fr(Math.abs(yc)).tex(), A2.add(1).tex()], h: ['$x$절편: 인수분해', `$A(${r1}, 0), B(${r2}, 0)$`, `$C(0, ${yc})$`], s: `$\\dfrac12\\times${r2 - r1}\\times${Math.abs(yc)} = ${A2.tex()}$`, p: '$y$절편의 부호를 넓이에 그대로 쓰는 실수.', fig: { type: 'plot', value: poly(P).replace(/[{}\s]/g, ''), xmin: Math.min(r1, 0) - 2, xmax: Math.max(r2, 0) + 2 } };
    }
    return { q: `이차함수 $y = ${poly(P)}$의 그래프가 $x$축과 만나는 두 점을 $A, B$, 꼭짓점을 $C$라 할 때, $\\triangle ABC$의 넓이를 구하시오.`, a: area.tex(), x: [area.mul(2).tex(), fr(Math.abs(q)).tex(), area.add(1).tex(), fr(r2 - r1).tex()], h: ['인수분해로 $x$절편', `$A(${r1}, 0), B(${r2}, 0)$`, `꼭짓점 $C(${p}, ${q})$`], s: `$\\dfrac12\\times${r2 - r1}\\times${Math.abs(q)} = ${area.tex()}$`, p: '높이를 음수로 계산하는 실수.', fig: { type: 'plot', value: poly(P).replace(/[{}\s]/g, ''), xmin: r1 - 2, xmax: r2 + 2, points: [[r1, 0, 'A'], [r2, 0, 'B'], [p, q, 'C']] } };
});
U('중3-1', 'Ⅳ. 이차함수', '2. 이차함수의 최대·최소와 활용', '대수');
S('이차함수의 최댓값·최솟값', '$a > 0$: 꼭짓점에서 최솟값, $a < 0$: 최댓값\n범위가 제한되면 꼭짓점과 양 끝값을 비교');
T('범위가 제한된 최대·최소', { d: 4, rate: 46, core: 1 }, LG('quad-func', 4, 4, 4));
T('최솟값의 최댓값 m(t)', { d: 5, rate: 26 }, LG('quad-func', 5, 5, 5));
T('최댓값·최솟값을 이용한 미정계수', { d: 3, rate: 60 }, (R, o) => {
    const p = R.nz(-4, 4), m = R.int(-6, 6), a = R.pick([1, 2, -1, -2]);
    const b = -2 * a * p, k = m + a * p * p;
    return { q: `이차함수 $y = ${a === 1 ? '' : a === -1 ? '-' : a}x^2 ${sg(b, 'x')} + k$의 ${a > 0 ? '최솟값' : '최댓값'}이 $${m}$일 때, 상수 $k$의 값을 구하시오.`, a: `${k}`, x: [m - a * p * p, -k, m, k + p], h: ['완전제곱식으로 변형', `$y = ${a === 1 ? '' : a === -1 ? '-' : a}(x ${sg(-p)})^2 ${sg(-a * p * p)} + k$`, `$${-a * p * p} + k = ${m}$`], s: `$k = ${m} + ${a * p * p} = ${k}$`, p: '완전제곱식으로 바꿀 때 상수 보정 실수.' };
});
T('이차함수 최대·최소의 활용', { d: 3, rate: 60, core: 1 }, (R, o) => {
    const L = R.int(10, 40) * 2;
    if (o.k === 1) {
        const v = R.int(2, 6) * 10, g = 5;
        const T0 = v / (2 * g);
        const H = v * v / (4 * g);
        return { q: `지면에서 초속 $${v}\\,\\text{m}$로 쏘아 올린 공의 $t$초 후 높이가 $h = ${v}t - ${g}t^2\\,(\\text{m})$일 때, 공이 가장 높이 올라갔을 때의 높이를 구하시오.`, a: `${fr(v * v, 4 * g).tex()}\\,\\text{m}`, x: [`${fr(v * v, 2 * g).tex()}\\,\\text{m}`, `${v}\\,\\text{m}`, `${fr(v, 2 * g).tex()}\\,\\text{m}`, `${fr(v * v, 4 * g).add(g).tex()}\\,\\text{m}`], h: ['$h$를 완전제곱식으로', `$h = -${g}\\left(t - ${fr(v, 2 * g).tex()}\\right)^2 + ${fr(v * v, 4 * g).tex()}$`, '꼭짓점의 값'], s: `$t = ${fr(v, 2 * g).tex()}$초일 때 최고 높이 $${fr(v * v, 4 * g).tex()}$` + (T0 && H ? '' : ''), p: '최고 높이에 도달하는 시각을 답하는 실수.' };
    }
    return { q: `둘레의 길이가 $${L}$인 직사각형의 넓이의 최댓값을 구하시오.`, a: `${(L / 4) ** 2}`.replace('.25', '.25'), x: [(L / 2) ** 2 / 2, L * L / 8, (L / 4) ** 2 + L / 4, L], h: ['가로 $x$, 세로 $' + L / 2 + ' - x$', `넓이 $= -x^2 + ${L / 2}x$`, `$x = ${L / 4}$일 때 최대`], s: `$-(x - ${L / 4})^2 + ${(L / 4) ** 2}$ → 최댓값 $${(L / 4) ** 2}$`, p: '세로를 $L - x$로 잡는 실수.' };
});
U('중3-2', 'Ⅴ. 삼각비', '1. 삼각비', '기하');
S('삼각비', '$\\sin A = \\dfrac{a}{c}$ (높이/빗변), $\\cos A = \\dfrac{b}{c}$ (밑변/빗변), $\\tan A = \\dfrac{a}{b}$\n$\\sin^2 A + \\cos^2 A = 1$\n$30^{\\circ}, 45^{\\circ}, 60^{\\circ}$ 표 암기');
T('직각삼각형의 삼각비', { d: 1, rate: 82, core: 1 }, LG('trig', 1, 2, 2));
T('한 삼각비로 다른 삼각비 구하기', { d: 3, rate: 62 }, LG('trig', 3, 3, 4));
T('특수각의 삼각비 계산', { d: 1, rate: 84, core: 1, calc: 1 }, (R, o) => {
    const V = { s30: [fr(1, 2), 0], c60: [fr(1, 2), 0], t45: [fr(1), 0], s60: [fr(1, 2), 3], c30: [fr(1, 2), 3], s45: [fr(1, 2), 2], c45: [fr(1, 2), 2], t30: [fr(1, 3), 3], t60: [fr(1), 3] };
    const nm = { s30: '\\sin30^{\\circ}', c60: '\\cos60^{\\circ}', t45: '\\tan45^{\\circ}', s60: '\\sin60^{\\circ}', c30: '\\cos30^{\\circ}', s45: '\\sin45^{\\circ}', c45: '\\cos45^{\\circ}', t30: '\\tan30^{\\circ}', t60: '\\tan60^{\\circ}' };
    if (o.k === 1) {
        const pairs = [['s60', 'c30'], ['s45', 'c45'], ['t30', 't60'], ['s30', 'c60']];
        const [a, b] = R.pick(pairs);
        const prod = V[a][0].mul(V[b][0]).mul(V[a][1] && V[a][1] === V[b][1] ? V[a][1] : 1);
        const needs = V[a][1] && V[a][1] === V[b][1];
        return { q: `$${nm[a]}\\times${nm[b]}$의 값을 구하시오.`, a: needs ? prod.tex() : (V[a][1] || V[b][1] ? fracSqrt(prod, V[a][1] || V[b][1]) : prod.tex()), x: ['1', fr(1, 2).tex(), fr(3, 4).tex(), fr(1, 4).tex(), '\\sqrt{3}'], h: ['표의 값을 정확히', `$${nm[a]} = ${V[a][1] ? fracSqrt(V[a][0], V[a][1]) : V[a][0].tex()}$`, `$${nm[b]} = ${V[b][1] ? fracSqrt(V[b][0], V[b][1]) : V[b][0].tex()}$`], s: `곱 $= ${needs ? prod.tex() : (V[a][1] || V[b][1] ? fracSqrt(prod, V[a][1] || V[b][1]) : prod.tex())}$`, p: '$\\sin60^{\\circ}$와 $\\cos60^{\\circ}$ 혼동.' };
    }
    const rat = R.shuffle(['s30', 'c60', 't45']).slice(0, 2);
    const ir = R.pick(['s60', 'c30', 't60']);
    const r0 = V[rat[0]][0].add(V[rat[1]][0]);
    const ic = V[ir][0];
    return { q: `$${nm[rat[0]]} + ${nm[rat[1]]} + ${nm[ir]}$의 값을 구하시오.`, a: `${r0.tex()} + ${fracSqrt(ic, 3)}`, x: [`${r0.tex()}`, `${r0.add(1).tex()} + ${fracSqrt(ic, 3)}`, `${r0.tex()} + ${fracSqrt(ic, 2)}`, `${r0.tex()} - ${fracSqrt(ic, 3)}`], h: ['$\\sin30^{\\circ} = \\cos60^{\\circ} = \\dfrac12$', '$\\tan45^{\\circ} = 1$', '$\\sin60^{\\circ} = \\cos30^{\\circ} = \\dfrac{\\sqrt3}{2}$, $\\tan60^{\\circ} = \\sqrt3$'], s: `$= ${r0.tex()} + ${fracSqrt(ic, 3)}$`, p: '$\\cos30^{\\circ}$를 $\\dfrac12$로 혼동.' };
});
T('두 변과 끼인각으로 삼각형의 넓이', { d: 2, rate: 72, core: 1 }, (R, o) => {
    const a = R.int(2, 10), b = R.int(2, 10), A = R.pick([30, 45, 60, 120, 135, 150]);
    const sv = { 30: [fr(1, 2), 1], 150: [fr(1, 2), 1], 45: [fr(1, 2), 2], 135: [fr(1, 2), 2], 60: [fr(1, 2), 3], 120: [fr(1, 2), 3] }[A];
    const S0 = fr(a * b, 2).mul(sv[0]);
    const ans = fracSqrt(S0, sv[1]);
    return { q: `$\\overline{AB} = ${a}$, $\\overline{AC} = ${b}$, $\\angle A = ${A}^{\\circ}$인 $\\triangle ABC$의 넓이를 구하시오.`, a: ans, x: [fracSqrt(S0.mul(2), sv[1]), fracSqrt(S0, sv[1] === 1 ? 3 : 1), fracSqrt(fr(a * b, 2), 1), fracSqrt(S0.mul(fr(1, 2)), sv[1])], h: ['$S = \\dfrac12 ab\\sin A$', A > 90 ? `둔각이면 $\\sin${A}^{\\circ} = \\sin${180 - A}^{\\circ}$` : `$\\sin${A}^{\\circ}$의 값`, '계산'], s: `$\\dfrac12\\times${a}\\times${b}\\times\\sin${A}^{\\circ} = ${ans}$`, p: '둔각의 사인값을 코사인으로 바꾸는 실수.' };
});
T('삼각비를 이용한 높이 측정', { d: 3, rate: 60 }, (R, o) => {
    const d = R.int(2, 9) * 10, A = R.pick([30, 45, 60]), e = R.pick([0, fr(3, 2).v, 1.5]);
    const tv = { 30: [fr(1, 3), 3], 45: [fr(1), 1], 60: [fr(1), 3] }[A];
    const h = fracSqrt(tv[0].mul(d), tv[1]);
    return { q: `건물에서 $${d}\\,\\text{m}$ 떨어진 지점의 지면에서 건물의 꼭대기를 올려다본 각의 크기가 $${A}^{\\circ}$일 때, 건물의 높이를 구하시오.`, a: `${h}\\,\\text{m}`, x: [`${d}\\,\\text{m}`, `${fracSqrt(fr(d, 2), A === 45 ? 2 : 3)}\\,\\text{m}`, `${fracSqrt(fr(d * 2, 3), 3)}\\,\\text{m}`, `${fracSqrt(fr(d), 3)}\\,\\text{m}`].filter(x => x !== `${h}\\,\\text{m}`), h: ['높이 $= (\\text{거리})\\times\\tan(\\text{올려본각})$', `$\\tan${A}^{\\circ}$의 값`, `$${d}\\times\\tan${A}^{\\circ}$`], s: `$${d}\\tan${A}^{\\circ} = ${h}$` + (e ? '' : ''), p: '$\\sin$을 쓰는 실수.' };
});
U('중3-2', 'Ⅵ. 원의 성질', '1. 원과 직선', '기하');
S('현과 접선', '원의 중심에서 현에 내린 수선은 현을 이등분한다.\n접선 ⊥ 반지름, 원 밖의 한 점에서 그은 두 접선의 길이는 같다.\n내접원: 꼭짓점에서 두 접점까지의 거리가 같다.');
T('현의 수직이등분선', { d: 2, rate: 74, core: 1 }, (R, o) => {
    const k = R.int(1, 2);
    const [a, b, c] = R.pick(TRIPLES.slice(0, 5)).map(v => v * k);
    return o.k === 1 ? { q: `반지름의 길이가 $${c}$인 원 $O$에서 중심으로부터의 거리가 $${a}$인 현의 길이를 구하시오.`, a: `${2 * b}`, x: [b, 2 * a, c + a, 2 * c], h: ['중심에서 현에 수선을 내리면 현이 이등분', `반현 $= \\sqrt{${c}^2 - ${a}^2}$`, '2배'], s: `반현 $${b}$ → 현 $${2 * b}$`, p: '반현을 답하는 실수.' }
        : { q: `반지름의 길이가 $${c}$인 원 $O$에서 길이가 $${2 * b}$인 현 $AB$와 중심 $O$ 사이의 거리를 구하시오.`, a: `${a}`, x: [b, c - b, texSqrtN(c * c + b * b), 2 * a], h: ['중심에서 현에 수선을 내리자', `현의 절반 $= ${b}$`, `$\\sqrt{${c}^2 - ${b}^2}$`], s: `$\\sqrt{${c * c} - ${b * b}} = ${a}$`, p: '현 전체 길이로 피타고라스를 쓰는 실수.' };
});
T('접선의 길이', { d: 2, rate: 76, core: 1 }, (R, o) => {
    const k = R.int(1, 2);
    const [a, b, c] = R.pick(TRIPLES.slice(0, 5)).map(v => v * k);
    return o.k === 1 ? { q: `원 $O$ 밖의 점 $P$에서 원에 그은 두 접선의 접점을 $A, B$라 하자. 원의 반지름이 $${a}$, $\\overline{PA} = ${b}$일 때, 사각형 $PAOB$의 넓이를 구하시오.`, a: `${a * b}`, x: [a * b / 2, 2 * a * b, a * c, b * c], h: ['$\\angle OAP = 90^{\\circ}$', '$\\triangle OAP \\equiv \\triangle OBP$', `$2\\times\\dfrac12\\times${a}\\times${b}$`], s: `$${a * b}$`, p: '한 삼각형의 넓이만 답하는 실수.' }
        : { q: `반지름의 길이가 $${a}$인 원 $O$ 밖의 점 $P$에서 원에 그은 접선의 접점을 $T$라 하자. $\\overline{OP} = ${c}$일 때, $\\overline{PT}$의 길이를 구하시오.`, a: `${b}`, x: [c - a, texSqrtN(a * a + c * c), a, c + a], h: ['접선 ⊥ 반지름', '$\\triangle OTP$는 직각삼각형 (빗변 $\\overline{OP}$)', `$\\sqrt{${c}^2 - ${a}^2}$`], s: `$\\sqrt{${c * c - a * a}} = ${b}$`, p: '$\\overline{OP}$를 빗변이 아닌 변으로 쓰는 실수.' };
});
T('삼각형의 내접원과 접선의 길이', { d: 3, rate: 58 }, (R, o) => {
    const x = R.int(2, 8), y = R.int(2, 8), z = R.int(2, 8);
    const a = y + z, b = z + x, c = x + y;
    return { q: `$\\triangle ABC$의 내접원이 세 변 $\\overline{BC}, \\overline{CA}, \\overline{AB}$와 접하는 점을 각각 $D, E, F$라 하자. $\\overline{AB} = ${c}$, $\\overline{BC} = ${a}$, $\\overline{CA} = ${b}$일 때, $\\overline{AF}$의 길이를 구하시오.`, a: `${x}`, x: [y, z, (a + b + c) / 2, x + 1], h: ['한 꼭짓점에서 두 접점까지의 거리는 같다', '$\\overline{AF} = \\overline{AE} = x$, $\\overline{BF} = \\overline{BD}$, $\\overline{CD} = \\overline{CE}$', '$\\overline{AF} = \\dfrac{b + c - a}{2}$'], s: `$\\dfrac{${b} + ${c} - ${a}}{2} = ${x}$`, p: '둘레의 절반을 그대로 쓰는 실수.' };
});
U('중3-2', 'Ⅵ. 원의 성질', '2. 원주각', '기하');
S('원주각의 성질', '원주각 $= \\dfrac12\\times$중심각, 같은 호의 원주각은 같다\n반원의 원주각 $= 90^{\\circ}$\n원에 내접하는 사각형: 대각의 합 $180^{\\circ}$\n두 현의 교점: $\\overline{PA}\\cdot\\overline{PB} = \\overline{PC}\\cdot\\overline{PD}$');
T('원주각과 중심각', { d: 1, rate: 84, core: 1 }, LG('inscribed', 1, 2, 2));
T('원에 내접하는 사각형', { d: 3, rate: 60, core: 1 }, LG('inscribed', 3, 3, 4));
T('반원에 대한 원주각', { d: 2, rate: 76 }, (R, o) => {
    const x = R.int(15, 70);
    const c = [130, 110], r = 90, A = [40, 110], B = [220, 110], P = polar(c, r, 180 - 2 * x);
    const sv = svg(circ(c, r) + ln(A, B) + ln(A, P) + ln(B, P) + lab(28, 116, 'A') + lab(232, 116, 'B') + lab(P[0], P[1] - 8, 'C'), 260, 220);
    return { q: `선분 $AB$가 원 $O$의 지름이고 점 $C$가 원 위의 점일 때, $\\angle CAB = ${x}^{\\circ}$이면 $\\angle ${o.k === 1 ? 'ABC' : 'ABC'}$의 크기를 구하시오.`, a: `${90 - x}${deg}`, x: [`${x}${deg}`, `${180 - x}${deg}`, `${2 * x}${deg}`, `${90 + x}${deg}`], h: ['지름에 대한 원주각은 $90^{\\circ}$', '$\\angle ACB = 90^{\\circ}$', '$\\triangle ABC$의 내각의 합'], s: `$\\angle ABC = 90 - ${x} = ${90 - x}^{\\circ}$`, p: '$\\angle ACB$를 90°로 놓지 못하는 실수.', fig: { type: 'svg', value: sv } };
});
T('두 현이 만나는 점과 선분의 길이', { d: 4, rate: 46 }, (R, o) => {
    const a = R.int(2, 9), b = R.int(2, 9), c = R.pick([1, 2, 3, 4, 6].filter(x => (a * b) % x === 0 && x !== a && x !== b));
    if (!c)
        return null;
    const d = a * b / c;
    return o.k === 1 ? { q: `원 밖의 점 $P$에서 그은 두 할선이 원과 각각 두 점 $A, B$와 $C, D$에서 만난다. $\\overline{PA} = ${a}$, $\\overline{AB} = ${b}$, $\\overline{PC} = ${c}$일 때, $\\overline{CD}$의 길이를 구하시오.`, ...(() => { const pd = fr(a * (a + b), c); const cd = pd.sub(c); return { a: cd.tex(), x: [pd.tex(), fr(a * b, c).tex(), cd.add(1).tex(), fr(c * (a + b), a).tex()], s: `$${a}\\times${a + b} = ${c}\\times\\overline{PD}$ → $\\overline{PD} = ${pd.tex()}$ → $\\overline{CD} = ${cd.tex()}$` }; })(), h: ['$\\overline{PA}\\cdot\\overline{PB} = \\overline{PC}\\cdot\\overline{PD}$', `$\\overline{PB} = ${a + b}$`, '$\\overline{CD} = \\overline{PD} - \\overline{PC}$'], p: '$\\overline{AB}$를 $\\overline{PB}$로 착각.' }
        : { q: `원의 두 현 $AB$, $CD$가 원 내부의 점 $P$에서 만난다. $\\overline{PA} = ${a}$, $\\overline{PB} = ${b}$, $\\overline{PC} = ${c}$일 때, $\\overline{CD}$의 길이를 구하시오.`, a: `${c + d}`, x: [d, a + b, c + d + 1, fr(a * c, b).tex()], h: ['$\\triangle PAC \\sim \\triangle PDB$', '$\\overline{PA}\\cdot\\overline{PB} = \\overline{PC}\\cdot\\overline{PD}$', `$\\overline{PD} = ${d}$`], s: `$${a}\\times${b} = ${c}\\times\\overline{PD}$ → $\\overline{PD} = ${d}$ → $\\overline{CD} = ${c + d}$`, p: '$\\overline{PD}$를 답하는 실수.' };
});
U('중3-2', 'Ⅶ. 통계', '1. 산포도', '조합');
S('분산과 표준편차', '편차 = 변량 − 평균 (편차의 합 = 0)\n분산 = (편차)²의 평균, 표준편차 = $\\sqrt{\\text{분산}}$\n분산 $= (\\text{제곱의 평균}) - (\\text{평균})^2$\n$ax + b$: 평균 $a m + b$, 분산 $a^2 V$');
T('분산 구하기', { d: 2, rate: 72, core: 1, calc: 1 }, LG('variance', 2, 3, 3));
T('표준편차 구하기', { d: 3, rate: 64 }, LG('variance', 4, 4, 4));
T('변량의 변환과 평균·분산', { d: 3, rate: 58 }, (R, o) => {
    const m = R.int(3, 12), V = R.int(1, 9), a = R.nz(-3, 4), b = R.int(-5, 10);
    return { q: `변량 $x_1, x_2, \\dots, x_n$의 평균이 $${m}$, 분산이 $${V}$일 때, 변량 $${lead(a, 'x_1')} ${sg(b)}, ${lead(a, 'x_2')} ${sg(b)}, \\dots, ${lead(a, 'x_n')} ${sg(b)}$의 평균과 분산의 합을 구하시오.`, a: `${a * m + b + a * a * V}`, x: [a * m + b + a * V, a * m + a * a * V, a * m + b + V, a * m + b + a * a * V + b], h: ['평균: $am + b$', '분산: $a^2V$ (더한 수는 영향 없음)', '합'], s: `평균 $${a * m + b}$, 분산 $${a * a * V}$ → $${a * m + b + a * a * V}$`, p: '분산에 $b$를 더하거나 $a$를 제곱하지 않는 실수.' };
});
T('평균과 분산으로 제곱의 합', { d: 3, rate: 60 }, (R, o) => {
    const n = R.int(4, 10), m = R.int(2, 10), V = R.int(1, 9);
    return { q: `$${n}$개의 변량 $x_1, \\dots, x_{${n}}$의 평균이 $${m}$, 분산이 $${V}$일 때, $x_1^2 + x_2^2 + \\cdots + x_{${n}}^2$의 값을 구하시오.`, a: `${n * (V + m * m)}`, x: [n * (m * m - V), V + m * m, n * V + m * m, n * m * m], h: ['분산 $= (\\text{제곱의 평균}) - (\\text{평균})^2$', `제곱의 평균 $= ${V} + ${m * m}$`, `$\\times ${n}$`], s: `$${n}\\times${V + m * m} = ${n * (V + m * m)}$`, p: '평균의 제곱을 빼는 방향 실수.' };
});
U('중3-2', 'Ⅶ. 통계', '2. 상관관계', '조합');
S('상관관계', '양의 상관: 한쪽이 커질 때 다른 쪽도 커지는 경향\n음의 상관: 한쪽이 커질 때 다른 쪽은 작아지는 경향\n상관관계 ≠ 인과관계');
T('상관관계 판단', { d: 1, rate: 88 }, (R, o) => {
    const pos = ['키와 몸무게', '공부 시간과 시험 점수', '여름철 기온과 아이스크림 판매량', '통화 시간과 통화 요금'], neg = ['겨울철 기온과 난방비', '자동차의 속력과 목적지까지 걸리는 시간', '산의 높이와 기온', '물건의 가격과 판매량'], none = ['키와 수학 점수', '발 크기와 지능', '이름 글자 수와 키', '시력과 몸무게'];
    const want = o.k === 1 ? 'neg' : 'pos';
    const ans = R.pick(want === 'neg' ? neg : pos);
    const others = R.shuffle([...(want === 'neg' ? pos : neg).slice(0, 2), ...none.slice(0, 2)]).slice(0, 4);
    return { q: `다음 중 두 변량 사이에 ${want === 'neg' ? '음' : '양'}의 상관관계가 있는 것은?\n${R.shuffle([ans, ...others]).map((t, i) => `(${i + 1}) ${t}`).join('\n')}`, at: ans, x: others, h: ['한쪽이 커질 때 다른 쪽의 경향', want === 'neg' ? '반대로 움직이면 음의 상관' : '같이 커지면 양의 상관', '관계없는 것은 상관관계 없음'], s: `${ans} → ${want === 'neg' ? '음' : '양'}의 상관관계`, p: '"상관관계 없음"과 "음의 상관"을 혼동.' };
});
