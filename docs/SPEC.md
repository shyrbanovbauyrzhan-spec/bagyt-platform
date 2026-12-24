# BAĞYT — product spec (owner decisions, 13 Dec 2026)

Owner: Bauyrzhan Shyrban — sole **admin** (also editor). Supersedes demo-era notes where they conflict; `ACCEPTANCE.md` stays as background.

## Platform
- Name/brand: **BAĞYT · Кәсіби бағдар беру платформасы** (keep current logo + blue/gold design from the ChatGPT-built catalog preview the owner likes).
- Free stack only: static site on GitHub (Pages) + Supabase free tier (project `bagyt-platform`, ref `unvutueqtiigjgheurlv`). No domain for now.
- Languages: kk (default), ru, en — switcher changes everything incl. talent names, tests, reports.
- Keep-alive: weekly scheduled ping (GitHub Action) so Supabase free project never pauses.
- Never copy copyrighted material: no Gallup/MBTI wording, names or logos. MBTI → own 16-type test ("16 тұлға типі"), own items.

## Roles
- **Admin** (only owner): sees all counselors and, by clicking one, all their students; issues promo codes; grants/revokes editor rights; restores editor changes (content revisions); moves a student to another counselor (school change); private chat with each counselor.
- **Editor**: edits content (specialties, universities, grant data) only when admin allows.
- **Counselor**: anyone may become one, but all are visible to admin.
- **Student**: grades 8–11. **Adult**: QABILET + specialties (+ values) access.
- School administration role: later, not now.

## Registration & linking
- Sign-in with Google (email+password as fallback). Passwords are never visible to admin; reset via email.
- Student data: first name, surname (stored; displayed as initial), grade, school, city, birth year/age; mandatory personal-data consent checkbox. Email visible only to the user.
- Counselor has an "Add students" invite link → student registers via link → auto-attached → counselor ticks to confirm → chat opens.
- Alternative: student picks counselor by nickname; can re-pick if wrong. One counselor at a time; admin can move.
- QABILET page has its own invite link (for adults/others); still needs an admin-issued QABILET code; without a code show "У вас нет промокода — напишите админу".
- Age from QABILET/registration decides student vs adult.

## Promo codes
- Only admin creates codes. Kinds are separate: **tests**, **grant analytics**, **QABILET**.
- Counselor requests N codes via "Send request" button (+ private chat with admin).
- Counselor clicks a student → "Give access" → one code is consumed automatically; counselor chooses which tests and the validity (1 week / 1 month …).
- Counselor can hand a separate code to a non-student (consultation). Code list shows activated / not activated.
- After expiry results stay; only new tests are locked.

## Tests (all game-format, each with its own visual style; HP/XP/points)
- Order: **Anketa always first (mandatory)**, then the rest in any order (suggested: 16-types, Gardner, Klimov, RIASEC, Enneagram, Motivation, Values, Work preferences, QABILET). Counselor chooses which tests a student gets.
- Restart allowed only by counselor and only if the test was NOT finished. Finished = final; next year needs a new code.
- Item counts close to originals (16-types ≈ full length; Enneagram ≈ 60) with original wording, high-quality kk/ru/en.
- Anketa: rewrite from scratch — modern, engaging, rights-respecting, lets students open up.
- Results: rich, illustrated, like popular online versions (16 types with characters; Gardner %; Klimov/Enneagram with illustrations).
- QABILET: 210 paired items (180 talent + values/priorities/motivation blocks); show all talents (34 now, may add Kazakh-specific ones → 32/36). Keep current talent-map design.
- Game layer: animal-style avatar (lightly animated), earns points per test/task, dress-up and skills; later in-class games between avatars.

## Counselor cabinet
- Students list (by school and class), progress (which tests done), reports, PDF download, view results together online.
- No comments on results; communication only via chat (text only on free tier).
- Diary/planner: per-student, per-class, per-school reports + own work plan, calendar-like ("today you have…").
- UNT scores entered by counselor; student profile shows grant chances.

