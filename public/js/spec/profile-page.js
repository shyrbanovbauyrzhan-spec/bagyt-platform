// Builds the text sections of a profession page from profiles/<code>.json (Kazakh and Russian).
// `groupName` turns a group code into its title.
// `photo` is [sheet, tile]: a 4 by 4 picture sheet and the row-major number of the picture in it.
import { galleryStyle } from './role-gallery.js';

const style = `<style>
.sp-page .sp-panel.no li::before{content:'!'}
.sp-page .more43{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,270px),1fr));gap:12px}
.sp-page .more43 article{min-width:0;overflow-wrap:anywhere;padding:14px 16px;border:1px solid #dce7f5;border-radius:18px;background:#fff;color:#213650}
.sp-page .more43 h4{margin:0 0 6px;font-size:1.02rem;line-height:1.35;color:#18366b}
.sp-page .more43 p{margin:0;line-height:1.55;color:#304565}
.sp-page :is(.jobs42,.more43) .place43{margin-top:8px;font-size:.9rem;color:#4a6180}
.sp-page .topics43{list-style:none;padding:0;margin:0;display:flex;flex-wrap:wrap;gap:8px}
.sp-page .topics43 li{margin:0;padding:8px 14px;border-radius:999px;background:#eaf2ff;color:#18366b;line-height:1.4}
.sp-page .case43{margin:14px 0}
.sp-page :is(.able43,.diff43-list){list-style:none;padding:0;margin:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr));gap:12px}
.sp-page :is(.able43,.diff43-list) li{min-width:0;overflow-wrap:anywhere;margin:0;padding:14px 16px;border-radius:16px;background:#f1f6fd;line-height:1.5}
.sp-page .able43 span{display:block;margin-top:4px}
.sp-page .diff43-list a{font-weight:700;color:#1d55b0;line-height:1.4}.sp-page .diff43-list p{margin:6px 0 0}
.sp-page .jobs42 p+p,.sp-page .more43 p+p{margin-top:8px}
.dark .sp-page :is(.able43,.diff43-list) li{background:#22345a}.dark .sp-page .diff43-list a{color:#9cc2ff}
</style>`;

