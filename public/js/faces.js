// BAĞYT · the five faces under the answers of a test. The expression and the movement say the same as the words:
// 0 "no" shakes its head, 0.25 "mostly no" turns away, 0.5 "sometimes" tilts and wonders, 0.75 "mostly yes" nods, 1 "exactly me" jumps.
const INK = '#17182f';
const line = (d, w = 4) => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const eye = (x, y = 0) => `<g class="fc-eye"><ellipse cx="${x}" cy="29" rx="4.6" ry="5.8" fill="${INK}"/><circle cx="${x - 1.4 + y}" cy="26.8" r="1.9" fill="#fff"/></g>`;
const cheeks = '<ellipse cx="14" cy="38" rx="4.5" ry="3" fill="#ff5f7a" opacity=".45"/><ellipse cx="50" cy="38" rx="4.5" ry="3" fill="#ff5f7a" opacity=".45"/>';
const LOOKS = [
  { name: 'no', color: '#ff6b5e', dark: '#d9433f', art: `${line('M16 21Q21 16 27 19M48 21Q43 16 37 19', 3.5)}${line('M16 29Q21.5 34 27 29M37 29Q42.5 34 48 29', 4.5)}${line('M21 47Q32 37 43 47')}` },
  { name: 'rather-no', color: '#ffa24d', dark: '#e27a26', art: `${line('M16 21L26 19M38 19L48 21', 3.5)}${eye(22, 2.6)}${eye(42, 2.6)}${line('M23 45Q32 39.5 41 43')}` },
  { name: 'so-so', color: '#ffd24a', dark: '#e3a81e', art: `${line('M16 20H26M38 16Q43 12.5 48 16', 3.5)}${eye(22)}${eye(42)}${line('M23 43H41')}` },
  { name: 'rather-yes', color: '#a5d65a', dark: '#78b033', art: `${line('M17 18Q22 14.5 27 17M37 17Q42 14.5 47 18', 3.5)}${eye(22)}${eye(42)}${cheeks}${line('M21 40Q32 51 43 40')}` },
  { name: 'yes', color: '#45c98a', dark: '#1f9c66', art: `${line('M15 30Q21 20 27 30M37 30Q43 20 49 30', 4.5)}${cheeks}<path d="M18 37Q32 41 46 37Q45 53 32 53Q19 53 18 37Z" fill="#8e2446" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/><path d="M24 48.5Q32 43 40 48.5Q37 51.5 32 51.5Q27 51.5 24 48.5Z" fill="#ff7d92"/>` },
];
const SPARKS = '<g class="fc-sparks" fill="#ffb51f"><path d="M4 14L6 8L8 14L14 16L8 18L6 24L4 18L-2 16Z"/><path d="M57 9L58.5 4L60 9L65 10.5L60 12L58.5 17L57 12L52 10.5Z"/></g>';

/** level runs from 0, the most negative answer, to 1, the most positive. */
export function face(level) {
  const look = LOOKS[Math.round(level * 4)];
  return `<svg class="q-face fc-${look.name}" viewBox="0 0 64 64" aria-hidden="true"><g class="fc-head"><circle cx="32" cy="32" r="28" fill="${look.color}" stroke="${INK}" stroke-width="4"/>
    <path d="M7.5 40A26 26 0 0 0 56.5 40A28 28 0 0 1 7.5 40Z" fill="${look.dark}"/><ellipse cx="21" cy="13" rx="8" ry="4" transform="rotate(-28 21 13)" fill="#fff" opacity=".5"/>${look.art}</g>${look.name === 'yes' ? SPARKS : ''}</svg>`;
}
