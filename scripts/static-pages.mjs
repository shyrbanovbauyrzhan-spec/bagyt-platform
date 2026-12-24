// Writes plain HTML copies of the open pages (professions, universities, grants, applicants), so that search
// engines can find them: they do not index #/ addresses one by one. The text is taken from the site itself.
// Also writes the addresses in index.html, robots.txt, sitemap.xml, the share picture and the icons.
//   node scripts/static-pages.mjs            all pages, one or two minutes; needs `npm i -g playwright`
//   node scripts/static-pages.mjs B057 002   only these pages, to look at a change
// Run it after changing the text or the look of these pages. When the site moves, change SITE and run it again.
import { execSync } from 'node:child_process';
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

// The site's own address. Empty leaves every address out of the pages.
const SITE = 'https://bagyt-kasibi-bagdar.pages.dev';
const NAME = 'Бағыт – кәсіби бағдар';
const PUB = fileURLToPath(new URL('../public/', import.meta.url));
const { chromium } = createRequire(import.meta.url)(join(execSync('npm root -g').toString().trim(), 'playwright'));
const only = process.argv.slice(2);
const read = (file) => readFileSync(join(PUB, file), 'utf8');
const write = (file, data) => { mkdirSync(dirname(join(PUB, file)), { recursive: true }); writeFileSync(join(PUB, file), data); };
const esc = (v) => String(v).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const json = (value) => `<script type="application/ld+json">${JSON.stringify(value).replace(/</g, '\\u003c')}</script>`;

// ---------- what to write
const TYPES = { html: 'text/html', js: 'text/javascript', css: 'text/css', svg: 'image/svg+xml', webp: 'image/webp', json: 'application/json', jpg: 'image/jpeg', png: 'image/png', woff2: 'font/woff2' };
const server = createServer((request, answer) => {
  let file = join(PUB, decodeURIComponent(request.url.split('?')[0]));
  if (file.endsWith('/')) file += 'index.html';
  if (!existsSync(file)) { answer.writeHead(404); answer.end(); return; }
  answer.writeHead(200, { 'content-type': TYPES[extname(file).slice(1)] || 'application/octet-stream' });
  answer.end(readFileSync(file));
});
await new Promise((ready) => server.listen(0, ready));
const local = `http://localhost:${server.address().port}`;
const browser = await chromium.launch();

async function openApp(lang) {
  const context = await browser.newContext({ viewport: { width: 1200, height: 900 } });
  await context.addInitScript((code) => localStorage.setItem('bagyt-lang', code), lang);
  await context.route((url) => url.origin !== local, (route) => route.abort());
  const page = await context.newPage();
  page.on('pageerror', (error) => { throw error; });
  await page.goto(local + '/#/grants');
  await page.waitForSelector('#app h1');
  return page;
}
const first = await openApp('kk');
const codes = await first.evaluate(async () => {
  const { specGroups } = await import(performance.getEntriesByType('resource').map((r) => r.name).find((n) => n.includes('/spec/view.js')) || './js/spec/view.js');
  return specGroups().map((group) => group.code);
});
const universities = JSON.parse(read('js/spec/university-index.json')).universities;
const PAGES = [
  { hash: '#/specialties', path: 'mamandyq/', kind: 'careers' },
  ...codes.map((code) => ({ hash: `#/specialties/${code}`, path: `mamandyq/${code.toLowerCase()}/`, kind: 'career', id: code })),
  { hash: '#/universities', path: 'universitet/', kind: 'universities' },
  ...Object.keys(universities).map((id) => ({ hash: `#/universities/${id}`, path: `universitet/${id.toLowerCase()}/`, kind: 'university', id })),
  { hash: '#/abroad', path: 'shetel/', kind: 'abroad' },
  { hash: '#/universities/double', path: 'universitet/qos-diplom/', kind: 'double' },
  { hash: '#/grants', path: 'grant/', kind: 'grants' },
  { hash: '#/applicant', path: 'talapker/', kind: 'applicant' },
];
const PATHS = Object.fromEntries(PAGES.map((page) => [page.hash, page.path]));