export function profileSections(profile, T, w, esc, groupName) {
  const para = text => `<p>${esc(text)}</p>`;
  const list = items => `<ul>${items.map(item => `<li>${esc(item)}</li>`).join('')}</ul>`;
  const heading = names => `<h3 class="sp-h3">${esc(T(names))}</h3>`;
  const pictured = profile.roles.filter(role => role.photo);
  // The first role is the best known one, so it leads even when it has no picture
  const leading = profile.roles.filter((role, index) => role.photo || index === 0);
  const others = profile.roles.filter(role => !leading.includes(role));

  const photo = ({ title, photo: [sheet, tile] }, index) => `<button type="button" class="pic42" data-zoom="${index}" aria-label="${esc(title)}"
    data-photo="./${sheet}.webp" style="background-position:${tile % 4 * 100 / 3}% ${Math.floor(tile / 4) * 100 / 3}%"></button>`;
  const controls = pictured.length === 1
    ? '<div class="bar42"><button data-job>1 / 1 ↓</button></div>'
    : `<div class="bar42"><button data-step="-1" aria-label="${T(['Алдыңғы', 'Назад'])}">‹</button><button data-job>1 / ${pictured.length} ↓</button><button data-step="1" aria-label="${T(['Келесі', 'Вперёд'])}">›</button></div>`;
  const gallery = `${galleryStyle}${style}<div class="album42"><div class="rail42">${pictured.map((role, index) =>
    `<figure>${photo(role, index)}<figcaption>${esc(role.title)}</figcaption></figure>`).join('')}</div>${controls}</div>
    <dialog class="zoom42"><div class="bar42"><b></b><button data-close aria-label="${w('close')}">×</button></div><div class="pic42"></div>${controls}</dialog>`;

  const about = `<section class="sp-sec text42" id="s0"><h2>${w('what')}</h2>${profile.about.map(para).join('')}
    ${profile.explain ? `${heading(['Өмірден мысалмен түсіндірейік', 'Объясним на примерах из жизни'])}${para(profile.explain)}` : ''}
    ${profile.need ? `${heading(['Бұл маман не үшін керек?', 'Зачем нужен этот специалист?'])}${para(profile.need)}` : ''}</section>`;

  const panel = (kind, title, items) => `<div class="sp-panel ${kind}"><h3>${title}</h3>${list(items)}</div>`;
  const box = (title, text) => text ? `<div class="case43"><b>${T(title)}</b>${para(text)}</div>` : '';
  const work = `<section class="sp-sec text42" id="s2"><h2>${w('does')}</h2>
    ${profile.process ? `${heading(['Жұмысы қалай жүреді?', 'Как идёт работа?'])}${para(profile.process)}` : ''}
    ${box(['Бір күні қалай өтеді?', 'Как проходит рабочий день?'], profile.walk)}
    <div class="sp-two2">${panel('ok', T(['Күнделікті жұмысы', 'Повседневная работа']), profile.does)}${panel('no', T(['Алдын ала біліп қой', 'Знай заранее']), profile.note)}</div>
    ${box(['Жұмыстан бір мысал', 'Пример из работы'], profile.example)}${box(['Өзің байқап көр', 'Попробуй сам'], profile.exercise)}</section>`;

  const details = role => `<p>${esc(role.task)}</p>${role.detail ? para(role.detail) : ''}<p class="place43"><b>${T(['Қайда', 'Где'])}:</b> ${esc(role.place)}</p>`;
  const training = T(['Қосымша оқу немесе тәжірибе қажет', 'Нужна дополнительная подготовка или опыт']);
  const roles = `<section class="sp-sec" id="s1"><h2>${w('who')}</h2>
    <div class="jobs42">${leading.map(role => { const index = pictured.indexOf(role); return `<article${index < 0 ? '' : ` id="job42-${index}"`}>${index < 0 ? '' : photo(role, index)}<h3>${esc(role.title)}</h3>${details(role)}${role.more ? `<small>${training}</small>` : ''}</article>`; }).join('')}</div>
    ${others.length ? `${heading(['Тағы кім бола аласың?', 'Кем ещё можно стать?'])}<div class="more43">${others.map(role => `<article><h4>${esc(role.title)}</h4>${details(role)}</article>`).join('')}</div>` : ''}
    ${heading(['Алғашқы жұмысты қайдан бастайсың?', 'С чего начать после учёбы?'])}${para(profile.start)}
    ${profile.employers ? `${heading(['Қандай жерлер жұмысқа алады?', 'Кто берёт на работу?'])}<ul class="topics43">${profile.employers.map(place => `<li>${esc(place)}</li>`).join('')}</ul>` : ''}</section>`;

  const skills = `<section class="sp-sec text42" id="s3"><h2>${w('study')}</h2>
    <ul class="topics43">${profile.study.map(topic => `<li>${esc(topic)}</li>`).join('')}</ul>
    ${heading(['Қандай дағдылар керек?', 'Какие навыки нужны?'])}
    <div class="sp-skills2">${profile.skills.map(([name, reason], index) => `<div class="sp-skill"><b>${index + 1}</b><div><b>${esc(name)}</b><span>${esc(reason)}</span></div></div>`).join('')}</div>
    ${profile.abilities ? `${heading(['Сенде мынадай қабілет болса, жеңіл болады', 'Будет легче, если у тебя есть эти способности'])}
    <ul class="able43">${profile.abilities.map(([name, sign]) => `<li><b>${esc(name)}</b><span>${esc(sign)}</span></li>`).join('')}</ul>` : ''}</section>`;

  const compare = profile.compare?.length ? `<section class="sp-sec" id="s8"><h2>${T(['Ұқсас мамандықтардан айырмасы', 'Чем отличается от похожих специальностей'])}</h2>
    <ul class="diff43-list">${profile.compare.map(([code, text]) => `<li><a href="#/specialties/${esc(code)}">${esc(code)} · ${esc(groupName(code))}</a><p>${esc(text)}</p></li>`).join('')}</ul></section>` : '';

  return { gallery, about, work, roles, skills, compare, references: [...(profile.sources || []), ...(profile.rules ? [profile.rules] : [])], tagline: profile.roles.slice(0, 3).map(role => role.title).join(' · ') };
}
