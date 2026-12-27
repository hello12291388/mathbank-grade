export function normText(s) {
    return String(s ?? '').replace(/^\[서술형\]\s*/, '').replace(/\n?풀이 과정을 자세히 서술하시오\.?\s*$/, '')
        .replace(/\\[dt]frac/g, '\\frac').replace(/\\(left|right|displaystyle)(?![a-zA-Z])/g, '').replace(/\\(qquad|quad)(?![a-zA-Z])/g, '').replace(/\\[,;:! ]/g, '').replace(/~/g, '')
        .replace(/([\^_])\{(\w)\}/g, '$1$2 ').replace(/\\([a-zA-Z]+)\s+/g, '\\$1 ').replace(/([\^_]\w) (?=\d)/g, '$1|').replace(/\s+/g, '');
}
const normAns = a => normText(String(a ?? '').replace(/^[①②③④⑤]\s*/, ''));
export const sigOf = p => `${normText(p?.body)}¦${JSON.stringify(p?.figures || [])}¦${normAns(p?.answer)}`;
export function makeSeen(list = []) { const s = new Set(list.filter(Boolean).map(sigOf)); return { has: p => s.has(sigOf(p)), add: p => (s.add(sigOf(p)), p), get size() { return s.size; } }; }
export function uniqueGen(seen, make, tries = 24) { for (let k = 0; k < tries; k++) {
    const p = make(k);
    if (p && !seen.has(p))
        return seen.add(p);
} return null; }
export const uniqueCount = ps => new Set(ps.map(sigOf)).size;