// ---------- words around the page
const WORDS = {
  kk: {
    prefix: '', locale: 'kk_KZ', other: 'Русский', test: 'Тест тапсыру', open: 'Іздеу мен сүзгіні ашу',
    nav: [['mamandyq/', 'Мамандықтар'], ['universitet/', 'Университеттер'], ['shetel/', 'Шетелде оқу'], ['grant/', 'Грант және ҰБТ'], ['talapker/', 'Талапкер']],
    end: ['Қай мамандық саған сай?', 'Мінезіңді, қызығушылығыңды және қабілетіңді тестпен біл.'], policy: 'Құпиялылық саясаты',
    titles: {
      careers: () => ['Мамандықтар: сипаттамасы, грант балы, айлығы', 'Қазақстандағы 134 мамандық тобы: маман не істейді, кім болып жұмыс істейді, грант балы қандай, айлығы қанша, қай университетте оқытады.'],
      career: (name, text, code) => [`${name} (${code}): грант балы, айлығы, университеттер`, text],
      universities: () => ['Қазақстан университеттері: мамандықтары, өту балы, бағасы', 'Қазақстандағы 95 университет: мамандықтары, грант балдары, оқу ақысы, жатақханасы және қабылдау комиссиясының байланысы.'],
      university: (name, text) => [`${name}: мамандықтары, өту балы, оқу ақысы`, text],
      abroad: () => ['Шетелге оқуға түсу 2027: елдер, гранттар, күндер', 'Түркия, Венгрия, Қытай, Корея, Германия және басқа елдерге қалай түседі: грант, бағасы, емтихандар, аттестатқа қойылатын талап.'],
      double: () => ['Қос дипломды бағдарлама: университеттер, шарттар', 'Қазақстанда екі диплом алу жолы: қос диплом деген не, қалай түседі, қанша тұрады, қай университетте бар, студенттер не дейді.'],
      grants: () => ['Грант және ҰБТ 2027: балдар, күндер, квота', 'Грант деген не, ҰБТ қалай өтеді, қанша балл керек, қашан және қалай тапсырасың, квота кімге беріледі.'],
      applicant: () => ['Талапкерге: құжаттар, күндер, не істеу керек', 'Университетке түсетін оқушы не істеуі керек: ҰБТ-ға тіркелу, грантқа өтініш, құжаттар және күндер.'],
    },
  },
  ru: {
    prefix: 'ru/', locale: 'ru_RU', other: 'Қазақша', test: 'Пройти тест', open: 'Открыть поиск и фильтры',
    nav: [['mamandyq/', 'Профессии'], ['universitet/', 'Университеты'], ['shetel/', 'Учёба за рубежом'], ['grant/', 'Грант и ЕНТ'], ['talapker/', 'Абитуриенту']],
    end: ['Какая профессия подходит тебе?', 'Узнай свой характер, интересы и способности с помощью тестов.'], policy: 'Политика конфиденциальности',
    titles: {
      careers: () => ['Профессии: описание, баллы на грант, зарплата', '134 группы специальностей Казахстана: чем занимаются, кем работают, какие баллы нужны на грант, сколько зарабатывают и где учат.'],
      career: (name, text, code) => [`${name} (${code}): баллы на грант, зарплата, вузы`, text],
      universities: () => ['Университеты Казахстана: специальности, баллы, цены', '95 университетов Казахстана: специальности, баллы на грант, стоимость, общежитие и контакты приёмной комиссии.'],
      university: (name, text) => [`${name}: специальности, проходной балл, стоимость`, text],
      abroad: () => ['Поступление за границу 2027: страны, гранты, даты', 'Как поступить в Турцию, Венгрию, Китай, Корею, Германию и другие страны: гранты, цены, экзамены и требования к аттестату.'],
      double: () => ['Двойной диплом: вузы Казахстана, условия', 'Как получить два диплома в Казахстане: что это такое, как поступить, сколько стоит, в каких вузах есть и что говорят студенты.'],
      grants: () => ['Грант и ЕНТ 2027: баллы, даты, квоты', 'Что такое грант, как проходит ЕНТ, сколько нужно баллов, когда и как подавать заявление и кому положена квота.'],
      applicant: () => ['Абитуриенту: документы, даты, что делать', 'Что делать поступающему: регистрация на ЕНТ, заявление на грант, документы и даты.'],
    },
  },
};