## Final PDF report (kk / ru / en separately)
- Per-test analysis → combined **psychological portrait** (human, useful, no filler) → 10–15 recommended specialties. 20–30 pages (never 40).
- Cover: BAĞYT logo + a mission line; motivating quotes; note that choosing a profession is not limited to tests.
- Built from templates now; AI may be added later. Downloadable by counselor and student.

## Specialties (all of them in catalog; 10–15 recommended per student)
Each page, in kk/ru/en: what the specialty is → who you become (6–7 directions, each with explanation + where you work) → future professions → skills/strengths, what you do/don't do → salary range (realistic, several sources) and employment → UNT pass scores for last 3 years → universities and what each one teaches in depth.

## Universities
All universities of Kazakhstan incl. regional: profile, strengths, programs, statistics, employment; per program: grant score, paid-entry score, tuition (latest 2026 data).

## Grant analytics (separate premium code)
EdUser-like game flow: choose subject pair → enter score → choose quotas → search → specialties with % chance → universities: general competition first, then tech/ped/med/other quotas; filter by city. Uses 2024–2026 grant-holder lists; admin/editor update yearly. Small footnote at bottom: estimate, not a guarantee.

## Data sources
Old site https://mamandyk-kartasy-preview.workspace-172585.chatgpt.site holds verified data (dry design). Current design source: https://bagyt-catalog-preview.workspace-172585.chatgpt.site

## Build order
1. Auth + roles + counselor↔student linking + promo codes (schema: `supabase/schema.sql`, applied 13 Dec 2026).
2. Tests (anketa first) → 3. Specialties/universities → 4. Grant analytics → 5. PDF report → 6. Game layer.

## Status — 13 Dec 2026 (handoff for the next chat)
Live: https://shyrbanovbauyrzhan-spec.github.io/bagyt-platform/ (repo shyrbanovbauyrzhan-spec/bagyt-platform, branch main = deploy via GitHub Actions). Supabase project `bagyt-platform` (ref unvutueqtiigjgheurlv); owner registered via Google = admin. Google OAuth (GCP project phonic-silo-517608-u4) is in production.
Code: `public/js/app.js` (router/views), `quest.js` (game engine: single/multi/rank/scale/emoji/text/likert/stars/pair; 3 stages; lang switch mid-test), `tests/*.js` (anketa, types16, gardner 9×10, klimov 40 pairs), `avatar.js` (12 Fluent 3D characters, growth stages, journey overlay), `report.js` (PDF via html2canvas+jsPDF), `planets.js` (SVG planets), `img.js` (Fluent 3D emoji images, MIT, via jsDelivr). Bump `?v=` + `public/version.json` on every deploy (auto-reload).
Done: auth, onboarding (role cards, date of birth, gender UI, nickname profanity filter), counselor cabinet, admin panel, chat, promo codes, anketa, 16 types, Gardner (portrait + designed PDF), Klimov (lands, portrait, PDF), character picker.
TODO next: run `supabase/003_gender.sql` (gender column) if not yet applied; verify pages in browser; then tests RIASEC, Egogram (new), Enneagram (60 items), Motivation, Values, Work preferences; QABILET last. Then tasks/quests for avatar + IDP (individual development plan) with counselor; specialties, universities, grant analytics; final combined PDF.
Owner rules for ALL tests: no emoji as visuals — real illustrations; each test its own clear scenario; captions under every scale point; rest breaks in 3 stages; enough questions for validity; results: visual overview (click → details) → chart of all types → psychological portrait; descriptions for every level incl. low; real PDF download (cover, stats page, 3–5 types per page, portrait at end); natural, non-robotic kk/ru/en text; language switch anytime; no copying of copyrighted tests.

