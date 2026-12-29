import { readSheet, restoreItems, packAnswers, QR_HEAD } from './js/qr.js';
import { gradeDetail, VERDICT_LABEL } from './js/grade.js';
import { esc, rich, renderMath, figureHtml } from './js/render.js';
import { assignPoints } from './js/paper.js';
import { scanImage } from './js/scan.js';
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)], G = $('#g'), C5 = '①②③④⑤';
if (matchMedia('(prefers-color-scheme:dark)').matches)
    document.documentElement.dataset.theme = 'dark';
const right = p => p.answerIdx ?? (() => { const m = /^[①②③④⑤]/.exec((p.answer || '').trim()); return m ? C5.indexOf(m[0]) : null; })();
const box = (h, t) => { G.innerHTML = `<h2>${esc(h)}</h2><p class="muted">${esc(t)}</p><div class="act"><label class="btn pri">QR 사진 고르기<input type="file" accept="image/*" id="f" hidden></label></div><p id="m" role="status"></p>`; $('#f').onchange = async (e) => { const f = e.target.files[0]; if (!f)
    return; $('#m').textContent = '사진에서 QR을 찾는 중…'; try {
    const s = await scanImage(f), i = (s || '').lastIndexOf('#'), d = !s ? '' : i >= 0 ? s.slice(i + 1) : s.toUpperCase().startsWith(QR_HEAD) ? s.slice(QR_HEAD.length) : '';
    if (!d)
        $('#m').textContent = '학습지 QR을 찾지 못했어요. QR이 크고 또렷한 사진을 골라 주세요.';
    else if (location.hash === `#${d}`)
        open();
    else
        location.hash = d;
}
catch (er) {
    $('#m').textContent = er.message;
} }; };
function open() {
    const d = location.hash.slice(1).toUpperCase();
    if (!d)
        return box('종이에 푼 학습지를 채점해요', '학습지 오른쪽 위 QR을 휴대폰 카메라로 찍으면 바로 열려요.');
    let x;
    try {
        x = readSheet(QR_HEAD + d);
    }
    catch (e) {
        return box('학습지를 열지 못했어요', e.message);
    }
    if (!x.full)
        return box('이 학습지는 앱에서만 채점할 수 있어요', '60문항이 넘어 QR에 문제를 담지 못했어요. 만든 기기의 Math Bank 앱에서 채점해 주세요.');
    const { list, missing } = restoreItems(x, new Map());
    if (!list.length)
        return box('이 학습지는 앱에서만 채점할 수 있어요', '직접 입력한 문제이거나 앱과 이 페이지의 버전이 달라요. 만든 기기의 Math Bank 앱에서 채점해 주세요.');
    const ps = list.map(o => o.p), no = list.map(o => o.no), key = `mb-${x.sid}-${x.key}`;
    let S = { a: {}, m: {}, fix: {}, mode: 'ans', done: false };
    try {
        const o = JSON.parse(localStorage.getItem(key));
        if (o?.a && o.m && o.fix)
            S = o;
    }
    catch { }
    const pts = x.points && !missing.length ? assignPoints(ps.map(p => ({ pid: p.id })), id => ps.find(p => p.id === id)) : null;
    document.title = `${x.name} 채점`;
    const save = () => { try {
        localStorage.setItem(key, JSON.stringify(S));
    }
    catch { } }, has = i => (S.mode === 'ox' ? !!S.m[i] : S.a[i] != null && S.a[i] !== '');
    const head = `<h2 class="no-math">${esc(x.name)}</h2><p class="muted small" style="margin:2px 0 0">${ps.length}문항</p>${missing.length ? `<div class="banner">${missing.join(', ')}번은 직접 입력한 문제이거나 버전이 달라 빼고 채점해요. 만든 기기의 앱에서는 모두 채점돼요.</div>` : ''}`;
    const ox = (i, v) => `<div class="ox" role="group" aria-label="${no[i]}번 채점">${[['o', 'O', '맞음'], ['x', 'X', '틀림']].map(([k, l, a]) => `<button type="button" class="${k} ${v === k ? 'on' : ''}" data-ox="${k}" aria-label="${a}" aria-pressed="${v === k}">${l}</button>`).join('')}</div>`;
    function form() {
        const O = S.mode === 'ox';
        const row = (p, i) => `<div class="pg-row" id="r${i}" data-i="${i}"><b class="n">${no[i]}</b><div class="grow">${O ? `${ox(i, S.m[i])}<div class="ans">정답 ${rich(p.answer)}</div>` : p.choices?.length ? `<div class="omr-b" role="radiogroup" aria-label="${no[i]}번 답">${p.choices.map((_, k) => `<button type="button" role="radio" data-c="${k}" aria-checked="${S.a[i] === k}" class="${S.a[i] === k ? 'on' : ''}">${k + 1}</button>`).join('')}</div>` : `<input type="text" data-a value="${esc(S.a[i] ?? '')}" placeholder="${p.qtype === '서술형' ? '서술형 · 마지막 답' : '답'}" aria-label="${no[i]}번 답" autocomplete="off" autocapitalize="off" enterkeyhint="next">`}</div></div>`;
        G.innerHTML = `${head}<div class="seg" role="group" aria-label="채점 방법"><button type="button" data-mode="ans" class="${O ? '' : 'on'}">답 적고 자동 채점</button><button type="button" data-mode="ox" class="${O ? 'on' : ''}">정답 보고 O·X</button></div>
      <div class="nostrip" role="group" aria-label="문항 번호">${ps.map((_, i) => `<button type="button" data-j="${i}" class="${has(i) ? 'ok' : ''}">${no[i]}</button>`).join('')}</div><div class="pg-list">${ps.map(row).join('')}</div>
      <p class="muted small">${O ? '' : '분수는 3/4, 루트는 √2 또는 루트2, 답이 여러 개면 쉼표로 적으세요. '}비워 둔 문항은 틀린 것으로 채점해요.</p>
      <div class="summary-bar"><span class="grow"><b id="n"></b><span class="muted"> / ${ps.length}</span></span><button type="button" class="btn pri" id="go">채점하기</button></div>`;
        renderMath(G);
        let ask = false;
        const cnt = () => { const n = ps.filter((_, i) => has(i)).length; $('#n').textContent = `${n}문항 입력`; $('#go').disabled = !n; $('#go').textContent = '채점하기'; ask = false; };
        cnt();
        const set = i => { $(`[data-j="${i}"]`).classList.toggle('ok', has(i)); cnt(); save(); }, next = i => $(`#r${i + 1}`)?.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
        $$('[data-mode]').forEach(b => (b.onclick = () => { S.mode = b.dataset.mode; save(); form(); }));
        $$('[data-j]').forEach(b => (b.onclick = () => { const e = $(`#r${b.dataset.j}`); e.scrollIntoView({ block: 'center' }); $('input,button', e)?.focus({ preventScroll: true }); }));
        $$('.pg-row').forEach(e => {
            const i = +e.dataset.i;
            $$('[data-c]', e).forEach(b => (b.onclick = () => { const k = +b.dataset.c; S.a[i] = S.a[i] === k ? null : k; $$('[data-c]', e).forEach(q => { const on = S.a[i] === +q.dataset.c; q.classList.toggle('on', on); q.setAttribute('aria-checked', on); }); set(i); if (S.a[i] != null)
                next(i); }));
            $$('[data-ox]', e).forEach(b => (b.onclick = () => { S.m[i] = S.m[i] === b.dataset.ox ? null : b.dataset.ox; $$('[data-ox]', e).forEach(q => { const on = S.m[i] === q.dataset.ox; q.classList.toggle('on', on); q.setAttribute('aria-pressed', on); }); set(i); }));
            const t = $('[data-a]', e);
            if (t) {
                t.oninput = () => { S.a[i] = t.value.trim(); set(i); };
                t.onkeydown = v => { if (v.key === 'Enter') {
                    const n = $$('[data-a]').find(q => +q.closest('.pg-row').dataset.i > i);
                    n ? n.focus() : t.blur();
                } };
            }
        });
        $('#go').onclick = () => { const left = ps.map((_, i) => i).filter(i => !has(i)); if (left.length && !ask) {
            ask = true;
            $('#go').textContent = `빈 ${left.length}문항은 틀림으로 채점`;
            return;
        } S.done = true; S.fix = {}; save(); result(); scrollTo(0, 0); };
    }
    const byNo = o => Object.fromEntries(ps.map((_, i) => [no[i], o[i]]).filter(([, v]) => v != null && v !== ''));
    function result() {
        const O = S.mode === 'ox', R = ps.map((p, i) => { const v = S.a[i], h = has(i), d = O ? { ok: S.m[i] === 'o', verdict: S.m[i] === 'o' ? 'correct' : 'wrong' } : !h ? { ok: false, verdict: 'blank' } : p.choices?.length ? { ok: v === right(p), verdict: v === right(p) ? 'correct' : 'wrong' } : gradeDetail(p, v); const wait = d.verdict === 'manual' && !S.fix[i]; return { i, p, ok: S.fix[i] ? S.fix[i] === 'o' : !!d.ok, wait, manual: d.verdict === 'manual', label: VERDICT_LABEL[d.verdict] || '', my: O || !h ? '' : p.choices?.length ? C5[v] : String(v) }; });
        const good = R.filter(r => r.ok && !r.wait), wait = R.filter(r => r.wait), bad = R.filter(r => !r.ok || r.manual), sum = pts && Math.round(good.reduce((a, r) => a + pts[r.i], 0) * 10) / 10, essay = R.some(r => r.p.qtype === '서술형');
        G.innerHTML = `${head}<div class="gs"><b>${good.length}</b><span>/ ${ps.length}문항 맞음${pts ? ` · ${sum}점` : ''}</span></div><p class="muted" role="status">${wait.length ? `${wait.map(r => no[r.i]).join(', ')}번은 자동으로 판단하지 못했어요. 정답과 견주어 O·X를 눌러 주세요. ` : ''}${essay && !O ? '서술형은 마지막 답만 확인했어요. ' : ''}이 결과는 이 휴대폰에만 남아요.</p>
      <div class="act"><button type="button" class="btn pri" id="re">답 고치기</button><button type="button" class="btn" id="new">처음부터 다시</button>${/Android/i.test(navigator.userAgent) ? `<a class="btn" href="mathbank://s/${esc(d + packAnswers({ mode: S.mode, a: byNo(S.a), m: byNo(S.m) }))}">앱에 기록하기</a>` : ''}</div>
      ${bad.length ? bad.map(r => `<section class="gr" data-i="${r.i}"><h3>${no[r.i]}번 <small>${r.wait ? '직접 확인' : r.ok ? '맞음' : r.label || '오답'}</small></h3><div>${rich(r.p.body)}</div>${figs(r.p)}${r.p.choices?.length ? `<ul class="ch">${r.p.choices.map((c, k) => `<li>${C5[k]} ${rich(c)}</li>`).join('')}</ul>` : ''}<p class="my">${r.my ? `내 답 <b>${esc(r.my)}</b> · ` : ''}정답 <b>${rich(r.p.answer)}</b></p>${r.manual ? ox(r.i, S.fix[r.i]) : ''}${r.p.solutions?.[0]?.body ? `<details><summary>풀이 보기</summary><div>${rich(r.p.solutions[0].body)}</div></details>` : ''}</section>`).join('') : '<p><b>모두 맞았어요.</b></p>'}`;
        renderMath(G);
        $('#re').onclick = () => { S.done = false; save(); form(); scrollTo(0, 0); };
        let sure = false;
        $('#new').onclick = e => { if (!sure) {
            sure = true;
            e.target.textContent = '적은 답을 모두 지울까요?';
            return;
        } S = { a: {}, m: {}, fix: {}, mode: S.mode, done: false }; save(); form(); scrollTo(0, 0); };
        $$('.gr [data-ox]').forEach(b => (b.onclick = () => { S.fix[b.closest('.gr').dataset.i] = b.dataset.ox; save(); const y = scrollY; result(); scrollTo(0, y); }));
    }
    S.done ? result() : form();
}
const figs = p => { try {
    const f = p.figures || (p.figure ? [p.figure] : []);
    return f.map(q => `<div>${figureHtml(q)}</div>`).join('');
}
catch {
    return '';
} };
addEventListener('hashchange', () => { open(); scrollTo(0, 0); });
open();
