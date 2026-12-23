// BAĞYT · plain-language texts of the current language. Kazakh and Russian are written by hand;
// English is put together from the texts of the tests themselves.
import { getLang } from '../i18n.js?v=39';
import { EXTRA, AXIS_TEXT } from '../tests/types16more.js?v=39';
import { PORTRAITS, DIRECTIONS_EN } from './portrait-texts.js?v=68';

const cache = {};
const en = value => value?.en ?? '';
const list = (values, count = 4) => (values || []).slice(0, count).map(en);

function english(resources) {
  const { DEFS, INTEL, DEEP, LEVEL_TEXT, AXES } = resources;
  const map = (source, make) => Object.fromEntries(Object.entries(source).map(([key, value]) => [key, make(value, key)]));
  const profile = key => DEFS[key].profile.types;
  const short = type => en(type.short).replace(/^.+? · /, '') || en(type.name);
  const letters = Object.fromEntries(Object.entries(AXES).flatMap(([axis, [a, b]]) =>
    [[axis[0], [en(a), en(AXIS_TEXT[axis[0]])]], [axis[1], [en(b), en(AXIS_TEXT[axis[1]])]]]));
  return {
    letters,
    names: { types16: map(resources.PORTRAITS, value => [en(value.name), en(value.tag)]), riasec: map(profile('riasec'), short), enneagram: map(profile('enneagram'), short),
      gardner: map(INTEL, value => en(value.name)), personality: map(profile('personality'), value => en(value.name)) },
    types16: map(resources.PORTRAITS, (value, key) => ({ who: [en(value.about), ...list(EXTRA[key].long)], day: [], good: list(value.strengths), care: list(value.growth), study: en(EXTRA[key].study), fits: en(value.careers), hard: '' })),
    riasec: map(profile('riasec'), value => ({ who: [en(value.about), ...list(value.long)], day: [], good: list(value.plus), care: list(value.grow), study: '', fits: en(value.careers), hard: '', low: en(value.lv?.low) })),
    enneagram: map(profile('enneagram'), value => ({ who: list(value.long), wants: en(value.about), fears: '', good: list(value.plus), care: list(value.grow), tip: en(value.grow?.[0]), fits: en(value.careers) })),
    gardner: map(INTEL, (value, key) => ({ who: en(value.about), day: list(DEEP[key]?.signs), study: en(value.study), fits: en(value.careers), low: en(LEVEL_TEXT[key]?.low) })),
    traits: Object.fromEntries(PORTRAITS.flatMap(portrait => portrait.traits.map(trait => [trait.id, trait.en]))),
    directions: DIRECTIONS_EN,
  };
}

/** Texts for reports, loaded once per language. */
export function loadPlain(resources) {
  const lang = getLang();
  return cache[lang] ||= (lang === 'en' ? Promise.resolve(english(resources))
    : Promise.all(lang === 'ru' ? [import('./plain-ru.js?v=68'), import('./stories-ru.js?v=72')] : [import('./plain-kk.js?v=68'), import('./stories-kk.js?v=72')])
      .then(([texts, stories]) => ({ ...texts.default, stories: stories.default }))).catch(error => { delete cache[lang]; throw error; });
}