// ---------- one page of the site as plain HTML
/** Runs in the browser: opens an address and returns its content without the parts that need scripts. */
async function take({ hash, kind, paths, prefix, up, lang, intro }) {
  const root = document.querySelector('#app');
  const wait = (ms) => new Promise((done) => setTimeout(done, ms));
  root.innerHTML = '';
  if (location.hash === hash) dispatchEvent(new HashChangeEvent('hashchange')); else location.hash = hash;
  const ready = { career: '.sp-page h1', careers: 'a[href="#/specialties/B057"]', university: '.tp-uni-hero h1', universities: '#univ-rows li' }[kind] || '#app h1';
  for (let i = 0; !root.querySelector(ready); i++) { if (i > 400) throw new Error('Not opened: ' + hash); await wait(25); }
  for (let button; (button = root.querySelector('#univ-more:not([hidden])'));) button.click();
  root.querySelector('#spMore')?.click();
  const page = root.cloneNode(true);
  const styles = [...page.querySelectorAll('style')].map((style) => { style.remove(); return style.textContent; });
  const name = page.querySelector('h1').textContent.trim();
  const text = (kind === 'career' ? page.querySelector('.sp-sec p') : page.querySelector('.tp-uni-hero ~ section p'))?.textContent.trim() || '';
  // Today's countdown is wrong tomorrow; the rest of the list needs scripts.
  page.querySelectorAll('.ag-now, #ab-now, #un-score, .dd-find, #dd-count, .tp-filters, .tp-quick, .ag-calc, #univ-count, #univ-query, .sp-back, .tp-back, .sp-regs, .uc-tools, dialog, script, select, input, [data-step], [data-job], [data-close], [hidden]').forEach((el) => el.remove());
  page.querySelectorAll('[data-go]').forEach((link) => { if (link.matches('a')) { link.setAttribute('href', '#' + link.dataset.go); link.removeAttribute('data-go'); } });
  page.querySelectorAll('.pic42').forEach((button) => {
    const photo = document.createElement('div');
    photo.className = button.className;
    photo.setAttribute('role', 'img');
    photo.setAttribute('aria-label', button.getAttribute('aria-label') || '');
    photo.style.cssText = button.style.cssText;
    if (button.dataset.photo) { photo.style.backgroundImage = ''; photo.dataset.photo = button.dataset.photo; }
    button.replaceWith(photo);
  });
  page.querySelectorAll('button, form, label:empty').forEach((el) => el.remove());
  // The list opens with a random profession and an invitation to search; a plain page needs a plain title.
  if (kind === 'careers') {
    page.querySelector('.cc-top').lastElementChild.remove();
    page.querySelector('h1').textContent = lang === 'ru' ? 'Профессии и специальности Казахстана' : 'Қазақстандағы мамандықтар';
    page.querySelector('.cc-top p').textContent = intro;
  }
  const relative = (address) => up + address.replace(location.origin + '/', '').replace(/^\.\//, '');
  page.querySelectorAll('a[href^="#/"]').forEach((link) => {
    const address = link.getAttribute('href'), own = paths[address] || paths[address.split('/').slice(0, 3).join('/')];
    link.setAttribute('href', own ? up + prefix + own : up + address);
  });
  page.querySelectorAll('[src]').forEach((img) => img.setAttribute('src', relative(img.getAttribute('src'))));
  page.querySelectorAll('[data-photo]').forEach((photo) => { photo.dataset.photo = relative(photo.dataset.photo); });
  page.querySelectorAll('[style*="url("]').forEach((el) => el.setAttribute('style', el.getAttribute('style').replace(/url\((["']?)(?!data:)([^"')]+)\1\)/g, (all, quote, address) => `url(${relative(address)})`)));
  return { name, text, styles, html: page.innerHTML.replace(/>\s+</g, '> <').trim() };
}

const cut = (text, size = 165) => { text = text.replace(/\s+/g, ' '); return text.length <= size ? text : text.slice(0, size).replace(/\s+\S*$/, '').replace(/[\s,;:–—-]+$/, '') + '…'; };
const css = ['design', 'app', 'admissions', 'look'].map((name) => `css/${name}.css`);
const styles = new Set();

function wrap({ path, kind, id, hash }, lang, { name, text, html }) {
  const w = WORDS[lang], other = lang === 'kk' ? 'ru' : 'kk';
  const own = w.prefix + path, up = '../'.repeat(own.split('/').length - 1), section = path.split('/')[0] + '/';
  const [title, about] = w.titles[kind](name, cut(text), id);
  const address = (code) => `${SITE}/${WORDS[code].prefix}${path}`;
  const crumbs = [[NAME, SITE + '/'], [w.nav.find(([to]) => to === section)[1], `${SITE}/${w.prefix}${section}`], ...(id ? [[name, address(lang)]] : [])];
  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#081231">
<title>${esc(title)} | ${NAME}</title>
<meta name="description" content="${esc(about)}">
${SITE ? `<link rel="canonical" href="${address(lang)}">
<link rel="alternate" hreflang="kk" href="${address('kk')}">
<link rel="alternate" hreflang="ru" href="${address('ru')}">
<meta property="og:url" content="${address(lang)}">
<meta property="og:image" content="${SITE}/img/share.jpg">
` : ''}<meta property="og:site_name" content="${NAME}">
<meta property="og:type" content="website">
<meta property="og:locale" content="${w.locale}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(about)}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${up}logo.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="${up}img/icon-180.png">
${[...css, 'css/pages.css'].map((file) => `<link rel="stylesheet" href="${up}${file}">`).join('\n')}
${!SITE ? '' : json({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: crumbs.map(([label, item], i) => ({ '@type': 'ListItem', position: i + 1, name: label, item })) })}
</head>
<body class="plain">
<header class="pl-head"><a class="pl-brand" href="${up}"><img src="${up}logo.svg" alt="" width="40" height="40"><span><b>Бағыт</b> <small>кәсіби бағдар</small></span></a>
<nav>${w.nav.map(([to, label]) => `<a href="${up}${w.prefix}${to}"${to === section ? ' aria-current="page"' : ''}>${label}</a>`).join('')}</nav>
<a class="pl-lang" href="${up}${WORDS[other].prefix}${path}" hreflang="${other}" lang="${other}">${w.other}</a><a class="pl-test" href="${up}#/tests">${w.test}</a></header>
<main><div id="app">${/^(careers|universities)$/.test(kind) ? `<p class="pl-open"><a href="${up}${hash}">${w.open}</a></p>` : ''}
${html}
</div></main>
<footer class="pl-foot"><h2>${w.end[0]}</h2><p>${w.end[1]}</p><a class="pl-test" href="${up}#/tests">${w.test}</a><p><a href="${up}">${NAME}</a> · <a href="${up}privacy.html">${w.policy}</a></p></footer>
<script>
{const p=document.querySelectorAll('[data-photo]'),s=e=>{e.style.backgroundImage='url("'+e.dataset.photo+'")'};
if('IntersectionObserver'in window){const o=new IntersectionObserver(l=>l.forEach(x=>{if(x.isIntersecting){s(x.target);o.unobserve(x.target)}}),{rootMargin:'180px'});p.forEach(e=>o.observe(e))}else p.forEach(s)}
// The site then opens in the language of this page.
try{if(!localStorage.getItem('bagyt-lang'))localStorage.setItem('bagyt-lang','${lang}')}catch{}
</script>
</body>
</html>
`;
}

if (!only.length) for (const dir of ['mamandyq', 'universitet', 'shetel', 'grant', 'talapker', 'ru']) rmSync(join(PUB, dir), { recursive: true, force: true });
const wanted = PAGES.filter((page) => !only.length || only.includes(page.id) || only.includes(page.kind));
for (const lang of ['kk', 'ru']) {
  const queue = [...wanted];
  await Promise.all(Array.from({ length: 3 }, async () => {
    const app = await openApp(lang);
    for (let page; (page = queue.shift());) {
      const own = WORDS[lang].prefix + page.path;
      const taken = await app.evaluate(take, { ...page, paths: PATHS, prefix: WORDS[lang].prefix, lang, intro: WORDS[lang].titles.careers()[1], up: '../'.repeat(own.split('/').length - 1) });
      taken.styles.forEach((style) => styles.add(style));
      write(own + 'index.html', wrap(page, lang, taken));
    }
    await app.close();
  }));
}

// ---------- shared files
if (!only.length) {
  write('css/pages.css', `/* Written by scripts/static-pages.mjs: styles of the plain pages for search engines. */\n${readFileSync(new URL('static-pages.css', import.meta.url), 'utf8')}\n${[...styles].sort().join('\n')}\n`);
  const urls = [`<url><loc>${SITE}/</loc></url>`, ...['kk', 'ru'].flatMap((lang) => PAGES.map(({ path }) => `<url><loc>${SITE}/${WORDS[lang].prefix}${path}</loc>${['kk', 'ru'].map((code) => `<xhtml:link rel="alternate" hreflang="${code}" href="${SITE}/${WORDS[code].prefix}${path}"/>`).join('')}</url>`))];
  if (SITE) write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`);
  write('robots.txt', `User-agent: *\nAllow: /\n${SITE ? `\nSitemap: ${SITE}/sitemap.xml\n` : ''}`);
  const head = !SITE ? '<!-- address:start (scripts/static-pages.mjs) -->\n<!-- address:end -->' : `<!-- address:start (scripts/static-pages.mjs) -->
<link rel="canonical" href="${SITE}/">
<meta property="og:url" content="${SITE}/">
<meta property="og:image" content="${SITE}/img/share.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
${json({ '@context': 'https://schema.org', '@type': 'WebSite', name: NAME, alternateName: ['Бағыт', 'Бағыт, кәсіби бағдар', 'Bagyt'], url: SITE + '/' })}
<!-- address:end -->`;
  write('index.html', read('index.html').replace(/<!-- address:start[\s\S]*?<!-- address:end -->/, () => head));

  // The share picture and the icons
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  await page.goto(local + '/privacy.html');
  await page.evaluate(async () => {
    const { petSvg } = await import('./js/pets.js');
    document.head.insertAdjacentHTML('beforeend', '<link rel="stylesheet" href="css/look.css"><style>*{animation:none!important}body{all:unset;display:flex;box-sizing:border-box;width:1200px;height:630px;align-items:center;gap:40px;padding:0 70px;color:#fff;font-family:Geologica,Montserrat,"Noto Sans",system-ui,sans-serif;background:radial-gradient(circle at 78% 40%,#3a55c4,#132660 45%,#081231)}h1{margin:0;font-size:150px;line-height:1;letter-spacing:-.03em}h1+p{margin:14px 0 0;font-size:58px;font-weight:700;color:#f4c765}p+p{margin:34px 0 0;font-size:31px;line-height:1.4;color:#dbe5ff}.pic{flex:none;width:400px}.pic svg{width:100%;height:auto}</style>');
    document.body.innerHTML = `<div><h1>Бағыт</h1><p>кәсіби бағдар</p><p>Мамандықтар, университеттер, грант, ҰБТ және өзіңді тануға арналған тесттер</p></div><div class="pic">${petSvg('Leopard', 'burn', { still: true })}</div>`;
    await document.fonts.ready;
  });
  await page.waitForTimeout(500);
  await page.screenshot({ path: join(PUB, 'img/share.jpg'), type: 'jpeg', quality: 86 });
  for (const size of [180, 192, 512]) {
    await page.setViewportSize({ width: size, height: size });
    // Phones round the corners themselves, so the square is filled to its edges.
    await page.setContent(`<body style="margin:0">${read('logo.svg').replace('rx="112"', '').replace('<svg', `<svg style="display:block" width="${size}" height="${size}"`)}</body>`);
    await page.screenshot({ path: join(PUB, `img/icon-${size}.png`) });
  }
}
await browser.close();
server.close();
console.log(`${wanted.length * 2} pages`);