## Status — 13 Dec 2026, evening (v25)
Done: gender column applied in Supabase; "skip / не хочу отвечать" removed from all tests; own SVG art library `public/js/art.js` (no emoji); shared result+PDF engine `public/js/profile.js` (hero styles hex/ennea/ego/gauge/podium/bipolar; screen short, PDF full); Enneagram (`tests/enneagram.js`, 63 items, star-sky game, constellation progress); 16 types reworked (`t16view.js` + `tests/types16more.js`: popular names + own steppe name in brackets, % explained in words, more strengths/growth/careers, new PDF, steppe-journey progress); Anketa game layer (guide lines, picture answers, treasure-map progress, fewer text fields); RIASEC (`tests/riasec.js`, 48 items, city-of-six-districts game).
Owner answers (13 Dec): type names = code + popular name + own name; each test its own game format; own drawn illustrations instead of emoji/smileys; results short on screen, full in PDF.
NEXT: Egogram, Motivation, Values, Work preferences (all via profile.js; styles ego/gauge/podium/bipolar already built), then QABILET; Gardner/Klimov still use emoji icons — move to art.js. Dev preview: serve public/ and open `_dev.html?t=<test>&m=q|r|p` (not committed).

## Status — 13 Dec 2026, night (v27)
Another AI (commit 707bb97) added webp story covers (`public/media/test-stories`, `test-stories.js`), 3-stage map in quest.js and first versions of Egogram/Motivation/Values/Work prefs/Skills (`tests/assessment.js`).
v27 (Claude): `tests/assessment.js` rewritten — each test has its own game scene, picture answers (masks / batteries / gems / thumbs / growing plant), token trail progress, rich texts per scale (about, 2 long paragraphs, 5 strengths, 5 tips, related fields, high/mid/low). Motivation, Values, Work prefs, Skills now 5 scales × 4 = 20 items (new scales: Recognition, Challenge; Prosperity, Growth; Structure, Leading; Creativity, Organising). Answers 0..3 (old 1..5 sessions still scored). New test `tests/psychotype.js` — Ponomarenko «7 радикалов» (56 own items, mirror theme, radial result, portrait, PDF; marked as not a diagnosis). Fixes: hero text invisible on light themes (themes ego/motiv/gems/workday/grow/mirror), gauge medallion overlapping ring, column labels clipped, >6 scales → horizontal bars, Gardner chart → horizontal bars on phones, no face-smileys in answers.
NEXT: QABILET; tasks/quests + IDP; check Gardner/Klimov PDFs on phones.

