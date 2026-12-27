import { U, S, T, LG, fr, gcd, C, sum, sg, sqrtSimp, texSqrt, texSqrtN } from './core.js';
U('심화', 'Ⅰ. 대수', '1. 식의 값과 부등식', '대수');
S('대칭식과 부등식', '$t_n = a^n + b^n$: $t_n = (a+b)t_{n-1} - ab\\,t_{n-2}$\n산술기하평균: $\\dfrac{x + y}{2} \\ge \\sqrt{xy}$ (등호 $x = y$)\n실근 조건: 판별식 $\\ge 0$');
T('대칭식의 거듭제곱 합', { d: 4, rate: 44, core: 1 }, LG('symmetric', 3, 4, 5));
T('산술기하평균 최솟값', { d: 4, rate: 46, core: 1 }, (R, o) => {
    const a = R.int(1, 6), b = R.int(1, 9);
    const ab = a * b;
    const [O, I] = sqrtSimp(ab);
    if (o.k === 1) {
        const k = R.int(2, 6);
        return { q: `$x > 0$일 때, $\\left(x + \\dfrac{1}{x}\\right)\\left(x + \\dfrac{${k * k}}{x}\\right)$의 최솟값을 구하시오.`, a: `${(k + 1) ** 2}`, x: [4 * k, k * k + 1, (k + 1) ** 2 + 1, 2 * k], h: ['전개하자', `$x^2 + \\dfrac{${k * k}}{x^2} + ${k * k + 1}$`, `$x^2 + \\dfrac{${k * k}}{x^2} \\ge ${2 * k}$`], s: `$\\ge ${2 * k} + ${k * k + 1} = ${(k + 1) ** 2}$ (등호 $x^2 = ${k}$)`, s2: [{ title: '틀린 풀이 주의', body: `각 괄호에 산술기하를 따로 쓰면 $2\\times${2 * k} = ${4 * k}$이지만 등호 조건($x = 1$, $x = ${k}$)이 동시에 성립하지 않는다.` }], p: '등호 조건이 동시에 성립하는지 확인하지 않는 실수.' };
    }
    return { q: `$x > 0$일 때, $${a === 1 ? '' : a}x + \\dfrac{${b}}{x}$의 최솟값을 구하시오.`, a: texSqrt(2 * O, I), x: [texSqrt(O, I), `${a + b}`, texSqrt(4 * O, I), `${2 * ab}`], h: ['두 양수의 합 → 산술기하평균', `$${a}x + \\dfrac{${b}}{x} \\ge 2\\sqrt{${a}x\\cdot\\dfrac{${b}}{x}}$`, `$= 2\\sqrt{${ab}}$`], s: `$\\ge 2\\sqrt{${ab}} = ${texSqrt(2 * O, I)}$ (등호: $${a}x^2 = ${b}$)`, p: '등호 성립 조건 확인 생략.' };
});
T('판별식으로 변수의 범위', { d: 5, rate: 30 }, (R, o) => {
    const S0 = R.int(2, 12), q = R.int(1, S0);
    if ((S0 * S0 - q * q) % 3)
        return null;
    const T0 = (S0 * S0 - q * q) / 3;
    const zmax = fr(S0 + 2 * q, 3), zmin = fr(S0 - 2 * q, 3);
    const ask = o.k === 1 ? 'min' : 'max';
    return { q: `실수 $x, y, z$가 $x + y + z = ${S0}$, $xy + yz + zx = ${T0}$을 만족할 때, $z$의 ${ask === 'max' ? '최댓값' : '최솟값'}을 구하시오.`, a: (ask === 'max' ? zmax : zmin).tex(), x: [(ask === 'max' ? zmin : zmax).tex(), fr(S0, 3).tex(), `${S0}`, zmax.add(zmin).tex()], h: ['$x + y$, $xy$를 $z$로 나타내자', `$x + y = ${S0} - z$, $xy = ${T0} - z(${S0} - z)$`, '$x, y$는 실수 → $t^2 - (x+y)t + xy = 0$의 판별식 $\\ge 0$'], s: `$(${S0} - z)^2 - 4(${T0} - ${S0}z + z^2) \\ge 0$\n$3z^2 - ${2 * S0}z ${sg(4 * T0 - S0 * S0)} \\le 0$ → $${zmin.tex()} \\le z \\le ${zmax.tex()}$`, p: '$x, y$가 실수라는 조건을 판별식으로 바꾸지 못함.' };
});
T('절댓값 합의 최솟값', { d: 4, rate: 44 }, (R, o) => {
    const pts = R.shuffle([-6, -4, -3, -1, 0, 2, 3, 5, 7, 8]).slice(0, o.k === 2 ? 5 : o.k === 1 ? 4 : 3).sort((a, b) => a - b);
    const f = x => sum(pts.map(p => Math.abs(x - p)));
    const md = pts[Math.floor((pts.length - 1) / 2)];
    const mn = f(md);
    return { q: `함수 $f(x) = ${pts.map(p => `|x ${sg(-p) || '- 0'}|`).join(' + ').replace(/\|x - 0\|/g, '|x|')}$의 최솟값을 구하시오.`, a: `${mn}`, x: [mn + 1, f(0) === mn ? mn + 2 : f(0), f(pts[0]), mn - 1], h: ['수직선에서 거리의 합', '가운데 점(중앙값)에서 최소', pts.length % 2 ? `$x = ${md}$` : `$${pts[pts.length / 2 - 1]} \\le x \\le ${pts[pts.length / 2]}$`], s: `최솟값 $= ${mn}$`, p: '평균에서 최소라고 착각.' };
});
U('심화', 'Ⅰ. 대수', '2. 함수방정식과 수열', '대수');
S('함수방정식과 망원합', '$x$ 대신 $\\dfrac1x$ 등을 대입해 연립\n$\\dfrac{1}{k(k+d)} = \\dfrac1d\\left(\\dfrac1k - \\dfrac{1}{k+d}\\right)$ → 중간 항 소거');
T('함수방정식', { d: 4, rate: 42 }, (R, o) => {
    const k = R.int(2, 4), m = R.int(2, 6) * R.sign(), c = R.int(1, 3);
    const fm = fr(c * m, 1).sub(fr(c * k, m)).div(1 - k * k);
    return { q: `$0$이 아닌 모든 실수 $x$에 대하여 $f(x) + ${k}f\\left(\\dfrac1x\\right) = ${c === 1 ? '' : c}x$를 만족하는 함수 $f$에 대하여 $f(${m})$의 값을 구하시오.`, a: fm.tex(), x: [fm.neg().tex(), fr(c * m, 1 + k).tex(), fm.add(1).tex(), fr(c * m - c * k, m).tex()], h: [`$x = ${m}$과 $x = ${fr(1, m).tex()}$을 대입`, `$f(${m}) + ${k}f(${fr(1, m).tex()}) = ${c * m}$`, `$f(${fr(1, m).tex()}) + ${k}f(${m}) = ${fr(c, m).tex()}$`], s: `연립하면 $(1 - ${k * k})f(${m}) = ${c * m} - ${fr(c * k, m).tex()}$ → $f(${m}) = ${fm.tex()}$`, p: '한 식만으로 풀려는 실수.' };
});
T('망원급수 (부분분수)', { d: 4, rate: 44, core: 1 }, (R, o) => {
    const d = o.k === 0 ? 1 : R.int(2, 3), n = R.int(5, 40) * d;
    let v = fr(0);
    for (let k = 1; k <= n; k += d)
        v = v.add(fr(1, k * (k + d)));
    const last = n - (n - 1) % d;
    return { q: `$\\dfrac{1}{1\\cdot${1 + d}} + \\dfrac{1}{${1 + d}\\cdot${1 + 2 * d}} + \\cdots + \\dfrac{1}{${last}\\cdot${last + d}}$의 값을 구하시오.`, a: v.tex(), x: [v.mul(d).tex(), fr(last, last + d).tex(), v.add(fr(1, last + d)).tex(), fr(1, d).tex()], h: ['부분분수로 쪼개자', `$\\dfrac{1}{k(k+${d})} = \\dfrac{1}{${d}}\\left(\\dfrac1k - \\dfrac{1}{k+${d}}\\right)$`, '이웃한 항이 소거'], s: `$\\dfrac{1}{${d}}\\left(1 - \\dfrac{1}{${last + d}}\\right) = ${v.tex()}$`, p: d > 1 ? `$\\frac1{${d}}$을 곱하는 것을 잊는 실수.` : '마지막 항을 잘못 남기는 실수.' };
});
U('심화', 'Ⅱ. 정수', '1. 합동식과 나머지', '정수');
S('합동식', '$a \\equiv b \\pmod m$ ⇔ $m \\mid a - b$\n거듭제곱의 나머지는 주기를 갖는다.\n페르마: $p$가 소수, $p \\nmid a$ → $a^{p-1} \\equiv 1 \\pmod p$');
T('거듭제곱의 나머지', { d: 4, rate: 44, core: 1 }, LG('mod-power', 3, 4, 5));
T('일의 자리 수', { d: 3, rate: 60, core: 1, calc: 1 }, LG('units-digit', 2, 3, 4));
T('나머지 조건 (중국인의 나머지 정리)', { d: 4, rate: 42 }, LG('crt', 3, 4, 5));
U('심화', 'Ⅱ. 정수', '2. 약수와 부정방정식', '정수');
S('약수와 부정방정식', '약수의 합 $\\sigma(p^aq^b) = (1 + \\cdots + p^a)(1 + \\cdots + q^b)$\n$(x - a)(y - b) = c$ 꼴로 인수분해\n$\\gcd(a, b) = \\gcd(a, b - ka)$');
T('약수의 합', { d: 4, rate: 46 }, LG('divisor-sum', 3, 4, 4));
T('약수의 곱', { d: 5, rate: 30 }, LG('divisor-sum', 5, 5, 5));
T('일차 부정방정식의 해의 개수', { d: 4, rate: 44, core: 1 }, LG('diophantine', 3, 4, 5));
T('n!의 끝자리 0의 개수', { d: 4, rate: 46, core: 1 }, (R, o) => {
    const n = R.int(o.k === 2 ? 200 : 30, o.k === 2 ? 2026 : 300);
    let z = 0;
    for (let p = 5; p <= n; p *= 5)
        z += Math.floor(n / p);
    if (o.k === 1) {
        let t = 0;
        for (let p = 2; p <= n; p *= 2)
            t += Math.floor(n / p);
        return { q: `$${n}!$을 소인수분해했을 때 $2$의 지수를 구하시오.`, a: `${t}`, x: [Math.floor(n / 2), t + 1, z, t - Math.floor(n / 8)], h: ['르장드르 공식', `$\\left\\lfloor\\dfrac{${n}}{2}\\right\\rfloor + \\left\\lfloor\\dfrac{${n}}{4}\\right\\rfloor + \\cdots$`, '0이 될 때까지'], s: `합 $= ${t}$`, p: '$\\lfloor n/2\\rfloor$만 세는 실수.' };
    }
    return { q: `$${n}!$을 계산했을 때, 일의 자리부터 연속으로 나타나는 $0$의 개수를 구하시오.`, a: `${z}`, x: [Math.floor(n / 5), z + 1, Math.floor(n / 10), z - 1], h: ['$10 = 2\\times5$ → $5$의 개수가 결정', `$\\left\\lfloor\\dfrac{${n}}{5}\\right\\rfloor + \\left\\lfloor\\dfrac{${n}}{25}\\right\\rfloor + \\cdots$`, '125, 625 …도 확인'], s: `$5$의 지수 $= ${z}$`, p: '25의 배수가 5를 두 개 가지는 것을 놓치는 실수.' };
});
T('최대공약수의 최댓값 (유클리드)', { d: 4, rate: 42 }, (R, o) => {
    const a = R.int(1, 12), k = R.int(2, 5), b = R.int(-9, 15);
    const M = Math.abs(b - k * a);
    if (M < 2)
        return null;
    let n0 = 1;
    while (gcd(n0 + a, k * n0 + b) !== M && n0 < 500)
        n0++;
    if (n0 >= 500)
        return null;
    return { q: `자연수 $n$에 대하여 $\\gcd(n ${sg(a)},\\ ${k}n ${sg(b)})$가 가질 수 있는 가장 큰 값을 구하시오.`, a: `${M}`, x: [k, a + b, M * 2, gcd(a, b) || 1], h: ['$\\gcd(A, B) = \\gcd(A, B - kA)$', `$${k}n ${sg(b)} - ${k}(n ${sg(a)}) = ${b - k * a}$`, `$\\gcd(n ${sg(a)}, ${M})$`], s: `$\\gcd = \\gcd(n ${sg(a)}, ${M})$이므로 최대 $${M}$ (예: $n = ${n0}$)`, p: '실제로 그 값이 되는 $n$이 있는지 확인해야 완전한 답.' };
});
T('단위분수 방정식의 해의 개수', { d: 5, rate: 30 }, (R, o) => {
    const n = R.int(2, 12);
    const nd = (m) => { let c = 0; for (let i = 1; i <= m; i++)
        if (m % i === 0)
            c++; return c; };
    const c = nd(n * n);
    return { q: `$\\dfrac1x + \\dfrac1y = \\dfrac{1}{${n}}$을 만족하는 양의 정수의 순서쌍 $(x, y)$의 개수를 구하시오.`, a: `${c}`, x: [nd(n), c + 1, (c + 1) / 2 | 0, 2 * c], h: [`양변에 $${n}xy$를 곱하자`, `$(x - ${n})(y - ${n}) = ${n * n}$`, `$x, y > ${n}$이어야 함 → $${n * n}$의 양의 약수 개수`], s: `$${n * n}$의 약수의 개수 $= ${c}$`, p: '음의 인수 쌍이 불가능함을 보이지 않음 (서술형 감점).' };
});
U('심화', 'Ⅲ. 기하', '1. 넓이와 길이', '기하');
S('넓이와 길이의 공식', '헤론: $S = \\sqrt{s(s-a)(s-b)(s-c)}$, $s = \\dfrac{a+b+c}{2}$\n$S = rs$ (내접원), 중선정리: $b^2 + c^2 = 2(m^2 + (a/2)^2)$');
T('보조선과 넓이', { d: 4, rate: 46, core: 1 }, LG('geo-area', 3, 4, 5));
T('헤론의 공식과 내접원', { d: 4, rate: 44, core: 1 }, (R, o) => {
    const k = R.int(1, 2);
    const [a, b, c] = R.pick([[13, 14, 15], [5, 5, 6], [5, 5, 8], [10, 13, 13], [7, 15, 20], [9, 10, 17], [13, 20, 21], [6, 25, 29]]).map(v => v * k);
    const s = (a + b + c) / 2;
    const S2 = s * (s - a) * (s - b) * (s - c);
    const S0 = Math.round(Math.sqrt(S2));
    if (S0 * S0 !== S2)
        return null;
    const r = fr(S0, s);
    return o.k === 1 ? { q: `세 변의 길이가 $${a}, ${b}, ${c}$인 삼각형의 내접원의 반지름의 길이를 구하시오.`, a: r.tex(), x: [fr(S0, 2 * s).tex(), fr(2 * S0, s).tex(), `${S0}`, r.add(1).tex()], h: ['넓이를 먼저 (헤론)', `$s = ${s}$, $S = ${S0}$`, '$S = rs$'], s: `$S = \\sqrt{${s}\\cdot${s - a}\\cdot${s - b}\\cdot${s - c}} = ${S0}$\n$r = \\dfrac{${S0}}{${s}} = ${r.tex()}$`, p: '$S = r\\times$(둘레)로 계산하는 실수.' }
        : { q: `세 변의 길이가 $${a}, ${b}, ${c}$인 삼각형의 넓이를 구하시오.`, a: `${S0}`, x: [S0 * 2, S0 / 2, s * 2, S0 + s], h: ['헤론의 공식', `$s = ${s}$`, `$\\sqrt{${s}\\cdot${s - a}\\cdot${s - b}\\cdot${s - c}}$`], s: `$\\sqrt{${S2}} = ${S0}$`, s2: [{ title: '다른 풀이 (높이)', body: '한 변에 수선을 내리고 두 직각삼각형에서 피타고라스 정리로 연립' }], p: '$s$를 둘레 전체로 쓰는 실수.' };
});
T('중선정리 (파푸스)', { d: 4, rate: 44 }, (R, o) => {
    const b = R.int(4, 12), c = R.int(4, 12), a = 2 * R.int(Math.ceil((Math.abs(b - c) + 1) / 2), Math.floor((b + c - 1) / 2));
    const m2 = fr(2 * b * b + 2 * c * c - a * a, 4);
    if (m2.v <= 0 || !m2.isInt())
        return null;
    return { q: `$\\triangle ABC$에서 $\\overline{AB} = ${c}$, $\\overline{AC} = ${b}$, $\\overline{BC} = ${a}$이다. $\\overline{BC}$의 중점을 $M$이라 할 때, $\\overline{AM}$의 길이를 구하시오.`, a: texSqrtN(m2.v), x: [texSqrtN(m2.v + 2), fr(b + c, 2).tex(), texSqrtN(b * b + c * c - a * a), texSqrtN(2 * m2.v)], h: ['중선정리', `$${c}^2 + ${b}^2 = 2(\\overline{AM}^2 + ${a / 2}^2)$`, `$\\overline{AM}^2 = ${m2.tex()}$`], s: `$\\overline{AM} = \\sqrt{${m2.v}} = ${texSqrtN(m2.v)}$`, s2: [{ title: '다른 풀이 (좌표)', body: '$M$을 원점, $\\overline{BC}$를 $x$축에 놓고 $A(p, q)$로 두 거리 식을 더한다.' }], p: '$\\overline{BM}$ 대신 $\\overline{BC}$를 대입하는 실수.' };
});
T('정사각형 안의 교점과 넓이', { d: 5, rate: 30 }, (R, o) => {
    const s = R.int(1, 4) * 2, m = R.int(1, 3), n = R.int(m + 1, 4);
    const px = fr(s * n, n + m), py = fr(s * m, n + m);
    const area = fr(s, 2).mul(py);
    return { q: `한 변의 길이가 $${s}$인 정사각형 $ABCD$에서 $\\overline{BC}$ 위의 점 $M$은 $\\overline{BM} : \\overline{MC} = ${m} : ${n - m}$을 만족한다. $\\overline{AM}$과 대각선 $\\overline{BD}$의 교점을 $P$라 할 때, $\\triangle ABP$의 넓이를 구하시오.`, a: area.tex(), x: [fr(s * s * m, 2 * n).tex(), area.mul(2).tex(), fr(s * s, 4).tex(), area.add(fr(1, 2)).tex()], h: ['$\\triangle PBM \\sim \\triangle PDA$', `닮음비 $\\overline{BM} : \\overline{DA} = ${m} : ${n}$`, `$\\overline{AP} : \\overline{PM} = ${n} : ${m}$`], s: `$\\triangle ABM = ${fr(s * s * m, 2 * n).tex()}$, $\\triangle ABP = \\triangle ABM\\times\\dfrac{${n}}{${n + m}} = ${area.tex()}$`, s2: [{ title: '다른 풀이 (좌표)', body: `$A(0,0), B(${s},0), D(0,${s})$, $M(${s}, ${fr(s * m, n).tex()})$ → $P\\left(${px.tex()}, ${py.tex()}\\right)$, 넓이 $= \\dfrac12\\times${s}\\times${py.tex()}$` }], p: '닮음비를 넓이비로 바로 쓰는 실수.' };
});
U('심화', 'Ⅳ. 조합', '1. 세기의 기본 원리', '조합');
S('고급 세기', '연속하지 않게 $k$개: $_{n-k+1}C_k$ (원형: $\\dfrac{n}{n-k}{}_{n-k}C_k$)\n포함배제: $|A\\cup B\\cup C| = \\sum|A| - \\sum|A\\cap B| + |A\\cap B\\cap C|$\n비둘기집: $n+1$마리를 $n$개 집에 넣으면 한 집에 2마리 이상');
T('연속하지 않게 뽑기', { d: 4, rate: 44, core: 1 }, LG('no-adjacent', 3, 4, 4));
T('원형으로 이웃하지 않게 뽑기', { d: 5, rate: 30 }, LG('no-adjacent', 5, 5, 5));
T('포함배제의 원리', { d: 4, rate: 44, core: 1 }, (R, o) => {
    const ds = R.shuffle([2, 3, 5, 7]).slice(0, 3).sort((a, b) => a - b), N = R.pick([100, 200, 300, 500, 1000]);
    let c = 0;
    for (let x = 1; x <= N; x++)
        if (ds.every(d => x % d))
            c++;
    const not = N - c;
    return o.k === 1 ? { q: `$1$부터 $${N}$까지의 자연수 중 $${ds.join(', ')}$ 중 적어도 하나로 나누어떨어지는 수의 개수를 구하시오.`, a: `${not}`, x: [c, not + 1, sum(ds.map(d => Math.floor(N / d))), not - 1], h: ['포함배제', `$\\sum\\left\\lfloor\\dfrac{N}{d}\\right\\rfloor - \\sum\\left\\lfloor\\dfrac{N}{d_id_j}\\right\\rfloor + \\left\\lfloor\\dfrac{N}{d_1d_2d_3}\\right\\rfloor$`, '계산'], s: `$${not}$`, p: '교집합을 빼지 않아 중복 세기.' }
        : { q: `$1$부터 $${N}$까지의 자연수 중 $${ds.join(', ')}$ 어느 것으로도 나누어떨어지지 않는 수의 개수를 구하시오.`, a: `${c}`, x: [not, c + 1, Math.round(N * ds.reduce((p, d) => p * (1 - 1 / d), 1)) === c ? c - 1 : Math.round(N * ds.reduce((p, d) => p * (1 - 1 / d), 1)), c + 2], h: ['여사건: 적어도 하나로 나누어떨어짐', '포함배제 원리', `$${N} - (\\text{합집합 크기})$`], s: `합집합 $${not}$개 → $${N} - ${not} = ${c}$`, p: '근삿값 $N\\prod(1 - 1/d)$를 반올림하는 실수.' };
});
T('비둘기집 원리', { d: 3, rate: 56 }, (R, o) => {
    const n = R.int(5, 25);
    if (o.k === 1) {
        const k = R.int(3, 6), m = R.int(2, 4);
        return { q: `서로 다른 색의 양말이 각각 충분히 많이 섞여 있는 서랍에 ${k}가지 색의 양말이 있다. 눈을 감고 꺼낼 때 같은 색 양말을 반드시 $${m}$짝(한 짝은 2개, 같은 색끼리) 이상 얻으려면 적어도 몇 개를 꺼내야 하는지 구하시오.`, a: `${2 * m + k - 1}`, x: [2 * m * k, 2 * m + k, k + 1, 2 * m], h: ['최악의 경우를 생각하자', '짝이 안 맞는 양말은 색마다 최대 1개', `$2(${m} - 1) + ${k}$개까지는 ${m}짝이 안 될 수 있음`], s: `$2(${m}-1) + ${k} + 1 = ${2 * m + k - 1}$`, p: '최악의 경우 설정을 잘못하는 실수.' };
    }
    return { q: `$1$부터 $${2 * n}$까지의 자연수 중에서 적어도 몇 개를 고르면, 합이 $${2 * n + 1}$인 두 수가 반드시 포함되는지 구하시오.`, a: `${n + 1}`, x: [n, n + 2, 2 * n, n - 1], h: [`합이 ${2 * n + 1}인 쌍: $(1, ${2 * n}), (2, ${2 * n - 1}), \\dots$`, `쌍의 개수 $${n}$ → 비둘기집 ${n}개`, `${n}개는 쌍마다 하나씩 골라 피할 수 있다`], s: `$${n} + 1 = ${n + 1}$`, p: `$${n}$개로 충분하다는 착각 — 반례 $1, 2, \\dots, ${n}$.` };
});
T('점화식으로 세기 (계단)', { d: 4, rate: 46, core: 1 }, (R, o) => {
    const n = R.int(6, 14);
    const three = o.k === 2;
    const a = [1, 1];
    for (let i = 2; i <= n; i++)
        a[i] = a[i - 1] + a[i - 2] + (three && i >= 3 ? a[i - 3] : 0);
    if (o.k === 1) {
        const b = [1, 2];
        for (let i = 2; i <= n; i++)
            b[i] = b[i - 1] + b[i - 2];
        return { q: `$${n}$자리 이진수 문자열(0과 1로 이루어진 길이 $${n}$의 수열) 중 1이 연속하여 나타나지 않는 것의 개수를 구하시오.`, a: `${b[n]}`, x: [b[n - 1], 2 ** n - b[n], b[n] + 1, a[n]], h: ['마지막 자리가 0 / 10으로 끝나는 경우로 나누자', '$b_n = b_{n-1} + b_{n-2}$', '$b_1 = 2,\\ b_2 = 3$'], s: `$b_{${n}} = ${b[n]}$`, p: '초항 설정 실수.' };
    }
    return { q: `계단 $${n}$개를 한 번에 1칸${three ? ', 2칸 또는 3칸' : ' 또는 2칸'}씩 올라갈 때, 꼭대기까지 오르는 방법의 수를 구하시오.`, a: `${a[n]}`, x: [a[n - 1], a[n] + a[n - 2], 2 ** (n - 1), a[n] - 1], h: ['마지막 걸음으로 나누자', three ? '$a_n = a_{n-1} + a_{n-2} + a_{n-3}$' : '$a_n = a_{n-1} + a_{n-2}$', '작은 $n$부터 표로'], s: `수열: ${a.slice(1, n + 1).join(', ')} → $${a[n]}$`, s2: three ? [] : [{ title: '다른 풀이 (조합)', body: `2칸 걸음 $k$번: $\\sum_k {}_{${n}-k}C_k = ${a[n]}$` }], p: '$a_1 = 1, a_2 = 2$ 초항 실수.' };
});
T('격자 경로: 거쳐 가기', { d: 3, rate: 60, core: 1 }, LG('lattice', 2, 3, 3));
T('격자 경로: 피해 가기', { d: 4, rate: 46 }, LG('lattice', 4, 4, 5));
T('대각선을 넘지 않는 경로 (카탈란 수)', { d: 5, rate: 28 }, (R, o) => {
    const n = R.int(3, 7);
    const cat = C(2 * n, n) / (n + 1);
    return { q: `좌표평면에서 $(0, 0)$에서 출발하여 오른쪽 또는 위쪽으로 1씩 움직여 $(${n}, ${n})$에 도착하는 최단 경로 중, 모든 지점에서 $y \\le x$인 경로의 수를 구하시오.`, a: `${cat}`, x: [C(2 * n, n), C(2 * n, n - 1), cat * 2, cat + 1], h: [`전체 $_{${2 * n}}C_{${n}} = ${C(2 * n, n)}$`, '$y = x + 1$에 닿는 경로를 반사', `나쁜 경로 $= {}_{${2 * n}}C_{${n - 1}} = ${C(2 * n, n - 1)}$`], s: `$${C(2 * n, n)} - ${C(2 * n, n - 1)} = ${cat}$ (카탈란 수 $C_{${n}}$)`, s2: [{ title: '다른 풀이 (덧셈 표)', body: '대각선 아래 격자점에 (왼쪽 값 + 아래쪽 값)을 적어 나간다.' }], p: '$y \\le x$를 $y < x$로 처리하는 실수.' };
});
