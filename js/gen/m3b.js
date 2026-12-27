import { U, S, T, F, fr, sum, texSqrtN, fracSqrt, deg, svg, lab, ln, circ, polar } from './core.js';
const SIN = { 30: [fr(1, 2), 1], 45: [fr(1, 2), 2], 60: [fr(1, 2), 3], 120: [fr(1, 2), 3], 135: [fr(1, 2), 2], 150: [fr(1, 2), 1] };
const COS = { 30: [fr(1, 2), 3], 45: [fr(1, 2), 2], 60: [fr(1, 2), 1] };
const mulS = (k, [c, r]) => fracSqrt(F.of(k).mul(c), r);
U('중3-2', 'Ⅴ. 삼각비', '2. 삼각비의 활용', '기하');
S('삼각비의 활용', '직각삼각형: 대변 $= c\\sin A$, 이웃변 $= c\\cos A$\n높이 측정: $h = d\\tan\\theta$\n삼각형 넓이 $= \\dfrac12 ab\\sin C$, 평행사변형 $= ab\\sin\\theta$\n사각형(대각선 $p, q$, 끼인각 $\\theta$) $= \\dfrac12 pq\\sin\\theta$');
T('삼각비로 직각삼각형의 변 구하기', { d: 2, rate: 76, core: 1, calc: 1 }, (R, o) => {
    const A = R.pick([30, 45, 60]), c = R.int(2, 12) * 2;
    if (o.k === 1) {
        const a = R.int(2, 10);
        const [sc, sr] = SIN[A];
        const hyp = fracSqrt(fr(a).div(sc).div(sr), sr);
        return { q: `$\\angle C = 90^{\\circ}$인 직각삼각형 $ABC$에서 $\\angle A = ${A}^{\\circ}$, $\\overline{BC} = ${a}$일 때, 빗변 $\\overline{AB}$의 길이를 구하시오.`, a: hyp, x: [mulS(a, SIN[A]), `${2 * a}`, fracSqrt(fr(a, 1), 3), `${a}`], h: ['$\\sin A = \\dfrac{\\overline{BC}}{\\overline{AB}}$', `$\\sin${A}^{\\circ} = ${fracSqrt(SIN[A][0], SIN[A][1])}$`, `$\\overline{AB} = \\dfrac{${a}}{\\sin${A}^{\\circ}}$`], s: `$\\overline{AB} = ${a}\\div\\sin${A}^{\\circ} = ${hyp}$`, p: '대변과 이웃변을 바꿔 cos를 쓰는 실수.' };
    }
    const ask = R.pick(['BC', 'AC']);
    const v = ask === 'BC' ? mulS(c, SIN[A]) : mulS(c, COS[A]);
    return { q: `$\\angle C = 90^{\\circ}$인 직각삼각형 $ABC$에서 $\\overline{AB} = ${c}$, $\\angle A = ${A}^{\\circ}$일 때, $\\overline{${ask}}$의 길이를 구하시오.`, a: v, x: [ask === 'BC' ? mulS(c, COS[A]) : mulS(c, SIN[A]), `${c / 2}`, fracSqrt(fr(c), 2), `${c}`], h: ['빗변 × 삼각비', ask === 'BC' ? '$\\overline{BC}$는 $\\angle A$의 대변 → $\\sin$' : '$\\overline{AC}$는 $\\angle A$의 이웃변 → $\\cos$', `$${c}\\times${ask === 'BC' ? 'sin' : 'cos'}${A}^{\\circ}$`.replace('sin', '\\sin').replace('cos', '\\cos')], s: `$\\overline{${ask}} = ${c}\\${ask === 'BC' ? 'sin' : 'cos'}${A}^{\\circ} = ${v}$`, p: 'sin과 cos를 바꿔 쓰는 실수.' };
});
T('두 지점에서 올려본 높이', { d: 4, rate: 42, core: 1 }, (R, o) => {
    const d = R.int(2, 12) * 10;
    if (o.k === 1) {
        return { q: `일직선 위의 두 지점 $A$, $B$에서 탑의 꼭대기를 올려본각의 크기가 각각 $30^{\\circ}$, $45^{\\circ}$이고 $\\overline{AB} = ${d}\\,\\text{m}$이다. ($A$가 탑에서 더 멀다.) 탑의 높이를 구하시오.`, a: `${d / 2}\\left(\\sqrt{3} + 1\\right)\\,\\text{m}`, x: [`${d / 2}\\left(\\sqrt{3} - 1\\right)\\,\\text{m}`, `${d}\\sqrt{3}\\,\\text{m}`, `${d / 2}\\sqrt{3}\\,\\text{m}`, `${d}\\,\\text{m}`], h: ['탑의 높이를 $h$로', '$45^{\\circ}$ 지점에서 탑까지의 거리 $= h$', `$30^{\\circ}$: $\\tan30^{\\circ} = \\dfrac{h}{h + ${d}}$`], s: `$\\sqrt3 h = h + ${d}$ → $h = \\dfrac{${d}}{\\sqrt3 - 1} = ${d / 2}(\\sqrt3 + 1)$`, p: '분모의 유리화를 빠뜨리는 실수.' };
    }
    return { q: `일직선 위의 두 지점 $A$, $B$에서 건물의 꼭대기를 올려본각의 크기가 각각 $30^{\\circ}$, $60^{\\circ}$이고 $\\overline{AB} = ${d}\\,\\text{m}$이다. ($A$가 건물에서 더 멀다.) 건물의 높이를 구하시오.`, a: `${fracSqrt(fr(d, 2), 3)}\\,\\text{m}`, x: [`${fracSqrt(fr(d), 3)}\\,\\text{m}`, `${d / 2}\\,\\text{m}`, `${fracSqrt(fr(d, 3), 3)}\\,\\text{m}`, `${d}\\,\\text{m}`], h: ['$\\triangle ABP$ ($P$: 꼭대기)에서 $\\angle APB = 30^{\\circ}$', `$\\overline{BP} = \\overline{AB} = ${d}$ (이등변삼각형)`, '$h = \\overline{BP}\\sin60^{\\circ}$'], s: `$\\angle APB = 60 - 30 = 30^{\\circ}$ → $\\overline{BP} = ${d}$\n$h = ${d}\\times\\dfrac{\\sqrt3}{2} = ${fracSqrt(fr(d, 2), 3)}$`, s2: [{ title: '다른 풀이 (방정식)', body: `$h = x\\tan60^{\\circ} = (x + ${d})\\tan30^{\\circ}$ → $x = ${d / 2}$, $h = ${fracSqrt(fr(d, 2), 3)}$` }], p: '이등변삼각형을 발견하지 못하면 연립이 길어진다.' };
});
T('보조선으로 삼각형의 변 구하기', { d: 4, rate: 44 }, (R, o) => {
    const b = R.int(2, 9), c = R.int(2, 9), A = o.k === 1 ? 120 : 60;
    if (b === c && A === 60)
        return null;
    const a2 = A === 60 ? b * b + c * c - b * c : b * b + c * c + b * c;
    return { q: `$\\triangle ABC$에서 $\\overline{AB} = ${c}$, $\\overline{AC} = ${b}$, $\\angle A = ${A}^{\\circ}$일 때, $\\overline{BC}$의 길이를 구하시오.`, a: texSqrtN(a2), x: [texSqrtN(b * b + c * c), texSqrtN(A === 60 ? a2 + 2 * b * c : a2 - 2 * b * c), `${b + c}`, texSqrtN(a2 + 1)], h: [`꼭짓점 $C$에서 ${A === 60 ? '$\\overline{AB}$' : '$\\overline{AB}$의 연장선'}에 수선 $\\overline{CH}$`, `$\\overline{CH} = ${b}\\sin60^{\\circ}$, $\\overline{AH} = ${b}\\cos60^{\\circ}$`, '$\\triangle BCH$에서 피타고라스'], s: `$\\overline{CH} = ${fracSqrt(fr(b, 2), 3)}$, $\\overline{BH} = ${A === 60 ? `${c} - ${fr(b, 2).tex()}` : `${c} + ${fr(b, 2).tex()}`}$\n$\\overline{BC}^2 = ${a2}$ → $\\overline{BC} = ${texSqrtN(a2)}$`, p: A === 120 ? '둔각이면 수선의 발이 변의 연장선 위에 생긴다.' : '수선의 발 위치를 잘못 잡는 실수.' };
});
T('평행사변형의 넓이 (삼각비)', { d: 2, rate: 74, core: 1 }, (R, o) => {
    const a = R.int(3, 12), b = R.int(3, 12), th = R.pick([30, 45, 60, 120, 135, 150]);
    const area = mulS(a * b, SIN[th]);
    return o.k === 1 ? { q: `평행사변형 $ABCD$에서 $\\overline{AB} = ${a}$, $\\overline{BC} = ${b}$, $\\angle B = ${th}^{\\circ}$일 때, $\\triangle ABD$의 넓이를 구하시오.`, a: mulS(fr(a * b, 2), SIN[th]), x: [area, mulS(fr(a * b, 4), SIN[th]), `${a * b}`, mulS(fr(a * b, 2), [fr(1, 2), SIN[th][1] === 1 ? 3 : 1])], h: ['$\\triangle ABD$ = 평행사변형의 절반', '평행사변형 넓이 $= ab\\sin\\theta$', `둔각이면 $\\sin(180^{\\circ} - \\theta)$`], s: `$\\dfrac12\\times${a}\\times${b}\\times\\sin${th}^{\\circ} = ${mulS(fr(a * b, 2), SIN[th])}$`, p: '평행사변형 전체 넓이를 답하는 실수.' }
        : { q: `이웃한 두 변의 길이가 $${a}$, $${b}$이고 그 끼인각의 크기가 $${th}^{\\circ}$인 평행사변형의 넓이를 구하시오.`, a: area, x: [mulS(fr(a * b, 2), SIN[th]), `${a * b}`, mulS(a * b, [fr(1, 2), SIN[th][1] === 1 ? 3 : 1]), `${2 * (a + b)}`], h: ['평행사변형 = 합동인 삼각형 2개', '$S = ab\\sin\\theta$', th > 90 ? `$\\sin${th}^{\\circ} = \\sin${180 - th}^{\\circ}$` : `$\\sin${th}^{\\circ}$의 값`], s: `$${a}\\times${b}\\times\\sin${th}^{\\circ} = ${area}$`, p: '$\\frac12$을 붙여 삼각형 넓이로 계산하는 실수.' };
});
T('두 대각선으로 사각형의 넓이', { d: 3, rate: 62 }, (R, o) => {
    const p = R.int(4, 14), q = R.int(4, 14), th = R.pick([30, 45, 60, 120, 135, 150]);
    const area = mulS(fr(p * q, 2), SIN[th]);
    if (o.k === 1) {
        const S0 = fr(p * q, 2).mul(SIN[th][0]);
        if (SIN[th][1] !== 1)
            return null;
        return { q: `두 대각선의 길이가 $${p}$, $x$이고 두 대각선이 이루는 각의 크기가 $${th}^{\\circ}$인 사각형의 넓이가 $${S0.mul(1).tex()}$일 때, $x$의 값을 구하시오. (단, $x > 0$)`, a: `${q}`, x: [2 * q, q + 2, p, q / 2], h: ['$S = \\dfrac12 pq\\sin\\theta$', `$\\sin${th}^{\\circ} = \\dfrac12$`, `$\\dfrac12\\times${p}\\times x\\times\\dfrac12 = ${S0.tex()}$`], s: `$x = ${q}$`, p: '$\\frac12$을 두 번 곱해야 함을 놓치는 실수.' };
    }
    return { q: `두 대각선의 길이가 $${p}$, $${q}$이고 두 대각선이 이루는 각의 크기가 $${th}^{\\circ}$인 사각형의 넓이를 구하시오.`, a: area, x: [mulS(p * q, SIN[th]), `${p * q / 2}`, mulS(fr(p * q, 4), SIN[th]), `${p * q}`], h: ['대각선으로 나뉜 네 삼각형의 넓이 합', '$S = \\dfrac12 pq\\sin\\theta$', '둔각이면 보각의 사인'], s: `$\\dfrac12\\times${p}\\times${q}\\times\\sin${th}^{\\circ} = ${area}$`, p: '마름모 공식($\\frac12pq$)을 무조건 쓰는 실수 — 수직일 때만.' };
});
U('중3-2', 'Ⅵ. 원의 성질', '1. 원과 직선', '기하');
S('접선의 성질 활용', '원 밖의 점 $P$에서 그은 두 접선: $\\angle APB + \\angle AOB = 180^{\\circ}$\n원에 외접하는 사각형: $\\overline{AB} + \\overline{CD} = \\overline{AD} + \\overline{BC}$');
T('두 접선이 이루는 각', { d: 2, rate: 76, core: 1 }, (R, o) => {
    const th = R.int(5, 16) * 10;
    const c = [140, 110], P = [30, 110];
    const sv = svg(circ(c, 60) + ln(P, polar(c, 60, 180 - (180 - th) / 2 + 0)) + ln(P, polar(c, 60, 180 + (180 - th) / 2)) + ln(c, polar(c, 60, 180 - (180 - th) / 2)) + ln(c, polar(c, 60, 180 + (180 - th) / 2)) + lab(P[0] - 10, P[1] + 4, 'P') + lab(c[0] + 10, c[1] + 4, 'O'), 260, 220);
    return o.k === 1 ? { q: `원 $O$ 밖의 점 $P$에서 그은 두 접선의 접점을 $A$, $B$라 하자. $\\angle APB = ${th}^{\\circ}$일 때, 작은 호 $AB$에 대한 원주각의 크기를 구하시오.`, a: `${(180 - th) / 2}${deg}`, x: [`${180 - th}${deg}`, `${th / 2}${deg}`, `${th}${deg}`, `${90 - th / 2 + 10}${deg}`], h: ['$\\angle OAP = \\angle OBP = 90^{\\circ}$', `$\\angle AOB = 180^{\\circ} - ${th}^{\\circ}$`, '원주각 = 중심각의 절반'], s: `$\\angle AOB = ${180 - th}^{\\circ}$ → 원주각 $${(180 - th) / 2}^{\\circ}$`, p: '중심각을 그대로 답하는 실수.', fig: { type: 'svg', value: sv } }
        : { q: `원 $O$ 밖의 점 $P$에서 그은 두 접선의 접점을 $A$, $B$라 하자. $\\angle AOB = ${180 - th}^{\\circ}$일 때, $\\angle APB$의 크기를 구하시오.`, a: `${th}${deg}`, x: [`${180 - th}${deg}`, `${(180 - th) / 2}${deg}`, `${360 - th}${deg}`, `${th / 2}${deg}`], h: ['접선 ⊥ 반지름', '사각형 $PAOB$의 내각의 합 $360^{\\circ}$', `$360 - 90 - 90 - ${180 - th}$`], s: `$\\angle APB = 180^{\\circ} - ${180 - th}^{\\circ} = ${th}^{\\circ}$`, p: '두 직각을 빼먹는 실수.', fig: { type: 'svg', value: sv } };
});
T('원에 외접하는 사각형', { d: 3, rate: 62 }, (R, o) => {
    const ab = R.int(4, 12), cd = R.int(4, 12), ad = R.int(3, ab + cd - 3), bc = ab + cd - ad;
    if (bc < 2)
        return null;
    return o.k === 1 ? { q: `원 $O$에 외접하는 사각형 $ABCD$에서 $\\overline{AB} = ${ab}$, $\\overline{CD} = ${cd}$일 때, 사각형 $ABCD$의 둘레의 길이를 구하시오.`, a: `${2 * (ab + cd)}`, x: [ab + cd, 4 * (ab + cd), 2 * ab + cd, ab * cd], h: ['원에 외접하는 사각형: 대변의 합이 같다', `$\\overline{AD} + \\overline{BC} = ${ab + cd}$`, '둘레 = 두 쌍의 합'], s: `$2\\times${ab + cd} = ${2 * (ab + cd)}$`, p: '대변의 합 하나만 답하는 실수.' }
        : { q: `원 $O$에 외접하는 사각형 $ABCD$에서 $\\overline{AB} = ${ab}$, $\\overline{CD} = ${cd}$, $\\overline{AD} = ${ad}$일 때, $\\overline{BC}$의 길이를 구하시오.`, a: `${bc}`, x: [ab + cd + ad, Math.abs(ab - cd) + ad, ad, cd + ad - ab], h: ['꼭짓점에서 두 접점까지의 거리는 같다', '$\\overline{AB} + \\overline{CD} = \\overline{AD} + \\overline{BC}$', `$${ab} + ${cd} = ${ad} + \\overline{BC}$`], s: `$\\overline{BC} = ${ab + cd} - ${ad} = ${bc}$`, p: '이웃한 변끼리 더하는 실수.' };
});
U('중3-2', 'Ⅵ. 원의 성질', '2. 원주각', '기하');
S('원주각의 활용', '접선과 현이 이루는 각 = 그 각 안의 호에 대한 원주각 (접현각)\n원주각의 크기는 호의 길이에 정비례');
T('접선과 현이 이루는 각', { d: 3, rate: 60, core: 1 }, (R, o) => {
    const th = R.int(3, 8) * 10, y = R.int(3, 7) * 10;
    if (th + y >= 175)
        return null;
    return o.k === 1 ? { q: `원 위의 점 $A$에서 그은 접선 $AT$와 현 $AB$에 대하여, 원 위의 점 $C$(호 $AB$의 반대쪽)에서 $\\angle ACB = ${th}^{\\circ}$, $\\angle CAB = ${y}^{\\circ}$이다. 접선 $AT$와 현 $AC$가 이루는 각 중 $\\angle B$와 마주 보는 쪽 각의 크기를 구하시오.`, a: `${180 - th - y}${deg}`, x: [`${th}${deg}`, `${y}${deg}`, `${th + y}${deg}`, `${90 - y}${deg}`], h: ['접현각 = 그 각 안의 호에 대한 원주각', '구하는 각은 호 $AC$에 대한 원주각 $\\angle ABC$와 같다', `$\\angle ABC = 180 - ${th} - ${y}$`], s: `$\\angle ABC = ${180 - th - y}^{\\circ}$ → 구하는 각 $= ${180 - th - y}^{\\circ}$`, p: '어느 호에 대한 원주각인지 짝을 잘못 짓는 실수.' }
        : { q: `원 위의 점 $A$에서 그은 접선 $AT$와 현 $AB$가 이루는 각 $\\angle BAT = ${th}^{\\circ}$이다. 호 $AB$ (각 $BAT$ 안쪽의 호)의 반대쪽 원 위의 점 $C$에 대하여 $\\angle ACB$의 크기를 구하시오.`, a: `${th}${deg}`, x: [`${180 - th}${deg}`, `${2 * th}${deg}`, `${90 - th}${deg}`, `${th / 2}${deg}`], h: ['접선과 현이 이루는 각의 성질', '$\\angle BAT = \\angle ACB$', '(이유: 지름을 그어 보면 둘 다 $90^{\\circ}$ − 같은 각)'], s: `$\\angle ACB = \\angle BAT = ${th}^{\\circ}$`, p: '중심각과 혼동해 2배로 계산.' };
});
T('원주각과 호의 길이의 비', { d: 3, rate: 60 }, (R, o) => {
    const p = R.int(1, 5), q = R.int(1, 5), r = R.int(1, 5);
    const t = p + q + r;
    if (180 % t)
        return null;
    const angs = [p, q, r].map(v => 180 * v / t);
    return o.k === 1 ? { q: `원 위의 세 점 $A, B, C$에 대하여 $\\overset{\\frown}{AB} : \\overset{\\frown}{BC} : \\overset{\\frown}{CA} = ${p} : ${q} : ${r}$일 때, $\\triangle ABC$의 세 내각 중 가장 작은 각의 크기를 구하시오.`, a: `${Math.min(...angs)}${deg}`, x: [`${Math.max(...angs)}${deg}`, `${2 * Math.min(...angs)}${deg}`, `${360 / t * Math.min(p, q, r)}${deg}`, `${180 / t}${deg}`], h: ['원 전체 호에 대한 원주각의 합 $= 180^{\\circ}$', '각 원주각은 호의 길이에 비례', `한 단위 $= 180 \\div ${t}$`], s: `$\\angle C : \\angle A : \\angle B = ${p} : ${q} : ${r}$ → 가장 작은 각 $${Math.min(...angs)}^{\\circ}$`, p: '360°를 비로 나누는 실수 (그건 중심각).' }
        : { q: `원 위의 세 점 $A, B, C$에 대하여 $\\overset{\\frown}{AB} : \\overset{\\frown}{BC} : \\overset{\\frown}{CA} = ${p} : ${q} : ${r}$일 때, $\\angle ACB$의 크기를 구하시오. (호는 모두 세 점 중 다른 한 점을 포함하지 않는 호)`, a: `${angs[0]}${deg}`, x: [`${angs[1]}${deg}`, `${angs[2]}${deg}`, `${2 * angs[0]}${deg}`, `${360 / t * p}${deg}`], h: ['$\\angle ACB$는 호 $AB$에 대한 원주각', '세 원주각의 합 $= 180^{\\circ}$ (삼각형 내각)', `$180\\times\\dfrac{${p}}{${t}}$`], s: `$\\angle ACB = 180^{\\circ}\\times\\dfrac{${p}}{${t}} = ${angs[0]}^{\\circ}$`, p: '중심각(360°)으로 비를 계산하는 실수.' };
});
U('중3-2', 'Ⅶ. 통계', '1. 산포도', '조합');
S('편차와 집단의 합성', '편차의 합 $= 0$ → 미지의 편차 구하기\n두 집단 합치기: 전체 평균 $= \\dfrac{n_1m_1 + n_2m_2}{n_1 + n_2}$, 제곱의 평균 $= \\dfrac{n_1(V_1 + m_1^2) + n_2(V_2 + m_2^2)}{n_1 + n_2}$');
T('편차로 분산 구하기', { d: 2, rate: 74, calc: 1 }, (R, o) => {
    const n = R.int(4, 6);
    const dv = Array.from({ length: n - 1 }, () => R.int(-5, 5));
    const x = -sum(dv);
    if (Math.abs(x) > 7)
        return null;
    const all = [...dv, x];
    const V = fr(sum(all.map(d => d * d)), n);
    return o.k === 1 ? { q: `어떤 자료의 편차가 $${dv.join(',\\ ')},\\ x$일 때, $x$의 값과 분산의 합을 구하시오.`, a: V.add(x).tex(), x: [V.tex(), V.sub(x).tex(), fr(sum(all.map(Math.abs)), n).add(x).tex(), V.add(x + 1).tex()], h: ['편차의 합은 0', `$x = ${x}$`, '분산 = (편차)²의 평균'], s: `$x = ${x}$, 분산 $= \\dfrac{${all.map(d => d * d).join('+')}}{${n}} = ${V.tex()}$ → 합 $${V.add(x).tex()}$`, p: '편차의 절댓값 평균(평균편차)과 혼동.' }
        : { q: `어떤 자료의 편차가 $${dv.join(',\\ ')},\\ x$일 때, 이 자료의 분산을 구하시오.`, a: V.tex(), x: [fr(sum(all.map(d => d * d)), n - 1).tex(), fr(sum(all.map(Math.abs)), n).tex(), V.add(1).tex(), `${sum(all.map(d => d * d))}`], h: ['편차의 합은 $0$', `$x = ${x}$`, '분산 $= \\dfrac{(\\text{편차})^2\\text{의 합}}{\\text{개수}}$'], s: `$x = ${x}$\n분산 $= \\dfrac{${all.map(d => d * d).join('+')}}{${n}} = ${V.tex()}$`, p: '$x$를 구하지 않고 나머지만으로 계산하는 실수.' };
});
T('두 집단을 합친 평균과 분산', { d: 4, rate: 40, core: 1 }, (R, o) => {
    const n1 = R.int(2, 8) * 2, n2 = R.int(2, 8) * 2, m1 = R.int(4, 12), m2 = R.int(4, 12), v1 = R.int(1, 9), v2 = R.int(1, 9);
    const N = n1 + n2, M = fr(n1 * m1 + n2 * m2, N);
    const sq = fr(n1 * (v1 + m1 * m1) + n2 * (v2 + m2 * m2), N);
    const V = sq.sub(M.mul(M));
    return o.k === 1 ? { q: `A반 $${n1}$명의 수학 점수의 평균이 $${m1}$점, B반 $${n2}$명의 평균이 $${m2}$점일 때, 두 반 전체의 평균을 구하시오.`, a: `${M.tex()}`, x: [fr(m1 + m2, 2).tex(), M.add(1).tex(), fr(n1 * m2 + n2 * m1, N).tex(), `${m1 + m2}`], h: ['평균 × 인원 = 총점', `총점 $= ${n1}\\times${m1} + ${n2}\\times${m2}$`, `÷ $${N}$`], s: `$\\dfrac{${n1 * m1} + ${n2 * m2}}{${N}} = ${M.tex()}$`, p: '두 평균을 그냥 평균 내는 실수 (인원이 다르면 틀림).' }
        : { q: `A 집단 $${n1}$명의 평균이 $${m1}$, 분산이 $${v1}$이고, B 집단 $${n2}$명의 평균이 $${m2}$, 분산이 $${v2}$일 때, 두 집단 전체의 분산을 구하시오.`, a: V.tex(), x: [fr(n1 * v1 + n2 * v2, N).tex(), fr(v1 + v2, 2).tex(), sq.tex(), V.add(1).tex()], h: ['각 집단의 제곱의 합 $= n(V + m^2)$', `전체 평균 $= ${M.tex()}$`, '분산 $= (\\text{제곱의 평균}) - (\\text{평균})^2$'], s: `제곱의 평균 $= ${sq.tex()}$, 전체 평균 $${M.tex()}$\n분산 $= ${sq.tex()} - \\left(${M.tex()}\\right)^2 = ${V.tex()}$`, p: '분산을 인원 가중평균만 하면 평균 차이에 의한 산포가 빠진다.' };
});
U('중3-2', 'Ⅶ. 통계', '2. 상관관계', '조합');
S('산점도 해석', '산점도: 두 변량의 순서쌍을 좌표평면에 점으로\n대각선 $y = x$ 위쪽: $y > x$, 아래쪽: $y < x$');
T('산점도에서 조건에 맞는 개수', { d: 2, rate: 72 }, (R, o) => {
    const data = [];
    while (data.length < 10) {
        const x = R.int(5, 10) * 10, y = Math.min(100, Math.max(40, x + R.int(-3, 3) * 10));
        data.push([x, y]);
    }
    const k = R.pick([70, 80]);
    const cnt = o.k === 1 ? data.filter(([x, y]) => x >= k && y >= k).length : data.filter(([x, y]) => y > x).length;
    const tbl = data.map(([x, y], i) => `${i + 1}번 (${x}, ${y})`).join(', ');
    return { q: `학생 10명의 (수학 점수, 과학 점수)가 다음과 같다. ${o.k === 1 ? `두 과목 모두 $${k}$점 이상인` : '과학 점수가 수학 점수보다 높은'} 학생 수를 구하시오.\n${tbl}`, a: `${cnt}`, x: [cnt + 1, cnt - 1 < 0 ? cnt + 2 : cnt - 1, 10 - cnt, cnt + 2], h: ['산점도에 점을 찍었다고 생각하자', o.k === 1 ? `$x \\ge ${k}$이고 $y \\ge ${k}$인 영역` : '대각선 $y = x$보다 위쪽 점', '조건을 하나씩 확인'], s: `조건을 만족하는 학생 ${cnt}명`, p: o.k === 1 ? '"이상"에 경계값을 빼는 실수.' : '대각선 위의 점(같은 점수)을 포함하는 실수.' };
});