## Status — 13 Dec 2026, late night (v28)
QABILET built: `tests/qabilet.js` (+ data `qab_exe.js`, `qab_inf.js`, `qab_rel.js`, `qab_str.js`). 34 talents in 4 domains, names = standard 34-theme names (owner's decision) shown as «қазақша (English)». 340 own statements (10 per talent) → 170 paired items via round-robin (every talent 10×, no pair repeats), new quest type `pair5` (A/B statements + 5-point scale) and `def.timer` (20 s per item, auto-advance, unanswered = not scored). Result: top-5 podium, 4-domain grid (top-5 bright, 6–10 medium, 25–34 dimmed), domain balance, portrait; PDF: cover, domains page, full 34 ranking, top-5 one page each, 6–10 two per page, 11–34 mini cards, portrait.
NOT yet done: the extra ~30 values/priorities items for QABILET (Values test covers this for now); specialties/universities linking (each talent already has "related fields").

## Status — 13 Dec 2026, ~23:45 (v29)
QABILET v2: 12 statements per talent (`qab_more.js` adds 2 + per-talent `hi`/`mid` texts) → 204 pair items (each talent 12×, no repeats). Result = Gallup-style: top-10 chips + 4 domain columns where top-10 are coloured and 11–34 uniformly muted; click any talent → «Талант туралы» (general) + «Сенің нәтижең бойынша» (individual: rank, hi/mid/low text, partner talent from top-5 or compensation by #1, domain context). Portrait describes the person without talent names. Careers: `qab_careers.js` (35 in-demand KZ careers with talent tags + demand note, 2026 forecasts: healthcare shortage, education, engineering, digital) → top 12 with «почему тебе». PDF ≈27 pages: cover (top-10), map + domain balance, full ranking, top-10 one page each, 11–34 two per page, portrait, careers. Bug fix: language switch right after finishing a test now re-renders the result (state.quest cleared).
## Статус v30 (2026-12-13)
- Тест мұқабалары: AI-суреттер алынды, орнына өзіміз салған анимациялы SVG эмблемалар (test-stories.js). 16 аватар суреті қалды.

## Статус v33 (2026-12-14) — Мамандықтар бөлімі басталды
- Жаңа модуль: `public/js/spec/data.js` (деректер) + `public/js/spec/view.js` (тізім + топ беті). Маршрут: `#/specialties`, `#/specialties/B057`.
- Деңгей: білім беру бағдарламаларының топтары (B-код). Кезек ҰБТ жұбы бойынша: алдымен Математика+Информатика (B011, B057, B058, B157, B158 — дайын), келесі Математика+Физика.
- Топ беті: сипаттама (өз мәтініміз, kk/ru/en), кім боласың + қайда, не істейді/не істемейді, қасиеттер, айлық, сұраныс, грант кестесі (2021–2026) және университеттер бойынша 2026 (жалпы конкурс және ауыл квотасы мин. балы).
- Дерек көздері: грант/балл — GrantKZ (ресми тізімдерден, 09.12.2026); айлық — Ұлттық статистика бюросы, 2026 III тоқсан (саланың орташа атаулы жалақысы).
- Ескерту: әр көздегі грант саны әртүрлі (мыс. B057 2026: GrantKZ 6912, ескі mamandyk-kartasy 5842). Қайсысын негізгі деп алатыны иесімен келісілуі керек.
- Әлі жоқ: ақылы оқу бағасы 2026, 6B бағдарламалар тізімі, Серпін/педагогикалық/т.б. квоталар, университеттер бөлімі.
- Басқа агент (e7291f9, 897e766) `career-catalog.js` каталогын жасады (Математика+физика, Биология+география, RIASEC сүзгісі). v33-те біріктірілді: каталогқа «Математика + информатика» жұбы мен «Информатика» пәні қосылды; `#/specialties/B0xx` (spec/data.js-та бар код) → толық топ беті (`spec/view.js`). Барлық `?v=` бір нұсқаға (33) келтірілді — бұрын 30/31/32 аралас еді (i18n екі рет жүктелу қаупі).

## Статус v34 (2026-12-14) — Математика+Информатика беттері толық қайта жасалды
- Иесінің талабы (14.12): мамандық беті визуалды, аз мәтін, суретті; реті: мамандық туралы → кім боласың (8–9 бағыт, әрқайсысына не істейді + қайда) → не істейді / не істемейді → дағдылар (неге керек) → айлық (басталуы → сала орташасы, дереккөзімен) → сұраныс → грант 2024–2026 (жасыл/қызыл көрсеткі) → квоталар (ашылып-жабылатын, 3 жыл) → университеттер (2026 грант саны бойынша сұрыпталған карточкалар, басқанда: бағдарламалар 6B, ақылы бөлім бағасы, жатақхана, әскери кафедра, сайт) → дереккөздер (жиналмалы, ең астында).
- Файлдар: `spec/data.js` (B011, B057, B058, B157, B158 мазмұны kk/ru/en, QUOTA сөздігі, SALARY, UNIS, SRC), `spec/programs.js` (EdUser-ден 6B бағдарламалар, жатақхана/әскери кафедра/сайт), `spec/view.js` (жаңа визуалды бет), `art.js` (+code, server, bug, robot глифтері), CSS «v34: specialty page».
- Дереккөздер: грант/балл — GrantKZ; квоталар 2024–2026 — EdUser API (ped/serpin/target), әлеуметтік квоталар 2026 — ескі сайттағы ресми тізім; айлық — stat.gov.kz III тоқсан 2026 + hh.kz (бастаушы 207 711, ұсыныс медианасы 418 098); ақылы бағалар — университет сайттары / Kazinform (02.08.2026). Бағасы табылмаған университетте «сайттан нақтыла» деп тұр.
- EdUser мамандық ID: B011=100, B057=143, B058=144, B158=193; MF топтары: B054=140, B055=141, B056=142, B059=145, B061=147, B062=148, B063=149, B064=150, B065=151, B165=152, B066=153, B166=154, B067=155, B167=156, B069=158, B070=159, B071=160, B074=163, B076=165, B183=170, B082=171, B094=183, B173=190, B176=192, B126=249, B171=257, B162=259, B161=309, B265=310, B172=311. B157 EdUser-де жоқ.
- Келесі: Математика + Физика топтары осы үлгімен.

## Статус v35 (2026-12-14, түстен кейін)
- Иесінің пікірі: сипаттама робот сияқты, түсініксіз → 5 топтың «Бұл қандай мамандық» мәтіні қарапайым, табиғи тілмен қайта жазылды (kk/ru/en).
- Басты баннер: тек атауы + мамандыққа сай өз салған анимациялы сурет (`spec/scenes.js`: it, sec, teach, model, crypto). Айлық пен грант баннерден алынды (айлық төменде өз бөлімінде).
- Грант бөлімі: «Қысқаша» сөйлемі + әр көрсеткіш (грант саны, жалпы конкурс балы, ауыл квотасы) жылдар бойынша қатар, араларында жасыл/қызыл көрсеткі.
- Квоталар: тақырыпта көлемі (гранттың %-ы), соңғы жылғы грант саны мен ең төмен балл, «жалпы конкурстан N балл төмен» белгісі; ашқанда — кімге арналған, қандай құжат керек, 3 жыл кестесі, дереккөз (Univision 2025 ережесі, Finratings 2026). `QINFO` data.js-та.
- Университет ашқанда: «Осы университетте тереңдетіп оқытатын бағыттар» — 6B кодты бағдарлама карточкалары, әрқайсысында «әдетте оқытылатын пәндер» (`SUBJ_RULES`, бағдарлама атауындағы кілт сөз бойынша; нақты оқу жоспары емес, бұл туралы ескертілген). EdUser API-де пәндер тізімі жоқ.

## Статус v36 (2026-12-14)
- Биология + География: 9 топ толық бетімен (B001, B002, B003, B019, B020, B041, B051, B079, B090) — `spec/data2.js`, бағдарламалар `spec/programs2.js` (EdUser ID: B001=93, B002=94, B003=95, B019=108, B020=109, B041=127, B051=137, B060=146, B079=168, B090=179).
- Мамандық бетінде шынайы фото (ашық лицензия, Openverse/Flickr, автор мен лицензия суреттің астында; жүктелмесе өз SVG суретіміз шығады) — `PHOTOS` data2.js; каталог карточкаларында кішкене фото. `specPhoto(code)` экспортталған — кейін оқушы нәтижесінде қолдану үшін.
- Грант бөлімі: жаңа диаграмма (бағана — грант саны, сызық — жалпы конкурс және ауыл квотасының ең төмен балы) + балл жолдары.
- Квоталар: (1) осы мамандыққа бөлінетін арнайы гранттар (пед, Серпін, техникалық, мақсатты, батыс өңірлер) 2024–2026; бөлінбегендері «бөлінбейді» деп; (2) барлық мамандыққа ортақ заңдағы квоталар %-бен және құжаттарымен: ауыл 35%, жетім 1%, мүгедектігі бар 2%, мүгедек тәрбиелейтін отбасы 2%, толық емес отбасы 1%, көпбалалы 5%, ұрыс ардагерлері 0,2%, мерзімді әскери қызмет 2,5%, қандас 4% (ҰБТ шегі талап етілмейді), өңірге көшетін ауыл жастары 5%. Әлеуметтік квоталардың ең төмен балы алынды (қандас квотасы араласуы мүмкін, сенімсіз).
- Университеттер: өңір/қала бойынша сүзгі, тізім 2026 грант санымен сұрыпталады.
- Каталог басында 12 ҰБТ комбинациясы (химия+физика жоқ: химиялық инженерия 2027-ден биология+химияға өтеді). Деректері әлі жоқ комбинациялар «дайындалуда».

## Статус v83 (2026-12-24)
- Университеттер, Талапкер, Грант және ҰБТ беттері бос көрінетін: браузердегі жарнама бөгегіші `ad-` деп басталатын класстарды жасырады. Барлық `ad-*` класс `tp-*` болып өзгертілді (CSS, JS, статикалық беттер, scripts/static-pages.mjs). Жаңа класс атына `ad-` қоспау керек.
