import { U, S, T, LG, fr, sum, sg, lead, piTex, deg, svg, lab, TRIPLES } from './core.js';
U('중1-2', 'Ⅵ. 평면도형의 성질', '1. 다각형', '기하');
S('다각형의 내각과 외각', '$n$각형 내각의 합 $= 180^{\\circ}\\times(n-2)$\n외각의 합 $= 360^{\\circ}$\n대각선의 개수 $= \\dfrac{n(n-3)}{2}$\n삼각형의 한 외각 = 이웃하지 않은 두 내각의 합');
T('정다각형의 한 내각', { d: 1, rate: 86, core: 1, calc: 1 }, LG('polygon', 1, 2, 2));
T('외각으로 다각형 찾기·대각선', { d: 2, rate: 74, core: 1 }, LG('polygon', 3, 3, 4));
T('대각선의 개수로 다각형 찾기', { d: 2, rate: 72 }, (R, o) => {
    const n = R.int(5, 15), D = n * (n - 3) / 2;
    if (o.k === 1)
        return { q: `한 꼭짓점에서 그을 수 있는 대각선의 개수가 $${n - 3}$인 다각형의 내각의 크기의 합을 구하시오.`, a: `${180 * (n - 2)}${deg}`, x: [`${180 * (n - 3)}${deg}`, `${180 * n}${deg}`, `${180 * (n - 1)}${deg}`, `${360 * (n - 3)}${deg}`], h: ['한 꼭짓점의 대각선 $n - 3$개', `$n = ${n}$`, '$180^{\\circ}(n-2)$'], s: `$n = ${n}$ → $180^{\\circ}\\times${n - 2} = ${180 * (n - 2)}^{\\circ}$`, p: '$n-3$을 $n$으로 착각.' };
    return { q: `대각선의 개수가 $${D}$인 다각형의 내각의 크기의 합을 구하시오.`, a: `${180 * (n - 2)}${deg}`, x: [`${180 * (n - 1)}${deg}`, `${180 * (n - 3)}${deg}`, `${180 * D}${deg}`, `${180 * n}${deg}`], h: ['$\\dfrac{n(n-3)}{2} = ' + D + '$', `$n(n-3) = ${2 * D}$`, `연속하는 수의 곱 꼴로 찾기 → $n = ${n}$`], s: `$n(n-3) = ${2 * D}$ → $n = ${n}$\n$180^{\\circ}\\times${n - 2} = ${180 * (n - 2)}^{\\circ}$`, p: '2로 나누는 것을 잊는 실수.' };
});
T('삼각형의 외각의 성질', { d: 2, rate: 76, core: 1 }, (R, o) => {
    const x = R.int(10, 30), a = R.int(1, 3), b = R.int(1, 3), c = a + b + R.int(1, 2);
    const ka = R.int(0, 20), kb = R.int(0, 20);
    const kc = a * x + ka + b * x + kb - c * x;
    const A = a * x + ka, B = b * x + kb;
    if (A + B >= 175 || A < 15 || B < 15)
        return null;
    if (o.k === 1) {
        const p = R.int(20, 50), q = R.int(20, 60);
        return { q: `$\\triangle ABC$에서 $\\angle B$의 이등분선과 $\\angle C$의 외각의 이등분선의 교점을 $D$라 하자. $\\angle A = ${2 * p}^{\\circ}$일 때, $\\angle BDC$의 크기를 구하시오.`, a: `${p}${deg}`, x: [`${2 * p}${deg}`, `${90 - p}${deg}`, `${90 + p}${deg}`, `${p + q}${deg}`], h: ['외각의 성질을 두 번 쓰자', '$\\angle ACE = \\angle A + \\angle B$', '$\\angle DCE = \\angle D + \\angle DBC$ → 반으로'], s: `$2\\angle DCE = \\angle A + 2\\angle DBC$, $\\angle DCE = \\angle D + \\angle DBC$\n$\\Rightarrow \\angle D = \\dfrac12\\angle A = ${p}^{\\circ}$`, p: '이등분선 조건을 한쪽에만 적용하는 실수.' };
    }
    return { q: `$\\triangle ABC$에서 $\\angle A = (${lead(a, 'x')} ${sg(ka)})^{\\circ}$, $\\angle B = (${lead(b, 'x')} ${sg(kb)})^{\\circ}$이고, $\\angle C$의 외각의 크기가 $(${c}x ${sg(kc)})^{\\circ}$일 때, $x$의 값을 구하시오.`.replace(' )', ')').replace(' )', ')'), a: `${x}`, x: [x + 5, x - 5, fr(180 - ka - kb - kc, a + b + c).tex(), 2 * x], h: ['외각 = 이웃하지 않은 두 내각의 합', `$${c}x ${sg(kc)} = (${a + b})x + ${ka + kb}$`, '이항'], s: `$${c - a - b}x = ${ka + kb - kc}$ → $x = ${x}$`, p: '외각을 180°에서 빼는 불필요한 계산.' };
});
U('중1-2', 'Ⅵ. 평면도형의 성질', '2. 원과 부채꼴', '기하');
S('부채꼴의 호의 길이와 넓이', '$l = 2\\pi r\\times\\dfrac{x}{360}$, $S = \\pi r^2\\times\\dfrac{x}{360} = \\dfrac12 rl$\n중심각의 크기와 호의 길이·넓이는 정비례 (현의 길이는 정비례하지 않음)');
T('부채꼴의 호의 길이와 넓이', { d: 1, rate: 84, core: 1, calc: 1 }, LG('sector', 1, 2, 3));
T('호의 길이와 넓이로 부채꼴 결정', { d: 3, rate: 60 }, LG('sector', 3, 3, 4));
T('중심각과 호의 길이의 비례', { d: 1, rate: 85 }, (R, o) => {
    const a = R.pick([20, 30, 40, 45, 60, 72]), l = R.int(2, 9), k = R.int(2, 5);
    if (o.k === 1)
        return { q: `한 원에서 중심각의 크기가 $${a}^{\\circ}$인 부채꼴의 넓이가 $${l}\\,\\text{cm}^2$일 때, 중심각의 크기가 $${a * k}^{\\circ}$인 부채꼴의 넓이를 구하시오.`, a: `${l * k}\\,\\text{cm}^2`, x: [`${l * k * k}\\,\\text{cm}^2`, `${l + k}\\,\\text{cm}^2`, `${l * (k + 1)}\\,\\text{cm}^2`, `${l}\\,\\text{cm}^2`], h: ['넓이는 중심각에 정비례', `${k}배`, `$${l}\\times${k}$`], s: `$${l}\\times${k} = ${l * k}$`, p: '넓이를 제곱으로 늘리는 실수 (닮음과 혼동).' };
    return { q: `한 원에서 중심각의 크기가 $${a}^{\\circ}$인 부채꼴의 호의 길이가 $${l}\\,\\text{cm}$일 때, 이 원의 둘레의 길이를 구하시오.`, a: `${fr(l * 360, a).tex()}\\,\\text{cm}`, x: [`${fr(l * 180, a).tex()}\\,\\text{cm}`, `${l * a}\\,\\text{cm}`, `${fr(l * 360, a).add(l).tex()}\\,\\text{cm}`, `${fr(l * a, 360).tex()}\\,\\text{cm}`], h: ['원 전체의 중심각은 $360^{\\circ}$', `$360 \\div ${a} = ${fr(360, a).tex()}$배`, '호의 길이도 같은 배'], s: `$${l}\\times\\dfrac{360}{${a}} = ${fr(l * 360, a).tex()}$`, p: '비례식 방향을 거꾸로 세우는 실수.' };
});
T('색칠한 부분의 넓이', { d: 3, rate: 58, core: 1 }, (R, o) => {
    const r = R.int(1, 5) * 2;
    const form = o.k === 2 ? 2 : o.k;
    const sq = `<rect x="60" y="20" width="160" height="160" fill="#dbe6ff" stroke="#111" stroke-width="1.5"/>`;
    if (form === 0)
        return { q: `한 변의 길이가 $${r}$인 정사각형의 네 꼭짓점을 각각 중심으로 하고 반지름의 길이가 $${r / 2}$인 사분원 4개를 정사각형 안에 그렸다. 정사각형에서 사분원을 제외한 부분의 넓이를 구하시오.`, a: `${r * r} - ${piTex(r * r / 4)}`, x: [`${r * r} - ${piTex(r * r)}`, `${piTex(r * r / 4)}`, `${r * r} - ${piTex(r * r / 16)}`, `${r * r * 2} - ${piTex(r * r / 4)}`], h: ['사분원 4개를 모으면 원 1개', `반지름 $${r / 2}$인 원의 넓이`, '정사각형 − 원'], s: `$${r}^2 - \\pi\\left(${r / 2}\\right)^2 = ${r * r} - ${piTex(r * r / 4)}$`, p: '사분원 하나만 빼는 실수.', fig: { type: 'svg', value: svg(sq + `<path d="M60,20 h80 a80,80 0 0 1 -80,80z M220,20 v80 a80,80 0 0 1 -80,-80z M220,180 h-80 a80,80 0 0 1 80,-80z M60,180 v-80 a80,80 0 0 1 80,80z" fill="#fff" stroke="#111"/>`) } };
    if (form === 1)
        return { q: `한 변의 길이가 $${r}$인 정사각형 $ABCD$ 안에 점 $B$를 중심으로 하는 사분원과 점 $D$를 중심으로 하는 사분원을 그렸다. 두 사분원이 겹치는 부분(나뭇잎 모양)의 넓이를 구하시오.`, a: `${piTex(r * r / 2)} - ${r * r}`, x: [`${piTex(r * r / 4)} - ${r * r / 2}`, `${r * r} - ${piTex(r * r / 4)}`, `${piTex(r * r)} - ${r * r}`, `${piTex(r * r / 2)}`], h: ['사분원 2개의 합 − 정사각형 = 겹친 부분', `사분원 하나 $= ${piTex(r * r / 4)}$`, `$2\\times${piTex(r * r / 4)} - ${r * r}$`], s: `$${piTex(r * r / 2)} - ${r * r}$`, p: '겹친 부분을 두 번 세지 않도록 합 − 전체.', fig: { type: 'svg', value: svg(`<rect x="60" y="20" width="160" height="160" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M60,20 A160,160 0 0 0 220,180 A160,160 0 0 0 60,20z" fill="#dbe6ff" stroke="#111"/>` + lab(52, 16, 'A') + lab(52, 194, 'B') + lab(228, 194, 'C') + lab(228, 16, 'D')) } };
    return { q: `반지름의 길이가 $${r}$인 반원 안에, 지름의 양 끝을 지름으로 하는 반지름 $${r / 2}$인 반원 두 개를 그렸다(큰 반원과 같은 쪽). 큰 반원에서 작은 반원 두 개를 뺀 부분의 둘레의 길이와 넓이를 차례로 구하시오.`, a: `${piTex(2 * r)},\\ ${piTex(r * r / 4)}`, x: [`${piTex(r)},\\ ${piTex(r * r / 4)}`, `${piTex(2 * r)},\\ ${piTex(r * r / 2)}`, `${piTex(2 * r)} + ${2 * r},\\ ${piTex(r * r / 4)}`, `${piTex(r)},\\ ${piTex(r * r / 2)}`], h: ['둘레: 큰 반원 호 + 작은 반원 호 2개', `작은 반원 호의 합 = 큰 반원 호`, `넓이: $\\dfrac12\\pi${r}^2 - 2\\times\\dfrac12\\pi\\left(${r / 2}\\right)^2$`], s: `둘레 $= \\pi\\cdot${r} + 2\\cdot\\pi\\cdot${r / 2} = ${piTex(2 * r)}$\n넓이 $= ${piTex(r * r / 2)} - ${piTex(r * r / 4)} = ${piTex(r * r / 4)}$`, p: '둘레에 지름을 더하는 실수 (지름은 경계가 아님).' };
});
U('중1-2', 'Ⅶ. 입체도형의 성질', '1. 다면체와 회전체', '기하');
S('다면체와 회전체', '$n$각기둥: 면 $n+2$, 모서리 $3n$, 꼭짓점 $2n$\n$n$각뿔: 면 $n+1$, 모서리 $2n$, 꼭짓점 $n+1$\n오일러: $v - e + f = 2$');
T('다면체의 면·모서리·꼭짓점', { d: 1, rate: 85, core: 1 }, (R, o) => {
    const n = R.int(3, 12);
    const kind = R.pick(['기둥', '뿔', '뿔대']);
    const vef = { 기둥: [2 * n, 3 * n, n + 2], 뿔: [n + 1, 2 * n, n + 1], 뿔대: [2 * n, 3 * n, n + 2] }[kind];
    if (o.k === 1) {
        const e = vef[1];
        return { q: `모서리의 개수가 $${e}$인 각${kind}의 꼭짓점의 개수를 $v$, 면의 개수를 $f$라 할 때, $v + f$의 값을 구하시오.`, a: `${vef[0] + vef[2]}`, x: [e + 2, vef[0] + vef[2] + 1, e, vef[0] * 2], h: [`각${kind}의 모서리 $= ${kind === '뿔' ? '2n' : '3n'}$`, `$n = ${n}$`, '오일러 공식으로 검산: $v - e + f = 2$'], s: `$n = ${n}$ → $v = ${vef[0]}$, $f = ${vef[2]}$ → $${vef[0] + vef[2]}$ (= $e + 2$)`, p: '각기둥과 각뿔의 공식을 혼동.' };
    }
    return { q: `${n}각${kind}의 꼭짓점의 개수를 $a$, 모서리의 개수를 $b$, 면의 개수를 $c$라 할 때, $a - b + c$와 $a + b + c$의 값의 합을 구하시오.`, a: `${2 + sum(vef)}`, x: [sum(vef), 2 + sum(vef) + n, sum(vef) - 2, 2 * sum(vef)], h: ['$a - b + c = 2$ (오일러)', `$a = ${vef[0]},\\ b = ${vef[1]},\\ c = ${vef[2]}$`, '합을 계산'], s: `$a - b + c = 2$, $a + b + c = ${sum(vef)}$ → $${2 + sum(vef)}$`, p: '각뿔대 면의 개수를 $n+1$로 착각.' };
});
T('정다면체의 성질', { d: 2, rate: 77 }, (R, o) => {
    const P = [['정사면체', 4, 6, 4, 3, 3], ['정육면체', 8, 12, 6, 4, 3], ['정팔면체', 6, 12, 8, 3, 4], ['정십이면체', 20, 30, 12, 5, 3], ['정이십면체', 12, 30, 20, 3, 5]];
    const a = R.pick(P), b = R.pick(P.filter(x => x !== a));
    if (o.k === 1)
        return { q: `면의 모양이 정삼각형이고 한 꼭짓점에 모인 면의 개수가 $${a[4] === 3 ? a[5] : 5}$인 정다면체의 모서리의 개수를 구하시오.`.replace('$${a[4] === 3 ? a[5] : 5}$', ''), ...(() => { const pick = R.pick(P.filter(x => x[4] === 3)); return { q: `면의 모양이 정삼각형이고 한 꼭짓점에 모인 면의 개수가 $${pick[5]}$인 정다면체의 모서리의 개수를 구하시오.`, a: `${pick[2]}`, x: P.filter(x => x !== pick).map(x => x[2]).concat([pick[1], pick[3]]), h: ['정삼각형 면: 정사면체·정팔면체·정이십면체', `한 꼭짓점의 면 $${pick[5]}$개 → ${pick[0]}`, `모서리 $= \\dfrac{\\text{면 수}\\times3}{2}$`], s: `${pick[0]}: 모서리 $${pick[2]}$`, p: '꼭짓점의 개수와 혼동.' }; })() };
    return { q: `${a[0]}의 꼭짓점의 개수와 ${b[0]}의 면의 개수의 합을 구하시오.`, a: `${a[1] + b[3]}`, x: [a[3] + b[1], a[2] + b[3], a[1] + b[2], a[1] + b[3] + 2], h: ['정다면체 5가지 표를 떠올리자', `${a[0]}: 꼭짓점 $${a[1]}$`, `${b[0]}: 면 $${b[3]}$`], s: `$${a[1]} + ${b[3]} = ${a[1] + b[3]}$`, p: '정팔면체와 정육면체의 꼭짓점·면이 서로 뒤바뀐 관계(쌍대)를 혼동.' };
});
T('회전체와 단면', { d: 2, rate: 73 }, (R, o) => {
    const r = R.int(2, 7), h = R.int(3, 10);
    if (o.k === 1) {
        const [a, b, c] = R.pick(TRIPLES.slice(0, 5));
        return { q: `밑변 $${a}$, 높이 $${b}$인 직각삼각형을 높이를 축으로 하여 1회전 시킬 때 생기는 회전체를 회전축을 포함하는 평면으로 자른 단면의 넓이와 둘레의 길이의 합을 구하시오.`, a: `${a * b + 2 * a + 2 * c}`, x: [a * b / 2 + a + b + c, a * b + 2 * c, 2 * a * b, a * b + a + c], h: ['원뿔이 생긴다', '단면은 이등변삼각형 (밑변 $2\\times' + a + '$, 높이 ' + b + ')', `넓이 $${a * b}$, 둘레 $${2 * a} + 2\\times${c}$`], s: `넓이 $\\dfrac12\\times${2 * a}\\times${b} = ${a * b}$, 둘레 $${2 * a + 2 * c}$ → $${a * b + 2 * a + 2 * c}$`, p: '단면의 밑변을 반지름으로 착각.' };
    }
    return { q: `가로 $${r}$, 세로 $${h}$인 직사각형을 세로를 축으로 하여 1회전 시킬 때 생기는 회전체를 회전축을 포함하는 평면으로 자른 단면의 넓이를 구하시오.`, a: `${2 * r * h}`, x: [r * h, 2 * r * h + 2, piTex(r * r * h), 4 * r * h], h: ['원기둥이 생긴다', '단면은 직사각형', `가로 $2\\times${r}$, 세로 $${h}$`], s: `$${2 * r}\\times${h} = ${2 * r * h}$`, p: '단면의 가로를 반지름 그대로 쓰는 실수.' };
});
U('중1-2', 'Ⅶ. 입체도형의 성질', '2. 입체도형의 겉넓이와 부피', '기하');
S('겉넓이와 부피', '기둥 $V = Sh$, 뿔 $V = \\dfrac13 Sh$\n원뿔 옆넓이 $= \\pi r l$\n구: $S = 4\\pi r^2$, $V = \\dfrac43\\pi r^3$');
T('원기둥의 겉넓이와 부피', { d: 1, rate: 84, core: 1, calc: 1 }, (R, o) => {
    const r = R.int(1, 8), h = R.int(2, 12);
    if (o.k === 1) {
        const V = r * r * h;
        return { q: `부피가 $${piTex(V)}$이고 높이가 $${h}$인 원기둥의 겉넓이를 구하시오.`, a: piTex(2 * r * r + 2 * r * h), x: [piTex(r * r + 2 * r * h), piTex(2 * r * r + r * h), piTex(2 * r * h), piTex(4 * r * r + 2 * r * h)], h: ['$\\pi r^2 h = V$', `$r^2 = ${r * r}$`, '겉넓이 $= 2\\pi r^2 + 2\\pi rh$'], s: `$r = ${r}$ → $${piTex(2 * r * r)} + ${piTex(2 * r * h)} = ${piTex(2 * r * r + 2 * r * h)}$`, p: '밑면을 하나만 더하는 실수.' };
    }
    return { q: `밑면의 반지름의 길이가 $${r}$, 높이가 $${h}$인 원기둥의 겉넓이와 부피를 차례로 구하시오.`, a: `${piTex(2 * r * r + 2 * r * h)},\\ ${piTex(r * r * h)}`, x: [`${piTex(r * r + 2 * r * h)},\\ ${piTex(r * r * h)}`, `${piTex(2 * r * r + r * h)},\\ ${piTex(r * r * h)}`, `${piTex(2 * r * r + 2 * r * h)},\\ ${piTex(2 * r * h)}`, `${piTex(2 * r * h)},\\ ${piTex(r * h)}`], h: ['겉넓이 = 밑넓이 × 2 + 옆넓이', '옆면은 가로 $2\\pi r$, 세로 $h$인 직사각형', '부피 $= \\pi r^2 h$'], s: `겉넓이 $= ${piTex(2 * r * r)} + ${piTex(2 * r * h)}$, 부피 $= ${piTex(r * r * h)}$`, p: '옆넓이를 $\\pi r h$로 계산하는 실수.' };
});
T('원뿔의 겉넓이', { d: 2, rate: 72, core: 1 }, (R, o) => {
    const k = R.int(1, 2);
    const [a, b, c] = R.pick(TRIPLES.slice(0, 5)).map(v => v * k);
    const r = a, h = b, l = c;
    if (o.k === 1) {
        const th = fr(360 * r, l);
        return { q: `밑면의 반지름이 $${r}$, 모선의 길이가 $${l}$인 원뿔의 전개도에서 옆면인 부채꼴의 중심각의 크기를 구하시오.`, a: `${th.tex()}${deg}`, x: [`${fr(360 * l, r).tex()}${deg}`, `${fr(180 * r, l).tex()}${deg}`, `${360 - th.v | 0}${deg}`, `${r * 10}${deg}`], h: ['부채꼴 호의 길이 = 밑면 둘레', `$2\\pi\\cdot${l}\\cdot\\dfrac{x}{360} = 2\\pi\\cdot${r}$`, `$x = 360\\times\\dfrac{${r}}{${l}}$`], s: `$x = ${th.tex()}^{\\circ}$`, p: '반지름과 모선을 뒤바꾸는 실수.' };
    }
    return { q: `밑면의 반지름이 $${r}$, 높이가 $${h}$인 원뿔의 겉넓이를 구하시오.`, a: piTex(r * r + r * l), x: [piTex(r * r + r * h), piTex(r * l), piTex(2 * r * r + r * l), piTex(r * r + 2 * r * l)], h: ['모선의 길이를 먼저 (피타고라스)', `모선 $= \\sqrt{${r}^2 + ${h}^2} = ${l}$`, '옆넓이 $= \\pi r l$'], s: `$${piTex(r * r)} + \\pi\\times${r}\\times${l} = ${piTex(r * r + r * l)}$`, p: '옆넓이에 높이를 쓰는 실수.' };
});
T('구의 겉넓이와 부피', { d: 2, rate: 75 }, (R, o) => {
    const r = R.int(1, 6) * (o.k === 2 ? 3 : 1);
    if (o.k === 1)
        return { q: `반지름의 길이가 $${r}$인 구를 중심을 지나는 평면으로 자른 반구의 겉넓이를 구하시오.`, a: piTex(3 * r * r), x: [piTex(2 * r * r), piTex(4 * r * r), piTex(r * r), piTex(5 * r * r)], h: ['반구 = 구의 겉넓이의 절반 + 단면', `$2\\pi r^2 + \\pi r^2$`, '단면(원)을 빠뜨리지 말자'], s: `$${piTex(2 * r * r)} + ${piTex(r * r)} = ${piTex(3 * r * r)}$`, p: '단면을 빼먹고 $2\\pi r^2$로 답하는 실수.' };
    return { q: `반지름의 길이가 $${r}$인 구의 겉넓이를 $S$, 부피를 $V$라 할 때, $\\dfrac{V}{S}$의 값을 구하시오.`, a: fr(r, 3).tex(), x: [fr(3, r).tex(), `${r}`, fr(r, 4).tex(), fr(4 * r, 3).tex()], h: ['$S = 4\\pi r^2$', '$V = \\dfrac43\\pi r^3$', '나누면 $\\dfrac{r}{3}$'], s: `$\\dfrac{V}{S} = \\dfrac{r}{3} = ${fr(r, 3).tex()}$`, p: '부피 공식 계수 $\\frac43$ 혼동.' };
});
T('뿔의 부피', { d: 2, rate: 74 }, (R, o) => {
    const a = R.int(2, 9), h = R.int(3, 12);
    if (o.k === 1) {
        const b = R.int(2, 6);
        return { q: `한 모서리의 길이가 $${a * 2}$인 정육면체에서 한 꼭짓점에 모인 세 모서리의 중점을 지나는 평면으로 잘라 낸 작은 삼각뿔의 부피를 구하시오.`, a: fr(a * a * a, 6).tex(), x: [fr(a * a * a, 3).tex(), fr(a * a * a, 2).tex(), fr(8 * a * a * a, 6).tex(), `${a * a * a}`], h: ['밑면: 직각이등변삼각형 (변 ' + a + ')', `밑넓이 $= \\dfrac{${a}^2}{2}$`, `높이 $${a}$, $V = \\dfrac13 Sh$`], s: `$\\dfrac13\\times\\dfrac{${a * a}}{2}\\times${a} = ${fr(a * a * a, 6).tex()}$` + (b ? '' : ''), p: '$\\frac13$을 빠뜨리는 실수.' };
    }
    return { q: `밑면이 한 변의 길이가 $${a}$인 정사각형이고 높이가 $${h}$인 사각뿔의 부피를 구하시오.`, a: fr(a * a * h, 3).tex(), x: [`${a * a * h}`, fr(a * a * h, 2).tex(), fr(a * h, 3).tex(), fr(4 * a * h, 3).tex()], h: ['뿔의 부피 = 기둥의 $\\dfrac13$', `밑넓이 $${a * a}$`, `$\\dfrac13\\times${a * a}\\times${h}$`], s: `$${fr(a * a * h, 3).tex()}$`, p: '기둥의 부피로 답하는 실수.' };
});
U('중1-2', 'Ⅷ. 자료의 정리와 해석', '1. 대푯값', '조합');
S('평균·중앙값·최빈값', '평균 = 총합 ÷ 개수\n중앙값: 크기순 가운데 값 (짝수 개면 가운데 두 값의 평균)\n최빈값: 가장 많이 나타난 값 (여러 개일 수 있음)');
T('평균으로 미지수 구하기', { d: 1, rate: 86, core: 1, calc: 1 }, LG('stats-mean', 1, 2, 3));
T('중앙값 구하기', { d: 2, rate: 74 }, LG('stats-mean', 3, 3, 3));
T('최빈값과 중앙값', { d: 2, rate: 73, core: 1 }, (R, o) => {
    const n = R.int(7, 10);
    const md = R.int(3, 9);
    const data = Array.from({ length: n - 3 }, () => R.int(1, 12));
    data.push(md, md, md);
    const counts = {};
    data.forEach(v => (counts[v] = (counts[v] || 0) + 1));
    const mx = Math.max(...Object.values(counts));
    const modes = Object.keys(counts).filter(k => counts[k] === mx).map(Number);
    if (modes.length !== 1)
        return null;
    const s = [...data].sort((a, b) => a - b);
    const med = n % 2 ? fr(s[(n - 1) / 2]) : fr(s[n / 2 - 1] + s[n / 2], 2);
    const show = R.shuffle(data);
    return { q: `다음 자료의 중앙값을 $a$, 최빈값을 $b$라 할 때, $a + b$의 값을 구하시오.\n$$${show.join(',\\ ')}$$`, a: med.add(modes[0]).tex(), x: [med.tex(), fr(modes[0] * 2).tex(), med.add(modes[0] + 1).tex(), fr(sum(data), n).add(modes[0]).tex()], h: ['크기순으로 나열', `자료 ${n}개 → ${n % 2 ? '가운데 한 값' : '가운데 두 값의 평균'}`, '가장 많이 나온 값'], s: `정렬: $${s.join(', ')}$\n$a = ${med.tex()}$, $b = ${modes[0]}$ → $${med.add(modes[0]).tex()}$`, p: '정렬하지 않고 중앙값을 고르는 실수.' };
});
U('중1-2', 'Ⅷ. 자료의 정리와 해석', '2. 자료의 정리와 해석', '조합');
S('도수분포와 상대도수', '상대도수 = (계급의 도수) ÷ (도수의 총합), 합은 $1$\n도수분포표의 평균 = $\\dfrac{\\sum(\\text{계급값}\\times\\text{도수})}{\\text{도수의 총합}}$');
T('상대도수', { d: 1, rate: 87, core: 1, calc: 1 }, (R, o) => {
    const N = R.pick([20, 25, 40, 50]), f = R.int(2, N / 2);
    const r = fr(f, N);
    if (o.k === 1) {
        const N2 = R.pick([40, 50, 80, 100].filter(x => x !== N));
        return { q: `A반 ${N}명 중 어떤 계급의 도수가 $${f}$이고, B반 ${N2}명에서 같은 계급의 상대도수가 A반과 같을 때, B반에서 이 계급의 도수를 구하시오.`, a: r.mul(N2).tex(), x: [`${f}`, r.mul(N2).add(1).tex(), fr(f * N, N2).tex(), r.tex()], h: ['상대도수 = 도수 ÷ 총합', `A반 상대도수 $${r.tex()}$`, `$\\times ${N2}$`], s: `$${r.tex()}\\times${N2} = ${r.mul(N2).tex()}$`, p: '도수를 그대로 비교하는 실수.' };
    }
    return { q: `도수의 총합이 $${N}$인 자료에서 어떤 계급의 상대도수가 $${(f / N).toString()}$일 때, 이 계급의 도수를 구하시오.`, a: `${f}`, x: [f + 1, N - f, f * 2, Math.round(N / f)], h: ['도수 = 상대도수 × 총합', `$${(f / N).toString()}\\times${N}$`, '계산'], s: `$${N}\\times${f / N} = ${f}$`, p: '총합으로 나누는 실수.' };
});
T('도수분포표에서의 평균', { d: 3, rate: 62 }, (R, o) => {
    const w = R.pick([5, 10]), s0 = R.int(1, 6) * w;
    const k = 5;
    const fs = Array.from({ length: k }, () => R.int(1, 9));
    const N = sum(fs);
    const marks = fs.map((_, i) => s0 + w * i + w / 2);
    const tot = sum(marks.map((m, i) => m * fs[i]));
    const mean = fr(tot * 2, N * 2);
    const table = fs.map((f, i) => `$${s0 + w * i}$ 이상 $${s0 + w * (i + 1)}$ 미만: $${f}$`).join('\n');
    return { q: `다음 도수분포표의 평균을 구하시오.\n${table}`, a: mean.tex(), x: [fr(sum(fs.map((f, i) => (s0 + w * i) * f)), N).tex(), mean.add(w).tex(), fr(sum(marks), k).tex(), mean.add(fr(w, 2)).tex()], h: ['계급값 = 계급의 가운데 값', `계급값: $${marks.join(', ')}$`, '(계급값 × 도수)의 합 ÷ 도수의 총합'], s: `$\\dfrac{${marks.map((m, i) => `${m}\\times${fs[i]}`).join('+')}}{${N}} = \\dfrac{${tot}}{${N}} = ${mean.tex()}$`, p: '계급의 시작값을 계급값으로 쓰는 실수.' };
});
T('줄기와 잎 그림 해석', { d: 2, rate: 76 }, (R, o) => {
    const data = [];
    while (data.length < 12) {
        const v = R.int(12, 49);
        if (!data.includes(v))
            data.push(v);
    }
    data.sort((a, b) => a - b);
    const stems = {};
    data.forEach(v => { (stems[Math.floor(v / 10)] ||= []).push(v % 10); });
    const tbl = Object.entries(stems).map(([s, l]) => `${s} | ${l.join(' ')}`).join('\n');
    const k = R.int(2, 5);
    return o.k === 1 ? { q: `다음 줄기와 잎 그림(단위: 점, $1|2$는 12점)에서 $${data[k - 1] + 0}$점 이하인 학생은 전체의 몇 %인지 구하시오.\n${tbl}`, a: `${fr(k * 100, 12).tex()}\\%`, x: [`${fr((k - 1) * 100, 12).tex()}\\%`, `${fr((k + 1) * 100, 12).tex()}\\%`, `${k * 10}\\%`, `${k}\\%`], h: ['전체 학생 수부터', '조건에 맞는 잎 세기', '비율 × 100'], s: `$\\dfrac{${k}}{12}\\times100 = ${fr(k * 100, 12).tex()}\\%$`, p: '줄기를 학생 수로 세는 실수.' }
        : { q: `다음 줄기와 잎 그림(단위: 점, $1|2$는 12점)에서 점수가 높은 쪽에서 $${k}$번째인 학생의 점수와 최저 점수의 차를 구하시오.\n${tbl}`, a: `${data[12 - k] - data[0]}`, x: [data[12 - k], data[11] - data[0], data[12 - k + 1] - data[0], data[12 - k - 1] - data[0]], h: ['잎은 일의 자리', '가장 큰 줄기의 큰 잎부터 세기', `${k}번째: $${data[12 - k]}$`], s: `$${data[12 - k]} - ${data[0]} = ${data[12 - k] - data[0]}$`, p: '줄기를 빼먹고 잎만 읽는 실수.' };
});
