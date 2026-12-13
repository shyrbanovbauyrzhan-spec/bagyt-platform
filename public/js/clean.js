// Simple profanity guard for nicknames and short public texts (kk / ru / en).
const ROOTS = [
  // ru
  'хуй', 'хуе', 'хуё', 'хуи', 'пизд', 'ебат', 'ебан', 'ебал', 'ебл', 'ёб', 'еби', 'бляд', 'блят', 'сука', 'суки', 'мудак', 'мудил', 'пидор', 'пидар', 'гандон', 'залуп', 'шлюх', 'дроч', 'манда',
  // kk
  'қотақ', 'котак', 'қутақ', 'сіктір', 'сиктир', 'сікт', 'сиким', 'амың', 'аминды', 'амынды', 'шешеңді', 'шешенди', 'жалап', 'көтің', 'котин',
  // en
  'fuck', 'shit', 'bitch', 'cunt', 'dick', 'pussy', 'nigg', 'whore', 'slut', 'porn', 'asshole',
  // translit
  'hui', 'huy', 'pizd', 'eban', 'blyad', 'blyat', 'suka', 'pidor', 'kotak', 'siktir',
];
const MAP = { '0': 'o', '1': 'i', '3': 'e', '4': 'a', '@': 'a', '$': 's', '5': 's', 'ё': 'е' };
export function normalize(s) {
  return String(s || '').toLowerCase().split('').map((c) => MAP[c] || c).join('').replace(/[\s._\-*]+/g, '');
}
export const isClean = (s) => { const n = normalize(s); return !ROOTS.some((r) => n.includes(r)); };
// letters of any language, digits, _ . -  ; 3–30 chars
export const NICK_RE = /^[\p{L}\p{N}_.\-]{3,30}$/u;
