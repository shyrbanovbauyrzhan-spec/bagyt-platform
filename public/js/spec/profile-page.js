// Builds the text sections of a profession page from profiles/<code>.json (Kazakh and Russian).
// `groupName` turns a group code into its title.
// `photo` is [sheet, tile]: a 4 by 4 picture sheet and the row-major number of the picture in it.
import { galleryStyle } from './role-gallery.js?v=77';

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
.sp-page .job43{scroll-margin-top:72px;min-width:0;overflow-wrap:anywhere;border:1px solid #dce7f5;border-radius:18px;background:#fff;color:#213650}
.sp-page :is(.jobs42,.more43){align-items:start;grid-template-columns:repeat(auto-fill,minmax(min(100%,340px),1fr))}
.sp-page .job43 summary{display:flex;margin:0;align-items:center;gap:12px;min-height:64px;padding:12px 14px;cursor:pointer;list-style:none;border-radius:18px;-webkit-tap-highlight-color:transparent}
.sp-page .job43 summary::-webkit-details-marker{display:none}
.sp-page .job43 summary:focus-visible{outline:3px solid #4d83ce;outline-offset:2px}
.sp-page .job43 summary::after{content:'';flex:none;width:9px;height:9px;margin:0 4px 4px auto;border:solid #315c93;border-width:0 2.5px 2.5px 0;transform:rotate(45deg)}
.sp-page .job43[open] summary::after{transform:rotate(-135deg);margin-bottom:-4px}
.sp-page .job43 summary>span{min-width:0}
.sp-page .job43 summary>span>:is(h3,h4){margin:0;font-size:1.02rem;line-height:1.35;color:#18366b}
.sp-page .job43 summary small{display:block;margin:4px 0 0;font-size:.9rem;font-weight:400;line-height:1.45;color:#4a6180}
.sp-page .job43 summary i{flex:none;width:64px;height:64px;border-radius:14px;background:#e3edf8 0 0/400% 400% no-repeat}
.sp-page .job43>div{padding:2px 16px 16px;border-top:1px solid #e6eef8}
.sp-page .job43>div p{margin:10px 0 0;font-size:16px;line-height:1.6;color:#304565}
.sp-page .job43>div b{display:block;color:#18366b}
.sp-page .job43>div .pic42{margin:14px auto 4px}
.sp-page .hint43{margin:0 0 12px;color:#4a6180}
.sp-page .grow43{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,330px),1fr));gap:12px;margin:14px 0}
.sp-page .grow43 article{min-width:0;overflow-wrap:anywhere;padding:16px;border:1px solid #dce7f5;border-radius:18px;background:#fff;color:#213650}
.sp-page .grow43 h3{display:flex;gap:10px;align-items:center;margin:0;font-size:1.08rem;line-height:1.35;color:#18366b}
.sp-page .grow43 h3 i{flex:none;display:grid;place-items:center;width:30px;height:30px;border-radius:10px;background:#e4efff;color:#163d79;font-style:normal;font-size:.95rem;font-weight:700}
.sp-page .grow43 p{margin:10px 0 0;font-size:16px;line-height:1.6;color:#304565}
.sp-page .grow43 p+p{padding:10px 12px;border-radius:12px;background:#eef8f1;color:#1d4630}
.sp-page .grow43 p b{display:block}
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

  const tilePosition = tile => `${tile % 4 * 100 / 3}% ${Math.floor(tile / 4) * 100 / 3}%`;
  const photo = ({ title, photo: [sheet, tile] }, index) => `<button type="button" class="pic42" data-zoom="${index}" aria-label="${esc(title)}"
    data-photo="./${sheet}.webp" style="background-position:${tilePosition(tile)}"></button>`;
  const controls = pictured.length === 1
    ? '<div class="bar42"><button data-job>1 / 1 ↓</button></div>'
    : `<div class="bar42"><button data-step="-1" aria-label="${T(['Алдыңғы', 'Назад'])}">‹</button><button data-job>1 / ${pictured.length} ↓</button><button data-step="1" aria-label="${T(['Келесі', 'Вперёд'])}">›</button></div>`;
  const gallery = `${galleryStyle}${style}<div class="album42"><div class="rail42">${pictured.map((role, index) =>
    `<figure>${photo(role, index)}<figcaption>${esc(role.title)}</figcaption></figure>`).join('')}</div>${controls}</div>
    <dialog class="zoom42"><div class="bar42"><b></b><button data-close aria-label="${w('close')}">×</button></div><div class="pic42"></div>${controls}</dialog>`;

  const about = `<section class="sp-sec text42" id="s0"><h2>${w('what')}</h2>${profile.about.map(para).join('')}${profile.deeper ? para(profile.deeper) : ''}
    ${profile.explain ? `${heading(['Өмірден мысалмен түсіндірейік', 'Объясним на примерах из жизни'])}${para(profile.explain)}` : ''}
    ${profile.need ? `${heading(['Бұл маман не үшін керек?', 'Зачем нужен этот специалист?'])}${para(profile.need)}` : ''}</section>`;

  const panel = (kind, title, items) => `<div class="sp-panel ${kind}"><h3>${title}</h3>${list(items)}</div>`;
  const box = (title, text) => text ? `<div class="case43"><b>${T(title)}</b>${para(text)}</div>` : '';
  const work = `<section class="sp-sec text42" id="s2"><h2>${w('does')}</h2>
    ${profile.process ? `${heading(['Жұмысы қалай жүреді?', 'Как идёт работа?'])}${para(profile.process)}` : ''}
    ${box(['Бір күні қалай өтеді?', 'Как проходит рабочий день?'], profile.walk)}
    <div class="sp-two2">${panel('ok', T(['Күнделікті жұмысы', 'Повседневная работа']), profile.does)}${panel('no', T(['Алдын ала біліп қой', 'Знай заранее']), profile.note)}</div>
    ${box(['Жұмыстан бір мысал', 'Пример из работы'], profile.example)}${box(['Өзің байқап көр', 'Попробуй сам'], profile.exercise)}</section>`;

  const line = (title, text) => text ? `<p><b>${T(title)}</b>${esc(text[0].toUpperCase() + text.slice(1))}</p>` : '';
  // Every job opens under its name when tapped; closed at first so that a phone shows the whole list
  const job = (role, tag) => {
    const index = pictured.indexOf(role), thumb = index < 0 ? '' : `<i data-photo="./${role.photo[0]}.webp" style="background-position:${tilePosition(role.photo[1])}"></i>`;
    return `<details class="job43"${index < 0 ? '' : ` id="job42-${index}"`}><summary>${thumb}<span><${tag}>${esc(role.title)}</${tag}><small>${esc(role.task)}</small></span></summary>
      <div>${line(['Не істейді?', 'Что делает?'], role.detail || role.task)}${line(['Қайда жұмыс істейді?', 'Где работает?'], role.place)}${line(['Осы жұмысқа не керек?', 'Что нужно для этой работы?'], role.needs)}${role.more ? `<p><b>${training}</b></p>` : ''}${index < 0 ? '' : photo(role, index)}</div></details>`;
  };
  const training = T(['Қосымша оқу немесе тәжірибе қажет', 'Нужна дополнительная подготовка или опыт']);
  const roles = `<section class="sp-sec" id="s1"><h2>${w('who')}</h2><p class="hint43">${T(['Кәсіпті бас: не істейтіні, қайда жұмыс істейтіні, не керегі ашылады.', 'Нажми на профессию: откроется, что делают, где работают и что для этого нужно.'])}</p>
    <div class="jobs42">${leading.map(role => job(role, 'h3')).join('')}</div>
    ${others.length ? `${heading(['Тағы кім бола аласың?', 'Кем ещё можно стать?'])}<div class="more43">${others.map(role => job(role, 'h4')).join('')}</div>` : ''}
    ${heading(['Алғашқы жұмысты қайдан бастайсың?', 'С чего начать после учёбы?'])}${para(profile.start)}
    ${profile.employers ? `${heading(['Қандай жерлер жұмысқа алады?', 'Кто берёт на работу?'])}<ul class="topics43">${profile.employers.map(place => `<li>${esc(place)}</li>`).join('')}</ul>` : ''}</section>`;

  const skills = `<section class="sp-sec text42" id="s9"><h2>${T(['Күшті маман болу үшін қандай дағдылар керек?', 'Какие навыки делают сильным специалистом?'])}</h2>
    <p class="hint43">${T(['Әр дағдының жұмыста не үшін керегі және оны мектепте жүріп қалай дамытуға болатыны.', 'Зачем каждый навык нужен в работе и как развивать его уже в школе.'])}</p>
    <div class="grow43">${profile.skills.map(([name, reason, practice], index) => `<article><h3><i>${index + 1}</i>${esc(name)}</h3>${line(['Не үшін керек?', 'Зачем нужен?'], reason)}${line(['Қазірден қалай дамытасың?', 'Как развивать уже сейчас?'], practice)}</article>`).join('')}</div>
    ${profile.abilities ? `${heading(['Сенде мынадай қабілет болса, жеңіл болады', 'Будет легче, если у тебя есть эти способности'])}
    <ul class="able43">${profile.abilities.map(([name, sign]) => `<li><b>${esc(name)}</b><span>${esc(sign)}</span></li>`).join('')}</ul>` : ''}</section>`;
  const study = `<section class="sp-sec text42" id="s3"><h2>${w('study')}</h2>
    <ul class="topics43">${profile.study.map(topic => `<li>${esc(topic)}</li>`).join('')}</ul></section>`;

  const compare = profile.compare?.length ? `<section class="sp-sec" id="s8"><h2>${T(['Ұқсас мамандықтардан айырмасы', 'Чем отличается от похожих специальностей'])}</h2>
    <ul class="diff43-list">${profile.compare.map(([code, text]) => `<li><a href="#/specialties/${esc(code)}">${esc(code)} · ${esc(groupName(code))}</a><p>${esc(text)}</p></li>`).join('')}</ul></section>` : '';

  return { gallery, about, work, roles, skills: skills + study, compare, references: [...(profile.sources || []), ...(profile.rules ? [profile.rules] : [])], tagline: profile.roles.slice(0, 3).map(role => role.title).join(' · ') };
}
