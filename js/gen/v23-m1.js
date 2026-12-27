import { U, S, T, X, fr, gcd, svg, lab, txt, ln, dot, circ, polar, rightMark } from './core.js';
import { u, hm, xs, dec, lcm2, plot, histo, numberLine } from './v23-lib.js';
const V = '2.3';
const form = (o, R) => (o.k === 1 ? 1 : o.k === 2 ? 2 : 0);
U('중1-1', 'Ⅲ. 문자와 식', '2. 일차방정식', '대수');
S('일차방정식의 활용 (v2.3)', '원가·정가: 정가 = 원가 × (1 + 이익률), 판매가 = 정가 × (1 − 할인율), 이익 = 판매가 − 원가\n일의 양: 전체 일을 1로 두고 1시간에 하는 양 = 1/(걸리는 시간)\n과부족: (나누어 준 양) + (남는 양) = (나누어 준 양) − (모자라는 양) 으로 같은 전체량을 두 번 표현');
T('원가·정가·할인 활용', { d: 3, rate: 58, core: 1, since: V, pid: '001' }, (R, o) => {
    const f = form(o);
    if (f === 0) {
        for (let t = 0; t < 60; t++) {
            const x = R.int(2, 30) * 1000, p = R.pick([10, 20, 25, 30, 40, 50]), q = R.pick([5, 10, 15, 20]);
            const P = (x * (100 + p) * (100 - q)) / 10000 - x;
            if (P <= 0 || !Number.isInteger(P))
                continue;
            return { q: `어떤 물건의 원가에 $${p}\\%$의 이익을 붙여 정가를 정한 뒤, 정가에서 $${q}\\%$를 할인하여 팔았더니 $${P}$원의 이익이 생겼다. 이 물건의 원가를 구하시오.`, a: u(x, '원'),
                x: xs(u(x, '원'), [u(Math.round(P / ((p - q) / 100)), '원'), u(Math.round(P / (p / 100)), '원'), u(Math.round(x * (100 + p) / 100), '원'), u(x + 1000, '원')]),
                h: ['원가를 $x$원으로 놓으세요.', `정가 $= \\dfrac{${100 + p}}{100}x$, 판매가 $= \\dfrac{${100 + p}}{100}x \\times \\dfrac{${100 - q}}{100}$`, `(판매가) $-$ (원가) $= ${P}$`],
                s: `원가를 $x$원이라 하면 판매가는 $${dec((100 + p) * (100 - q) / 10000)}x$원\n$${dec((100 + p) * (100 - q) / 10000)}x - x = ${P}$ → $${dec((100 + p) * (100 - q) / 10000 - 1)}x = ${P}$ → $x = ${x}$`,
                p: `이익률 ${p}%와 할인율 ${q}%를 그냥 빼서 ${p - q}%의 이익으로 계산하는 실수 — 할인은 정가에 대한 비율입니다.`, v: { f, p, q, P } };
        }
        return null;
    }
    if (f === 1) {
        for (let t = 0; t < 60; t++) {
            const x = R.int(2, 30) * 1000, p = R.pick([10, 20, 25, 30, 40]), D = R.int(1, 9) * 100;
            const P = (x * p) / 100 - D;
            if (P <= 0 || !Number.isInteger(P))
                continue;
            return { q: `원가에 $${p}\\%$의 이익을 붙여 정가를 정했는데, 팔 때 정가에서 $${D}$원을 깎아 주었더니 $${P}$원의 이익이 남았다. 원가를 구하시오.`, a: u(x, '원'),
                x: xs(u(x, '원'), [u(Math.round((P - D) * 100 / p), '원'), u(Math.round(P * 100 / p), '원'), u(x + D, '원'), u(x - 1000, '원')]),
                h: ['원가를 $x$원, 정가는 $\\dfrac{' + (100 + p) + '}{100}x$원', `이번에는 비율이 아니라 $${D}$원을 정액으로 뺍니다.`, `$\\dfrac{${100 + p}}{100}x - ${D} - x = ${P}$`],
                s: `$\\dfrac{${p}}{100}x - ${D} = ${P}$ → $\\dfrac{${p}}{100}x = ${P + D}$ → $x = ${x}$`, p: '깎아 준 금액을 이익에 더하지 않고 빼는 실수.', v: { f, p, D, P } };
        }
        return null;
    }
    for (let t = 0; t < 80; t++) {
        const q = R.pick([10, 20, 25, 40, 50]), p = R.pick([20, 25, 30, 40, 50, 60, 75, 80, 100]);
        const r = ((100 + p) * (100 - q)) / 100 - 100;
        if (r <= 0 || !Number.isInteger(r))
            continue;
        return { q: `정가에서 $${q}\\%$를 할인하여 팔아도 원가의 $${r}\\%$만큼 이익이 남게 하려고 한다. 원가에 몇 $\\%$의 이익을 붙여 정가를 정해야 하는지 구하시오.`, a: `${p}\\%`,
            x: xs(`${p}\\%`, [`${r + q}\\%`, `${p + 5}\\%`, `${p - 5}\\%`, `${Math.round((r + q) * 1.1)}\\%`]),
            h: ['원가를 $100$으로 놓으면 계산이 간단합니다.', `정가 $= 100 + x$, 할인 후 $= (100 + x) \\times \\dfrac{${100 - q}}{100}$`, `할인 후 가격이 $${100 + r}$이 되어야 합니다.`],
            s: `원가 $100$, 붙이는 이익률 $x\\%$ → $(100 + x) \\times ${dec((100 - q) / 100)} = ${100 + r}$ → $100 + x = ${100 + p}$ → $x = ${p}$`, p: `${r}% + ${q}% = ${r + q}%로 단순히 더하는 실수.`, v: { f, q, r } };
    }
    return null;
});
T('일의 양 활용', { d: 3, rate: 55, core: 1, since: V, pid: '002' }, (R, o) => {
    const f = form(o);
    const PAIRS = [[6, 9], [4, 12], [6, 12], [10, 15], [8, 12], [12, 18], [9, 18], [6, 10], [5, 20], [12, 24], [8, 24], [15, 10]];
    if (f === 0) {
        for (let t = 0; t < 40; t++) {
            const [a, b] = R.pick(PAIRS), tt = R.int(1, 3);
            const rem = fr(1).sub(fr(tt, a).add(fr(tt, b)));
            if (rem.n <= 0)
                continue;
            const extra = rem.mul(a * 60);
            if (extra.d !== 1)
                continue;
            const m = extra.n;
            return { q: `어떤 일을 갑이 혼자 하면 $${a}$시간, 을이 혼자 하면 $${b}$시간이 걸린다. 갑과 을이 함께 $${tt}$시간 동안 일한 뒤 나머지를 갑 혼자 끝냈다. 갑 혼자 일한 시간을 구하시오.`, at: hm(m),
                x: xs(hm(m), [hm(Math.round(rem.mul(b * 60).n / rem.mul(b * 60).d)), hm(m + 20), hm(Math.max(10, m - 20)), hm(a * 60 - tt * 60)]),
                spec: { accept: [`${m}분`, ...(m % 60 ? [] : [`${m / 60}시간`])] },
                h: ['전체 일의 양을 $1$로 놓으세요.', `갑은 1시간에 $\\dfrac{1}{${a}}$, 을은 $\\dfrac{1}{${b}}$만큼 합니다.`, `함께 ${tt}시간 한 뒤 남은 일 $= 1 - ${tt}\\left(\\dfrac1{${a}} + \\dfrac1{${b}}\\right)$`],
                s: `함께 ${tt}시간에 한 일 $= ${fr(tt, a).add(fr(tt, b)).tex()}$, 남은 일 $= ${rem.tex()}$\n갑 혼자: $${rem.tex()} \\div \\dfrac{1}{${a}} = ${rem.mul(a).tex()}$시간 $= ${hm(m)}$`,
                p: '남은 일을 을의 속도로 나누거나, 분 단위 변환(×60)을 빠뜨리는 실수.', v: { f, a, b, tt, m } };
        }
        return null;
    }
    if (f === 1) {
        const P2 = [[6, 3, 2], [12, 4, 3], [10, 15, 6], [20, 30, 12], [6, 12, 4], [12, 6, 4], [30, 20, 12], [24, 12, 8], [18, 9, 6], [36, 12, 9], [15, 10, 6], [40, 10, 8]];
        const [a, b, Tt] = R.pick(P2);
        return { q: `어떤 일을 A가 혼자 하면 $${a}$시간이 걸리고, A와 B가 함께 하면 $${Tt}$시간이 걸린다. B가 혼자 이 일을 하면 몇 시간이 걸리는지 구하시오.`, a: u(b, '시간'),
            x: xs(u(b, '시간'), [u(a - Tt, '시간'), u(a + Tt, '시간'), u(Tt * 2, '시간'), u(b + 2, '시간')]),
            h: ['B가 혼자 하면 $x$시간 걸린다고 놓으세요.', `1시간에 하는 양: A $\\dfrac1{${a}}$, 함께 $\\dfrac1{${Tt}}$`, `$\\dfrac1{${a}} + \\dfrac1x = \\dfrac1{${Tt}}$`],
            s: `$\\dfrac1x = \\dfrac1{${Tt}} - \\dfrac1{${a}} = ${fr(1, Tt).sub(fr(1, a)).tex()}$ → $x = ${b}$`, p: `시간을 그대로 빼서 ${a} − ${Tt} = ${a - Tt}시간이라 하는 실수 — 시간이 아니라 1시간에 하는 양을 빼야 합니다.`, v: { f, a, Tt } };
    }
    for (let t = 0; t < 60; t++) {
        const [a, b] = R.pick(PAIRS), t1 = R.int(1, Math.max(1, a - 2));
        const rem = fr(1).sub(fr(t1, a));
        if (rem.n <= 0)
            continue;
        const tog = rem.div(fr(1, a).add(fr(1, b))).mul(60);
        if (tog.d !== 1 || tog.n <= 0)
            continue;
        const m = tog.n;
        return { q: `수조를 가득 채우는 데 A관만으로는 $${a}$시간, B관만으로는 $${b}$시간이 걸린다. 처음 $${t1}$시간은 A관만 열고, 그 뒤 두 관을 함께 열어 가득 채웠다. 두 관을 함께 연 시간을 구하시오.`, at: hm(m), spec: { accept: [`${m}분`, ...(m % 60 ? [] : [`${m / 60}시간`])] },
            x: xs(hm(m), [hm(Math.round(rem.mul(a * 60).n / rem.mul(a * 60).d)), hm(m + 30), hm(Math.max(10, m - 30)), hm(Math.round((60 * a * b) / (a + b)))]),
            h: ['수조 전체를 $1$로 놓으세요.', `A관만 ${t1}시간 → 채운 양 $\\dfrac{${t1}}{${a}}$`, '남은 양 ÷ (두 관이 1시간에 채우는 양)'],
            s: `남은 양 $= 1 - \\dfrac{${t1}}{${a}} = ${rem.tex()}$, 함께 1시간에 $${fr(1, a).add(fr(1, b)).tex()}$\n$${rem.tex()} \\div ${fr(1, a).add(fr(1, b)).tex()} = ${tog.div(60).tex()}$시간 $= ${hm(m)}$`,
            p: '처음부터 함께 연 것으로 계산하는 실수.', v: { f, a, b, t1, m } };
    }
    return null;
});
T('과부족 활용', { d: 3, rate: 60, core: 1, since: V, pid: '003' }, (R, o) => {
    const f = form(o);
    for (let t = 0; t < 60; t++) {
        const n = R.int(4, 15), a = R.int(2, 6), b = a + R.int(1, 3);
        if (f === 2) {
            const d = R.int(1, b - 1), total = b * (n - 1) + d, r = total - a * n;
            if (r <= 0)
                continue;
            return { q: `사탕을 학생들에게 나누어 주는데, 한 명에게 $${a}$개씩 주면 $${r}$개가 남고, $${b}$개씩 주면 마지막 한 명은 $${d}$개밖에 받지 못한다. 사탕은 모두 몇 개인지 구하시오.`, a: u(total, '개'),
                x: xs(u(total, '개'), [u(a * n + r + b, '개'), u(n, '개'), u(total - a, '개'), u(b * n + d, '개'), u(b * n, '개')]),
                h: ['학생 수를 $x$명으로 놓으세요.', `${a}개씩: 사탕 $= ${a}x + ${r}$`, `${b}개씩: 앞의 $(x - 1)$명은 ${b}개, 마지막 한 명은 ${d}개 → $${b}(x - 1) + ${d}$`],
                s: `$${a}x + ${r} = ${b}(x - 1) + ${d}$ → $${b - a}x = ${r + b - d}$ → $x = ${n}$\n사탕 $= ${a}\\times${n} + ${r} = ${total}$개`, p: `마지막 한 명이 받은 ${d}개를 '${b - d}개 모자란다'로 바꾸지 못하는 실수.`, v: { f, a, r, b, d } };
        }
        const r = R.int(1, 12), s = (b - a) * n - r;
        if (s <= 0 || s > 20)
            continue;
        const total = a * n + r;
        const base = `한 명에게 $${a}$개씩 나누어 주면 $${r}$개가 남고, $${b}$개씩 나누어 주면 $${s}$개가 모자란다.`;
        if (f === 0)
            return { q: `공책을 학생들에게 나누어 주려고 한다. ${base} 학생은 몇 명인지 구하시오.`, a: u(n, '명'),
                x: xs(u(n, '명'), [u(Math.abs(r - s) / (b - a) | 0 || n + 1, '명'), u(n + 1, '명'), u(n - 1, '명'), u(r + s, '명'), u(total, '명')]),
                h: ['학생 수를 $x$명으로 놓고 공책 수를 두 가지로 나타내세요.', `$${a}x + ${r}$ 과 $${b}x - ${s}$`, '두 식이 같은 공책 수입니다.'],
                s: `$${a}x + ${r} = ${b}x - ${s}$ → $${b - a}x = ${r + s}$ → $x = ${n}$`, p: '남는 양과 모자라는 양의 부호를 같게 두는 실수 ($+$와 $-$).', v: { f, a, r, b, s } };
        return { q: `귤을 학생들에게 나누어 주려고 한다. ${base} 귤은 모두 몇 개인지 구하시오.`, a: u(total, '개'),
            x: xs(u(total, '개'), [u(n, '개'), u(b * n + s, '개'), u(a * n - r, '개'), u(total + a, '개')]),
            h: ['먼저 학생 수를 구하세요.', `$${a}x + ${r} = ${b}x - ${s}$`, '귤 수 $=$ (학생 수) × ' + a + ' + ' + r],
            s: `학생 수 $x = ${n}$ → 귤 $= ${a}\\times${n} + ${r} = ${total}$개`, p: '학생 수를 구하고 멈추는 실수 — 묻는 것은 귤의 개수입니다.', v: { f, a, r, b, s } };
    }
    return null;
});
X('T11-32-06', { pid: '004', name: '늦고 이른 도착 시각', d: 3, rate: 52 }, R => {
    const f = R.int(0, 2);
    for (let t = 0; t < 200; t++) {
        const v1 = R.pick([3, 4, 5, 6]), v2 = v1 + R.pick([1, 2, 3, 4, 6]), D = R.int(1, 12);
        const t1 = (D * 60) / v1, t2 = (D * 60) / v2;
        if (!Number.isInteger(t1) || !Number.isInteger(t2))
            continue;
        const T0 = R.int(t2 + 1, t1 - 1);
        const L = t1 - T0, E = T0 - t2;
        if (L < 2 || E < 2 || L > 40 || E > 40)
            continue;
        const base = `집에서 약속 장소까지 시속 $${v1}\\,\\text{km}$로 걸으면 약속 시각보다 $${L}$분 늦고, 시속 $${v2}\\,\\text{km}$로 걸으면 $${E}$분 일찍 도착한다. (두 경우 출발 시각은 같다.)`;
        if (f === 0)
            return { q: `${base} 집에서 약속 장소까지의 거리를 구하시오.`, a: u(D, 'km'), x: xs(u(D, 'km'), [u(D + 1, 'km'), u(Math.max(1, D - 1), 'km'), u(L + E, 'km'), u(D * 2, 'km')]),
                h: ['거리를 $x\\,\\text{km}$로 놓고 걸리는 시간을 각각 식으로', '분은 시간으로 바꿔야 합니다 ($\\dfrac{분}{60}$).', `$\\dfrac{x}{${v1}} - \\dfrac{x}{${v2}} = \\dfrac{${L + E}}{60}$`],
                s: `두 경우 걸린 시간의 차는 $${L} + ${E} = ${L + E}$분\n$\\dfrac{x}{${v1}} - \\dfrac{x}{${v2}} = \\dfrac{${L + E}}{60}$ → $x = ${D}$`, p: `늦은 시간과 이른 시간을 빼서 ${Math.abs(L - E)}분 차이로 계산하는 실수.`, v: { f, v1, v2, L, E } };
        if (f === 1)
            return { q: `${base} 집을 출발해 약속 시각에 맞춰 도착하려면 몇 분 동안 가야 하는지 구하시오.`, a: u(T0, '분'), x: xs(u(T0, '분'), [u(t1, '분'), u(t2, '분'), u(T0 + 5, '분'), u(Math.round((t1 + t2) / 2) === T0 ? T0 - 5 : Math.round((t1 + t2) / 2), '분')]),
                h: ['먼저 거리를 구하세요.', `거리 $x$: $\\dfrac{x}{${v1}} - \\dfrac{x}{${v2}} = \\dfrac{${L + E}}{60}$`, `시속 ${v1}km로 걸린 시간에서 늦은 ${L}분을 빼면 약속까지 남은 시간`],
                s: `거리 $= ${D}\\,\\text{km}$, 시속 ${v1}km로 ${t1}분 → 약속까지 $${t1} - ${L} = ${T0}$분`, p: '두 속력의 평균으로 걸린 시간을 구하는 실수.', v: { f, v1, v2, L, E } };
        const vv = (D * 60) / T0;
        if (!Number.isInteger(vv))
            continue;
        return { q: `${base} 약속 시각에 정확히 도착하려면 시속 몇 km로 걸어야 하는지 구하시오.`, a: u(vv, 'km/h').replace('km/h', 'km/h'), x: xs(u(vv, 'km/h'), [u((v1 + v2) / 2, 'km/h'), u(vv + 1, 'km/h'), u(vv - 1, 'km/h'), u(v2 - 1 === vv ? v2 + 1 : v2 - 1, 'km/h')]),
            h: ['거리와 약속까지 남은 시간을 차례로 구하세요.', `거리 $= ${D}\\,\\text{km}$가 나오는지 확인`, '(속력) = (거리) ÷ (시간)'],
            s: `거리 $${D}\\,\\text{km}$, 약속까지 $${T0}$분 $= ${fr(T0, 60).tex()}$시간\n속력 $= ${D} \\div ${fr(T0, 60).tex()} = ${vv}$`, p: '두 속력의 평균을 답하는 실수 — 평균 속력은 시간 기준으로 계산합니다.', v: { f, v1, v2, L, E } };
    }
    return null;
});
X('T11-21-01', { pid: '005', name: '수직선 위 두 점의 가운데', d: 2, rate: 78 }, R => {
    const f = R.int(0, 2);
    for (let t = 0; t < 40; t++) {
        const a = R.int(-12, 4), b = R.int(a + 2, 12);
        if ((a + b) % 2)
            continue;
        const m = (a + b) / 2;
        if (f === 0)
            return { q: `수직선 위에서 $${a}$을 나타내는 점과 $${b}$를 나타내는 점으로부터 같은 거리에 있는 점이 나타내는 수를 구하시오.`, a: `${m}`, x: xs(m, [b - a, (b - a) / 2, -m, m + 1, a + b]), fig: numberLine([[a, 'A'], [b, 'B']], Math.min(a, -1) - 1, Math.max(b, 1) + 1),
                h: ['같은 거리에 있는 점은 두 점의 한가운데입니다.', '두 점 사이 거리의 절반만큼 왼쪽 점에서 이동'], s: `두 점 사이 거리 $${b - a}$, 절반 $${(b - a) / 2}$ → $${a} + ${(b - a) / 2} = ${m}$`, p: '두 점 사이 거리의 절반을 답하는 실수.', v: { f, a, b } };
        if (f === 1)
            return { q: `수직선 위의 두 점 $A$, $B$의 한가운데 점 $M$이 $${m}$을 나타낸다. 점 $A$가 $${a}$를 나타낼 때, 점 $B$가 나타내는 수를 구하시오.`, a: `${b}`, x: xs(b, [m - a, 2 * m + a, a - m, -b, m + (m - a) + 1]),
                h: ['$M$에서 $A$까지의 거리를 먼저 구하세요.', '$B$는 $M$에서 같은 거리만큼 반대쪽'], s: `$\\overline{AM} = ${m} - (${a}) = ${m - a}$ → $B = ${m} + ${m - a} = ${b}$`, p: '거리만 구하고 위치(수)로 바꾸지 않는 실수.', v: { f, a, m } };
        return { q: `수직선 위에서 $${a}$과 $${b}$로부터 같은 거리에 있는 점을 $M$이라 할 때, 점 $M$과 $${a}$을 나타내는 점 사이의 거리를 구하시오.`, a: `${(b - a) / 2}`, x: xs((b - a) / 2, [m, b - a, Math.abs(m), (b - a) / 2 + 1]),
            h: ['$M$이 나타내는 수를 먼저 구하세요.', '거리는 두 수의 차의 절댓값'], s: `$M = ${m}$, 거리 $= |${m} - (${a})| = ${(b - a) / 2}$`, p: '$M$이 나타내는 수를 거리로 답하는 실수.', v: { f, a, b } };
    }
    return null;
});
X('T11-22-01', { pid: '006', name: '잘못 계산한 결과에서 바른 답', d: 2, rate: 70 }, R => {
    const f = R.int(0, 2), c = R.nz(-9, 9), r = R.int(-15, 15);
    const P = n => (n < 0 ? `(${n})` : `${n}`);
    if (f === 0) {
        const x = r - c, ok = x - c;
        return { q: `어떤 수에서 $${P(c)}$를 빼야 할 것을 잘못하여 더했더니 $${r}$이 되었다. 바르게 계산한 값을 구하시오.`, a: `${ok}`, x: xs(ok, [x, r + c, -ok, r - c + c, x + c]),
            h: ['어떤 수를 $x$로 놓고 잘못한 계산을 식으로', `$x + ${P(c)} = ${r}$`, '구한 $x$로 바른 계산'], s: `$x = ${r} - ${P(c)} = ${x}$, 바른 계산 $${x} - ${P(c)} = ${ok}$`, p: '어떤 수 $x$를 구하고 멈추는 실수.', v: { f, c, r } };
    }
    if (f === 1) {
        const x = r + c, ok = x + c;
        return { q: `어떤 수에 $${P(c)}$를 더해야 할 것을 잘못하여 뺐더니 $${r}$이 되었다. 바르게 계산한 값을 구하시오.`, a: `${ok}`, x: xs(ok, [x, r - c, -ok, r, ok + 1]),
            h: ['어떤 수를 $x$로 놓으세요.', `$x - ${P(c)} = ${r}$`, '바른 계산은 더하기'], s: `$x = ${r} + ${P(c)} = ${x}$, 바른 계산 $${x} + ${P(c)} = ${ok}$`, p: '음수를 빼면 더한 것과 같음을 놓치는 실수.', v: { f, c, r } };
    }
    const k = R.pick([-4, -3, -2, 2, 3, 4]), x = R.nz(-6, 6) * k, wrong = x / k, ok = x * k;
    return { q: `어떤 수에 $${P(k)}$를 곱해야 할 것을 잘못하여 나누었더니 $${wrong}$이 되었다. 바르게 계산한 값을 구하시오.`, a: `${ok}`, x: xs(ok, [x, wrong * k, -ok, wrong / k, ok + k]),
        h: ['어떤 수 $x$: $x \\div ' + P(k) + ' = ' + wrong + '$', '$x$를 구한 뒤 곱하기'], s: `$x = ${wrong}\\times${P(k)} = ${x}$, 바른 계산 $${x}\\times${P(k)} = ${ok}$`, p: '어떤 수를 답으로 쓰는 실수.', v: { f, k, wrong } };
});
T('항등식이 될 조건', { d: 2, rate: 66, since: V, pid: '007' }, (R, o) => {
    const f = form(o);
    if (f === 0) {
        const p = R.pick([2, 3, 4, 5, -2, -3]), qv = R.nz(-6, 6), rr = R.nz(-8, 9);
        const a = rr - p, b = -p * qv;
        if (a === 0)
            return null;
        return { q: `등식 $${p}(x ${qv < 0 ? '+' : '-'} ${Math.abs(qv)}) + ax = ${rr}x + b$가 $x$에 대한 항등식일 때, 상수 $a$, $b$에 대하여 $a + b$의 값을 구하시오.`, a: `${a + b}`,
            x: xs(a + b, [a - b, rr + p * qv, a + p * qv, rr - b, a * b]), h: ['항등식: 모든 $x$에 대해 성립 → 양변의 같은 차수 계수가 같다', `좌변 정리: $(${p} + a)x ${-p * qv < 0 ? '-' : '+'} ${Math.abs(p * qv)}$`, '$x$의 계수끼리, 상수항끼리 비교'],
            s: `좌변 $= (${p} + a)x + (${-p * qv})$\n$${p} + a = ${rr}$ → $a = ${a}$, $b = ${b}$ → $a + b = ${a + b}$`, p: '괄호를 풀 때 상수항의 부호를 잘못 처리하는 실수.', v: { f, p, qv, rr } };
    }
    if (f === 1) {
        const a = R.int(2, 5), c = R.int(1, 7), d = R.int(1, 4);
        const right = `${a}(x + ${c}) = ${a}x + ${a * c}`;
        const wrongs = [`${a}(x + ${c}) = ${a}x + ${c}`, `${a}x + ${a * c} = ${a * c}x + ${a}`, `${a}x - ${d} = ${a}x + ${d}`, `x + ${c} = ${a}x + ${a * c}`, `${a}(x - ${c}) = ${a}x + ${a * c}`];
        return { q: '다음 중 $x$에 대한 항등식인 것을 고르시오.', at: `$${right}$`, x: wrongs.map(w => `$${w}$`), choiceOnly: true,
            h: ['항등식은 $x$에 어떤 수를 넣어도 항상 참인 등식', '양변을 정리해 같은 식이 되는지 확인'], s: `$${right}$: 좌변을 전개하면 우변과 같은 식 → 항등식\n나머지는 특정한 $x$에서만 참이거나 항상 거짓`, p: '$x = 0$ 같은 한 값만 넣어 보고 판단하는 실수.', v: { f, a, c } };
    }
    const p = R.pick([2, 3, 4]), bb = R.nz(-5, 6), q2 = R.nz(-4, 5), m = p * bb, a = p + q2;
    return { q: `등식 $ax ${m < 0 ? '-' : '+'} ${Math.abs(m)} = ${p}(x + b) ${q2 < 0 ? '-' : '+'} ${Math.abs(q2)}x$가 $x$에 대한 항등식일 때, 상수 $a$, $b$에 대하여 $a - b$의 값을 구하시오.`, a: `${a - bb}`,
        x: xs(a - bb, [a + bb, p - bb, a - m, q2 - bb]), h: ['우변을 전개해 정리', `$x$의 계수: $a = ${p} + (${q2})$`, `상수항: $${m} = ${p}b$`],
        s: `우변 $= (${p} + ${q2 < 0 ? `(${q2})` : q2})x + ${p}b$ → $a = ${a}$, $${p}b = ${m}$ → $b = ${bb}$ → $a - b = ${a - bb}$`, p: '우변의 $x$항을 하나만 보고 계수를 비교하는 실수.', v: { f, p, m, q2 } };
});
T('등식의 성질', { d: 1, rate: 80, since: V, pid: '065' }, (R, o) => {
    const f = form(o);
    const [A, B] = R.pick([['a', 'b'], ['x', 'y'], ['m', 'n']]);
    const c = R.pick(['c', 'k', 'd']);
    if (f === 0) {
        const n = R.int(2, 9);
        return { q: `$${A} = ${B}$일 때, 다음 중 항상 성립한다고 할 수 없는 것을 고르시오.`, at: `$${A} \\div 0 = ${B} \\div 0$`, choiceOnly: true,
            x: [`$${A} + ${n} = ${B} + ${n}$`, `$${A} - ${c} = ${B} - ${c}$`, `$${A} \\times 0 = ${B} \\times 0$`, `$\\dfrac{${A}}{${n}} = \\dfrac{${B}}{${n}}$`, `$${n} - ${A} = ${n} - ${B}$`],
            h: ['등식의 양변에 같은 수를 더하거나 빼거나 곱해도 등식은 성립합니다.', '나눌 때는 조건이 하나 붙습니다.'], s: '양변을 같은 수로 나눌 때는 $0$이 아닌 수로 나누어야 합니다. $0$으로 나누는 것은 정의되지 않습니다.', p: '$0$을 곱하는 것과 $0$으로 나누는 것을 혼동하는 실수.', v: { f } };
    }
    if (f === 1) {
        return { q: '다음 중 옳지 않은 것을 고르시오.', at: `$${A}${c} = ${B}${c}$이면 $${A} = ${B}$이다.`, choiceOnly: true,
            x: [`$${A} = ${B}$이면 $${A}${c} = ${B}${c}$이다.`, `$${A} = ${B}$이면 $${A} + ${c} = ${B} + ${c}$이다.`, `$${A} - ${c} = ${B} - ${c}$이면 $${A} = ${B}$이다.`, `$\\dfrac{${A}}{3} = \\dfrac{${B}}{3}$이면 $${A} = ${B}$이다.`],
            h: ['반례를 찾아보세요: 어떤 값을 넣으면 앞은 참인데 뒤는 거짓일까요?', `$${c} = 0$인 경우를 생각해 보세요.`], s: `$${c} = 0$이면 $${A} = 1$, $${B} = 2$일 때도 $${A}${c} = ${B}${c} = 0$이지만 $${A} \\ne ${B}$ → 항상 옳다고 할 수 없습니다.`, p: '양변을 $c$로 나눌 수 있다고 생각하는 실수 ($c = 0$ 가능).', v: { f } };
    }
    const a = R.int(2, 7), b = R.int(1, 9), x0 = R.int(1, 9), r = a * x0 - b;
    return { q: `일차방정식 $${a}x - ${b} = ${r}$을 다음과 같이 풀었다. ㉠에서 이용한 등식의 성질을 고르시오.\n$${a}x - ${b} = ${r}$ ⟶㉠ $${a}x = ${r + b}$ ⟶㉡ $x = ${x0}$`, at: `양변에 ${b}을 더한다.`, choiceOnly: true,
        x: [`양변에서 ${b}을 뺀다.`, `양변에 ${a}을 곱한다.`, `양변을 ${a}로 나눈다.`, `양변에 ${r}을 더한다.`],
        h: ['㉠ 전후로 무엇이 사라졌는지 보세요.', `좌변의 $-${b}$를 없애려면?`], s: `㉠: 양변에 $${b}$을 더함 ($-${b} + ${b} = 0$)\n㉡: 양변을 $${a}$로 나눔`, p: '이항을 "부호를 바꿔 넘긴다"로만 외워 어떤 성질인지 말하지 못하는 실수.', v: { f, a, b } };
});
X('T11-31-02', { pid: '008', name: '정리한 식의 계수와 상수항', d: 2, rate: 72 }, R => {
    const f = R.int(0, 2);
    if (f === 0) {
        const a = R.nz(-6, 6), b = R.nz(-9, 9), c = R.pick([1, 3, 5]), d = R.pick([2, 3, 4]);
        if (gcd(c, d) !== 1)
            return null;
        const co = fr(a).sub(fr(c, d));
        const sum = co.add(b);
        return { q: `일차식 $${a}x ${b < 0 ? '-' : '+'} ${Math.abs(b)} - \\dfrac{${c === 1 ? '' : c}x}{${d}}$를 간단히 했을 때, $x$의 계수와 상수항의 합을 구하시오.`, a: sum.tex(), x: xs(sum.tex(), [fr(a).add(fr(c, d)).add(b).tex(), co.tex(), fr(a - c).add(b).tex(), co.sub(b).tex()]),
            h: ['$x$항끼리 모으세요: $' + a + 'x$와 $-\\dfrac{' + c + '}{' + d + '}x$', '상수항은 그대로'], s: `$x$의 계수 $= ${a} - ${fr(c, d).tex()} = ${co.tex()}$, 상수항 $= ${b}$\n합 $= ${sum.tex()}$`, p: '분수 꼴 항의 계수를 $\\frac1{' + d + '}$ 대신 $' + c + '$로 보는 실수.', v: { f, a, b, c, d } };
    }
    const p = R.nz(-5, 5), q = R.nz(-7, 7), r = R.pick([2, 3, 4]), s2 = R.nz(-5, 5), t2 = R.nz(-7, 7), w = R.pick([2, 3, 6]);
    const co = fr(p, r).sub(fr(s2, w)), cst = fr(q, r).sub(fr(t2, w));
    if (f === 1)
        return { q: `$\\dfrac{${p}x ${q < 0 ? '-' : '+'} ${Math.abs(q)}}{${r}} - \\dfrac{${s2}x ${t2 < 0 ? '-' : '+'} ${Math.abs(t2)}}{${w}}$를 간단히 했을 때 $x$의 계수를 구하시오.`, a: co.tex(), x: xs(co.tex(), [fr(p, r).add(fr(s2, w)).tex(), fr(p - s2, r + w).tex(), cst.tex(), fr(p - s2, Math.max(r, w)).tex()]),
            h: ['분모의 최소공배수로 통분하세요.', '두 번째 분수 앞의 $-$가 분자 전체에 걸립니다.'], s: `$x$의 계수 $= \\dfrac{${p}}{${r}} - \\dfrac{${s2}}{${w}} = ${co.tex()}$`, p: '뒤 분수의 분자 중 $x$항에만 $-$를 적용하는 실수.', v: { f, p, r, s2, w } };
    return { q: `$\\dfrac{${p}x ${q < 0 ? '-' : '+'} ${Math.abs(q)}}{${r}} - \\dfrac{${s2}x ${t2 < 0 ? '-' : '+'} ${Math.abs(t2)}}{${w}}$를 간단히 했을 때 상수항을 구하시오.`, a: cst.tex(), x: xs(cst.tex(), [fr(q, r).add(fr(t2, w)).tex(), co.tex(), fr(q - t2, r + w).tex(), fr(q, r).tex()]),
        h: ['상수항만 모으세요.', '뒤 분수의 상수항 부호에 주의'], s: `상수항 $= \\dfrac{${q}}{${r}} - \\dfrac{${t2}}{${w}} = ${cst.tex()}$`, p: '두 번째 분수의 상수항에 $-$를 적용하지 않는 실수.', v: { f, q, r, t2, w } };
});
X('T11-32-01', { pid: '066', name: '비례식으로 세운 방정식', d: 2, rate: 74 }, R => {
    const f = R.int(0, 2);
    for (let t = 0; t < 60; t++) {
        const x = R.int(-6, 12), a = R.nz(-5, 6), b = R.int(2, 12), d = R.int(2, 9);
        const c = ((x + a) * d) / b;
        if (!Number.isInteger(c) || c <= 0 || x + a <= 0)
            continue;
        if (f === 0)
            return { q: `비례식 $(x ${a < 0 ? '-' : '+'} ${Math.abs(a)}) : ${b} = ${c} : ${d}$를 만족시키는 $x$의 값을 구하시오.`, a: `${x}`, x: xs(x, [x + 2 * a, (b * c) / d, (c * d) / b - a, x + 1]),
                h: ['(외항의 곱) = (내항의 곱)', `$${d}(x ${a < 0 ? '-' : '+'} ${Math.abs(a)}) = ${b}\\times${c}$`], s: `$${d}(x ${a < 0 ? '-' : '+'} ${Math.abs(a)}) = ${b * c}$ → $x ${a < 0 ? '-' : '+'} ${Math.abs(a)} = ${(b * c) / d}$ → $x = ${x}$`, p: '외항과 내항을 섞어 곱하는 실수.', v: { f, a, b, c, d } };
        if (f === 1)
            return { q: `비례식 $${b} : (x ${a < 0 ? '-' : '+'} ${Math.abs(a)}) = ${d} : ${c}$를 만족시키는 $x$의 값을 구하시오.`, a: `${x}`, x: xs(x, [x + 2 * a, (b * d) / c, x - 1, -x]),
                h: ['내항: $(x ' + (a < 0 ? '-' : '+') + ' ' + Math.abs(a) + ')$와 $' + d + '$, 외항: $' + b + '$와 $' + c + '$', '$' + b + '\\times' + c + ' = ' + d + '(x ' + (a < 0 ? '-' : '+') + ' ' + Math.abs(a) + ')$'], s: `$${b * c} = ${d}(x ${a < 0 ? '-' : '+'} ${Math.abs(a)})$ → $x = ${x}$`, p: '미지수가 내항에 있을 때 외항끼리 곱하는 것을 빠뜨리는 실수.', v: { f, a, b, c, d, inv: 1 } };
        const p = R.int(2, 6), q = R.int(-5, 9), n = R.int(1, 7);
        const L = p * x + q, Rr = x + n;
        if (L <= 0 || Rr <= 0)
            continue;
        const gg = gcd(L, Rr), A1 = L / gg, A2 = Rr / gg;
        if (A1 > 15 || A2 > 15 || A2 * p === A1)
            continue;
        return { q: `비례식 $(${p}x ${q < 0 ? '-' : '+'} ${Math.abs(q)}) : (x + ${n}) = ${A1} : ${A2}$를 만족시키는 $x$의 값을 구하시오.`, a: `${x}`, x: xs(x, [x + 1, x - 1, -x, x + n]),
            h: ['외항의 곱과 내항의 곱을 같게 놓으세요.', `$${A2}(${p}x ${q < 0 ? '-' : '+'} ${Math.abs(q)}) = ${A1}(x + ${n})$`], s: `$${A2 * p}x ${A2 * q < 0 ? '-' : '+'} ${Math.abs(A2 * q)} = ${A1}x + ${A1 * n}$ → $${A2 * p - A1}x = ${A1 * n - A2 * q}$ → $x = ${x}$`, p: '분배법칙을 한쪽에만 적용하는 실수.', v: { f, p, q, n, A1, A2 } };
    }
    return null;
});
X('T11-32-07', { pid: '069', name: '두 자리 수의 자릿수', d: 3, rate: 62 }, R => {
    const f = R.int(0, 2);
    for (let t = 0; t < 80; t++) {
        const T0 = R.int(1, 9), U0 = R.int(0, 9);
        const N = 10 * T0 + U0;
        if (f === 0) {
            const d = T0 - U0, s = T0 + U0;
            if (d <= 0)
                continue;
            return { q: `두 자리 자연수에서 십의 자리 숫자가 일의 자리 숫자보다 $${d}$만큼 크고, 각 자리 숫자의 합은 $${s}$이다. 이 자연수를 구하시오.`, a: `${N}`, x: xs(N, [10 * U0 + T0, N + 9, N - 9, s * 10 + d]),
                h: ['일의 자리 숫자를 $x$로 놓으면 십의 자리 숫자는?', `$x + (x + ${d}) = ${s}$`], s: `일의 자리 $x$: $2x + ${d} = ${s}$ → $x = ${U0}$, 십의 자리 $${T0}$ → $${N}$`, p: '십의 자리와 일의 자리를 바꿔 쓰는 실수.', v: { f, d, s } };
        }
        if (f === 1) {
            const s = T0 + U0, D = 9 * (U0 - T0);
            if (D <= 0)
                continue;
            return { q: `각 자리 숫자의 합이 $${s}$인 두 자리 자연수가 있다. 이 수의 십의 자리 숫자와 일의 자리 숫자를 바꾼 수는 처음 수보다 $${D}$만큼 크다. 처음 수를 구하시오.`, a: `${N}`, x: xs(N, [10 * U0 + T0, N + D / 9, s * 10 - U0, N + 1]),
                h: ['십의 자리 숫자를 $x$로 놓으면 일의 자리는 $' + s + ' - x$', '바꾼 수 − 처음 수 $= 9 \\times$ (일의 자리 − 십의 자리)'], s: `$10(${s} - x) + x - \\{10x + (${s} - x)\\} = ${D}$ → $x = ${T0}$ → 처음 수 $${N}$`, p: '바꾼 수를 답하는 실수.', v: { f, s, D } };
        }
        if (T0 !== 2 * U0 || U0 === 0)
            continue;
        const D = 9 * (T0 - U0);
        return { q: `두 자리 자연수의 십의 자리 숫자는 일의 자리 숫자의 $2$배이다. 십의 자리 숫자와 일의 자리 숫자를 바꾼 수는 처음 수보다 $${D}$만큼 작다. 처음 수를 구하시오.`, a: `${N}`, x: xs(N, [10 * U0 + T0, N + 9, N - D, U0 * 21]),
            h: ['일의 자리 숫자를 $x$로', `처음 수 $= 10\\times2x + x = 21x$, 바꾼 수 $= 10x + 2x = 12x$`], s: `$21x - 12x = ${D}$ → $x = ${U0}$ → 처음 수 $${N}$`, p: '처음 수와 바꾼 수의 대소를 반대로 세우는 실수.', v: { f, D } };
    }
    return null;
});
X('T11-32-06', { pid: '070', name: '먼저 출발한 사람 따라잡기', d: 3, rate: 60 }, R => {
    const f = R.int(0, 2);
    for (let t = 0; t < 80; t++) {
        const v1 = R.pick([40, 50, 60, 70, 80]), v2 = v1 + R.pick([20, 30, 40, 50, 60]), m = R.int(3, 12);
        const tm = fr(v1 * m, v2 - v1);
        if (tm.d > 2)
            continue;
        const tt = tm.n / tm.d;
        if (f === 0)
            return { q: `형이 집에서 분속 $${v1}\\,\\text{m}$로 걷기 시작하고 $${m}$분 뒤 동생이 같은 곳에서 같은 길로 분속 $${v2}\\,\\text{m}$로 따라갔다. 동생이 출발한 지 몇 분 뒤에 형을 만나는지 구하시오.`, a: u(dec(tt), '분'),
                x: xs(u(dec(tt), '분'), [u(dec(tt + m), '분'), u(dec((v1 * m) / v2), '분'), u(dec(tt + 1), '분'), u(m, '분')]),
                h: ['동생이 출발한 뒤 $x$분이 지났다고 놓으세요. 형은 그동안 몇 분 걸었나요?', `형: $${v1}(x + ${m})$, 동생: $${v2}x$`, '만나는 순간 두 사람이 간 거리가 같습니다.'],
                s: `$${v1}(x + ${m}) = ${v2}x$ → $${v2 - v1}x = ${v1 * m}$ → $x = ${dec(tt)}$`, p: '시간의 기준점을 형의 출발로 잡고 답을 동생 기준으로 바꾸지 않는 실수.', v: { f, v1, v2, m } };
        if (f === 1) {
            const dist = v2 * tt;
            if (!Number.isInteger(dist))
                continue;
            return { q: `형이 분속 $${v1}\\,\\text{m}$로 먼저 출발하고 $${m}$분 뒤 동생이 같은 곳에서 같은 방향으로 분속 $${v2}\\,\\text{m}$로 출발했다. 두 사람이 만나는 지점은 출발점에서 몇 m 떨어져 있는지 구하시오.`, a: u(dist, 'm'),
                x: xs(u(dist, 'm'), [u(v1 * m, 'm'), u(v1 * tt, 'm'), u(dist + v1, 'm'), u(v2 * m, 'm')]), h: ['먼저 만나는 시간을 구하세요.', '(거리) = (동생의 속력) × (동생이 걸은 시간)'],
                s: `$${v1}(x + ${m}) = ${v2}x$ → $x = ${dec(tt)}$ → 거리 $= ${v2}\\times${dec(tt)} = ${dist}$`, p: '형이 먼저 간 거리만 답하는 실수.', v: { f, v1, v2, m } };
        }
        const Lp = R.pick([600, 800, 1000, 1200, 1500, 2000]);
        const tt2 = Lp / (v1 + v2);
        if (!Number.isInteger(tt2 * 2))
            continue;
        return { q: `둘레가 $${Lp}\\,\\text{m}$인 호수 둘레를 A는 분속 $${v1}\\,\\text{m}$, B는 분속 $${v2}\\,\\text{m}$로 같은 지점에서 동시에 출발하여 서로 반대 방향으로 걷는다. 두 사람이 처음 만나는 것은 출발한 지 몇 분 후인지 구하시오.`, a: u(dec(tt2), '분'),
            x: xs(u(dec(tt2), '분'), [u(dec(Lp / (v2 - v1)), '분'), u(dec(Lp / v1), '분'), u(dec(tt2 + 1), '분'), u(dec(Lp / v2), '분')]),
            h: ['반대 방향이면 두 사람이 간 거리의 합이 둘레입니다.', `$${v1}x + ${v2}x = ${Lp}$`], s: `$${v1 + v2}x = ${Lp}$ → $x = ${dec(tt2)}$`, p: '같은 방향(따라잡기)처럼 속력의 차로 나누는 실수.', v: { f: 2, v1, v2, Lp } };
    }
    return null;
});
const MATCH = [{ name: '정사각형', a: 3, b: 1 }, { name: '정삼각형', a: 2, b: 1 }, { name: '정육각형', a: 5, b: 1 }, { name: '정오각형', a: 4, b: 1 }];
function matchFig(sh, n) {
    const W = 300, H = 90;
    let g = '';
    const step = [1, 2, 3];
    let x0 = 8;
    for (const k of step) {
        const s = 22;
        let x = x0;
        for (let i = 0; i < k; i++) {
            if (sh.name === '정사각형')
                g += `<rect x="${x + i * s}" y="24" width="${s}" height="${s}" fill="none" stroke="#111" stroke-width="2"/>`;
            else if (sh.name === '정삼각형') {
                const up = i % 2 === 0;
                g += `<polygon points="${up ? `${x + (i / 2) * s},${24 + s} ${x + (i / 2) * s + s / 2},24 ${x + (i / 2) * s + s},${24 + s}` : `${x + ((i - 1) / 2) * s + s / 2},24 ${x + ((i + 1) / 2) * s},${24 + s} ${x + ((i + 1) / 2) * s + s / 2},24`}" fill="none" stroke="#111" stroke-width="2"/>`;
            }
            else {
                const r = 12, cx = x + 12 + i * 21, cy = 36, m2 = sh.name === '정육각형' ? 6 : 5;
                g += `<polygon points="${Array.from({ length: m2 }, (_, j) => { const an = (Math.PI * 2 * j) / m2 + (m2 === 6 ? 0 : -Math.PI / 2); return `${(cx + r * Math.cos(an)).toFixed(1)},${(cy + r * Math.sin(an)).toFixed(1)}`; }).join(' ')}" fill="none" stroke="#111" stroke-width="2"/>`;
            }
        }
        g += txt(x0 + 30, 80, `${k}단계`, 11);
        x0 += k * 26 + 50;
    }
    return svg(g, W, H);
}
X('T11-31-04', { pid: '064', name: '규칙을 문자로 일반화', d: 3, rate: 64 }, R => {
    const f = R.int(0, 2), sh = R.pick(MATCH.slice(0, 2));
    if (f === 0)
        return { q: `${sh.name === '정사각형' ? '정사각형' : '정삼각형'}을 한 줄로 이웃한 것끼리 변 하나씩을 공유하며 이어 붙인다. 그림처럼 성냥개비로 ${sh.name} $n$개를 만들 때 필요한 성냥개비의 개수를 $n$을 사용한 식으로 나타내시오.`, a: `${sh.a}n + ${sh.b}`, fig: sh.name === '정사각형' ? matchFig(sh) : null,
            x: xs(`${sh.a}n + ${sh.b}`, [`${sh.a + 1}n`, `${sh.a}n`, `${sh.a + 1}n - 1`, `${sh.a}n - ${sh.b}`]), h: ['1개, 2개, 3개일 때의 개수를 세어 보세요.', `처음 하나에 ${sh.a + sh.b}개, 하나 늘 때마다 ${sh.a}개씩 늘어납니다.`],
            s: `$n = 1, 2, 3$일 때 $${sh.a + sh.b}, ${2 * sh.a + sh.b}, ${3 * sh.a + sh.b}$ → $${sh.a}$씩 증가\n$${sh.a + sh.b} + ${sh.a}(n - 1) = ${sh.a}n + ${sh.b}$`, p: `도형 하나당 ${sh.a + 1}개로 세어 공유하는 변을 두 번 세는 실수.`, v: { f, a: sh.a, b: sh.b } };
    if (f === 1) {
        const n = R.int(5, 40), M = sh.a * n + sh.b;
        return { q: `${sh.name}을 한 줄로 이웃한 것끼리 변 하나씩을 공유하며 이어 붙인다. 성냥개비 $${M}$개를 모두 사용하여 만들 수 있는 ${sh.name}은 몇 개인지 구하시오.`, a: u(n, '개'), x: xs(u(n, '개'), [u(Math.floor(M / (sh.a + 1)), '개'), u(n + 1, '개'), u(Math.floor(M / sh.a), '개'), u(n - 1, '개')]),
            h: [`$n$개에 필요한 개수: $${sh.a}n + ${sh.b}$`, `$${sh.a}n + ${sh.b} = ${M}$`], s: `$${sh.a}n + ${sh.b} = ${M}$ → $n = ${n}$`, p: `$${M} \\div ${sh.a + 1}$처럼 공유를 무시하는 실수.`, v: { f, a: sh.a, b: sh.b, M } };
    }
    const n = R.int(4, 25);
    return { q: `성냥개비로 정사각형을 위아래 $2$줄, 가로로 $${n}$칸이 되게 빈틈없이 붙여 만든다. 필요한 성냥개비의 개수를 구하시오. (같은 변은 한 번만 쓴다.)`, a: u(5 * n + 2, '개'), x: xs(u(5 * n + 2, '개'), [u(2 * (3 * n + 1), '개'), u(8 * n, '개'), u(5 * n, '개'), u(6 * n + 1, '개')]),
        h: ['가로 방향 개비와 세로 방향 개비를 따로 세세요.', `가로: $3$줄 × $${n}$개, 세로: $2$줄 × $(${n} + 1)$개`], s: `가로 $3\\times${n} = ${3 * n}$, 세로 $2\\times${n + 1} = ${2 * n + 2}$ → 합 $${5 * n + 2}$`, p: '한 줄짜리 개수의 2배로 세어 가운데 가로줄을 두 번 세는 실수.', v: { f: 2, n } };
});
const ODD = [9, 15, 21, 25, 27, 33, 35, 39, 45, 49, 51, 55, 57, 63];
X('T11-12-01', { pid: '061', name: '서로소 판별과 반례', d: 2, rate: 70 }, R => {
    const f = R.int(0, 2);
    if (f === 2) {
        const m = R.pick([6, 10, 12, 14, 15, 18, 20, 21]), n = R.int(15, 40);
        let cnt = 0;
        for (let k = 1; k <= n; k++)
            if (gcd(k, m) === 1)
                cnt++;
        return { q: `$1$부터 $${n}$까지의 자연수 중 $${m}$과 서로소인 수의 개수를 구하시오.`, a: u(cnt, '개'), x: xs(u(cnt, '개'), [u(cnt + 1, '개'), u(cnt - 1, '개'), u(n - Math.floor(n / m), '개'), u(Math.floor(n / 2), '개')]),
            h: [`$${m}$을 소인수분해하세요.`, `그 소인수의 배수가 아닌 수만 셉니다.`], s: `$${m}$의 소인수의 배수를 빼고 세면 $${cnt}$개`, p: `$${m}$의 배수만 빼는 실수 — 공약수가 1뿐이어야 합니다.`, v: { f, m, n } };
    }
    for (let t = 0; t < 100; t++) {
        const nums = R.shuffle([3, 5, 7, 11, 13, ...ODD]).slice(0, 4).sort((a, b) => a - b);
        const pairs = [];
        for (let i = 0; i < 4; i++)
            for (let j = i + 1; j < 4; j++)
                pairs.push([nums[i], nums[j]]);
        const bad = pairs.filter(([a, b]) => gcd(a, b) > 1), good = pairs.filter(([a, b]) => gcd(a, b) === 1);
        const P = ([a, b]) => `${a}, ${b}`;
        if (f === 0 && bad.length === 1 && good.length >= 4)
            return { q: `"서로 다른 두 홀수는 항상 서로소이다."라는 주장이 틀렸음을 보이려고 한다. $${nums.join(', ')}$ 중 두 수를 골라 반례를 만들 때, 알맞은 두 수를 고르시오.`, at: P(bad[0]), choiceOnly: true, x: good.slice(0, 4).map(P),
                h: ['서로소: 최대공약수가 $1$인 두 수', '두 수의 공약수 중 $1$이 아닌 것이 있는 쌍을 찾으세요.'], s: `$${bad[0][0]}$과 $${bad[0][1]}$의 최대공약수는 $${gcd(...bad[0])}$ → 서로소가 아님 → 반례`, p: '홀수끼리는 2로 나누어지지 않으니 서로소라고 생각하는 실수.', v: { f, nums, ans: bad[0] } };
        if (f === 1 && good.length === 1 && bad.length >= 4)
            return { q: `$${nums.join(', ')}$ 중 두 수를 고를 때, 서로소인 두 수를 고르시오.`, at: P(good[0]), choiceOnly: true, x: bad.slice(0, 4).map(P),
                h: ['각 수를 소인수분해하세요.', '공통인 소인수가 없는 쌍을 찾으세요.'], s: `$${good[0][0]}$과 $${good[0][1]}$은 공통인 소인수가 없음 → 서로소`, p: '두 수가 모두 소수가 아니면 서로소가 될 수 없다고 생각하는 실수.', v: { f, nums, ans: good[0] } };
    }
    return null;
});
X('T11-12-02', { pid: '062', name: '분수가 자연수가 되는 최소의 수', d: 3, rate: 60 }, R => {
    const f = R.int(0, 2);
    for (let t = 0; t < 80; t++) {
        const b = R.int(4, 30), d = R.int(4, 30), a = R.int(1, b - 1), c = R.int(1, d - 1);
        if (gcd(a, b) !== 1 || gcd(c, d) !== 1 || b === d || lcm2(b, d) > 200 || lcm2(b, d) === b * d)
            continue;
        const n = lcm2(b, d);
        if (f === 0)
            return { q: `두 분수 $\\dfrac{${a}}{${b}}$, $\\dfrac{${c}}{${d}}$에 각각 같은 자연수 $n$을 곱하여 두 수가 모두 자연수가 되게 하려고 한다. 가장 작은 $n$의 값을 구하시오.`, a: `${n}`, x: xs(n, [b * d, gcd(b, d), lcm2(a, c), n * 2]),
                h: ['$\\dfrac{a}{b}\\times n$이 자연수 → $n$은 $b$의 배수 (기약분수일 때)', '두 분모의 공배수 중 가장 작은 것'], s: `$n$은 $${b}$와 $${d}$의 공배수 → 최소 $n = ${n}$`, p: '분모를 곱해 $' + b * d + '$로 답하는 실수.', v: { f, b, d } };
        if (f === 1) {
            const k = R.int(2, 4);
            return { q: `두 분수 $\\dfrac{${a * k}}{${b * k}}$, $\\dfrac{${c}}{${d}}$에 각각 같은 자연수 $n$을 곱하여 두 수가 모두 자연수가 되게 하려고 한다. 가장 작은 $n$의 값을 구하시오.`, a: `${n}`, x: xs(n, [lcm2(b * k, d), b * k * d, n * k, gcd(b * k, d)]),
                h: ['먼저 약분할 수 있는 분수를 기약분수로 만드세요.', `$\\dfrac{${a * k}}{${b * k}} = \\dfrac{${a}}{${b}}$`], s: `기약분수로 고치면 분모는 $${b}$, $${d}$ → 최소공배수 $${n}$`, p: `약분하기 전 분모 $${b * k}$를 그대로 써서 $${lcm2(b * k, d)}$로 답하는 실수.`, v: { f, b, d } };
        }
        if (a < 2 || c < 2)
            continue;
        const ans = fr(lcm2(a, c), gcd(b, d));
        return { q: `두 분수 $\\dfrac{${b}}{${a}}$, $\\dfrac{${d}}{${c}}$의 어느 것에 곱해도 그 결과가 자연수가 되는 분수 중 가장 작은 기약분수를 구하시오.`, a: ans.tex(), x: xs(ans.tex(), [fr(gcd(b, d), lcm2(a, c)).tex(), fr(b * d, a * c).tex(), fr(lcm2(a, c), b * d).tex(), fr(lcm2(a, c) * 2, gcd(b, d)).tex()]),
            h: ['구하는 분수를 $\\dfrac{p}{q}$라 하면 $\\dfrac{' + b + '}{' + a + '}\\times\\dfrac{p}{q}$가 자연수', '$p$는 두 분모 $' + a + '$, $' + c + '$로 나누어떨어져야 하고, $q$는 두 분자 $' + b + '$, $' + d + '$를 나누어야 합니다.', '가장 작게: $p$는 최소공배수, $q$는 최대공약수'],
            s: `$p = \\mathrm{lcm}(${a}, ${c}) = ${lcm2(a, c)}$, $q = \\gcd(${b}, ${d}) = ${gcd(b, d)}$ → $${ans.tex()}$`, p: '분자와 분모에 최소공배수·최대공약수를 반대로 넣는 실수.', v: { f: 2, a, b, c, d } };
    }
    return null;
});
X('T11-22-02', { pid: '063', name: '분배법칙으로 묶어 계산', d: 2, rate: 74 }, R => {
    const f = R.int(0, 2), a = R.int(13, 99), tot = R.pick([10, -10, 100, -100, 20, -20]);
    const b = R.int(-30, 30);
    const c = tot - b;
    if (b === 0 || c === 0)
        return null;
    const P = n => (n < 0 ? `(${n})` : `${n}`);
    if (f === 0)
        return { q: `분배법칙을 이용하여 다음을 계산하시오. $$${a}\\times${P(b)} + ${a}\\times${P(c)}$$`, a: `${a * tot}`, x: xs(a * tot, [a * (b - c), -a * tot, a * tot + a, a * Math.abs(b) + a * Math.abs(c)]),
            h: ['공통인 수를 찾아 묶으세요.', `$${a}\\times(${b} + ${P(c)})$`], s: `$${a}\\times\\{${P(b)} + ${P(c)}\\} = ${a}\\times${P(tot)} = ${a * tot}$`, p: '괄호 안 합의 부호를 틀리는 실수.', v: { f, a, b, c } };
    if (f === 1)
        return { q: `분배법칙을 이용하여 다음을 계산하시오. $$${P(b)}\\times${a} - ${P(-c)}\\times${a}$$`, a: `${a * tot}`, x: xs(a * tot, [a * (b - c), -a * tot, a * (b + c + 2), a * tot - a]),
            h: ['$x \\times a - y \\times a = (x - y)\\times a$', `$\\{${P(b)} - ${P(-c)}\\}\\times${a}$`], s: `$\\{${b} - ${P(-c)}\\}\\times${a} = ${tot}\\times${a} = ${a * tot}$`, p: '음수를 빼는 과정에서 부호를 놓치는 실수.', v: { f, a, b, c } };
    const k = R.pick([0.25, 1.5, 2.5, 0.5]);
    return { q: `분배법칙을 이용하여 다음을 계산하시오. $$${k}\\times${P(b)} + ${k}\\times${P(c)}$$`, a: dec(k * tot), x: xs(dec(k * tot), [dec(k * (b - c)), dec(-k * tot), dec(k * tot + 1), dec(k * tot * 10)]),
        h: ['소수가 공통인 수입니다.', `$${k}\\times(${b} + ${P(c)})$`], s: `$${k}\\times${P(tot)} = ${dec(k * tot)}$`, p: '각각 곱한 뒤 더하다가 계산 실수를 하는 경우가 많습니다 — 먼저 묶으세요.', v: { f, k, b, c } };
});
X('T11-42-01', { pid: '067', name: '정비례 판별과 표 고치기', d: 2, rate: 72 }, R => {
    const f = R.int(0, 2), k = R.nz(-6, 6);
    if (f === 0) {
        const xsv = [1, 2, 3, 4].map(i => i * R.int(1, 2)).sort((a, b) => a - b);
        const uniq = [...new Set(xsv)];
        if (uniq.length < 4)
            return null;
        const i = R.int(1, 3), wrong = k * uniq[i] + R.nz(-3, 3);
        const ys = uniq.map((x, j) => (j === i ? wrong : k * x));
        return { q: `다음 표에서 $y$가 $x$에 정비례하도록 하려면 값 하나를 고쳐야 한다. 고친 값을 구하시오.\n$$\\begin{array}{c|cccc} x & ${uniq.join(' & ')} \\\\ \\hline y & ${ys.join(' & ')} \\end{array}$$`, a: `${k * uniq[i]}`, x: xs(k * uniq[i], [wrong, k * uniq[i] + k, ys[0] + ys[i - 1], -k * uniq[i]]),
            h: ['정비례: $\\dfrac{y}{x}$가 일정', '대부분의 칸에서 $\\dfrac{y}{x}$를 구해 보세요.'], s: `$\\dfrac yx = ${k}$인 칸이 3개 → $x = ${uniq[i]}$일 때 $y = ${k * uniq[i]}$로 고쳐야 함`, p: '차($y$의 증가량)만 보고 판단하는 실수 — 정비례는 비가 일정합니다.', v: { f, k, x: uniq[i] } };
    }
    if (f === 1) {
        const x1 = R.int(1, 5), x2 = x1 + R.int(1, 6), y1 = k * x1;
        return { q: `$y$가 $x$에 정비례하고 $x = ${x1}$일 때 $y = ${y1}$이다. $x = ${x2}$일 때의 $y$의 값과 $y = ${k * 12}$일 때의 $x$의 값의 합을 구하시오.`, a: `${k * x2 + 12}`, x: xs(k * x2 + 12, [k * x2 + 12 * k, k * x2, x2 + 12, k * (x2 + 12)]),
            h: ['$y = ax$에서 $a$ 먼저', `$a = ${k}$`], s: `$y = ${k}x$ → $x = ${x2}$이면 $y = ${k * x2}$, $y = ${k * 12}$이면 $x = 12$ → 합 $${k * x2 + 12}$`, p: '$x$와 $y$를 바꿔 대입하는 실수.', v: { f, k, x1, x2 } };
    }
    const a = R.int(2, 7);
    return { q: '다음 중 $y$가 $x$에 정비례하는 것을 고르시오.', at: `한 개에 $${a * 100}$원인 공책 $x$권의 값 $y$원`, choiceOnly: true,
        x: [`넓이가 $${a * 6}$인 직사각형의 가로 $x$와 세로 $y$`, `$${a}$살 차이인 형의 나이 $x$와 동생의 나이 $y$`, `$${a * 1000}$원에서 $x$원을 쓰고 남은 돈 $y$원`, `한 변이 $x$인 정사각형의 넓이 $y$`],
        h: ['$y = ax$ 꼴인지 식으로 써 보세요.', '$x$가 2배가 되면 $y$도 2배가 되나요?'], s: `$y = ${a * 100}x$ → 정비례\n(넓이 일정: 반비례, 나이 차: $y = x - ${a}$, 남은 돈: $y = ${a * 1000} - x$, 정사각형: $y = x^2$)`, p: '"$x$가 커지면 $y$도 커진다"를 모두 정비례로 보는 실수.', v: { f } };
});
U('중1-1', 'Ⅳ. 좌표평면과 그래프', '1. 좌표와 그래프', '대수');
S('상황을 나타낸 그래프 (v2.3)', '그래프 해석: 가로축(시간)이 늘 때 세로축(거리·위치)이 변하지 않으면 멈춘 구간\n기울어진 정도가 클수록 빠르게 이동\n두 그래프가 만나는 점: 같은 시각에 같은 위치');
const graphCode = T('그래프에서 상황 읽기', { d: 2, rate: 68, core: 1, since: V, pid: '009' }, (R, o) => {
    const f = form(o);
    for (let t = 0; t < 80; t++) {
        const s1 = R.pick([40, 50, 60, 80]), t1 = R.int(2, 5), stop = R.int(2, 6), s2 = R.pick([40, 50, 60, 80, 100]), t3 = R.int(2, 4);
        const t2 = t1 + stop, d1 = s1 * t1, d3 = d1 + s2 * t3, T3 = t2 + t3;
        if (T3 > 14)
            continue;
        const ystep = d3 > 600 ? 100 : 50;
        const fig = plot({ xmax: T3 + 1, ymax: Math.ceil(d3 / ystep) * ystep, xstep: 1, ystep, xl: '시간(분)', yl: '거리(m)', lines: [[[0, 0], [t1, d1], [t2, d1], [T3, d3]]], dots: [[t1, d1], [t2, d1], [T3, d3]] });
        const head = `다음은 민수가 집에서 출발하여 도서관까지 가는 동안 걸린 시간(분)과 집으로부터의 거리(m) 사이의 관계를 나타낸 그래프이다. 그래프는 점 $(0, 0)$, $(${t1}, ${d1})$, $(${t2}, ${d1})$, $(${T3}, ${d3})$을 차례로 이은 것이다.`;
        if (f === 0)
            return { q: `${head} 민수가 도중에 멈춰 있던 시간은 몇 분인지 구하시오.`, a: u(stop, '분'), fig, x: xs(u(stop, '분'), [u(t2, '분'), u(t1, '분'), u(T3 - stop, '분'), u(stop + 1, '분')]),
                h: ['시간이 흘러도 거리가 변하지 않는 구간을 찾으세요.', `거리가 $${d1}$으로 일정한 구간의 처음과 끝 시각`], s: `$${t1}$분부터 $${t2}$분까지 거리 일정 → $${t2} - ${t1} = ${stop}$분`, p: `멈춘 구간이 끝나는 시각 ${t2}분을 답하는 실수.`, v: { f, t1, t2 } };
        if (f === 1)
            return { q: `${head} 멈춘 뒤 다시 출발해서 도서관에 도착할 때까지의 속력은 분속 몇 m인지 구하시오.`, a: u(s2, 'm'), fig, x: xs(u(s2, 'm'), [u(s1, 'm'), u(Math.round(d3 / T3), 'm'), u(Math.round(d3 / t3), 'm'), u(s2 + 10, 'm')]),
                h: ['마지막 구간의 시간 변화량과 거리 변화량을 읽으세요.', '(속력) = (거리의 변화량) ÷ (시간의 변화량)'], s: `$(${d3} - ${d1}) \\div (${T3} - ${t2}) = ${s2 * t3} \\div ${t3} = ${s2}$`, p: '전체 거리를 전체 시간으로 나눈 평균 속력을 답하는 실수.', v: { f, d1, d3, t2, T3 } };
        const avg = fr(d3, T3 - stop);
        if (avg.d !== 1)
            continue;
        return { q: `${head} 실제로 걸은 시간(멈춘 시간 제외) 동안의 평균 속력은 분속 몇 m인지 구하시오.`, a: u(avg.n, 'm'), fig, x: xs(u(avg.n, 'm'), [u(dec(d3 / T3, 1), 'm'), u(s1, 'm'), u(s2, 'm'), u(avg.n + 10, 'm')]),
            h: ['전체 이동 거리를 그래프 끝점에서 읽으세요.', `걸은 시간 $= ${T3} - (멈춘 시간)$`], s: `걸은 시간 $${T3} - ${stop} = ${T3 - stop}$분, 거리 $${d3}$ → $${d3} \\div ${T3 - stop} = ${avg.n}$`, p: '멈춘 시간까지 포함해 나누는 실수.', v: { f, d3, T3, stop } };
    }
    return null;
});
X(graphCode, { pid: '068', name: '두 그래프가 만나는 시각과 위치', d: 3, rate: 60 }, R => {
    const f = R.int(0, 2);
    const PAIRS = [[6, 6], [4, 12], [6, 12], [12, 6], [10, 15], [12, 24], [8, 8], [12, 12], [10, 10], [20, 30], [6, 3], [12, 4]];
    for (let t = 0; t < 60; t++) {
        const [T1, T2] = R.pick(PAIRS), D = R.pick([12, 24, 36, 48, 60, 120, 240]);
        const tm = fr(T1 * T2, T1 + T2);
        if (tm.d !== 1)
            continue;
        const tt = tm.n;
        const pos = fr(D * tt, T1);
        if (pos.d !== 1)
            continue;
        const ys = D > 100 ? 40 : D > 40 ? 12 : 6;
        const fig = plot({ xmax: Math.max(T1, T2), ymax: Math.ceil(D / ys) * ys, xstep: Math.max(T1, T2) > 12 ? 2 : 1, ystep: ys, xl: '시간(분)', yl: '위치(m)', lines: [[[0, 0], [T1, D]], [[0, D], [T2, 0]]], labels: [[T1 * 0.8, D * 0.8, 'A'], [T2 * 0.15, D * 0.85, 'B']] });
        const head = `A는 점 $(0, 0)$에서 $(${T1}, ${D})$까지, B는 점 $(0, ${D})$에서 $(${T2}, 0)$까지 일정한 빠르기로 움직인다. 가로축은 출발 후 시간(분), 세로축은 출발점 P로부터의 위치(m)이다.`;
        if (f === 0)
            return { q: `${head} 두 사람이 만나는 것은 출발한 지 몇 분 후인지 구하시오.`, a: u(tt, '분'), fig, x: xs(u(tt, '분'), [u((T1 + T2) / 2, '분'), u(Math.min(T1, T2), '분'), u(tt + 1, '분'), u(Math.round(D / 2), '분')]),
                h: ['두 선분이 만나는 점을 찾으세요.', `A의 위치 $= \\dfrac{${D}}{${T1}}x$, B의 위치 $= ${D} - \\dfrac{${D}}{${T2}}x$`], s: `$\\dfrac{${D}}{${T1}}x = ${D} - \\dfrac{${D}}{${T2}}x$ → $x = ${tt}$`, p: '두 끝 시각의 평균을 답하는 실수 (속력이 다르면 가운데가 아님).', v: { f, T1, T2, D } };
        if (f === 1)
            return { q: `${head} 두 사람이 만나는 곳은 P에서 몇 m 떨어진 곳인지 구하시오.`, a: u(pos.n, 'm'), fig, x: xs(u(pos.n, 'm'), [u(D / 2, 'm'), u(D - pos.n, 'm'), u(pos.n + ys, 'm'), u(D, 'm')]),
                h: ['먼저 만나는 시각을 구하세요.', 'A의 속력 × 만나는 시각'], s: `만나는 시각 $${tt}$분, 위치 $= \\dfrac{${D}}{${T1}}\\times${tt} = ${pos.n}$`, p: '전체 거리의 절반으로 답하는 실수.', v: { f, T1, T2, D } };
        if (T2 >= T1)
            continue;
        const pA = fr(D * T2, T1);
        if (pA.d !== 1)
            continue;
        return { q: `${head} B가 P에 도착했을 때 A는 P로부터 몇 m 떨어진 곳에 있는지 구하시오.`, a: u(pA.n, 'm'), fig, x: xs(u(pA.n, 'm'), [u(D - pA.n, 'm'), u(pos.n, 'm'), u(D, 'm'), u(pA.n + ys, 'm')]),
            h: [`B가 P(위치 $0$)에 도착하는 시각은 $${T2}$분`, `그때 A의 위치 $= \\dfrac{${D}}{${T1}}\\times${T2}$`], s: `$\\dfrac{${D}}{${T1}}\\times${T2} = ${pA.n}$`, p: 'B가 도착하는 시각과 두 사람이 만나는 시각을 혼동하는 실수.', v: { f, T1, T2, D } };
    }
    return null;
});
X('T11-12-04', { pid: '010', name: '나머지가 주어진 가장 큰 수', d: 3, rate: 56 }, R => {
    const f = R.int(0, 2);
    for (let t = 0; t < 120; t++) {
        const g = R.int(6, 40), m1 = R.int(2, 9), m2 = R.int(2, 9);
        if (gcd(m1, m2) !== 1 || m1 === m2)
            continue;
        const r1 = R.int(1, Math.min(9, g - 1)), r2 = R.int(0, Math.min(9, g - 1));
        if (f === 0) {
            if (r2 === 0 || r1 === r2)
                continue;
            const A = g * m1 + r1, B = g * m2 + r2;
            const G = gcd(A - r1, B - r2);
            if (G !== g || G <= Math.max(r1, r2))
                continue;
            return { q: `어떤 자연수로 $${A}$을 나누면 나머지가 $${r1}$이고, $${B}$를 나누면 나머지가 $${r2}$이다. 이러한 자연수 중 가장 큰 수를 구하시오.`, a: `${g}`, x: xs(g, [gcd(A, B), gcd(A + r1, B + r2), g * 2, gcd(A - r2, B - r1) || g + 1]),
                h: ['나머지를 빼면 나누어떨어집니다.', `$${A} - ${r1}$과 $${B} - ${r2}$의 공약수`, '나누는 수는 나머지보다 커야 합니다.'], s: `$${A - r1}$, $${B - r2}$의 최대공약수 $= ${g}$ (나머지 $${r1}$, $${r2}$보다 큼)`, p: '나머지를 빼지 않고 원래 수의 최대공약수를 구하는 실수.', v: { f, A, r1, B, r2 } };
        }
        if (f === 1) {
            const A = g * m1 + r1, B = g * m2;
            if (gcd(A - r1, B) !== g || g <= r1)
                continue;
            return { q: `어떤 자연수로 $${A}$을 나누면 나머지가 $${r1}$이고, $${B}$를 나누면 나누어떨어진다. 이러한 자연수 중 가장 큰 수를 구하시오.`, a: `${g}`, x: xs(g, [gcd(A, B), gcd(A + r1, B), g * 2, B]), h: ['나누어떨어지는 수는 그대로, 나머지가 있는 수는 나머지를 빼세요.', `$${A - r1}$과 $${B}$의 최대공약수`],
                s: `$\\gcd(${A - r1}, ${B}) = ${g}$`, p: '나누어떨어지는 수에서도 나머지를 빼는 실수.', v: { f, A, r1, B, r2: 0 } };
        }
        const c = R.int(1, Math.min(9, g - 1));
        const A = g * m1 + r1, B = g * m2 - c;
        if (B <= 0 || gcd(A - r1, B + c) !== g || g <= r1)
            continue;
        return { q: `어떤 자연수로 $${A}$을 나누면 나머지가 $${r1}$이고, $${B}$를 나누면 나누어떨어지기에 $${c}$이 부족하다. 이러한 자연수 중 가장 큰 수를 구하시오.`, a: `${g}`, x: xs(g, [gcd(A - r1, B - c) || g + 2, gcd(A, B) === g ? g * 2 : gcd(A, B), g * 2, gcd(A + r1, B + c)]),
            h: [`"${c} 부족하다" → $${B} + ${c}$이 나누어떨어짐`, `$${A - r1}$과 $${B + c}$의 최대공약수`], s: `$\\gcd(${A - r1}, ${B + c}) = ${g}$`, p: `부족한 수를 빼는 실수 (더해야 나누어떨어짐).`, v: { f, A, r1, B, c } };
    }
    return null;
});
U('중1-2', 'Ⅴ. 기본 도형', '1. 기본 도형', '기하');
S('위치 관계 (v2.3)', '공간에서 두 직선: 한 점에서 만난다 · 평행하다 · 꼬인 위치(만나지도 평행하지도 않음)\n꼬인 위치는 같은 평면 위에 있지 않은 두 직선\n점과 직선 사이의 거리: 점에서 직선에 내린 수선의 발까지의 거리(가장 짧은 거리)');
const SOLIDS = {
    cube: { name: '정육면체', lab: 'ABCDEFGH', name2: 'ABCD-EFGH', P: [[0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1], [0, 0, 0], [1, 0, 0], [1, 1, 0], [0, 1, 0]], E: [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]] },
    tri: { name: '삼각기둥', lab: 'ABCDEF', name2: 'ABC-DEF', P: [[0, 0, 1], [1, 0, 1], [0.5, 0.9, 1], [0, 0, 0], [1, 0, 0], [0.5, 0.9, 0]], E: [[0, 1], [1, 2], [2, 0], [3, 4], [4, 5], [5, 3], [0, 3], [1, 4], [2, 5]] },
    pyr: { name: '사각뿔', lab: 'OABCD', name2: 'O-ABCD', P: [[0.5, 0.5, 1.2], [0, 0, 0], [1, 0, 0], [1, 1, 0], [0, 1, 0]], E: [[0, 1], [0, 2], [0, 3], [0, 4], [1, 2], [2, 3], [3, 4], [4, 1]] },
    pent: { name: '오각기둥', lab: 'ABCDEFGHIJ', name2: 'ABCDE-FGHIJ', P: (() => { const top = [], bot = []; for (let i = 0; i < 5; i++) {
            const a = (Math.PI * 2 * i) / 5 - Math.PI / 2;
            top.push([0.5 + 0.5 * Math.cos(a), 0.5 + 0.5 * Math.sin(a), 1]);
            bot.push([0.5 + 0.5 * Math.cos(a), 0.5 + 0.5 * Math.sin(a), 0]);
        } return [...top, ...bot]; })(), E: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0], [5, 6], [6, 7], [7, 8], [8, 9], [9, 5], [0, 5], [1, 6], [2, 7], [3, 8], [4, 9]] },
};
const sub3 = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], cr3 = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], dt3 = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], nz3 = v => Math.hypot(...v) > 1e-9;
export function relation(S0, e1, e2) {
    const [a, b] = e1.map(i => S0.P[i]), [c, d] = e2.map(i => S0.P[i]);
    if (e1.some(i => e2.includes(i)))
        return '만난다';
    const u1 = sub3(b, a), u2 = sub3(d, c);
    if (!nz3(cr3(u1, u2)))
        return '평행';
    if (Math.abs(dt3(cr3(u1, u2), sub3(c, a))) < 1e-9)
        return '만난다';
    return '꼬인 위치';
}
function solidSvg(S0) {
    const pr = ([x, y, z]) => [60 + x * 130 + y * 55, 175 - z * 120 - y * 45];
    const hidden = e => { const ps = e.map(i => S0.P[i]); return ps.every(p => p[1] > 0.5 && p[2] < 0.5) || (S0 === SOLIDS.cube && e.includes(7)) || (S0 === SOLIDS.tri && e.includes(5) && false); };
    let g = S0.E.map(e => { const [p, q] = e.map(i => pr(S0.P[i])); return ln(p, q, hidden(e) ? 'stroke-dasharray="5 4"' : ''); }).join('');
    S0.P.forEach((p, i) => { const q = pr(p); g += lab(q[0] + (p[0] > 0.5 ? 10 : -10), q[1] + (p[2] > 0.5 ? -6 : 14), S0.lab[i]); });
    return svg(g, 300, 200);
}
const eName = (S0, e) => `\\overleftrightarrow{${S0.lab[e[0]]}${S0.lab[e[1]]}}`;
T('공간에서 두 직선의 위치 관계', { d: 2, rate: 64, core: 1, since: V, pid: '011' }, (R, o) => {
    const f = form(o);
    const S0 = SOLIDS[R.pick(f === 0 ? ['cube', 'tri', 'pent', 'pyr'] : ['cube', 'tri', 'pyr', 'pent'])];
    const e = R.pick(S0.E);
    const others = S0.E.filter(x => x !== e);
    const cnt = r => others.filter(x => relation(S0, e, x) === r).length;
    if (f === 0) {
        const n = cnt('꼬인 위치');
        return { q: `그림의 ${S0.name} $${S0.name2}$에서 모서리 $${S0.lab[e[0]]}${S0.lab[e[1]]}$를 연장한 직선과 꼬인 위치에 있는 모서리는 몇 개인지 구하시오.`, a: u(n, '개'), fig: solidSvg(S0),
            x: xs(u(n, '개'), [u(cnt('평행'), '개'), u(cnt('만난다'), '개'), u(n + 1, '개'), u(Math.max(0, n - 1), '개'), u(n + 2, '개')]), h: ['꼬인 위치: 만나지도 않고 평행하지도 않은 두 직선', '한 점에서 만나는 모서리와 평행한 모서리를 먼저 지우세요.'],
            s: `전체 ${others.length}개 중 만나는 것 ${cnt('만난다')}개, 평행한 것 ${cnt('평행')}개 → 꼬인 위치 $${others.length} - ${cnt('만난다')} - ${cnt('평행')} = ${n}$개`, p: '연장하면 만나는 모서리(같은 면 위)를 꼬인 위치로 세는 실수.', v: { f, s: Object.keys(SOLIDS).find(k => SOLIDS[k] === S0), e } };
    }
    if (f === 1) {
        const n = cnt('평행');
        return { q: `그림의 ${S0.name} $${S0.name2}$에서 모서리 $${S0.lab[e[0]]}${S0.lab[e[1]]}$와 평행한 모서리는 몇 개인지 구하시오.`, a: u(n, '개'), fig: solidSvg(S0),
            x: xs(u(n, '개'), [u(cnt('꼬인 위치'), '개'), u(n + 1, '개'), u(n + 2, '개'), u(cnt('만난다'), '개')]), h: ['같은 방향으로 놓인 모서리를 찾으세요.', '평행한 두 직선은 한 평면 위에 있고 만나지 않습니다.'],
            s: `$${S0.lab[e[0]]}${S0.lab[e[1]]}$와 같은 방향인 모서리 $${n}$개`, p: '꼬인 위치에 있는 모서리를 평행으로 착각하는 실수.', v: { f, s: Object.keys(SOLIDS).find(k => SOLIDS[k] === S0), e } };
    }
    const x2 = R.pick(others);
    const r = relation(S0, e, x2);
    return { q: `그림의 ${S0.name} $${S0.name2}$에서 두 직선 $${eName(S0, e)}$와 $${eName(S0, x2)}$의 위치 관계를 고르시오.`, at: r === '만난다' ? '한 점에서 만난다' : r === '평행' ? '평행하다' : '꼬인 위치에 있다', choiceOnly: true, fig: solidSvg(S0),
        x: ['한 점에서 만난다', '평행하다', '꼬인 위치에 있다', '일치한다', '수직으로 만난다'].filter(z => z !== (r === '만난다' ? '한 점에서 만난다' : r === '평행' ? '평행하다' : '꼬인 위치에 있다')),
        h: ['두 직선이 같은 면(평면) 위에 있는지 먼저 확인', '같은 평면에 없으면 꼬인 위치'], s: `두 직선은 ${r === '꼬인 위치' ? '같은 평면 위에 있지 않으므로 꼬인 위치' : r === '평행' ? '같은 평면 위에서 만나지 않으므로 평행' : '한 점에서 만남'}`, p: '그림에서 겹쳐 보이는 선을 만난다고 판단하는 실수.', v: { f, s: Object.keys(SOLIDS).find(k => SOLIDS[k] === S0), e, x2 } };
});
T('점과 직선 사이의 거리', { d: 1, rate: 80, since: V, pid: '018' }, (R, o) => {
    const f = form(o);
    if (f === 0) {
        const h = R.int(3, 9), a = h + R.int(1, 6), b = h + R.int(1, 8);
        if (a === b)
            return null;
        const names = R.shuffle(['A', 'B', 'H']);
        const P0 = [130, 30], L = [[20, 160], [280, 160]], H0 = [130, 160], A0 = [50, 160], B0 = [230, 160];
        const fig = svg(ln(L[0], L[1]) + ln(P0, H0) + ln(P0, A0, 'stroke-dasharray="4 3"') + ln(P0, B0, 'stroke-dasharray="4 3"') + rightMark(H0, [1, 0], [0, -1]) + lab(130, 20, 'P') + lab(A0[0], 178, names[0]) + lab(H0[0], 178, names[2]) + lab(B0[0], 178, names[1]) + lab(285, 150, 'l') + txt(78, 90, a) + txt(190, 90, b) + txt(122, 100, h), 300, 190);
        return { q: `직선 $l$ 위의 세 점 $${names[0]}$, $${names[2]}$, $${names[1]}$와 직선 밖의 점 $P$에 대하여 $\\overline{P${names[0]}} = ${a}$, $\\overline{P${names[1]}} = ${b}$, $\\overline{P${names[2]}} = ${h}$이고 $\\overline{P${names[2]}} \\perp l$이다. 점 $P$와 직선 $l$ 사이의 거리를 구하시오.`, a: `${h}`, fig,
            x: xs(h, [a, b, Math.min(a, b), (a + b) / 2]), h: ['점과 직선 사이의 거리 = 수선의 발까지의 거리', '직선에 수직인 선분을 찾으세요.'], s: `$\\overline{P${names[2]}} \\perp l$이므로 거리는 $${h}$`, p: '가장 짧아 보이는 선분이나 처음 주어진 길이를 고르는 실수.', v: { f, h } };
    }
    if (f === 1) {
        const x0 = R.nz(-9, 9), y0 = R.nz(-9, 9), ax = R.pick(['x', 'y']);
        return { q: `좌표평면 위의 점 $P(${x0}, ${y0})$와 ${ax}축 사이의 거리를 구하시오.`, a: `${ax === 'x' ? Math.abs(y0) : Math.abs(x0)}`, x: xs(ax === 'x' ? Math.abs(y0) : Math.abs(x0), [ax === 'x' ? Math.abs(x0) : Math.abs(y0), ax === 'x' ? y0 : x0, Math.abs(x0) + Math.abs(y0), Math.round(Math.hypot(x0, y0))]),
            h: [`${ax}축에 내린 수선의 발을 생각하세요.`, ax === 'x' ? '$x$축까지의 거리는 $y$좌표의 절댓값' : '$y$축까지의 거리는 $x$좌표의 절댓값'], s: `수선의 발 ${ax === 'x' ? `$(${x0}, 0)$` : `$(0, ${y0})$`} → 거리 $${ax === 'x' ? Math.abs(y0) : Math.abs(x0)}$`, p: '$x$축까지의 거리로 $x$좌표를 답하는 실수, 음수를 그대로 쓰는 실수.', v: { f, x0, y0, ax } };
    }
    const w = R.int(4, 15), h = R.int(3, 12);
    if (w === h)
        return null;
    return { q: `가로의 길이가 $${w}$, 세로의 길이가 $${h}$인 직사각형 $ABCD$에서 $\\overline{AB} = ${w}$일 때, 점 $A$와 직선 $CD$ 사이의 거리와 점 $B$와 직선 $AD$ 사이의 거리의 합을 구하시오.`, a: `${w + h}`, x: xs(w + h, [2 * h, 2 * w, Math.round(Math.hypot(w, h)) + h, w * h]),
        h: ['$A$에서 직선 $CD$에 내린 수선은 변 $AD$', '$B$에서 직선 $AD$에 내린 수선은 변 $AB$'], s: `거리 $= \\overline{AD} + \\overline{AB} = ${h} + ${w} = ${w + h}$`, p: '대각선의 길이를 거리로 쓰는 실수.', v: { f, w, h } };
});
T('선분의 중점과 길이의 비', { d: 2, rate: 70, since: V, pid: '077' }, (R, o) => {
    const f = form(o);
    if (f === 0) {
        const m = R.int(1, 6), n = R.int(1, 7);
        if (m === n)
            return null;
        const k = R.int(1, 4) * 2;
        const L = (m + n) * k;
        return { q: `세 점 $A$, $B$, $C$가 이 순서로 한 직선 위에 있고 $\\overline{AB} : \\overline{BC} = ${m} : ${n}$, $\\overline{AC} = ${L}$이다. 선분 $AB$의 중점과 선분 $BC$의 중점 사이의 거리를 구하시오.`, a: `${L / 2}`, x: xs(L / 2, [(m * k) / 2, (n * k) / 2, Math.abs(n - m) * k, L]),
            h: ['두 중점 사이 거리 $= \\dfrac12\\overline{AB} + \\dfrac12\\overline{BC}$', '$= \\dfrac12\\overline{AC}$ — 비와 상관없음'], s: `$\\overline{AB} = ${m * k}$, $\\overline{BC} = ${n * k}$ → $${(m * k) / 2} + ${(n * k) / 2} = ${L / 2}$ ($= \\dfrac12\\overline{AC}$)`, p: '비 $' + m + ':' + n + '$를 이용해 복잡하게 계산하다 한쪽 절반만 더하는 실수.', v: { f, L } };
    }
    if (f === 1) {
        const L = R.int(2, 15) * 4;
        return { q: `선분 $AB$의 길이가 $${L}$이고 점 $M$은 $\\overline{AB}$의 중점, 점 $N$은 $\\overline{MB}$의 중점이다. $\\overline{AN}$의 길이를 구하시오.`, a: `${(3 * L) / 4}`, x: xs((3 * L) / 4, [L / 4, L / 2, L, (L * 2) / 3]),
            h: ['$\\overline{AM} = \\dfrac12\\overline{AB}$', '$\\overline{MN} = \\dfrac12\\overline{MB}$'], s: `$\\overline{AM} = ${L / 2}$, $\\overline{MN} = ${L / 4}$ → $\\overline{AN} = ${(3 * L) / 4}$`, p: '$\\overline{NB}$를 답하는 실수.', v: { f, L } };
    }
    const kk = R.int(2, 20);
    return { q: `한 직선 위에 다섯 점 $A$, $M$, $B$, $N$, $C$가 이 순서로 놓여 있다. 점 $M$은 $\\overline{AB}$의 중점, 점 $N$은 $\\overline{BC}$의 중점이고 $\\overline{MN} = ${kk}$일 때, $\\overline{AC}$의 길이를 구하시오.`, a: `${2 * kk}`, x: xs(2 * kk, [kk, 3 * kk, kk / 2, 4 * kk]),
        h: ['$\\overline{MN} = \\overline{MB} + \\overline{BN}$', '$\\overline{AC} = 2\\overline{MB} + 2\\overline{BN}$'], s: `$\\overline{AC} = 2(\\overline{MB} + \\overline{BN}) = 2\\times${kk} = ${2 * kk}$`, p: '$\\overline{MN}$을 그대로 답하는 실수.', v: { f, kk } };
});
X('T12-51-03', { pid: '076', name: '두 직선이 평행할 조건', d: 2, rate: 72 }, R => {
    const f = R.int(0, 2);
    if (f === 0) {
        const th = R.int(40, 140);
        return { q: `두 직선 $l$, $m$이 한 직선과 만나서 생기는 같은 쪽의 내각(동측내각)의 크기가 각각 $${th}^{\\circ}$와 $x^{\\circ}$이다. $l \\parallel m$이 되려면 $x$의 값은 얼마여야 하는지 구하시오.`, a: `${180 - th}`, x: xs(180 - th, [th, 90 - th > 0 ? 90 - th : th + 10, 360 - th, 180 - th + 10]),
            h: ['평행선에서 동측내각의 합은 $180^{\\circ}$', '역: 동측내각의 합이 $180^{\\circ}$이면 두 직선은 평행'], s: `$${th} + x = 180$ → $x = ${180 - th}$`, p: '동측내각을 엇각처럼 같다고 보는 실수.', v: { f, th } };
    }
    for (let t = 0; t < 80; t++) {
        const x = R.int(5, 40), a = R.int(2, 6), b = R.int(1, 5);
        if (a === b)
            continue;
        if (f === 1) {
            const c1 = R.int(-30, 60), k1 = c1 + (b - a) * x, val = a * x + k1;
            if (val <= 10 || val >= 170)
                continue;
            return { q: `두 직선 $l$, $m$이 한 직선과 만나서 생기는 동위각의 크기가 각각 $(${a}x ${k1 < 0 ? '-' : '+'} ${Math.abs(k1)})^{\\circ}$, $(${b}x ${c1 < 0 ? '-' : '+'} ${Math.abs(c1)})^{\\circ}$이다. $l \\parallel m$이 되도록 하는 $x$의 값을 구하시오.`, a: `${x}`, x: xs(x, [x + 1, x - 1, val, Math.round((180 - k1 - c1) / (a + b))]),
                h: ['동위각의 크기가 같으면 두 직선은 평행', '두 각의 크기를 같게 놓고 풀기'], s: `$${a}x ${k1 < 0 ? '-' : '+'} ${Math.abs(k1)} = ${b}x ${c1 < 0 ? '-' : '+'} ${Math.abs(c1)}$ → $x = ${x}$`, p: '동위각의 합을 $180^{\\circ}$로 놓는 실수.', v: { f, a, k1, b, c1 } };
        }
        const k1 = R.int(-20, 40), k2 = 180 - a * x - b * x - k1;
        if (a * x + k1 <= 10 || b * x + k2 <= 10)
            continue;
        return { q: `두 직선 $l$, $m$이 한 직선과 만나서 생기는 동측내각의 크기가 각각 $(${a}x ${k1 < 0 ? '-' : '+'} ${Math.abs(k1)})^{\\circ}$, $(${b}x ${k2 < 0 ? '-' : '+'} ${Math.abs(k2)})^{\\circ}$이다. $l \\parallel m$이 되도록 하는 $x$의 값을 구하시오.`, a: `${x}`, x: xs(x, [Math.round((k2 - k1) / (a - b)), x + 1, x - 1, 180 - x]),
            h: ['동측내각의 합이 $180^{\\circ}$이면 평행', `$(${a}x ${k1 < 0 ? '-' : '+'} ${Math.abs(k1)}) + (${b}x ${k2 < 0 ? '-' : '+'} ${Math.abs(k2)}) = 180$`], s: `$${a + b}x + ${k1 + k2} = 180$ → $x = ${x}$`, p: '두 각을 같다고 놓는 실수.', v: { f: 2, a, k1, b, k2 } };
    }
    return null;
});
U('중1-2', 'Ⅴ. 기본 도형', '2. 작도와 합동', '기하');
S('작도와 합동 (v2.3)', '수직이등분선 작도: 두 끝점을 중심으로 같은 반지름(선분 길이의 절반보다 길게)의 원 → 두 교점을 이은 직선\n수직이등분선 위의 점은 두 끝점까지의 거리가 같다\n각의 이등분선 작도: 꼭짓점 중심 원 → 두 교점 중심 같은 반지름 원 → 교점과 꼭짓점 연결 (SSS 합동)\n삼각형의 합동 조건: SSS · SAS · ASA / 삼각형이 하나로 정해지는 조건도 같은 세 가지');
T('수직이등분선 작도', { d: 2, rate: 66, core: 1, since: V, pid: '012' }, (R, o) => {
    const f = form(o);
    if (f === 0) {
        const L = R.int(5, 20);
        const rmin = Math.floor(L / 2) + 1;
        const fig = svg(ln([70, 100], [230, 100]) + circ([70, 100], 100, 'fill="none" stroke-dasharray="4 4"') + circ([230, 100], 100, 'fill="none" stroke-dasharray="4 4"') + dot([70, 100]) + dot([230, 100]) + lab(62, 118, 'A') + lab(238, 118, 'B') + txt(150, 92, L), 300, 200);
        return { q: `길이가 $${L}$인 선분 $AB$의 수직이등분선을 작도하려고 한다. 두 점 $A$, $B$를 각각 중심으로 하고 반지름의 길이가 $r$로 같은 두 원을 그릴 때, 두 원이 서로 다른 두 점에서 만나게 하는 자연수 $r$ 중 가장 작은 값을 구하시오.`, a: `${rmin}`, fig,
            x: xs(rmin, [L / 2 % 1 ? Math.ceil(L / 2) - 1 : L / 2, L, rmin + 1, Math.max(1, rmin - 2)]), h: ['두 원이 두 점에서 만나려면 두 반지름의 합이 중심 사이 거리보다 커야 합니다.', `$r + r > ${L}$`], s: `$2r > ${L}$ → $r > ${dec(L / 2)}$ → 가장 작은 자연수 $${rmin}$`, p: `$r = ${dec(L / 2)}$${L % 2 ? '' : '(정확히 절반)'}이면 두 원이 한 점에서만 만나 작도가 되지 않습니다.`, v: { f, L } };
    }
    if (f === 1) {
        const d = R.int(3, 15);
        return { q: `선분 $AB$의 수직이등분선 $l$ 위의 한 점 $P$에 대하여 $\\overline{PA} = ${d}$일 때, $\\overline{PB}$의 길이를 구하시오.`, a: `${d}`, x: xs(d, [2 * d, d / 2, d + 1, d * d]),
            h: ['수직이등분선 위의 점은 선분의 양 끝점에서 같은 거리에 있습니다.', '$\\triangle PAM \\equiv \\triangle PBM$ ($M$은 중점, SAS)'], s: `$\\overline{PB} = \\overline{PA} = ${d}$`, p: '선분 $AB$의 길이와 혼동하는 실수.', v: { f, d } };
    }
    for (let t = 0; t < 40; t++) {
        const x = R.int(2, 12), a = R.int(2, 5), b = R.int(-5, 9), c = R.int(1, a - 1), dd = (a - c) * x + b;
        if (a * x + b <= 0)
            continue;
        return { q: `선분 $AB$의 수직이등분선 위의 점 $P$에 대하여 $\\overline{PA} = ${a}x ${b < 0 ? '-' : '+'} ${Math.abs(b)}$, $\\overline{PB} = ${c === 1 ? '' : c}x + ${dd}$일 때, $\\overline{PA}$의 길이를 구하시오.`, a: `${a * x + b}`, x: xs(a * x + b, [x, c * x + dd + 1, a * x + b + c * x + dd, 2 * (a * x + b)]),
            h: ['$\\overline{PA} = \\overline{PB}$', '$x$를 구한 뒤 $\\overline{PA}$에 대입'], s: `$${a}x ${b < 0 ? '-' : '+'} ${Math.abs(b)} = ${c}x + ${dd}$ → $x = ${x}$ → $\\overline{PA} = ${a * x + b}$`, p: '$x$의 값을 답하는 실수.', v: { f, a, b, c, dd } };
    }
    return null;
});
T('기본 작도와 합동 (각의 이등분선·수직이등분선·각 옮기기)', { d: 2, rate: 64, core: 1, since: V, pid: '013' }, (R, o) => {
    const f = form(o);
    const th = R.int(15, 75) * 2;
    const O = [40, 170], A = polar(O, 230, 0), B = polar(O, 230, th > 100 ? 100 : th), P = polar(O, 110, 0), Q = polar(O, 110, th > 100 ? 100 : th), Rr = polar(O, 175, (th > 100 ? 100 : th) / 2);
    const fig = svg(ln(O, A) + ln(O, B) + ln(O, Rr, 'stroke-dasharray="5 4"') + ln(P, Rr, 'stroke="#888"') + ln(Q, Rr, 'stroke="#888"') + [P, Q, Rr].map(p => dot(p)).join('') + lab(O[0] - 10, O[1] + 4, 'O') + lab(A[0], A[1] + 16, 'A') + lab(B[0] - 4, B[1] - 6, 'B') + lab(P[0], P[1] + 16, 'P') + lab(Q[0] - 12, Q[1], 'Q') + lab(Rr[0] + 12, Rr[1], 'R'), 300, 200);
    if (f === 0) {
        const kind = R.pick(['bis', 'copy', 'perp']);
        if (kind === 'perp')
            return { q: '선분 $AB$의 수직이등분선 위의 한 점 $P$와 $\\overline{AB}$의 중점 $M$에 대하여 $\\overline{PA} = \\overline{PB}$임을 보이려고 한다. $\\triangle PAM \\equiv \\triangle PBM$임을 보일 때 이용하는 합동 조건을 고르시오.', at: 'SAS 합동', choiceOnly: true,
                x: ['SSS 합동', 'ASA 합동', 'RHA 합동', 'AA 닮음'], h: ['$\\overline{AM} = \\overline{BM}$ (중점)', '$\\angle PMA = \\angle PMB = 90^{\\circ}$, $\\overline{PM}$ 공통'], s: '두 변($\\overline{AM} = \\overline{BM}$, $\\overline{PM}$ 공통)과 그 끼인각($90^{\\circ}$)이 같으므로 SAS 합동 → $\\overline{PA} = \\overline{PB}$', p: '결론인 $\\overline{PA} = \\overline{PB}$를 근거로 써서 SSS라고 하는 실수.', v: { f, kind } };
        const what = kind === 'bis' ? '$\\angle AOB$의 이등분선을 작도하였다. 점 $O$를 중심으로 하는 원이 두 변과 만나는 점을 $P$, $Q$라 하고, 두 점 $P$, $Q$를 중심으로 반지름이 같은 두 원의 교점을 $R$라 하였다. $\\triangle OPR \\equiv \\triangle OQR$' : '$\\angle XOY$와 크기가 같은 각 $\\angle X\'O\'Y\'$를 작도하였다. 두 꼭짓점을 중심으로 같은 반지름의 원을 그려 생긴 점 $P$, $Q$와 $P\'$, $Q\'$에 대하여 $\\overline{PQ} = \\overline{P\'Q\'}$가 되게 하였다. $\\triangle OPQ \\equiv \\triangle O\'P\'Q\'$';
        return { q: `그림과 같이 ${what}임을 보일 때 이용하는 합동 조건을 고르시오.`, at: 'SSS 합동', choiceOnly: true, fig: kind === 'bis' ? fig : null,
            x: ['SAS 합동', 'ASA 합동', 'RHS 합동', 'AA 닮음'], h: ['작도 과정에서 길이가 같아진 선분을 찾으세요: 같은 원의 반지름', '세 쌍의 변이 같은지 확인'], s: '작도에서 같은 반지름으로 그린 선분과 공통인 변 → 세 변이 같으므로 SSS 합동', p: '각이 같다는 결론을 근거로 미리 쓰는 실수(ASA·SAS).', v: { f, kind } };
    }
    if (f === 1)
        return { q: `$\\angle AOB = ${th}^{\\circ}$의 이등분선 $OR$를 작도하였다. $\\angle ROB$의 크기를 구하시오.`, a: `${th / 2}^{\\circ}`, x: xs(`${th / 2}^{\\circ}`, [`${th}^{\\circ}`, `${180 - th}^{\\circ}`, `${(180 - th) / 2}^{\\circ}`, `${th / 2 + 10}^{\\circ}`]),
            h: ['이등분선은 각을 똑같이 둘로 나눕니다.', `$\\dfrac12\\times${th}$`], s: `$\\angle ROB = \\dfrac12\\angle AOB = ${dec(th / 2)}^{\\circ}$`, p: '보각과 혼동하는 실수.', v: { f, th } };
    const a = R.int(3, 12), b = R.int(3, 12);
    return { q: `$\\angle AOB$의 이등분선을 작도하는 과정에서 $\\overline{OP} = ${a}$, $\\overline{PR} = ${b}$였다. (점 $P$, $Q$는 점 $O$를 중심으로 하는 원과 두 변의 교점, 점 $R$는 $P$, $Q$를 중심으로 반지름이 같은 두 원의 교점) 사각형 $OPRQ$의 둘레의 길이를 구하시오.`, a: `${2 * (a + b)}`, x: xs(2 * (a + b), [a + b, 2 * a + b, a + 2 * b, a * b]),
        h: ['$\\overline{OQ} = \\overline{OP}$ (같은 원의 반지름)', '$\\overline{QR} = \\overline{PR}$ (같은 반지름으로 그림)'], s: `둘레 $= 2(${a} + ${b}) = ${2 * (a + b)}$`, p: '작도에서 같은 길이가 되는 이유를 놓쳐 두 변만 더하는 실수.', v: { f, a, b } };
});
T('합동인 삼각형의 대응', { d: 2, rate: 70, since: V, pid: '014' }, (R, o) => {
    const f = form(o);
    const perm = R.shuffle([0, 1, 2]);
    const L2 = ['D', 'E', 'F'];
    const right = perm.map(i => L2[i]).join('');
    const side = (n1, n2) => `${n1}${n2}`;
    const sides = { AB: R.int(3, 9), BC: R.int(3, 9), CA: R.int(3, 9) };
    const corr = s => { const m = { A: right[0], B: right[1], C: right[2] }; return m[s[0]] + m[s[1]]; };
    if (f === 0) {
        const askS = R.shuffle(['AB', 'BC', 'CA']).slice(0, 2);
        const tgt = askS.map(corr);
        const val = askS.reduce((t, s) => t + sides[s], 0);
        if (sides.AB === sides.BC || sides.BC === sides.CA || sides.AB === sides.CA)
            return null;
        return { q: `$\\triangle ABC \\equiv \\triangle ${right}$이고 $\\overline{AB} = ${sides.AB}$, $\\overline{BC} = ${sides.BC}$, $\\overline{CA} = ${sides.CA}$일 때, $\\overline{${tgt[0]}} + \\overline{${tgt[1]}}$의 값을 구하시오.`, a: `${val}`,
            x: xs(val, [sides.AB + sides.BC, sides.BC + sides.CA, sides.AB + sides.CA, val + 1]), h: ['합동 기호에서 꼭짓점은 쓴 순서대로 대응합니다.', `$A \\to ${right[0]}$, $B \\to ${right[1]}$, $C \\to ${right[2]}$`], s: `$\\overline{${tgt[0]}}$는 $\\overline{${askS[0]}}$, $\\overline{${tgt[1]}}$은 $\\overline{${askS[1]}}$에 대응 → $${sides[askS[0]]} + ${sides[askS[1]]} = ${val}$`, p: '알파벳 순서(D↔A)로 대응시키는 실수.', v: { f, right, sides, ask: tgt } };
    }
    if (f === 1) {
        const a = R.int(30, 80), b = R.int(30, 80);
        const c = 180 - a - b;
        if (c < 20 || a === b || b === c || a === c)
            return null;
        const which = R.pick([0, 1, 2]);
        const ang = [a, b, c][which];
        return { q: `$\\triangle ABC \\equiv \\triangle ${right}$이고 $\\angle A = ${a}^{\\circ}$, $\\angle B = ${b}^{\\circ}$일 때, $\\angle ${right[which]}$의 크기를 구하시오.`, a: `${ang}^{\\circ}`, x: xs(`${ang}^{\\circ}`, [a, b, c].map(v => `${v}^{\\circ}`).concat([`${180 - ang}^{\\circ}`])),
            h: ['대응하는 각의 크기는 같습니다.', `$\\angle ${right[which]}$는 $\\angle ${'ABC'[which]}$에 대응`], s: `$\\angle ${right[which]} = \\angle ${'ABC'[which]} = ${ang}^{\\circ}$ ($\\angle C = 180 - ${a} - ${b} = ${c}^{\\circ}$)`, p: '같은 위치(그림 모양)로 대응시키는 실수.', v: { f, right, a, b, which } };
    }
    const x = R.int(2, 9), p = R.int(2, 4), q = R.int(-3, 5), rr = p * x + q - x;
    const s0 = R.pick(['AB', 'BC', 'CA']);
    const t0 = corr(s0);
    if (p * x + q <= 0)
        return null;
    return { q: `$\\triangle ABC \\equiv \\triangle ${right}$이고 $\\overline{${s0}} = ${p}x ${q < 0 ? '-' : '+'} ${Math.abs(q)}$, $\\overline{${t0}} = x + ${rr}$일 때, $x$의 값을 구하시오.`, a: `${x}`, x: xs(x, [x + 1, x - 1, p * x + q, rr]),
        h: [`$\\overline{${s0}}$에 대응하는 변이 $\\overline{${t0}}$인지 확인`, '대응변의 길이는 같다'], s: `$${p}x ${q < 0 ? '-' : '+'} ${Math.abs(q)} = x + ${rr}$ → $x = ${x}$`, p: '변의 길이를 답하는 실수.', v: { f, p, q, rr } };
});
T('삼각형이 하나로 정해지는 조건', { d: 2, rate: 62, since: V, pid: '015' }, (R, o) => {
    const f = form(o);
    const a = R.int(4, 9), b = R.int(4, 9), A1 = R.int(30, 70), A2 = R.int(40, 80);
    if (f === 0)
        return { q: `$\\triangle ABC$에서 변의 길이 $${a}$, $${b}$와 각의 크기 $${A1}^{\\circ}$, $${A2}^{\\circ}$를 이용해 다음과 같이 조건을 정했다. 삼각형의 모양과 크기가 하나로 정해지지 않는 것을 고르시오.`, at: `$\\angle A = ${A1}^{\\circ}$, $\\angle B = ${A2}^{\\circ}$, $\\angle C = ${180 - A1 - A2}^{\\circ}$`, choiceOnly: true,
            x: [`$\\overline{AB} = ${a}$, $\\overline{BC} = ${b}$, $\\overline{CA} = ${a + b - 2}$`, `$\\overline{AB} = ${a}$, $\\overline{BC} = ${b}$, $\\angle B = ${A1}^{\\circ}$`, `$\\overline{AB} = ${a}$, $\\angle A = ${A1}^{\\circ}$, $\\angle B = ${A2}^{\\circ}$`, `$\\overline{BC} = ${b}$, $\\angle B = ${A1}^{\\circ}$, $\\angle C = ${A2}^{\\circ}$`],
            h: ['삼각형이 하나로 정해지는 조건: 세 변 · 두 변과 끼인각 · 한 변과 양 끝각', '세 각만 주어지면 크기가 정해질까요?'], s: '세 각만 주어지면 모양은 같지만 크기가 다른 삼각형(닮은 삼각형)이 무수히 많습니다. 예: 한 변이 $3$인 것과 $6$인 것', p: '세 각이 모두 정해졌으니 하나로 정해진다고 착각하는 실수.', v: { f } };
    if (f === 1) {
        const c = a + b + R.int(0, 3);
        return { q: `$\\triangle ABC$에서 변의 길이 $${a}$, $${b}$와 각의 크기 $${A1}^{\\circ}$, $${A2}^{\\circ}$를 이용해 다음과 같이 조건을 정했다. 삼각형이 하나로 정해지는 것을 고르시오.`, at: `$\\overline{AB} = ${a}$, $\\angle A = ${A1}^{\\circ}$, $\\overline{CA} = ${b}$`, choiceOnly: true,
            x: [`$\\angle A = ${A1}^{\\circ}$, $\\angle B = ${A2}^{\\circ}$, $\\angle C = ${180 - A1 - A2}^{\\circ}$`, `$\\overline{AB} = ${a}$, $\\overline{BC} = ${b}$, $\\overline{CA} = ${c}$`, `$\\overline{AB} = ${a}$, $\\overline{BC} = ${b}$, $\\angle A = ${A1}^{\\circ}$`, `$\\overline{BC} = ${b}$, $\\angle B = ${A1 + 60}^{\\circ}$, $\\angle C = ${A2 + 50}^{\\circ}$`],
            h: ['주어진 각이 두 변 사이(끼인각)인지 확인', '세 변이면 가장 긴 변 < 나머지 두 변의 합 인지 확인'], s: `$\\angle A$는 $\\overline{AB}$와 $\\overline{CA}$의 끼인각 → SAS로 하나로 정해짐\n세 변 $${a}, ${b}, ${c}$: $${c} \\ge ${a} + ${b}$라 삼각형이 안 됨 · $\\angle A$가 끼인각이 아닌 경우 두 개가 생길 수 있음 · 두 각의 합이 $180^{\\circ}$ 이상이면 불가능`, p: '끼인각이 아닌 각을 끼인각으로 보는 실수.', v: { f, a, b } };
    }
    return { q: `$\\overline{AB} = ${a}$, $\\overline{BC} = ${b}$인 $\\triangle ABC$가 하나로 정해지도록 $\\overline{CA}$의 길이를 자연수로 정하려고 한다. 가능한 $\\overline{CA}$의 값은 모두 몇 개인지 구하시오.`, a: u(a + b - Math.abs(a - b) - 1, '개'),
        x: xs(u(a + b - Math.abs(a - b) - 1, '개'), [u(a + b - Math.abs(a - b) + 1, '개'), u(a + b - 1, '개'), u(a + b - Math.abs(a - b), '개'), u(Math.min(a, b), '개')]),
        h: ['세 변이 주어지면 삼각형은 하나로 정해집니다 — 삼각형이 될 조건만 확인', `$|${a} - ${b}| < \\overline{CA} < ${a} + ${b}$`], s: `$${Math.abs(a - b)} < \\overline{CA} < ${a + b}$ → 자연수 $${a + b - Math.abs(a - b) - 1}$개`, p: '등호를 포함해 양 끝값까지 세는 실수.', v: { f: 2, a, b } };
});
U('중1-2', 'Ⅵ. 평면도형의 성질', '1. 다각형', '기하');
X('T12-61-01', { pid: '080', name: '정다각형으로 한 점 둘레 채우기', d: 3, rate: 60 }, R => {
    const f = R.int(0, 2);
    const IN = { 3: 60, 4: 90, 6: 120, 8: 135, 12: 150 };
    const NM = { 3: '정삼각형', 4: '정사각형', 6: '정육각형', 8: '정팔각형', 12: '정십이각형' };
    if (f === 0) {
        const combos = [[[3, 2], [4, 2]], [[4, 1], [3, 3]], [[6, 1], [3, 2]], [[6, 2], [3, 0]], [[12, 2], [3, 0]], [[12, 1], [4, 1]], [[3, 1], [4, 1]], [[4, 2], [3, 1]]];
        const [[n1, c1], [n2, c2]] = R.pick(combos);
        const used = IN[n1] * c1 + IN[n2] * c2;
        const left = 360 - used;
        if (left <= 0 || left % 60)
            return null;
        return { q: `한 점에 ${NM[n1]} $${c1}$개${c2 ? `와 ${NM[n2]} $${c2}$개` : ''}가 꼭짓점을 맞대고 겹치지 않게 놓여 있다. 남은 빈 곳을 정삼각형으로 빈틈없이 채우려면 정삼각형이 몇 개 더 필요한지 구하시오.`, a: u(left / 60, '개'), x: xs(u(left / 60, '개'), [u(left / 60 + 1, '개'), u(Math.max(0, left / 60 - 1), '개'), u(left / 90 | 0, '개'), u(6 - c1 - c2, '개')]),
            h: ['한 점 둘레의 각의 합은 $360^{\\circ}$', `${NM[n1]} 한 내각 $${IN[n1]}^{\\circ}$${c2 ? `, ${NM[n2]} $${IN[n2]}^{\\circ}$` : ''}`, '정삼각형의 한 내각은 $60^{\\circ}$'], s: `이미 쓴 각 $${used}^{\\circ}$, 남은 각 $${left}^{\\circ}$ → $${left} \\div 60 = ${left / 60}$개`, p: '한 내각 대신 외각으로 계산하는 실수.', v: { f, n1, c1, n2, c2 } };
    }
    if (f === 1) {
        const k = R.pick([3, 4, 6]);
        const n = { 3: 6, 4: 4, 6: 3 }[k];
        return { q: `합동인 정다각형 $${k}$개가 한 꼭짓점에 모여 빈틈없이 평면을 채운다. 이 정다각형의 이름을 고르시오.`, at: NM[n], choiceOnly: true, x: Object.values(NM).filter(v => v !== NM[n]).concat(['정오각형']).slice(0, 4),
            h: [`한 내각 $= 360^{\\circ} \\div ${k}$`, '한 내각이 그 값인 정다각형'], s: `한 내각 $${360 / k}^{\\circ}$ → ${NM[n]}`, p: '꼭짓점 개수 $' + k + '$를 변의 개수로 보는 실수.', v: { f, k } };
    }
    const [n, c, sq] = R.pick([[8, 2, 1], [12, 2, 0], [6, 2, 0], [6, 1, 0]]);
    if (sq === 0 && n === 6 && c === 1)
        return null;
    const rest = sq ? `정사각형 $${sq}$개` : `정삼각형 $${(360 - IN[n] * c) / 60}$개`;
    const ans = n;
    return { q: `한 점에 합동인 정다각형 $${c}$개와 ${rest}가 꼭짓점을 맞대고 빈틈없이 모여 있다. 이 정다각형은 정몇각형인지 구하시오.`, a: `${ans}`, x: xs(ans, [ans + 1, ans - 2, ans * 2, 5]),
        h: ['$360^{\\circ}$에서 다른 도형의 각을 빼고 개수로 나누면 한 내각', '한 내각 $= \\dfrac{180(n - 2)}{n}$'], s: `한 내각 $= ${IN[n]}^{\\circ}$ → $\\dfrac{180(n - 2)}{n} = ${IN[n]}$ → $n = ${n}$`, p: '외각 공식 $\\frac{360}{n}$을 내각으로 쓰는 실수.', v: { f: 2, c, rest: sq ? 90 * sq : 360 - IN[n] * c } };
});
U('중1-2', 'Ⅵ. 평면도형의 성질', '2. 원과 부채꼴', '기하');
X('T12-62-02', { pid: '019', name: '부채꼴의 둘레에서 거꾸로 구하기', d: 3, rate: 58 }, R => {
    const f = R.int(0, 2);
    for (let t = 0; t < 80; t++) {
        const r = R.int(2, 18), th = R.pick([30, 40, 45, 60, 72, 90, 120, 135, 150, 180, 210, 240, 270]);
        const arc = fr(r * th, 180);
        if (f === 0)
            return { q: `반지름의 길이가 $${r}\\,\\text{cm}$인 부채꼴의 둘레의 길이가 $(${2 * r} + ${arc.tex() === '1' ? '' : arc.tex()}\\pi)\\,\\text{cm}$일 때, 이 부채꼴의 중심각의 크기를 구하시오.`.replace('+ \\pi', '+ \\pi'), a: `${th}^{\\circ}`, x: xs(`${th}^{\\circ}`, [`${(th * 2) % 360 || 360}^{\\circ}`, `${th / 2}^{\\circ}`, `${360 - th}^{\\circ}`, `${Math.round(fr(r * th, 180).add(2 * r).n)}^{\\circ}`]),
                h: ['둘레 = 반지름 $2$개 + 호의 길이', `호의 길이 $= ${arc.tex()}\\pi$`, `$2\\pi\\times${r}\\times\\dfrac{x}{360} = ${arc.tex()}\\pi$`], s: `호 $= ${arc.tex()}\\pi$, 원둘레 $= ${2 * r}\\pi$ → $\\dfrac{x}{360} = \\dfrac{${arc.tex()}}{${2 * r}}$ → $x = ${th}$`, p: '반지름 두 개를 빼지 않고 둘레 전체를 호로 보는 실수.', v: { f, r, arcN: arc.n, arcD: arc.d } };
        if (f === 1) {
            const area = fr(r * r * th, 360);
            return { q: `반지름의 길이가 $${r}$이고 둘레의 길이가 $${2 * r} + ${arc.tex()}\\pi$인 부채꼴의 넓이를 구하시오.`, a: `${area.tex()}\\pi`, x: xs(`${area.tex()}\\pi`, [`${arc.mul(r).tex()}\\pi`, `${arc.tex()}\\pi`, `${area.mul(2).tex()}\\pi`, `${fr(r * r).tex()}\\pi`]),
                h: ['호의 길이 $l$을 먼저 구하세요.', '부채꼴 넓이 $= \\dfrac12 rl$'], s: `$l = ${arc.tex()}\\pi$ → 넓이 $= \\dfrac12\\times${r}\\times${arc.tex()}\\pi = ${area.tex()}\\pi$`, p: '$\\frac12$을 빠뜨리는 실수.', v: { f, r, arcN: arc.n, arcD: arc.d } };
        }
        if (arc.d !== 1)
            continue;
        const k = arc.n;
        return { q: `중심각의 크기가 $${th}^{\\circ}$인 부채꼴의 호의 길이가 $${k}\\pi$일 때, 이 부채꼴의 둘레의 길이를 구하시오.`, a: `${2 * r} + ${k}\\pi`, x: xs(`${2 * r} + ${k}\\pi`, [`${r} + ${k}\\pi`, `${k}\\pi`, `${4 * r} + ${k}\\pi`, `${2 * r} + ${2 * k}\\pi`]),
            h: ['반지름 $r$: $2\\pi r\\times\\dfrac{' + th + '}{360} = ' + k + '\\pi$', '둘레 = $2r$ + 호'], s: `$r = ${r}$ → 둘레 $= ${2 * r} + ${k}\\pi$`, p: '호의 길이만 답하는 실수.', v: { f, th, k } };
    }
    return null;
});
U('중1-2', 'Ⅶ. 입체도형의 성질', '1. 다면체와 회전체', '기하');
S('정육면체의 전개도 (v2.3)', '전개도를 접으면 한 줄로 이어진 네 면 중 한 칸 건너 있는 두 면이 마주 본다\n주사위는 마주 보는 두 면의 눈의 합이 7');
const NETS = [
    [[0, 1], [1, 1], [2, 1], [3, 1], [1, 0], [1, 2]], [[0, 1], [1, 1], [2, 1], [3, 1], [0, 0], [0, 2]], [[0, 1], [1, 1], [2, 1], [3, 1], [0, 0], [1, 2]], [[0, 1], [1, 1], [2, 1], [3, 1], [0, 0], [2, 2]], [[0, 1], [1, 1], [2, 1], [3, 1], [0, 0], [3, 2]],
    [[0, 1], [1, 1], [2, 1], [3, 1], [1, 0], [2, 2]], [[0, 0], [1, 0], [1, 1], [2, 1], [3, 1], [1, 2]].map(p => p), [[0, 0], [1, 0], [1, 1], [2, 1], [3, 1], [2, 2]], [[0, 0], [1, 0], [1, 1], [2, 1], [3, 1], [3, 2]], [[0, 0], [1, 0], [2, 0], [2, 1], [3, 1], [4, 1]], [[0, 0], [1, 0], [1, 1], [2, 1], [2, 2], [3, 2]],
];
export function foldOpposites(cells) {
    const key = p => p.join(','), set = new Map(cells.map((p, i) => [key(p), i])), normal = new Array(cells.length), rot = new Array(cells.length);
    const mul = (A, B) => A.map((r, i) => B[0].map((_, j) => r.reduce((s, _, k) => s + A[i][k] * B[k][j], 0)));
    const ap = (A, v) => A.map(r => r[0] * v[0] + r[1] * v[1] + r[2] * v[2]);
    const RX = s => [[1, 0, 0], [0, 0, -s], [0, s, 0]], RY = s => [[0, 0, s], [0, 1, 0], [-s, 0, 0]];
    rot[0] = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
    const q = [0];
    while (q.length) {
        const i = q.shift();
        const [x, y] = cells[i];
        for (const [dx, dy, M] of [[1, 0, RY(1)], [-1, 0, RY(-1)], [0, 1, RX(-1)], [0, -1, RX(1)]]) {
            const j = set.get(key([x + dx, y + dy]));
            if (j == null || rot[j])
                continue;
            rot[j] = mul(rot[i], M);
            q.push(j);
        }
    }
    cells.forEach((_, i) => { normal[i] = ap(rot[i], [0, 0, -1]).map(v => Math.round(v)); });
    const opp = {};
    cells.forEach((_, i) => cells.forEach((_, j) => { if (i !== j && normal[i].every((v, k) => v === -normal[j][k]))
        opp[i] = j; }));
    return opp;
}
function netSvg(cells, labels) { const s = 40, mx = Math.max(...cells.map(p => p[0])), my = Math.max(...cells.map(p => p[1])); let g = ''; cells.forEach((p, i) => { g += `<rect x="${10 + p[0] * s}" y="${10 + p[1] * s}" width="${s}" height="${s}" fill="#fff" stroke="#111" stroke-width="1.5"/>` + `<text x="${10 + p[0] * s + s / 2}" y="${10 + p[1] * s + s / 2 + 5}" text-anchor="middle" font-size="15" font-weight="700">${labels[i]}</text>`; }); return svg(g, 20 + (mx + 1) * s, 20 + (my + 1) * s); }
T('정육면체의 전개도', { d: 2, rate: 68, since: V, pid: '079' }, (R, o) => {
    const f = form(o);
    const cells = R.pick(NETS);
    const opp = foldOpposites(cells);
    if (Object.keys(opp).length !== 6)
        return null;
    if (f === 0) {
        const L = R.shuffle(['A', 'B', 'C', 'D', 'E', 'F']);
        const i = R.int(0, 5);
        return { q: '그림의 전개도로 정육면체를 만들 때, 면 ' + L[i] + '와 마주 보는 면을 고르시오.', at: L[opp[i]], choiceOnly: true, fig: netSvg(cells, L), x: L.filter((_, j) => j !== i && j !== opp[i]),
            h: ['전개도를 머릿속으로 접어 보세요. 한 줄로 이어진 면에서는 한 칸 건너 있는 면끼리 마주 봅니다.', '바로 옆에 붙은 면은 마주 볼 수 없습니다.'], s: `면 ${L[i]}와 마주 보는 면은 ${L[opp[i]]}`, p: '전개도에서 멀리 떨어진 면을 무조건 마주 본다고 보는 실수.', v: { f, cells, i, ans: opp[i] } };
    }
    const nums = new Array(6);
    const pairs = [];
    const seen = new Set();
    for (let i = 0; i < 6; i++) {
        if (seen.has(i))
            continue;
        seen.add(i);
        seen.add(opp[i]);
        pairs.push([i, opp[i]]);
    }
    if (f === 1) {
        const vals = R.shuffle([[1, 6], [2, 5], [3, 4]]);
        pairs.forEach(([a, b], k) => { const [p1, p2] = R.next() < 0.5 ? vals[k] : [vals[k][1], vals[k][0]]; nums[a] = p1; nums[b] = p2; });
        const hid = R.int(0, 5);
        const L = nums.map((v, j) => (j === hid ? '?' : String(v)));
        return { q: '그림은 마주 보는 두 면의 눈의 수의 합이 $7$인 주사위의 전개도이다. ?에 알맞은 수를 구하시오.', a: `${nums[hid]}`, fig: netSvg(cells, L), x: xs(nums[hid], [7 - nums[opp[hid]] === nums[hid] ? nums[opp[hid]] : 7 - nums[opp[hid]], ...[1, 2, 3, 4, 5, 6].filter(v => v !== nums[hid])].slice(0, 4)),
            h: ['? 면과 마주 보는 면을 찾으세요.', '마주 보는 두 면의 합이 $7$'], s: `? 면과 마주 보는 면의 수는 $${nums[opp[hid]]}$ → $7 - ${nums[opp[hid]]} = ${nums[hid]}$`, p: '옆에 붙은 면의 수로 $7$을 맞추는 실수.', v: { f, cells, hid, nums } };
    }
    const S0 = R.int(9, 15);
    pairs.forEach(([a, b]) => { const v = R.int(1, S0 - 1); nums[a] = v; nums[b] = S0 - v; });
    const [i1, i2] = R.shuffle([0, 1, 2, 3, 4, 5].filter(j => !pairs.some(([a, b]) => (a === j || b === j) && false))).filter((j, _, arr) => true).slice(0, 2);
    if (opp[i1] === i2)
        return null;
    const L = nums.map((v, j) => (j === i1 ? 'x' : j === i2 ? 'y' : String(v)));
    return { q: `그림은 정육면체의 전개도이다. 정육면체를 만들었을 때 마주 보는 두 면에 적힌 수의 합이 모두 같도록 할 때, $x + y$의 값을 구하시오.`, a: `${nums[i1] + nums[i2]}`, fig: netSvg(cells, L), x: xs(nums[i1] + nums[i2], [S0, nums[i1] + nums[i2] + 1, 2 * S0 - nums[i1] - nums[i2], Math.abs(nums[i1] - nums[i2])]),
        h: ['$x$, $y$가 아닌 면끼리 마주 보는 쌍을 찾아 합을 구하세요.', '$x$와 마주 보는 면, $y$와 마주 보는 면을 찾으세요.'], s: `마주 보는 두 수의 합 $= ${S0}$\n$x = ${S0} - ${nums[opp[i1]]} = ${nums[i1]}$, $y = ${S0} - ${nums[opp[i2]]} = ${nums[i2]}$ → $x + y = ${nums[i1] + nums[i2]}$`, p: '전개도에서 옆에 있는 수와 합을 맞추는 실수.', v: { f: 2, cells, i1, i2, nums, S0 } };
});
U('중1-2', 'Ⅷ. 자료의 정리와 해석', '1. 대푯값', '조합');
X('T12-81-02', { pid: '071', name: '알맞은 대푯값 고르기', d: 2, rate: 70 }, R => {
    const f = R.int(0, 2);
    for (let t = 0; t < 60; t++) {
        const base = R.int(6, 14);
        const d = R.shuffle([0, 1, 2, 3]).map(x => base + x);
        const big = base + R.int(35, 60);
        const data = [...d, big].sort((a, b) => a - b);
        const sum = data.reduce((a, b) => a + b, 0);
        if (sum % 5)
            continue;
        const mean = sum / 5, med = data[2];
        if (f === 0)
            return { q: `학생 5명의 통학 시간(분)이 $${R.shuffle(data).join(',\\ ')}$이다. 이 자료의 대푯값으로 평균과 중앙값 중 극단적인 값의 영향을 덜 받는 것을 골라 그 값과 함께 고르시오.`, at: `중앙값, ${med}분`, choiceOnly: true, x: [`평균, ${mean}분`, `중앙값, ${mean}분`, `평균, ${med}분`, `최빈값, ${data[0]}분`],
                h: [`평균과 중앙값을 각각 구해 보세요.`, `$${big}$분이 다른 값들과 크게 떨어져 있습니다.`], s: `정렬: $${data.join(', ')}$\n평균 $= ${mean}$분(극단값 $${big}$의 영향으로 커짐), 중앙값 $= ${med}$분 → 중앙값이 대표하기에 알맞음`, p: '평균이 항상 가장 좋은 대푯값이라고 생각하는 실수.', v: { f, data } };
        if (f === 1)
            return { q: `자료 $${R.shuffle(data).join(',\\ ')}$의 평균과 중앙값의 차를 구하시오.`, a: `${mean - med}`, x: xs(mean - med, [mean, med, big - med, mean - data[0]]),
                h: ['중앙값: 크기순으로 늘어놓은 가운데 값', '평균: 합 ÷ 개수'], s: `평균 $${mean}$, 중앙값 $${med}$ → 차 $${mean - med}$`, p: '정렬하지 않고 가운데 값을 고르는 실수.', v: { f, data } };
        const add = base + R.int(0, 5);
        const d6 = [...data, add].sort((a, b) => a - b);
        const med6 = (d6[2] + d6[3]) / 2;
        return { q: `자료 $${R.shuffle(data).join(',\\ ')}$에 $${add}$을 하나 더 넣었을 때의 중앙값을 구하시오.`, a: dec(med6), x: xs(dec(med6), [String(med), String(d6[3]), String(d6[2]), dec((d6.reduce((a, b) => a + b, 0)) / 6, 2)]),
            h: ['자료가 6개 → 가운데 두 값의 평균', '먼저 크기순으로 정렬'], s: `정렬: $${d6.join(', ')}$ → 중앙값 $\\dfrac{${d6[2]} + ${d6[3]}}{2} = ${dec(med6)}$`, p: '자료가 짝수 개일 때 가운데 한 값만 고르는 실수.', v: { f: 2, d6 } };
    }
    return null;
});
X('T12-81-01', { pid: '074', name: '잘못 입력한 값을 고친 평균', d: 2, rate: 68 }, R => {
    const f = R.int(0, 2);
    for (let t = 0; t < 60; t++) {
        const n = R.pick([4, 5, 6, 8, 10]), m = R.int(10, 30), a = R.int(5, 30), b = a + R.pick([-1, 1]) * R.int(5, 30);
        if (b <= 0)
            continue;
        const nm = fr(n * m - (b - a), n);
        if (nm.d !== 1)
            continue;
        if (f === 0)
            return { q: `어떤 자료 ${n}개의 값을 표에 입력했더니 평균이 $${m}$이었다. 그런데 $${a}$을 $${b}$로 잘못 입력한 것을 발견하였다. 바르게 고친 자료의 평균을 구하시오.`, a: `${nm.n}`, x: xs(nm.n, [m - (b - a), m + (b - a) / n, m, m - Math.sign(b - a)]),
                h: [`잘못 입력한 상태의 합 $= ${n}\\times${m}$`, `합에서 $${b}$를 빼고 $${a}$을 더하세요.`], s: `합 $${n * m}$ → 고친 합 $${n * m} - ${b} + ${a} = ${n * m - b + a}$ → 평균 $${nm.n}$`, p: '평균에서 차이를 그대로 빼는 실수 (합에서 빼야 함).', v: { f, n, m, a, b } };
        if (f === 1)
            return { q: `자료 ${n}개의 평균은 $${nm.n}$인데, 값 하나를 잘못 입력해 평균이 $${m}$이 되었다. 원래 값이 $${a}$이었다면 잘못 입력한 값을 구하시오.`, a: `${b}`, x: xs(b, [a + (m - nm.n), a - n * (m - nm.n), 2 * a - b, b + n]),
                h: ['평균의 차 × 개수 = 합의 차', `$${n}\\times(${m} - ${nm.n})$`], s: `합의 차 $= ${n}\\times${m - nm.n} = ${n * (m - nm.n)}$ → 잘못 입력한 값 $= ${a} + (${n * (m - nm.n)}) = ${b}$`, p: '평균의 차만큼만 더하는 실수.', v: { f, n, m, a, nm: nm.n } };
        const m2 = fr(n * m - a, n - 1);
        if (m2.d !== 1)
            continue;
        return { q: `자료 ${n}개의 평균은 $${m}$이다. 이 중 $${a}$을 빼면 나머지 자료의 평균은 얼마인지 구하시오.`, a: `${m2.n}`, x: xs(m2.n, [m - a / n, m, (n * m - a) / n, m2.n + 1]),
            h: ['전체 합을 먼저', `남은 개수는 $${n - 1}$개`], s: `합 $${n * m}$ − $${a}$ = $${n * m - a}$ → $${n * m - a} \\div ${n - 1} = ${m2.n}$`, p: '빼고 나서도 원래 개수로 나누는 실수.', v: { f: 2, n, m, a } };
    }
    return null;
});
U('중1-2', 'Ⅷ. 자료의 정리와 해석', '2. 자료의 정리와 해석', '조합');
S('히스토그램과 도수분포다각형 (v2.3)', '히스토그램: 계급(가로) × 도수(세로) 직사각형\n도수분포다각형: 각 직사각형 윗변의 중점을 차례로 잇고 양 끝에 도수 0인 계급을 하나씩 추가\n도수분포다각형과 가로축으로 둘러싸인 넓이 = 히스토그램 직사각형 넓이의 합\n계급은 "이상 ~ 미만"으로 겹치지 않게 나눈다');
const freqCode = T('히스토그램·도수분포다각형 읽기', { d: 2, rate: 66, since: V, pid: '017' }, (R, o) => {
    const f = form(o);
    const w = R.pick([5, 10, 20]), st = R.pick([0, 10, 20, 40, 50, 140]);
    const k = R.int(4, 6);
    const classes = Array.from({ length: k }, (_, i) => st + i * w);
    const freqs = classes.map(() => R.int(1, 9));
    const mx = Math.max(...freqs);
    if (freqs.filter(v => v === mx).length > 1)
        return null;
    const mids = classes.map(c => c + w / 2), tot = freqs.reduce((a, b) => a + b, 0);
    const fig = histo({ classes, freqs, poly: true, bars: f === 2 });
    const pts = mids.map((m, i) => `(${dec(m)}, ${freqs[i]})`).join(', ');
    if (f === 0) {
        const im = freqs.indexOf(mx);
        return { q: `계급의 크기가 $${w}$인 도수분포다각형에서 양 끝의 도수가 $0$인 점을 제외한 꼭짓점이 $${pts}$이다. 도수가 가장 큰 계급의 왼쪽 끝값('몇 이상'의 수)을 구하시오.`, a: `${classes[im]}`, fig,
            x: xs(classes[im], [mids[im], classes[im] + w, classes[im] - w, mx]), h: ['꼭짓점의 가로 좌표는 계급의 가운데 값(계급값)입니다.', '하한 $=$ 계급값 $- \\dfrac{\\text{계급의 크기}}{2}$'], s: `도수가 가장 큰 꼭짓점 $(${dec(mids[im])}, ${mx})$ → 계급 $${classes[im]}$ 이상 $${classes[im] + w}$ 미만`, p: '꼭짓점의 가로 좌표(계급값)를 그대로 하한으로 쓰는 실수.', v: { f, w, mids, freqs } };
    }
    if (f === 1)
        return { q: `계급의 크기가 $${w}$인 도수분포다각형의 꼭짓점이 (양 끝의 도수 $0$인 점 제외) $${pts}$이다. 전체 도수를 구하시오.`, a: `${tot}`, fig, x: xs(tot, [tot - freqs[0], k, tot * w, tot + 1]),
            h: ['각 꼭짓점의 세로 좌표가 그 계급의 도수입니다.', '모두 더하세요.'], s: `$${freqs.join(' + ')} = ${tot}$`, p: '가로 좌표를 더하는 실수.', v: { f, freqs } };
    return { q: `그림은 계급의 크기가 $${w}$이고 도수가 차례로 $${freqs.join(',\\ ')}$인 히스토그램과 도수분포다각형이다. 도수분포다각형과 가로축으로 둘러싸인 부분의 넓이를 구하시오.`, a: `${w * tot}`, fig, x: xs(w * tot, [tot, (w * tot) / 2, w * tot + w, w * (tot + 1)]),
        h: ['도수분포다각형 아래 넓이 = 히스토그램 넓이 합', '(계급의 크기) × (도수의 총합)'], s: `$${w}\\times${tot} = ${w * tot}$`, p: '삼각형 부분을 따로 계산하다 빠뜨리는 실수 — 잘려 나간 삼각형과 더해지는 삼각형이 합동입니다.', v: { f, w, freqs } };
});
X(freqCode, { pid: '075', name: '계급의 경계와 중복', d: 2, rate: 66 }, R => {
    const f = R.int(0, 2);
    const w = R.pick([5, 10]), st = R.pick([0, 10, 20]);
    if (f === 0) {
        const v = st + w;
        const data = R.shuffle([st + 1, st + w - 1, v, st + w + 2, st + 2 * w - 1].filter(x => x !== v).slice(0, 3).concat([v])).join(',\\ ');
        return { q: `도수분포표의 계급을 '$${st}$ 이상 $${v}$ 이하', '$${v}$ 이상 $${v + w}$ 미만'으로 나누고 자료 $${data}$을 세었더니 한 값이 두 계급에 모두 들어갔다. 두 번 센 값을 구하시오.`, a: `${v}`, x: xs(v, [st, v + w, st + 1, v - 1]),
            h: ['두 계급의 끝값이 겹치는 곳을 찾으세요.', '"이하"와 "이상"이 같은 수를 포함합니다.'], s: `$${v}$은 '$${v}$ 이하'와 '$${v}$ 이상'에 모두 포함 → 첫 계급을 '$${st}$ 이상 $${v}$ 미만'으로 고쳐야 함`, p: '끝값을 한쪽에만 넣는 규칙을 놓치는 실수.', v: { f, v } };
    }
    if (f === 1) {
        const lo = st + w, hi = lo + w;
        const data = R.shuffle([lo - 1, lo, lo + 1, hi - 1, hi, hi + 1, st + 1, hi + 3]);
        const cnt = data.filter(x => x >= lo && x < hi).length;
        return { q: `자료 $${data.join(',\\ ')}$ 중 '$${lo}$ 이상 $${hi}$ 미만' 계급에 속하는 자료는 몇 개인지 구하시오.`, a: u(cnt, '개'), x: xs(u(cnt, '개'), [u(cnt + 1, '개'), u(Math.max(0, cnt - 1), '개'), u(data.filter(x => x > lo && x <= hi).length, '개'), u(cnt + 2, '개')]),
            h: ['"이상"은 그 수를 포함, "미만"은 포함하지 않음', `$${lo} \\le x < ${hi}$`], s: `$${data.filter(x => x >= lo && x < hi).sort((a, b) => a - b).join(', ')}$ → $${cnt}$개`, p: `$${hi}$도 포함해 세는 실수.`, v: { f, data, lo, hi } };
    }
    const x = st + R.int(0, 5 * w - 1) + 0.5 * (R.int(0, 1));
    const lo = st + Math.floor((x - st) / w) * w;
    return { q: `계급의 크기가 $${w}$이고 첫 계급이 '$${st}$ 이상 $${st + w}$ 미만'인 도수분포표에서 자료 $${x}$이 속하는 계급의 계급값을 구하시오.`, a: dec(lo + w / 2), x: xs(dec(lo + w / 2), [String(lo), String(lo + w), dec(lo + w / 2 + w), dec(x)]),
        h: [`$${x}$이 속하는 계급: 몇 이상 몇 미만?`, '계급값 = (양 끝값의 합) ÷ 2'], s: `$${lo} \\le ${x} < ${lo + w}$ → 계급값 $${dec(lo + w / 2)}$`, p: '계급의 하한을 계급값으로 쓰는 실수.', v: { f: 2, x, w, st } };
});
X('T12-82-01', { pid: '016', name: '히스토그램 구간의 비율', d: 2, rate: 70 }, R => {
    const f = R.int(0, 2);
    for (let t = 0; t < 80; t++) {
        const k = 4, w = 10, st = R.pick([0, 10, 50, 140]);
        const classes = Array.from({ length: k }, (_, i) => st + i * w);
        const freqs = classes.map(() => R.int(1, 9));
        const tot = freqs.reduce((a, b) => a + b, 0);
        if (![10, 20, 25, 40, 50].includes(tot))
            continue;
        const fig = histo({ classes, freqs });
        if (f === 0) {
            const i = R.int(0, 2);
            const s2 = freqs[i] + freqs[i + 1];
            return { q: `계급의 크기가 $${w}$이고 첫 계급이 '$${classes[0]}$ 이상 $${classes[0] + w}$ 미만'인 히스토그램에서 도수가 차례로 $${freqs.join(',\\ ')}$이다. $${classes[i]}$ 이상 $${classes[i] + 2 * w}$ 미만인 자료는 전체의 몇 %인지 구하시오.`, a: `${(s2 * 100) / tot}\\%`, fig,
                x: xs(`${(s2 * 100) / tot}\\%`, [`${s2}\\%`, `${((freqs[i]) * 100) / tot}\\%`, `${((s2 + freqs[i + 2]) * 100) / tot}\\%`, `${100 - (s2 * 100) / tot}\\%`]), h: ['두 계급의 도수를 더하세요.', '(해당 도수) ÷ (전체 도수) × 100'], s: `$${freqs[i]} + ${freqs[i + 1]} = ${s2}$, 전체 $${tot}$ → $\\dfrac{${s2}}{${tot}}\\times100 = ${(s2 * 100) / tot}\\%$`, p: '도수 그대로를 %로 쓰는 실수.', v: { f, freqs, i } };
        }
        if (f === 1) {
            const i = R.int(0, 3);
            return { q: `계급의 도수가 차례로 $${freqs.join(',\\ ')}$인 히스토그램에서 $${classes[i]}$ 이상 $${classes[i] + w}$ 미만인 계급의 상대도수를 소수로 구하시오.`, a: dec(freqs[i] / tot), fig, x: xs(dec(freqs[i] / tot), [String(freqs[i]), dec(freqs[i] / 100), dec((tot - freqs[i]) / tot), dec(freqs[i] / tot + 0.1)]),
                h: ['상대도수 = (그 계급의 도수) ÷ (도수의 총합)'], s: `$${freqs[i]} \\div ${tot} = ${dec(freqs[i] / tot)}$`, p: '도수의 총합을 잘못 세는 실수.', v: { f, freqs, i } };
        }
        const p = R.pick([20, 30, 40, 50, 60]);
        const need = (p * tot) / 100 - freqs[3];
        if (!Number.isInteger(need) || need < 1 || need > 15)
            continue;
        const f2 = [...freqs];
        f2[2] = need;
        const tot2 = f2.reduce((a, b) => a + b, 0);
        const need2 = (p * tot2) / 100 - f2[3];
        if (need2 !== need)
            continue;
        return { q: `도수가 차례로 $${freqs[0]},\\ ${freqs[1]},\\ a,\\ ${freqs[3]}$인 히스토그램에서 $${classes[2]}$ 이상인 자료가 전체의 $${p}\\%$이다. $a$의 값을 구하시오.`, a: `${need}`, x: xs(need, [need + 1, need - 1, (p * tot) / 100, freqs[3]]),
            h: ['전체 도수를 $a$를 포함한 식으로', `$\\dfrac{a + ${freqs[3]}}{${freqs[0] + freqs[1] + freqs[3]} + a} = \\dfrac{${p}}{100}$`], s: `$a = ${need}$`, p: '전체 도수에 $a$를 넣지 않는 실수.', v: { f: 2, f0: freqs[0], f1: freqs[1], f3: freqs[3], p } };
    }
    return null;
});
X('T12-82-01', { pid: '072', name: '상대도수로 두 집단 비교', d: 2, rate: 72 }, R => {
    const f = R.int(0, 2);
    for (let t = 0; t < 80; t++) {
        const N1 = R.pick([20, 25, 30, 40]), N2 = R.pick([20, 25, 30, 40, 50]);
        if (N1 === N2)
            continue;
        const n1 = R.int(3, N1 - 3), n2 = R.int(3, N2 - 3);
        if (n1 * N2 === n2 * N1)
            continue;
        const big = n1 / N1 > n2 / N2 ? 'A반' : 'B반';
        if (f === 0) {
            if ((n1 > n2) === (big === 'A반'))
                continue;
            return { q: `A반 $${N1}$명 중 $${n1}$명, B반 $${N2}$명 중 $${n2}$명이 자전거로 통학한다. 자전거로 통학하는 학생의 비율이 더 높은 반을 고르시오.`, at: big, choiceOnly: true, x: [big === 'A반' ? 'B반' : 'A반', '두 반이 같다', '알 수 없다', '인원이 많은 반'],
                h: ['인원수가 다르면 수가 아니라 비율(상대도수)로 비교합니다.', `A반 $\\dfrac{${n1}}{${N1}}$, B반 $\\dfrac{${n2}}{${N2}}$`], s: `A반 $${dec(n1 / N1, 3)}$, B반 $${dec(n2 / N2, 3)}$ → ${big}`, p: '자전거 통학생 수만 비교하는 실수.', v: { f, N1, n1, N2, n2 } };
        }
        if (f === 1) {
            const d = Math.round((n1 / N1 - n2 / N2) * 100000) / 1000;
            if (!Number.isInteger(d) || Math.abs(d) < 1)
                continue;
            return { q: `A반 $${N1}$명 중 $${n1}$명, B반 $${N2}$명 중 $${n2}$명이 안경을 썼다. 두 반에서 안경을 쓴 학생의 비율의 차는 몇 %p인지 구하시오.`, a: `${Math.abs(d)}`, x: xs(Math.abs(d), [Math.abs(n1 - n2), Math.abs(d) + 5, Math.round((n1 + n2) / (N1 + N2) * 100), Math.abs(d) * 2]),
                h: ['각 반의 비율을 %로', '두 백분율의 차'], s: `A반 $${dec(n1 / N1 * 100)}\\%$, B반 $${dec(n2 / N2 * 100)}\\%$ → 차 $${Math.abs(d)}$`, p: '인원의 차를 답하는 실수.', v: { f, N1, n1, N2, n2 } };
        }
        let need = 0;
        for (let x = 0; x <= N2; x++)
            if (x / N2 > n1 / N1) {
                need = x;
                break;
            }
        if (!need)
            continue;
        return { q: `A반은 $${N1}$명 중 $${n1}$명이 동아리에 가입했다. B반 $${N2}$명 중 가입한 학생의 비율이 A반보다 높으려면 B반에서 적어도 몇 명이 가입해야 하는지 구하시오.`, a: u(need, '명'), x: xs(u(need, '명'), [u(n1, '명'), u(need - 1, '명'), u(need + 1, '명'), u(Math.round((n1 * N2) / N1), '명')]),
            h: [`B반 $x$명: $\\dfrac{x}{${N2}} > \\dfrac{${n1}}{${N1}}$`, '부등호에 주의 — "높으려면"은 같으면 안 됩니다.'], s: `$x > ${dec((n1 * N2) / N1, 3)}$ → 가장 작은 자연수 $${need}$`, p: '비율이 같은 경우를 포함하는 실수.', v: { f: 2, N1, n1, N2 } };
    }
    return null;
});
const SURVEY = [
    { goal: '우리 학교 학생들의 평소 하루 독서 시간 분포', item: '지난주 학생별 하루 평균 독서 시간', bad: ['어제 한 학생이 읽은 시간', '도서관에 있는 책의 수', '학생들이 좋아하는 책의 장르', '지난주 독서 시간이 가장 긴 학생의 이름'], target: '학교 전체 학생 중 학년·반을 고르게 뽑은 학생', tbad: ['도서부 학생만', '도서관에 온 학생만', '한 반 학생만', '책을 좋아한다고 답한 학생만'], graph: '히스토그램', gbad: ['원그래프', '그림그래프', '띠그래프', '꺾은선그래프'] },
    { goal: '우리 반 학생들의 수면 시간이 충분한지', item: '최근 2주 동안 학생별 하루 평균 수면 시간', bad: ['오늘 아침 일어난 시각', '가장 늦게 잔 학생의 수면 시간', '침대의 크기', '주말에 낮잠을 잔 학생 수'], target: '우리 반 학생 전체', tbad: ['늦게 등교한 학생만', '희망자 3명', '다른 반 학생', '보건실에 온 학생만'], graph: '도수분포다각형', gbad: ['원그래프', '그림그래프', '띠그래프', '막대 하나짜리 그래프'] },
    { goal: '우리 학교 학생들의 하루 스마트폰 사용 시간', item: '일주일 동안 학생별 하루 평균 스마트폰 사용 시간', bad: ['어제 저녁 한 시간 동안의 사용 여부', '가지고 있는 스마트폰 기종', '가장 오래 사용한 학생의 시간', '스마트폰 요금'], target: '전교생 중 학년별로 고르게 뽑은 학생', tbad: ['게임 동아리 학생만', '스마트폰이 없는 학생만', '한 학년만', '선생님들'], graph: '히스토그램', gbad: ['원그래프', '그림그래프', '띠그래프', '줄기 없는 표'] },
    { goal: '우리 반 학생들의 통학 시간 분포', item: '학생별 평소 집에서 학교까지 걸리는 시간', bad: ['오늘 지각한 학생 수', '학교까지의 버스 노선 수', '가장 먼 학생의 주소', '좋아하는 통학 수단'], target: '우리 반 학생 전체', tbad: ['버스 타는 학생만', '오늘 일찍 온 학생만', '희망자 2명', '다른 학교 학생'], graph: '줄기와 잎 그림', gbad: ['원그래프', '그림그래프', '띠그래프', '날씨 그래프'] },
];
T('통계 조사 계획하기', { d: 2, rate: 66, since: V, pid: '073' }, (R, o) => {
    const f = form(o);
    const s0 = R.pick(SURVEY);
    if (f === 0)
        return { q: `'${s0.goal}'에 대해 알아보는 통계 조사를 하려고 한다. 조사할 항목으로 가장 알맞은 것을 고르시오.`, at: s0.item, choiceOnly: true, x: s0.bad,
            h: ['조사 목적의 대상 · 기간 · 측정할 변량이 모두 맞는지 확인', '한 사람, 하루, 하나의 값만으로는 분포를 알 수 없습니다.'], s: `목적이 '${s0.goal}'이므로 여러 학생의 일정 기간 값을 재는 '${s0.item}'이 알맞습니다.`, p: '한 번의 측정이나 극단값 하나로 전체 분포를 판단하는 실수.', v: { f, g: s0.goal } };
    if (f === 1)
        return { q: `'${s0.goal}'에 대해 알아보려고 한다. 조사 대상으로 가장 알맞은 것을 고르시오.`, at: s0.target, choiceOnly: true, x: s0.tbad,
            h: ['조사 결과가 알고 싶은 집단 전체를 대표해야 합니다.', '특정 성향의 학생만 고르면 결과가 한쪽으로 치우칩니다.'], s: `알고 싶은 집단을 고르게 대표하는 '${s0.target}'이 알맞습니다.`, p: '조사하기 쉬운 사람만 골라 결과가 치우치는 실수.', v: { f, g: s0.goal } };
    return { q: `'${s0.goal}'에 대해 조사하여 자료의 분포를 한눈에 나타내려고 한다. 가장 알맞은 그래프를 고르시오.`, at: s0.graph, choiceOnly: true, x: s0.gbad,
        h: ['연속적인 수량 자료의 분포를 나타내는 그래프를 고르세요.', '원그래프·띠그래프는 비율(구성)을 나타냅니다.'], s: `수량 자료의 분포 → ${s0.graph}`, p: '비율을 보여 주는 원그래프를 분포 그래프로 고르는 실수.', v: { f, g: s0.goal } };
});
