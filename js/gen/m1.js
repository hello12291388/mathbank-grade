import { U, S, T, LG, fr, gcd, lcm, C, sum, sg, lead, poly, deg, svg, txt, ln } from './core.js';
const isPrime = n => { if (n < 2)
    return false; for (let i = 2; i * i <= n; i++)
    if (n % i === 0)
        return false; return true; };
const pf = n => { const o = []; let m = n; for (let p = 2; p * p <= m; p++) {
    let e = 0;
    while (m % p === 0) {
        m /= p;
        e++;
    }
    if (e)
        o.push([p, e]);
} if (m > 1)
    o.push([m, 1]); return o; };
const pfTex = n => pf(n).map(([p, e]) => (e > 1 ? `${p}^{${e}}` : `${p}`)).join(' \\times ');
const ndiv = n => pf(n).reduce((s, [, e]) => s * (e + 1), 1);
U('중1-1', 'Ⅰ. 소인수분해', '1. 소인수분해', '정수');
S('소수와 합성수', '**소수**: 약수가 $1$과 자기 자신뿐인 $1$보다 큰 자연수\n**합성수**: 약수가 $3$개 이상인 자연수\n$1$은 소수도 합성수도 아니다. $2$는 유일한 짝수 소수.');
T('범위 안의 소수 개수', { d: 1, rate: 90, calc: 1 }, (R, o) => {
    const a = R.int(o.k === 2 ? 30 : 1, o.k === 2 ? 60 : 20), b = a + R.int(15, o.k === 2 ? 40 : 25);
    const ps = [];
    for (let i = a; i <= b; i++)
        if (isPrime(i))
            ps.push(i);
    if (o.k === 1) {
        const cs = [];
        for (let i = a; i <= b; i++)
            if (i > 1 && !isPrime(i))
                cs.push(i);
        return { q: `$${a}$ 이상 $${b}$ 이하의 자연수 중 합성수의 개수를 구하시오.`, a: `${cs.length}`, x: [ps.length, cs.length + 1, cs.length - 1, b - a], h: ['합성수 = 1보다 크고 소수가 아닌 수', `먼저 소수를 세자: ${ps.length}개`, a === 1 ? '1은 합성수가 아니다' : '전체 개수 − 소수 개수'], s: `소수: $${ps.join(', ')}$ (${ps.length}개)\n합성수 $= ${b - a + 1} - ${ps.length}${a === 1 ? ' - 1' : ''} = ${cs.length}$`, p: '1을 합성수로 세는 실수.' };
    }
    return { q: `$${a}$ 이상 $${b}$ 이하의 자연수 중 소수의 개수를 구하시오.`, a: `${ps.length}`, x: [ps.length + 1, ps.length - 1, ps.length + 2, b - a - ps.length], h: ['소수는 약수가 2개인 수', '짝수 중 소수는 2뿐', '3, 5, 7의 배수를 지워 나가자 (에라토스테네스의 체)'], s: `소수: $${ps.join(', ')}$\n→ ${ps.length}개`, p: '9, 21, 27처럼 홀수인 합성수를 소수로 착각하기 쉽다.' };
});
T('거듭제곱으로 나타내기', { d: 1, rate: 94, calc: 1 }, (R, o) => {
    const p = [2, 3, 5][R.int(0, 2)], q = [3, 5, 7].filter(x => x !== p)[R.int(0, 1)], m = R.int(2, o.k === 2 ? 6 : 4), n = R.int(1, o.k === 2 ? 5 : 3);
    const seq = [...Array(m).fill(p), ...Array(n).fill(q)].join(' \\times ');
    if (o.k === 1)
        return { q: `$${p ** m * q ** n}$을 소인수의 거듭제곱의 곱으로 나타내면 $${p}^{a}\\times${q}^{b}$일 때, $a\\times b$의 값을 구하시오.`, a: `${m * n}`, x: [m + n, m * n + 1, m, n * 2], h: ['소인수분해를 하자.', `$${p}$로 나눌 수 있을 때까지 나누기`, `$a = ${m}$`], s: `$${p ** m * q ** n} = ${p}^{${m}}\\times${q}^{${n}}$ → $a\\times b = ${m * n}$`, p: '$a+b$를 답하는 실수.' };
    return { q: `$${seq}$ 를 거듭제곱을 사용하여 $${p}^{a}\\times${q}^{b}$로 나타낼 때, $a + b$의 값을 구하시오.`, a: `${m + n}`, x: [m * n, m + n + 1, m, p + q], h: ['같은 수를 여러 번 곱하면 거듭제곱', `$${p}$의 개수 = 지수`, `$a = ${m}, b = ${n}$`], s: `$${p}^{${m}}\\times${q}^{${n}}$ → $${m}+${n}=${m + n}$`, p: '밑과 지수를 혼동.' };
});
S('소인수분해', '$N = p_1^{a_1}p_2^{a_2}\\cdots$\n약수의 개수: $(a_1+1)(a_2+1)\\cdots$\n제곱수: 모든 소인수의 지수가 짝수');
T('소인수 구하기', { d: 1, rate: 91, core: 1, calc: 1 }, (R, o) => {
    const ps = R.shuffle([2, 3, 5, 7, 11]).slice(0, o.k === 2 ? 3 : 2);
    const N = ps.reduce((s, p) => s * p ** R.int(1, o.k === 2 ? 2 : 3), 1);
    if (N > 5000 || N < 12)
        return null;
    const f = pf(N), sp = sum(f.map(x => x[0]));
    return o.k === 1 ? { q: `$${N}$을 소인수분해하면 $${f.map(([p], i) => `${p}^{${'abc'[i]}}`).join('\\times')}$일 때, $${f.map((_, i) => 'abc'[i]).join(' + ')}$의 값을 구하시오.`, a: `${sum(f.map(x => x[1]))}`, x: [sp, f.length, sum(f.map(x => x[1])) + 1, ndiv(N)], h: ['작은 소수부터 나누자', `$${N} = ${pfTex(N)}$`, '지수를 더한다'], s: `$${N} = ${pfTex(N)}$ → 지수의 합 $${sum(f.map(x => x[1]))}$`, p: '거듭제곱 지수를 1로 빠뜨리기.' }
        : { q: `$${N}$의 모든 소인수의 합을 구하시오.`, a: `${sp}`, x: [sum(f.map(([p, e]) => p * e)), sp + 2, f.length, sp - 1], h: ['소인수분해부터', `$${N} = ${pfTex(N)}$`, '소인수는 서로 다른 소수만 센다'], s: `$${N} = ${pfTex(N)}$\n소인수: ${f.map(x => x[0]).join(', ')} → 합 $${sp}$`, p: '같은 소인수를 여러 번 더하는 실수.' };
});
T('약수의 개수', { d: 2, rate: 82, core: 1 }, LG('divisor-count', 1, 2, 3));
T('제곱수 만들기', { d: 3, rate: 68, core: 1 }, LG('divisor-count', 4, 4, 4));
T('약수의 개수로 지수 구하기', { d: 3, rate: 64 }, (R, o) => {
    const p = R.pick([2, 3]), q = R.pick([5, 7]), a = R.int(1, 4), n = R.int(1, o.k === 2 ? 5 : 3);
    const cnt = (a + 1) * (n + 1);
    if (o.k === 1)
        return { q: `$${p}^{${a}}\\times${q}^{n}$의 약수가 $${cnt}$개일 때, 자연수 $n$의 값을 구하시오.`, a: `${n}`, x: [n + 1, cnt / (a + 1), n + 2, cnt - a].filter((v, i) => i !== 1), h: ['약수의 개수 공식', `$(${a}+1)(n+1) = ${cnt}$`, `$n+1 = ${n + 1}$`], s: `$${a + 1}(n+1) = ${cnt}$ → $n = ${n}$`, p: '$n+1$을 답으로 쓰는 실수.' };
    return { q: `$${p ** a}\\times${q}^{n}$의 약수의 개수가 $${cnt}$일 때, 자연수 $n$의 값을 구하시오.`, a: `${n}`, x: [n + 1, cnt - (a + 1), n * 2, n + 2], h: [`$${p ** a} = ${p}^{${a}}$로 바꾸자`, `$(${a}+1)(n+1) = ${cnt}$`, `$n+1 = ${cnt / (a + 1)}$`], s: `$${p ** a}\\times${q}^{n} = ${p}^{${a}}\\times${q}^{n}$\n$(${a}+1)(n+1) = ${cnt}$ → $n = ${n}$`, p: '$' + p ** a + '$을 소인수분해하지 않고 지수 1로 보는 실수.' };
});
U('중1-1', 'Ⅰ. 소인수분해', '2. 최대공약수와 최소공배수', '정수');
S('최대공약수와 최소공배수', '공통 소인수의 **작은** 지수 → 최대공약수\n모든 소인수의 **큰** 지수 → 최소공배수\n$A\\times B = G\\times L$');
const twoNums = (R, big) => { let A, B; do {
    const g = R.int(2, big ? 18 : 12);
    A = g * R.int(2, 9);
    B = g * R.int(2, 9);
} while (A === B || A > 300 || B > 300); return [A, B]; };
T('최대공약수 구하기', { d: 1, rate: 90, calc: 1 }, (R, o) => {
    const [A, B] = twoNums(R, o.k === 2);
    const G = gcd(A, B);
    if (o.k === 1)
        return { q: `두 수 $${pfTex(A)}$, $${pfTex(B)}$의 최대공약수를 구하시오.`, a: `${G}`, x: [lcm(A, B), G * 2, gcd(A, B) === 1 ? 2 : 1, A], h: ['공통인 소인수만 고른다', '지수는 작은 쪽', '곱을 계산'], s: `최대공약수 $= ${pfTex(G) || 1} = ${G}$`, p: '최소공배수와 혼동.' };
    return { q: `두 수 $${A}$와 $${B}$의 최대공약수를 구하시오.`, a: `${G}`, x: [lcm(A, B), G * 2, G / 2 | 0 || 3, Math.min(A, B)], h: ['소인수분해하자', `$${A} = ${pfTex(A)}$, $${B} = ${pfTex(B)}$`, '공통 소인수의 작은 지수'], s: `$${A} = ${pfTex(A)}$, $${B} = ${pfTex(B)}$\n최대공약수 $= ${G}$`, p: '공통이 아닌 소인수까지 곱하는 실수.' };
});
T('최소공배수 구하기', { d: 1, rate: 88, calc: 1 }, (R, o) => {
    const [A, B] = twoNums(R, o.k === 2);
    const L = lcm(A, B);
    const Cc = o.k === 2 ? R.pick([4, 6, 9, 10, 15]) : 0;
    const L3 = Cc ? lcm(L, Cc) : L;
    return { q: Cc ? `세 수 $${A}, ${B}, ${Cc}$의 최소공배수를 구하시오.` : `두 수 $${A}$와 $${B}$의 최소공배수를 구하시오.`, a: `${L3}`, x: [gcd(A, B), A * B, L3 * 2, L3 / 2 | 0 || 5], h: ['소인수분해하자', '모든 소인수를 고르고 지수는 큰 쪽', `$${A} = ${pfTex(A)}$`], s: `최소공배수 $= ${pfTex(L3)} = ${L3}$`, p: '두 수의 곱을 최소공배수로 착각 (서로소일 때만 같다).' };
});
T('공약수의 개수', { d: 2, rate: 78 }, (R, o) => {
    const [A, B] = twoNums(R, o.k === 2);
    const G = gcd(A, B);
    const n = ndiv(G);
    return o.k === 1 ? { q: `두 수 $${A}$, $${B}$의 공배수 중 $500$ 이하인 것의 개수를 구하시오.`, a: `${Math.floor(500 / lcm(A, B))}`, x: [Math.floor(500 / lcm(A, B)) + 1, Math.floor(500 / A), n, Math.floor(500 / (A * B)) + 2], h: ['공배수 = 최소공배수의 배수', `최소공배수 $= ${lcm(A, B)}$`, `$500 \\div ${lcm(A, B)}$의 몫`], s: `최소공배수 $${lcm(A, B)}$, $500\\div${lcm(A, B)}$의 몫 $= ${Math.floor(500 / lcm(A, B))}$`, p: '두 수의 곱의 배수로 세는 실수.' }
        : { q: `두 수 $${A}$와 $${B}$의 공약수의 개수를 구하시오.`, a: `${n}`, x: [n + 1, n - 1 || n + 2, ndiv(A), G], h: ['공약수 = 최대공약수의 약수', `최대공약수 $= ${G}$`, `$${G}$의 약수의 개수`], s: `최대공약수 $${G} = ${pfTex(G) || 1}$\n약수의 개수 $= ${n}$`, p: '1을 빼고 세는 실수.' };
});
T('최대공약수 활용(타일·나누기)', { d: 2, rate: 76, core: 1 }, LG('gcd-lcm', 2, 2, 3));
T('최대공약수·최소공배수로 두 수 결정', { d: 4, rate: 48 }, LG('gcd-lcm', 3, 3, 3));
T('나머지가 같은 수 (최소공배수 활용)', { d: 3, rate: 60, core: 1 }, LG('gcd-lcm', 4, 4, 4));
T('동시에 출발하는 시각 (최소공배수 활용)', { d: 2, rate: 74, core: 1 }, (R, o) => {
    const a = R.pick([6, 8, 9, 10, 12, 15]), b = R.pick([10, 12, 14, 16, 18, 20].filter(x => x !== a)), c = o.k === 2 ? R.pick([4, 25, 30]) : 0;
    const L = c ? lcm(lcm(a, b), c) : lcm(a, b);
    const h = R.int(6, 9);
    const hm = t => (t % 60 ? `${Math.floor(t / 60) % 12 || 12}시 ${t % 60}분` : `${Math.floor(t / 60) % 12 || 12}시`);
    const t = h * 60 + L;
    const tt = hm(t);
    return { q: `어느 정류장에서 A 버스는 $${a}$분, B 버스는 $${b}$분${c ? `, C 버스는 $${c}$분` : ''}마다 출발한다. 오전 $${h}$시에 동시에 출발했을 때, 처음으로 다시 동시에 출발하는 시각을 구하시오.`, at: `오전 ${tt}`, x: [`오전 ${hm(h * 60 + gcd(a, b))}`, `오전 ${hm(h * 60 + L * 2)}`, `오전 ${hm(h * 60 + a + b)}`, `오전 ${hm(h * 60 + L + 10)}`], h: ['동시에 출발하는 간격 = 최소공배수', `$\\mathrm{lcm}(${a}, ${b}${c ? `, ${c}` : ''})$`, `$${L}$분 후`], s: `최소공배수 $${L}$ → ${h}시 + ${L}분 = ${tt}`, p: '최대공약수를 쓰는 실수.' };
});
U('중1-1', 'Ⅱ. 정수와 유리수', '1. 정수와 유리수', '대수');
S('절댓값과 수직선', '$|a|$: 수직선에서 원점과 $a$ 사이의 거리\n$|a| = |b|,\\ a\\ne b \\Rightarrow b = -a$\n음수끼리는 절댓값이 큰 수가 작다.');
T('절댓값 조건과 정수 개수', { d: 1, rate: 88, core: 1 }, (R, o) => {
    const n = R.int(2, 9), m = R.int(0, n - 1);
    if (o.k === 1) {
        const d = 2 * R.int(2, 9);
        return { q: `절댓값이 같고 부호가 반대인 두 수의 차가 $${d}$일 때, 두 수 중 작은 수를 구하시오.`, a: `${-d / 2}`, x: [d / 2, -d, d, -d / 2 - 1], h: ['두 수: $a,\\ -a$', '차 $= 2a$', `$a = ${d / 2}$`], s: `$2a = ${d}$ → 두 수 $\\pm${d / 2}$, 작은 수 $${-d / 2}$`, p: '큰 수를 답하는 실수.' };
    }
    return { q: `$${m} \\le |x| ${o.k === 2 ? '<' : '\\le'} ${n}$을 만족하는 정수 $x$의 개수를 구하시오.`, a: `${o.k === 2 ? 2 * (n - m) - (m === 0 ? 1 : 0) : 2 * (n - m + 1) - (m === 0 ? 1 : 0)}`, x: [n - m + 1, 2 * (n - m + 1) + 1, 2 * n + 3, 2 * (n - m) + 3], h: ['$|x| = k$이면 $x = \\pm k$', '$|x| = 0$이면 $x = 0$ 하나뿐', '각 절댓값마다 2개씩'], s: `$|x|$ 가능한 값: $${m}$부터 $${o.k === 2 ? n - 1 : n}$까지\n${m === 0 ? '$0$은 1개, 나머지는 2개씩' : '각 2개씩'} → 답`, p: '$|x| = 0$일 때 $x$가 하나뿐인 것을 놓치는 실수.' };
});
T('두 수 사이의 정수 개수', { d: 1, rate: 87 }, (R, o) => {
    const a = R.int(2, 9), b = R.pick([2, 3, 4, 5].filter(x => a % x)), c = R.int(2, 13), d = R.pick([2, 3, 4, 5].filter(x => c % x));
    const lo = -a / b, hi = c / d;
    const n = Math.floor(hi - 1e-9) - Math.ceil(lo + 1e-9) + 1;
    return { q: `수직선 위에서 $-\\dfrac{${a}}{${b}}$과 $\\dfrac{${c}}{${d}}$ 사이에 있는 ${o.k === 1 ? '음이 아닌 ' : ''}정수의 개수를 구하시오.`, a: `${o.k === 1 ? Math.floor(hi - 1e-9) + 1 : n}`, x: [n + 1, n - 1, n + 2, Math.floor(hi) - Math.floor(lo)], h: ['대분수로 바꿔 위치를 보자', `$-\\dfrac{${a}}{${b}} \\approx ${lo.toFixed(2)}$`, `$\\dfrac{${c}}{${d}} \\approx ${hi.toFixed(2)}$`], s: `$${Math.ceil(lo + 1e-9)}$부터 $${Math.floor(hi - 1e-9)}$까지의 정수` + (o.k === 1 ? ' 중 0 이상' : ''), p: '0을 빠뜨리거나 경계를 포함하는 실수.' };
});
T('유리수의 대소 비교', { d: 2, rate: 80 }, (R, o) => {
    const vals = [];
    while (vals.length < 5) {
        const d = R.int(2, 7), n = R.int(-15, 15);
        const f = fr(n, d);
        if (!vals.some(v => v.eq(f)))
            vals.push(f);
    }
    const srt = [...vals].sort((a, b) => a.v - b.v);
    const pickMax = o.k !== 1;
    const ans = pickMax ? srt[4] : srt[0];
    return { q: `다음 수 중 가장 ${pickMax ? '큰' : '작은'} 수를 구하시오.\n$$${vals.map(v => v.tex()).join(',\\quad ')}$$`, a: ans.tex(), x: vals.filter(v => v !== ans).map(v => v.tex()), h: ['음수 < 0 < 양수', '음수끼리는 절댓값이 클수록 작다', '통분하거나 소수로 바꿔 비교'], s: `크기순: $${srt.map(v => v.tex()).join(' < ')}$`, p: '음수의 대소를 절댓값으로 비교하는 실수.' };
});
U('중1-1', 'Ⅱ. 정수와 유리수', '2. 정수와 유리수의 계산', '대수');
S('유리수의 사칙계산', '부호가 같은 두 수의 곱·몫: $+$, 다른 두 수: $-$\n계산 순서: 거듭제곱 → 괄호 → $\\times,\\div$ → $+,-$\n나눗셈은 역수의 곱으로');
T('유리수의 덧셈과 뺄셈', { d: 1, rate: 89, calc: 1 }, (R, o) => {
    const t = Array.from({ length: o.k === 2 ? 4 : 3 }, () => fr(R.nz(-9, 9), R.int(1, 6)));
    const op = t.map((_, i) => (i ? R.sign() : 1));
    const v = t.reduce((s, x, i) => s.add(x.mul(op[i])), fr(0));
    const q = t.map((x, i) => `${i ? (op[i] > 0 ? ' + ' : ' - ') : ''}\\left(${x.tex()}\\right)`).join('');
    return { q: `다음을 계산하시오.\n$$${q}$$`, a: v.tex(), x: [v.neg().tex(), v.add(1).tex(), v.sub(fr(1, 2)).tex(), t.reduce((s, x) => s.add(x), fr(0)).tex()], h: ['빼기는 부호를 바꿔 더하기로', '분모를 통분', '양수끼리, 음수끼리 모아 계산'], s: `$${q} = ${v.tex()}$`, p: '괄호 앞 $-$에서 부호를 바꾸지 않는 실수.' };
});
T('유리수의 곱셈과 나눗셈', { d: 2, rate: 84, calc: 1 }, (R, o) => {
    const a = fr(R.nz(-9, 9), R.int(1, 5)), b = fr(R.nz(-9, 9), R.int(1, 5)), c = fr(R.nz(-8, 8), R.int(1, 4));
    const e = o.k === 2 ? 3 : 2;
    const v = a.mul(b.mul(b).mul(o.k === 2 ? b : 1)).div(c);
    const q = `\\left(${a.tex()}\\right) \\times \\left(${b.tex()}\\right)^{${e}} \\div \\left(${c.tex()}\\right)`;
    return { q: `다음을 계산하시오.\n$$${q}$$`, a: v.tex(), x: [v.neg().tex(), a.mul(b.mul(2)).div(c).tex(), a.mul(b).mul(b).mul(c).tex(), v.mul(2).tex()], h: ['거듭제곱 먼저', '나눗셈 → 역수의 곱', '음수의 개수로 부호 결정'], s: `$= ${a.tex()} \\times ${b.mul(b).mul(o.k === 2 ? b : 1).tex()} \\times ${fr(c.d, c.n).tex()} = ${v.tex()}$`, p: '음수의 짝수 제곱은 양수!' };
});
T('거듭제곱이 있는 혼합계산', { d: 2, rate: 76, core: 1, calc: 1 }, LG('int-calc', 1, 2, 3));
T('역수를 이용한 계산', { d: 2, rate: 79, calc: 1 }, (R, o) => {
    const a = fr(R.nz(-7, 7), R.int(2, 6)), b = fr(R.nz(-9, 9), R.int(1, 5));
    if (a.n === 0 || b.n === 0)
        return null;
    const ia = fr(a.d, a.n), ib = fr(b.d, b.n);
    const v = o.k === 1 ? ia.mul(ib) : ia.add(ib);
    return { q: `$${a.tex()}$의 역수를 $p$, $${b.tex()}$의 역수를 $q$라 할 때, $${o.k === 1 ? 'p \\times q' : 'p + q'}$의 값을 구하시오.`, a: v.tex(), x: [a.add(b).tex(), v.neg().tex(), a.mul(b).tex(), v.add(1).tex()], h: ['역수: 곱해서 1이 되는 수', '부호는 그대로, 분자·분모 뒤집기', `$p = ${ia.tex()},\\ q = ${ib.tex()}$`], s: `$p = ${ia.tex()}$, $q = ${ib.tex()}$ → $${v.tex()}$`, p: '역수에서 부호를 바꾸는 실수 (부호는 유지).' };
});
U('중1-1', 'Ⅲ. 문자와 식', '1. 문자의 사용과 식의 계산', '대수');
S('식의 값과 일차식의 계산', '대입할 때 음수는 **괄호**를 씌운다.\n동류항끼리 계수를 더한다.\n$-(a - b) = -a + b$');
T('식의 값 구하기', { d: 1, rate: 86, core: 1, calc: 1 }, (R, o) => {
    const a = R.nz(-5, 5), b = R.nz(-5, 5);
    const c1 = R.nz(-3, 3), c2 = R.nz(-4, 4), c3 = R.int(1, 3);
    const val = c1 * a * a + c2 * a * b + fr(b, a).mul(c3).v;
    const v = fr(c1 * a * a + c2 * a * b).add(fr(b * c3, a));
    const e = `${lead(c1, 'a^2')} ${sg(c2, 'ab')} + ${c3 === 1 ? '' : c3}\\dfrac{b}{a}`;
    return isFinite(val) ? { q: `$a = ${a}$, $b = ${b}$일 때, $${e}$의 값을 구하시오.`, a: v.tex(), x: [v.neg().tex(), fr(-c1 * a * a + c2 * a * b).add(fr(b * c3, a)).tex(), v.add(c2).tex(), fr(c1 * a * a).tex()], h: ['음수는 괄호를 씌워 대입', `$a^2 = (${a})^2 = ${a * a}$`, `$\\dfrac{b}{a} = ${fr(b, a).tex()}$`], s: `$${c1 * a * a} ${sg(c2 * a * b)} ${sg(1)} \\times ${fr(b * c3, a).tex()} = ${v.tex()}$`.replace('+ 1 \\times', '+'), p: '$-3^2$처럼 괄호 없이 대입해 부호를 잃는 실수.' } : null;
});
T('일차식의 덧셈과 뺄셈', { d: 1, rate: 85, calc: 1 }, (R, o) => {
    const k = R.nz(-4, 4), m = R.nz(-4, 4), a = R.nz(-5, 5), b = R.nz(-9, 9), c = R.nz(-5, 5), d = R.nz(-9, 9);
    const X = k * a - m * c, Y = k * b - m * d;
    return { q: `$${k === 1 ? '' : k === -1 ? '-' : k}(${poly([a, b])}) ${m > 0 ? '-' : '+'} ${Math.abs(m) === 1 ? '' : Math.abs(m)}(${poly([c, d])})$를 간단히 하면 $ax + b$일 때, $a + b$의 값을 구하시오.`, a: `${X + Y}`, x: [k * a + m * c + Y, X - Y, X + k * b + m * d, X + Y + 2], h: ['분배법칙으로 괄호 풀기', '빼는 괄호는 모든 항의 부호를 바꾼다', `$x$의 계수 $${X}$, 상수항 $${Y}$`], s: `$= ${poly([k * a, k * b])} ${m > 0 ? '-' : '+'} (${poly([Math.abs(m) * c, Math.abs(m) * d])}) = ${poly([X, Y])}$\n$a + b = ${X + Y}$`, p: '두 번째 괄호의 상수항 부호를 그대로 두는 실수.' };
});
T('분수 꼴 일차식의 계산', { d: 2, rate: 72, calc: 1 }, (R, o) => {
    const m = R.pick([2, 3, 4]), n = R.pick([3, 5, 6].filter(x => x !== m)), p = R.nz(-5, 5), q = R.nz(-5, 5);
    const ax = fr(1, m).sub(fr(1, n)), c = fr(p, m).sub(fr(q, n));
    return { q: `$\\dfrac{x ${sg(p)}}{${m}} - \\dfrac{x ${sg(q)}}{${n}}$을 간단히 하면 $ax + b$일 때, $a + b$의 값을 구하시오.`, a: ax.add(c).tex(), x: [ax.sub(c).tex(), fr(1, m).add(fr(1, n)).add(c).tex(), ax.add(fr(p, m).add(fr(q, n))).tex(), c.tex()], h: [`분모를 $${lcm(m, n)}$로 통분`, '분자 전체를 괄호로 묶기', `$a = ${ax.tex()}$`], s: `$= \\dfrac{${lcm(m, n) / m}(x ${sg(p)}) - ${lcm(m, n) / n}(x ${sg(q)})}{${lcm(m, n)}}$\n$a = ${ax.tex()},\\ b = ${c.tex()}$ → $a+b = ${ax.add(c).tex()}$`, p: '뒤 분수 분자의 부호를 일부만 바꾸는 실수.' };
});
T('문자를 사용한 식 세우기', { d: 2, rate: 77 }, (R, o) => {
    const a = R.int(3, 9) * 100, n = R.int(2, 6), b = R.int(2, 5) * 1000, k = R.int(10, 30);
    if (o.k === 1)
        return { q: `정가가 $x$원인 물건을 $${k}\\%$ 할인하여 $${n}$개 샀을 때 지불한 금액을 $x$에 대한 식으로 나타내면 $ax$원이다. $a$의 값을 구하시오.`, a: fr(n * (100 - k), 100).tex(), x: [fr(n * k, 100).tex(), fr(100 - k, 100).tex(), fr(n * (100 + k), 100).tex(), `${n}`], h: ['할인 후 가격 $= x\\times\\left(1 - \\dfrac{k}{100}\\right)$', `$x \\times \\dfrac{${100 - k}}{100}$`, `$\\times ${n}$`], s: `$${n}\\times\\dfrac{${100 - k}}{100}x = ${fr(n * (100 - k), 100).tex()}x$`, p: '할인율을 그대로 곱하는 실수.' };
    return { q: `한 개에 $${a}$원인 공책 $x$권과 한 자루에 $y$원인 펜 $${n}$자루를 사고 $${b}$원을 냈을 때의 거스름돈을 식으로 나타내면 $${b} - (px + qy)$이다. $p + q$의 값을 구하시오.`, a: `${a + n}`, x: [a * n, a - n, a + n + 1, b - a], h: ['공책 값 $= ' + a + 'x$', `펜 값 $= ${n}y$`, '거스름돈 = 낸 돈 − 물건 값'], s: `$${b} - (${a}x + ${n}y)$ → $p + q = ${a + n}$`, p: '곱셈 기호 생략 규칙(수를 문자 앞에) 혼동.' };
});
U('중1-1', 'Ⅲ. 문자와 식', '2. 일차방정식', '대수');
S('일차방정식의 풀이와 활용', '이항: 등호 반대편으로 옮기면 부호가 바뀐다.\n계수가 분수·소수 → 양변에 최소공배수·$10^n$을 곱한다.\n활용: 미지수 정하기 → 방정식 → 풀기 → **확인**');
T('괄호가 있는 일차방정식', { d: 1, rate: 85, core: 1, calc: 1 }, LG('lin-eq', 1, 2, 3));
T('계수가 분수인 일차방정식', { d: 2, rate: 74, core: 1, calc: 1 }, LG('lin-eq', 3, 3, 4));
T('해가 주어질 때 상수 구하기', { d: 2, rate: 78, core: 1 }, (R, o) => {
    const x0 = R.nz(-5, 6), a = R.nz(-6, 6), b = R.nz(-5, 5), c = R.nz(-4, 4);
    if (b === 1)
        return null;
    const num = (c - a) * x0, den = b - 1;
    const k = fr(num, den);
    return { q: `$x$에 대한 일차방정식 $${lead(a, 'x')} ${sg(b, 'k')} = ${lead(c, 'x')} + k$의 해가 $x = ${x0}$일 때, 상수 $k$의 값을 구하시오.`, a: k.tex(), x: [k.neg().tex(), fr(num, b + 1).tex(), k.add(1).tex(), `${x0}`], h: ['해를 대입하면 등식이 성립', `$${a * x0} ${sg(b, 'k')} = ${c * x0} + k$`, `$${b - 1}k = ${num}$`], s: `$x=${x0}$ 대입: $${a * x0} ${sg(b, 'k')} = ${c * x0} + k$\n$${b - 1 === 1 ? '' : b - 1 === -1 ? '-' : b - 1}k = ${num}$ → $k = ${k.tex()}$`, p: '대입 후 $k$항의 이항 부호 실수.' };
});
T('해가 같은 두 방정식', { d: 3, rate: 62 }, LG('lin-eq', 4, 4, 4));
T('농도 활용', { d: 3, rate: 63, core: 1 }, (R, o) => {
    const p1 = R.int(4, 12), w = R.int(2, 6) * 100, p2 = R.int(2, p1 - 1);
    const salt = fr(p1 * w, 100);
    const x = fr(p1 * w, p2).sub(w);
    if (!x.isInt() || x.v <= 0)
        return null;
    if (o.k === 1) {
        const p3 = R.int(p1 + 2, 20);
        const y = fr((p3 - p1) * w, 100 - p3);
        if (!y.isInt())
            return null;
        return { q: `$${p1}\\%$의 소금물 $${w}\\,\\text{g}$에 소금을 몇 g 더 넣으면 $${p3}\\%$의 소금물이 되는지 구하시오.`, a: `${y.v}`, x: [y.v + 10, (p3 - p1) * w / 100, y.v * 2, y.v - 5], h: ['소금도 소금물도 함께 늘어난다', `소금 $${salt.tex()} + x$, 소금물 $${w} + x$`, `$\\dfrac{${salt.tex()} + x}{${w} + x} = \\dfrac{${p3}}{100}$`], s: `$100(${salt.tex()} + x) = ${p3}(${w} + x)$ → $x = ${y.v}$`, p: '소금물의 양도 늘어나는 것을 잊는 실수.' };
    }
    return { q: `$${p1}\\%$의 소금물 $${w}\\,\\text{g}$에 물을 몇 g 넣으면 $${p2}\\%$의 소금물이 되는지 구하시오.`, a: `${x.v}`, x: [x.v + 50, w * (p1 - p2) / 100, x.v * 2, x.v - 20], h: ['물을 넣어도 소금의 양은 그대로', `소금 $= ${w}\\times\\dfrac{${p1}}{100} = ${salt.tex()}$`, `$\\dfrac{${salt.tex()}}{${w} + x} = \\dfrac{${p2}}{100}$`], s: `$${salt.tex()}\\times100 = ${p2}(${w} + x)$ → $x = ${x.v}$`, p: '농도 차이에 양을 곱하는 엉터리 공식.' };
});
T('거리·속력·시간 활용', { d: 3, rate: 61, core: 1 }, (R, o) => {
    const v1 = R.pick([2, 3, 4, 5, 6]), v2 = R.pick([3, 4, 5, 6, 8, 10].filter(x => x !== v1)), d = lcm(v1, v2) * R.int(1, 3);
    const t = fr(d, v1).add(fr(d, v2));
    if (o.k === 1) {
        const D = d * 2;
        const tw = fr(D - d, v1).add(fr(d, v2));
        return { q: `집에서 $${D}\\,\\text{km}$ 떨어진 곳까지 가는데 처음에는 시속 $${v1}\\,\\text{km}$로 걷다가 도중에 시속 $${v2}\\,\\text{km}$로 달렸더니 모두 $${tw.tex()}$시간이 걸렸다. 달린 거리를 구하시오.`, a: `${d}\\,\\text{km}`, x: [`${D - d}\\,\\text{km}`, `${d + 2}\\,\\text{km}`, `${d / 2}\\,\\text{km}`, `${D}\\,\\text{km}`], h: ['달린 거리를 $x$로', `걸은 거리 $${D} - x$`, `$\\dfrac{${D} - x}{${v1}} + \\dfrac{x}{${v2}} = ${tw.tex()}$`], s: `방정식을 풀면 $x = ${d}$`, p: '시간 = 거리 ÷ 속력.' };
    }
    return { q: `등산할 때 올라갈 때는 시속 $${v1}\\,\\text{km}$, 같은 길로 내려올 때는 시속 $${v2}\\,\\text{km}$로 걸었더니 모두 $${t.tex()}$시간이 걸렸다. 올라간 거리를 구하시오.`, a: `${d}\\,\\text{km}`, x: [`${d * 2}\\,\\text{km}`, `${d + v1}\\,\\text{km}`, `${fr(d, 2).tex()}\\,\\text{km}`, `${v1 + v2}\\,\\text{km}`], h: ['거리를 $x$로 놓자', '시간 $= \\dfrac{\\text{거리}}{\\text{속력}}$', `$\\dfrac{x}{${v1}} + \\dfrac{x}{${v2}} = ${t.tex()}$`], s: `양변에 $${lcm(v1, v2)}$을 곱해 풀면 $x = ${d}$`, p: '평균 속력을 두 속력의 평균으로 계산하는 함정.' };
});
T('나이·개수 활용', { d: 2, rate: 72 }, (R, o) => {
    const s = R.int(8, 14), k = R.int(2, 3), y = R.int(2, 10), f = k * (s + y) - y;
    if (f < 25 || f > 60)
        return null;
    if (o.k === 1) {
        const heads = R.int(15, 30), rab = R.int(3, heads - 3);
        const legs = 2 * (heads - rab) + 4 * rab;
        return { q: `닭과 토끼가 모두 $${heads}$마리 있고 다리 수의 합이 $${legs}$개일 때, 토끼는 몇 마리인지 구하시오.`, a: `${rab}`, x: [heads - rab, rab + 2, legs / 4 | 0, rab - 1], h: ['토끼를 $x$마리로', `닭은 $${heads} - x$마리`, `$4x + 2(${heads} - x) = ${legs}$`], s: `$2x = ${legs - 2 * heads}$ → $x = ${rab}$`, p: '닭과 토끼를 바꿔 답하는 실수.' };
    }
    return { q: `현재 아버지는 $${f}$세, 아들은 $${s}$세이다. 몇 년 후에 아버지의 나이가 아들의 나이의 $${k}$배가 되는지 구하시오.`, a: `${y}`, x: [y + 1, y - 1, f - k * s, y * 2], h: ['$x$년 후로 놓자', '두 사람 모두 $x$살씩 먹는다', `$${f} + x = ${k}(${s} + x)$`], s: `$${f} + x = ${k * s} + ${k}x$ → $x = ${y}$`, p: '아들 나이에만 $x$를 더하는 실수.' };
});
T('시계 바늘 활용', { d: 4, rate: 45 }, (R, o) => {
    const h = R.int(1, 10);
    const t = fr(60 * h, 11);
    if (o.k === 1) {
        const t2 = fr(60 * h + 360, 11);
        if (t2.v >= 60)
            return null;
        const t3 = fr(60 * h - 180, 11);
        const ok = t3.v > 0;
        const tt = ok ? t3 : fr(60 * h + 180, 11);
        if (tt.v >= 60)
            return null;
        return { q: `${h}시와 ${h + 1}시 사이에 시침과 분침이 처음으로 서로 반대 방향(평각)을 이루는 시각은 ${h}시 몇 분인지 구하시오.`, a: `${tt.tex()}\\text{분}`, x: [`${t.tex()}\\text{분}`, `${fr(60 * h + 90, 11).tex()}\\text{분}`, `${30 + h * 5}\\text{분}`, `${fr(60 * h + 360, 11).tex()}\\text{분}`], h: ['분침 $6^{\\circ}$/분, 시침 $0.5^{\\circ}$/분', `${h}시 정각의 시침 위치 $${30 * h}^{\\circ}$`, '두 바늘의 각도 차가 $180^{\\circ}$'], s: `$|6x - (${30 * h} + 0.5x)| = 180$ → $x = ${tt.tex()}$`, p: '시침도 움직인다는 것을 잊는 실수.' };
    }
    return { q: `${h}시와 ${h + 1}시 사이에 시침과 분침이 겹치는 시각은 ${h}시 몇 분인지 구하시오.`, a: `${t.tex()}\\text{분}`, x: [`${h * 5}\\text{분}`, `${fr(60 * h, 12).tex()}\\text{분}`, `${fr(30 * h, 11).tex()}\\text{분}`, `${fr(60 * h + 60, 11).tex()}\\text{분}`], h: ['분침 $6^{\\circ}$/분, 시침 $0.5^{\\circ}$/분', `${h}시 정각에 시침은 $${30 * h}^{\\circ}$`, `$6x = ${30 * h} + 0.5x$`], s: `$5.5x = ${30 * h}$ → $x = ${t.tex()}$`, p: `${h * 5}분이라고 답하는 직관 함정.` };
});
U('중1-1', 'Ⅳ. 좌표평면과 그래프', '1. 좌표와 그래프', '대수');
S('좌표와 사분면', '제1사분면 $(+,+)$, 제2 $(-,+)$, 제3 $(-,-)$, 제4 $(+,-)$\n$x$축 대칭: $(a,-b)$, $y$축 대칭: $(-a,b)$, 원점 대칭: $(-a,-b)$');
const quad = (x, y) => (x > 0 ? (y > 0 ? 1 : 4) : (y > 0 ? 2 : 3));
T('사분면 판정', { d: 2, rate: 74, core: 1 }, (R, o) => {
    const Q = R.int(1, 4);
    const sa = Q === 1 || Q === 4 ? 1 : -1, sb = Q <= 2 ? 1 : -1;
    const forms = [['b', '-a', (a, b) => quad(b, -a)], ['ab', 'a-b', (a, b) => quad(a * b, a - b)], ['-a', 'ab', (a, b) => quad(-a, a * b)], ['a^2', 'b', (a, b) => quad(a * a, b)], ['\\dfrac{b}{a}', '-b', (a, b) => quad(b / a, -b)]];
    const f = forms[o.k === 2 ? R.int(1, 4) : R.int(0, forms.length - 1)];
    const ans = f[2](sa * 2, sb * 3);
    if (sa * 2 - sb * 3 === 0)
        return null;
    if (f[0] === 'ab' && sa * 2 - sb * 3 === 0)
        return null;
    return { q: `점 $(a, b)$가 제${Q}사분면 위의 점일 때, 점 $\\left(${f[0]},\\ ${f[1]}\\right)$은 제몇 사분면 위의 점인지 구하시오.`, at: `제${ans}사분면`, x: [1, 2, 3, 4].filter(v => v !== ans).map(v => `제${v}사분면`).concat(['어느 사분면에도 속하지 않는다']), h: [`$a ${sa > 0 ? '>' : '<'} 0,\\ b ${sb > 0 ? '>' : '<'} 0$`, '각 좌표의 부호를 따지자', `$x$좌표 ${f[2](sa * 2, sb * 3) === 1 || f[2](sa * 2, sb * 3) === 4 ? '양수' : '음수'}`], s: `부호: $(${f[0]}, ${f[1]})$ → 제${ans}사분면`, p: '$a - b$의 부호는 $a$, $b$의 부호가 다를 때만 확정된다.' };
});
T('좌표평면 위 도형의 넓이', { d: 2, rate: 76 }, (R, o) => {
    const P = [[R.int(-5, -1), R.int(-4, 4)], [R.int(1, 6), R.int(-4, 4)], [R.int(-3, 3), R.int(-5, 6)]];
    const A2 = Math.abs((P[1][0] - P[0][0]) * (P[2][1] - P[0][1]) - (P[2][0] - P[0][0]) * (P[1][1] - P[0][1]));
    if (A2 === 0)
        return null;
    const A = fr(A2, 2);
    const nm = ['A', 'B', 'C'];
    return { q: `좌표평면 위의 세 점 ${P.map((p, i) => `$${nm[i]}(${p[0]}, ${p[1]})$`).join(', ')}를 꼭짓점으로 하는 삼각형 $ABC$의 넓이를 구하시오.`, a: A.tex(), x: [fr(A2).tex(), A.add(2).tex(), A.sub(1).tex(), A.add(fr(1, 2)).tex()], h: ['세 점을 감싸는 직사각형을 그리자', '직사각형 − 바깥 직각삼각형 3개', '(신발끈 공식도 가능)'], s: `넓이 $= \\dfrac12\\left|(${P[1][0]}-(${P[0][0]}))(${P[2][1]}-(${P[0][1]})) - (${P[2][0]}-(${P[0][0]}))(${P[1][1]}-(${P[0][1]}))\\right| = ${A.tex()}$`, p: '바깥 삼각형을 하나 빠뜨리는 실수.', fig: { type: 'plot', value: '0', xmin: -7, xmax: 8, ymin: -7, ymax: 8, points: P.map((p, i) => [p[0], p[1], nm[i]]) } };
});
T('대칭인 점의 좌표', { d: 1, rate: 85 }, (R, o) => {
    const a = R.nz(-7, 7), b = R.nz(-7, 7);
    const ops = { x: (p) => [p[0], -p[1]], y: (p) => [-p[0], p[1]], o: (p) => [-p[0], -p[1]] }, nm = { x: '$x$축', y: '$y$축', o: '원점' };
    const seq = o.k === 0 ? [R.pick(['x', 'y', 'o'])] : R.shuffle(['x', 'y', 'o']).slice(0, 2);
    let p = [a, b];
    seq.forEach(s => (p = ops[s](p)));
    return { q: `점 $P(${a}, ${b})$를 ${seq.map(s => nm[s] + '에 대하여 대칭이동').join('한 후, 다시 ')}한 점의 좌표를 $(m, n)$이라 할 때, $m - n$의 값을 구하시오.`, a: `${p[0] - p[1]}`, x: [p[0] + p[1], -(p[0] - p[1]), a - b, p[1] - p[0] + 2], h: ['$x$축 대칭: $y$좌표 부호만 바뀜', '$y$축 대칭: $x$좌표 부호만 바뀜', '원점 대칭: 둘 다 바뀜'], s: `결과 $(${p[0]}, ${p[1]})$ → $m - n = ${p[0] - p[1]}$`, p: '$x$축 대칭에서 $x$좌표를 바꾸는 혼동.' };
});
U('중1-1', 'Ⅳ. 좌표평면과 그래프', '2. 정비례와 반비례', '대수');
S('정비례와 반비례', '정비례 $y = ax$: 원점을 지나는 직선, $\\dfrac{y}{x}$ 일정\n반비례 $y = \\dfrac{a}{x}$: 쌍곡선, $xy = a$ 일정');
T('정비례 관계식', { d: 1, rate: 87, core: 1 }, (R, o) => {
    const p = R.nz(-6, 6), q = R.nz(-9, 9), r = R.nz(-8, 8);
    const a = fr(q, p);
    if (o.k === 1) {
        const k = R.nz(-8, 8);
        return { q: `정비례 관계 $y = ax$의 그래프가 점 $(${p}, ${q})$를 지날 때, 이 그래프 위의 점 $(k, ${k})$에서 $k$의 값을 구하시오.`, a: fr(k * p, q).tex(), x: [fr(k * q, p).tex(), fr(-k * p, q).tex(), `${k}`, fr(p, q).tex()], h: ['$a = \\dfrac{y}{x}$', `$a = ${a.tex()}$`, `$${k} = ${a.tex()}k$`], s: `$a = ${a.tex()}$ → $k = ${fr(k * p, q).tex()}$`, p: '$a$를 $\\frac{x}{y}$로 거꾸로 구하는 실수.' };
    }
    return { q: `$y$가 $x$에 정비례하고 $x = ${p}$일 때 $y = ${q}$이다. $x = ${r}$일 때 $y$의 값을 구하시오.`, a: a.mul(r).tex(), x: [fr(p * r, q).tex(), a.mul(-r).tex(), fr(q * p, r).tex(), a.tex()], h: ['$y = ax$로 놓자', `$a = ${a.tex()}$`, `$y = ${a.tex()}\\times(${r})$`], s: `$a = \\dfrac{${q}}{${p}} = ${a.tex()}$, $y = ${a.mul(r).tex()}$`, p: '반비례와 혼동.' };
});
T('반비례 관계식과 그래프', { d: 1, rate: 85, core: 1 }, LG('proportion', 1, 2, 2));
T('정비례·반비례 그래프와 넓이', { d: 4, rate: 50 }, LG('proportion', 3, 3, 3));
T('반비례 활용', { d: 2, rate: 74 }, (R, o) => {
    const a = R.int(2, 6), b = R.int(2, 9) * 2, ab = a * b;
    const cs = [];
    for (let c = 2; c <= 12; c++)
        if (ab % c === 0 && c !== a)
            cs.push(c);
    const c = R.pick(cs);
    return o.k === 1 ? { q: `일정한 온도에서 기체의 부피 $y\\,\\text{mL}$는 압력 $x$기압에 반비례한다. 압력이 $${a}$기압일 때 부피가 $${b}\\,\\text{mL}$이면, 부피가 $${ab / c}\\,\\text{mL}$일 때의 압력은 몇 기압인지 구하시오.`, a: `${c}`, x: [ab / c, c + 1, a * c, b / a], h: ['$xy$ 일정', `$xy = ${ab}$`, `$x = ${ab}\\div${ab / c}$`], s: `$x = \\dfrac{${ab}}{${ab / c}} = ${c}$`, p: '정비례로 계산하는 실수.' }
        : { q: `똑같은 기계 $${a}$대로 $${b}$시간 걸리는 일을 기계 $${c}$대로 하면 몇 시간이 걸리는지 구하시오.`, a: `${ab / c}`, x: [b * c / a, ab, ab / c + 1, b], h: ['기계 수와 시간은 반비례', `전체 일의 양 $= ${a}\\times${b}$`, `$${ab}\\div${c}$`], s: `$${a}\\times${b} = ${c}\\times y$ → $y = ${ab / c}$`, p: '정비례로 착각해 $\\frac{bc}{a}$로 계산.' };
});
U('중1-2', 'Ⅴ. 기본 도형', '1. 기본 도형', '기하');
S('점·선·면과 각', '서로 다른 $n$개의 점 (어느 세 점도 일직선 위에 있지 않음)\n직선 $\\dfrac{n(n-1)}{2}$, 반직선 $n(n-1)$, 선분 $\\dfrac{n(n-1)}{2}$\n맞꼭지각의 크기는 같다. 평행선의 동위각·엇각은 같다.');
T('직선·반직선·선분의 개수', { d: 2, rate: 72 }, (R, o) => {
    const n = R.int(4, o.k === 2 ? 9 : 7);
    const ask = o.k === 1 ? 'ray' : R.pick(['line', 'seg']);
    if (o.k === 2) {
        const m = R.int(3, n - 1);
        const lines = C(n, 2) - C(m, 2) + 1;
        return { q: `서로 다른 $${n}$개의 점 중 $${m}$개의 점만 한 직선 위에 있고, 그 외에는 어느 세 점도 한 직선 위에 있지 않다. 두 점을 지나는 서로 다른 직선의 개수를 구하시오.`, a: `${lines}`, x: [C(n, 2), lines + 1, C(n, 2) - C(m, 2), n * (n - 1) - m], h: ['일반 위치였다면 $_nC_2$개', `한 직선 위 $${m}$개 점이 만드는 $_{${m}}C_2$개가 1개로 합쳐짐`, `$${C(n, 2)} - ${C(m, 2)} + 1$`], s: `$${C(n, 2)} - ${C(m, 2)} + 1 = ${lines}$`, p: '+1을 빠뜨리는 실수.' };
    }
    const v = ask === 'ray' ? n * (n - 1) : C(n, 2);
    const nm = { line: '직선', seg: '선분', ray: '반직선' }[ask];
    return { q: `어느 세 점도 한 직선 위에 있지 않은 서로 다른 $${n}$개의 점 중 두 점을 골라 만들 수 있는 ${nm}의 개수를 구하시오.`, a: `${v}`, x: [ask === 'ray' ? C(n, 2) : n * (n - 1), v + n, n * n, v - 1], h: ['두 점을 고르는 방법 $\\dfrac{n(n-1)}{2}$', '반직선은 시작점에 따라 2개', `${nm}${ask === 'ray' ? '은 $n(n-1)$' : '은 $\\frac{n(n-1)}{2}$'}`], s: `${nm} $= ${v}$`, p: '반직선 $AB$와 $BA$는 다르다.' };
});
T('맞꼭지각과 평각', { d: 1, rate: 86, core: 1, calc: 1 }, (R, o) => {
    const x = R.int(10, 40), a = R.int(2, 4), b = R.int(a + 1, 6), c1 = R.int(-20, 30), c2 = a * x + c1 - b * x;
    if (a * x + c1 <= 10 || a * x + c1 >= 170)
        return null;
    if (o.k === 1) {
        const p = R.int(1, 4), q = R.int(1, 5), r = R.int(1, 6);
        const t = p + q + r;
        if (180 % t)
            return null;
        return { q: `한 직선 위의 한 점에서 그은 반직선으로 평각이 세 각으로 나뉘었고, 세 각의 크기의 비가 $${p} : ${q} : ${r}$일 때, 가장 큰 각의 크기를 구하시오.`, a: `${180 / t * Math.max(p, q, r)}${deg}`, x: [`${180 / t * Math.min(p, q, r)}${deg}`, `${360 / t * Math.max(p, q, r)}${deg}`, `${180 / t}${deg}`, `${90 / t * Math.max(p, q, r)}${deg}`], h: ['평각 $= 180^{\\circ}$', `한 단위 $= 180 \\div ${t}$`, '가장 큰 비를 곱하자'], s: `$180\\div${t} = ${180 / t}$ → $${180 / t}\\times${Math.max(p, q, r)} = ${180 / t * Math.max(p, q, r)}^{\\circ}$`, p: '360°로 나누는 실수.' };
    }
    return { q: `두 직선이 한 점에서 만날 때 생기는 맞꼭지각의 크기가 각각 $(${a}x ${sg(c1)})^{\\circ}$, $(${b}x ${sg(c2)})^{\\circ}$이다. $x$의 값을 구하시오.`, a: `${x}`, x: [x + 5, fr(c2 - c1, a + b).tex(), 180 - x, x - 10], h: ['맞꼭지각의 크기는 같다', `$${a}x ${sg(c1)} = ${b}x ${sg(c2)}$`, `$${b - a}x = ${c1 - c2}$`], s: `$${b - a}x = ${(b - a) * x}$ → $x = ${x}$`, p: '두 각의 합을 180°로 놓는 실수 (그건 이웃한 각).' };
});
T('평행선의 동위각·엇각', { d: 2, rate: 78, core: 1 }, (R, o) => {
    const x = R.int(10, 35), a = R.int(2, 4), b = a + R.int(1, 3), c1 = R.int(0, 30), c2 = a * x + c1 - b * x;
    const A = a * x + c1;
    if (A <= 20 || A >= 160)
        return null;
    const sv = svg(ln([20, 60], [240, 60]) + ln([20, 150], [240, 150]) + ln([70, 190], [200, 20]) + txt(245, 64, 'l') + txt(245, 154, 'm') + txt(165, 50, `(${a}x${c1 >= 0 ? '+' : ''}${c1})°`, 11) + txt(100, 170, `(${b}x${c2 >= 0 ? '+' : ''}${c2})°`, 11));
    if (o.k === 1) {
        const y = 180 - A;
        return { q: `두 직선 $l \\parallel m$에 한 직선이 만나서 생기는 동측내각(같은 쪽에 있는 두 내각)의 크기가 각각 $${A}^{\\circ}$와 $(2y ${sg(R.int(0, 0))})^{\\circ}$일 때, $y$의 값을 구하시오.`.replace(' )', ')'), a: fr(y, 2).tex(), x: [fr(A, 2).tex(), `${y}`, fr(180 + A, 2).tex(), fr(y + 10, 2).tex()], h: ['평행선의 동측내각의 합 $= 180^{\\circ}$', `$${A} + 2y = 180$`, `$2y = ${y}$`], s: `$2y = ${180 - A}$ → $y = ${fr(y, 2).tex()}$`, p: '동측내각을 같다고 놓는 실수.' };
    }
    return { q: `그림에서 $l \\parallel m$일 때, 엇각인 두 각의 크기가 $(${a}x ${sg(c1)})^{\\circ}$, $(${b}x ${sg(c2)})^{\\circ}$이다. $x$의 값을 구하시오.`, a: `${x}`, x: [x + 4, 180 - x, fr(180 - c1 - c2, a + b).tex(), x - 3], h: ['평행선의 엇각은 같다', `$${a}x ${sg(c1)} = ${b}x ${sg(c2)}$`, '이항해서 정리'], s: `$${b - a}x = ${(b - a) * x}$ → $x = ${x}$`, p: '평행 조건이 없으면 엇각이 같지 않다.', fig: { type: 'svg', value: sv } };
});
T('평행선 사이의 꺾인 각', { d: 3, rate: 60 }, (R, o) => {
    const a = R.int(25, 70), b = R.int(25, 70);
    const sv = svg(ln([20, 40], [240, 40]) + ln([20, 170], [240, 170]) + ln([60, 40], [150, 105]) + ln([150, 105], [70, 170]) + txt(84, 56, `${a}°`) + txt(92, 162, `${b}°`) + txt(165, 109, 'x') + txt(245, 44, 'l') + txt(245, 174, 'm'));
    if (o.k === 2) {
        const c = R.int(20, 50);
        return { q: `두 평행선 $l \\parallel m$ 사이에서 선분이 두 번 꺾여 각 $${a}^{\\circ}$, $x$, $y$, $${b}^{\\circ}$를 차례로 만들었다. 왼쪽으로 꺾인 각의 크기의 합과 오른쪽으로 꺾인 각의 크기의 합이 같다는 성질을 이용할 때, $y = ${c}^{\\circ}$이면 $x$의 크기를 구하시오.`, a: `${a + b + c}${deg}`, x: [`${a + b}${deg}`, `${a + b - c}${deg}`, `${180 - a - b}${deg}`, `${a + c}${deg}`], h: ['꺾인 점마다 평행선을 그어 보자', '같은 방향으로 꺾인 각끼리 합이 같다', `$x = ${a} + ${b} + ${c}$`], s: `$x = ${a}^{\\circ} + y + ${b}^{\\circ}$의 꼴로 정리 → $x = ${a + b + c}^{\\circ}$`, p: '꺾인 방향을 구분하지 않는 실수.' };
    }
    return { q: `그림에서 $l \\parallel m$일 때, $\\angle x$의 크기를 구하시오.`, a: `${a + b}${deg}`, x: [`${180 - a - b}${deg}`, `${Math.abs(a - b)}${deg}`, `${360 - a - b}${deg}`, `${(a + b) / 2}${deg}`], h: ['꺾인 점을 지나고 $l$에 평행한 직선을 긋자', '엇각 두 개로 나뉜다', `$x = ${a}^{\\circ} + ${b}^{\\circ}$`], s: `보조선을 그으면 $\\angle x = ${a}^{\\circ} + ${b}^{\\circ} = ${a + b}^{\\circ}$`, p: '보조선 없이 삼각형 내각의 합으로 잘못 처리.', fig: { type: 'svg', value: sv } };
});
U('중1-2', 'Ⅴ. 기본 도형', '2. 작도와 합동', '기하');
S('삼각형의 결정과 합동', '삼각형 조건: (가장 긴 변) $<$ (나머지 두 변의 합)\n합동 조건: SSS, SAS, ASA');
T('삼각형이 되는 변의 길이', { d: 1, rate: 84, core: 1 }, (R, o) => {
    const a = R.int(2, 9), b = R.int(a + 1, 14);
    if (o.k === 1) {
        const p = R.int(1, 4), q = R.int(p + 1, 7);
        const m = q - p + 1;
        return { q: `세 변의 길이가 $n$, $n + ${p}$, $n + ${q}$인 삼각형이 만들어지도록 하는 자연수 $n$의 최솟값을 구하시오.`, a: `${m}`, x: [m - 1 || m + 2, m + 1, q, q + p], h: ['가장 긴 변은 $n + ' + q + '$', `$n + (n + ${p}) > n + ${q}$`, `$n > ${q - p}$`], s: `$n > ${q - p}$ → 최솟값 $${m}$`, p: '부등호에 등호를 포함하는 실수.' };
    }
    const cnt = (a + b - 1) - (b - a + 1) + 1;
    return { q: `세 변의 길이가 $${a}$, $${b}$, $x$인 삼각형이 만들어지도록 하는 자연수 $x$의 개수를 구하시오.`, a: `${cnt}`, x: [cnt + 1, cnt + 2, cnt - 1, a + b], h: ['두 변의 차 < 나머지 한 변 < 두 변의 합', `$${b - a} < x < ${a + b}$`, '등호는 포함하지 않는다'], s: `$${b - a} < x < ${a + b}$ → $x = ${b - a + 1}, \\dots, ${a + b - 1}$ (${cnt}개)`, p: '등호를 포함해 2개 더 세는 실수.' };
});
T('만들 수 있는 삼각형의 개수', { d: 3, rate: 58 }, (R, o) => {
    const set = R.shuffle([2, 3, 4, 5, 6, 7, 8, 9, 10]).slice(0, o.k === 2 ? 6 : 5).sort((a, b) => a - b);
    let c = 0;
    for (let i = 0; i < set.length; i++)
        for (let j = i + 1; j < set.length; j++)
            for (let k = j + 1; k < set.length; k++)
                if (set[i] + set[j] > set[k])
                    c++;
    return { q: `길이가 $${set.join(', ')}$인 막대 ${set.length}개 중 3개를 골라 만들 수 있는 삼각형의 개수를 구하시오.`, a: `${c}`, x: [C(set.length, 3), c + 1, c - 1 < 0 ? 2 : c - 1, c + 3], h: [`전체 $_{${set.length}}C_3 = ${C(set.length, 3)}$가지`, '가장 긴 변 기준으로 확인', '작은 두 변의 합 > 가장 긴 변'], s: `조건을 만족하는 조합 ${c}개`, p: '합이 같을 때(=)도 삼각형이 된다고 착각.' };
});
