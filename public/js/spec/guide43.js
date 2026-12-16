import cases from './cases43.js'
import {jobs,links} from './jobs42.js'
const related=['a60 a58 58 a57 107 59','a58 58 107 a54 59 a59','54 a54 108 46 36 a107','36 a36 39 107 46 54','a53 52 a54 54 a55 58','a52 59 a59 58 52 0','0 a50 85 86 a86 110','8 a8 9 a6 33 7']
const tracks=[
['Цифрлық сабақ әзірлеушісі','Разработчик цифровых уроков','Digital lesson designer','Оқушы бір қатені қайталаса, оған басқа мысалды қалай ұсынуға болатынын зерттейді.','Подбирает новые примеры при повторных ошибках.','Designs alternative examples for recurring mistakes.'],
['Цифрлық модель инженері','Инженер цифровых моделей','Digital modelling engineer','Нақты нысанның өлшемін компьютердегі үлгімен салыстырып, қай тұсты қайта тексерген жөн екенін көрсетеді.','Сравнивает измерения с моделью и отмечает расхождения.','Compares field measurements with simulations to flag discrepancies.'],
['Деректер сапасының талдаушысы','Аналитик качества данных','Data quality analyst','Автоматты есепте қай топтың дерегі ескерілмегенін тексеріп, оның шешімге әсерін түсіндіреді.','Проверяет, чьи данные не попали в расчёт и как это влияет на решение.','Investigates missing records and their effect on decisions.'],
['Цифрлық қор редакторы','Редактор цифровых коллекций','Digital collections editor','Жүйе таныған атаулар мен даталарды түпнұсқамен салыстырып, іздеу нәтижесін жақсартады.','Сверяет автоматически распознанные имена и даты с оригиналом.','Verifies machine-read names and dates against originals.'],
['Интерактивті жоба авторы','Автор интерактивных проектов','Interactive producer','Көрерменнің таңдауы оқиғаның келесі бөлігіне қалай әсер ететінін жобалайды.','Продумывает, как выбор зрителя меняет ход истории.','Designs stories that respond to audience choices.'],
['Цифрлық қызметтерді зерттеуші','Исследователь цифровых услуг','Digital service researcher','Онлайн өтініштің қай кезеңінде адамға маманның тікелей көмегі керегін анықтайды.','Изучает, когда пользователю нужна помощь специалиста.','Studies when online users need human help.']]
export function guide(g,groups,L,T,w,esc,skill){
const j=groups.indexOf(g),i=g.index
const pic=(n,k)=>['p'+n,k]
const role=id=>{
 const n=parseInt(String(id).replace('a','')),b=groups[22+n],r=jobs[n]
 if(String(id).startsWith('a'))return [r[L],r[L+3],'',...pic([23,22,9,6,19,24,29][n>>4],n%16)]
 return [n===0&&L===2?'Museum specialist':T(b.roles[0][1]),T(b.roles[0][2]),L?'':b.copy[1],'fields'+(n>>4),n%16]
}
const a=j<22?[2,2,0,2,2,5,0,0,5,0,5,2,2,5,0,3,2,2,3,3,3,1][j]:
[1,2,3,48,49,50,57,60,61,62,79,80,81,82,110,111].includes(i)?0:
[0,51,52,53,58,59,106,107].includes(i)?3:i>=83&&i<=105?4:
i>=71&&i<=78||[42,55,56].includes(i)?5:i===5||i>=36&&i<=47||[54,63,108].includes(i)?2:1
const f=tracks[a]
const rows=g.path?[role(i),role('a'+i),...links[i].map(role),[f[L],f[L+3],'',...pic([27,11,7,2,14,30,20][i>>4],i%16)]]:
g.roles.filter((_,k)=>j!==0||k!==7).map((r,k)=>[T(r[1]),T(r[2]),T(r[3]),...(j<14?pic([12,18,5,3,13,1,28][j>>1],j%2*8+k):['roles40',g.idx*2+k])])
if(j>=14&&j<22)rows.push(...related[j-14].split(' ').map(role))
if(j===0){const r=g.roles[7];rows.push([T(r[1]),T(r[2]),T(r[3]),'p9',9])}
const more={B057:['a5'],B135:['a52','a107'],B036:['a55','a107'],B018:['a50'],B044:['a40','a54'],B091:['a54','108'],B031:['a100','a105'],B042:['a101','a91'],B050:['a68'],B055:['36','a36'],B140:['a41'],B046:['a39','a38'],B047:['a107','a108'],B049:['a39'],}
for(const id of more[g.code]||[]){
 const r=role(id)
 if(!rows.some(x=>x[0]===r[0]||x[3]===r[3]&&x[4]===r[4]))rows.push(r)
}
const photo=(r,k)=>`<button type="button" class="pic42" data-zoom="${k}" aria-label="${esc(r[0])}" style="background-image:url('./${r[3]}.webp');background-position:${r[4]%4*100/3}% ${Math.floor(r[4]/4)*100/3}%"></button>`
const controls='<div class="bar42"><button data-step="-1">‹</button><button data-job>1 / '+rows.length+' ↓</button><button data-step="1">›</button></div>'
const gallery=`<style>
.sp-page .sp-hero2{display:flex;align-items:center;gap:24px;flex-wrap:wrap}
.sp-hero2 .sp-hero-txt{min-width:0;flex:1 1 320px;overflow-wrap:anywhere}
.album42{width:min(100%,280px);margin:auto;text-align:center;min-width:0}
.pic42{display:block;border:0;width:100%;aspect-ratio:1;background-size:400% 400%;border-radius:16px;cursor:zoom-in;padding:0;background-color:#e3edf8}
.rail42{display:flex;scroll-snap-type:x mandatory;overflow:auto;scrollbar-width:none}
.rail42 figure{margin:0;flex:0 0 100%;scroll-snap-align:start;min-width:0}
.rail42 figcaption,.jobs42 h3{font-size:17px;line-height:1.4;margin:10px 0;font-weight:700;overflow-wrap:anywhere}
.bar42{display:flex;align-items:center;justify-content:space-between;gap:8px}
.bar42 button{border:none;border-radius:40px;background:#e4efff;color:#163d79;min-width:44px;height:44px;cursor:pointer;font-size:24px}
.bar42 [data-job]{font-size:15px;padding:0 16px}
.jobs42{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px}
.jobs42 article{min-width:0;overflow-wrap:anywhere;padding:13px;border:1px solid #dce7f5;border-radius:22px;background:#fff;box-shadow:0 6px 18px #15376709}
.jobs42 small{display:block;color:#315c93;margin-top:10px;font-weight:600}
.jobs42 p,.text42 p,.text42 li{line-height:1.65;margin:8px 0}
.zoom42{border:none;border-radius:20px;width:min(92vw,64vh,640px);padding:16px;color:#173562;margin:auto}
.zoom42::backdrop{background:#0b2045cc}
.sp-page :is(article,.sp-sec,.sp-ud-box,.sp-skill,.sp-hero-txt h1){overflow-wrap:anywhere;min-width:0}
.sp-page .sp-nav{max-width:100%;overflow-x:auto}
@media(max-width:1100px){.jobs42{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:620px){.jobs42,.sp-page .sp-skills2,.sp-page .sp-two2,.sp-page .sp-ud-grid{grid-template-columns:minmax(0,1fr)}.sp-page .sp-hero2{flex-direction:column;padding:16px}.sp-hero2 .sp-hero-txt{flex:auto;width:100%}.sp-page .sp-hero2 h1{font-size:clamp(22px,6vw,30px)}.jobs42 p{font-size:16px}}
.sp-page .album42{width:min(100%,255px);padding:12px;background:#f4f8ff;border:1px solid #dbe6fa;color:#1c3d6b;border-radius:24px;box-sizing:border-box}
.sp-page .pic42{background-repeat:no-repeat}
.jobs42 .pic42{width:min(90%,225px);margin:6px auto 16px;box-shadow:0 0 0 5px #f0f5ff}
.jobs42 article{color:#213650}
.sp-page .jobs42 article h3{color:#18366b}
.sp-page .jobs42 article p{color:#304565}
.sp-page .case43{padding:18px 20px;border-left:4px solid #4d83ce;background:#eff6ff;color:#183968;border-radius:0 14px 14px 0}
.sp-page .case43 p{color:#183968}
@media(max-width:620px){.jobs42 .pic42{max-width:210px}.sp-page .album42{width:min(100%,236px)}}
</style><div class="album42"><div class="rail42">${rows.map((r,k)=>`<figure>${photo(r,k)}<figcaption>${esc(r[0])}</figcaption></figure>`).join('')}</div>${controls}</div>
<dialog class="zoom42"><div class="bar42"><b></b><button data-close>×</button></div><div class="pic42"></div>${controls}</dialog>`
const future=T(['Болашақта дамуы мүмкін бағыт','Возможное направление в будущем','Potential future path'])
const add=T(['Қосымша оқу немесе тәжірибе қажет','Нужна дополнительная подготовка или опыт','Further training or experience needed'])
const h=x=>'<h3 class="sp-h3">'+esc(x)+'</h3>',para=x=>'<p>'+esc(x)+'</p>'
const roles=`<section class="sp-sec" id="s1"><h2>${w('who')}</h2><div class="jobs42">${rows.map((r,k)=>`<article id="job42-${k}">${photo(r,k)}<h3>${esc(r[0])}</h3>${r[2]?'<div class="sp-where">'+esc(r[2])+'</div>':''}${para(r[1])}<small>${k===7&&g.path?future:k>=(g.path?1:j>=14?2:4)||g.code==='B002'&&k===2?add:''}</small></article>`).join('')}</div>${g.path?'':h(future+' · '+f[L])+para(f[L+3])}</section>`
const study=[
['Сабақта бала дұрыс жауап берді делік. Оның тақырыпты шынымен түсінгенін қалай байқайсың? Практикада бір ойды екі тәсілмен түсіндіріп, оқушыға жаңа мысал ұсынасың.','На практике объяснишь одну идею двумя способами и дашь новый пример, чтобы проверить понимание.','During teaching practice you explain an idea two ways and use a fresh example to check understanding.'],
['Оқу жобасында әуелі сызбадан немесе өлшеу кестесінен бастайсың. Есеп пен сынақ нәтижесі сәйкес болмаса, айырманың себебін іздеп, қандай өзгеріс ұсынатыныңды қорғайсың.','В проекте сравнишь расчёт с испытанием, объяснишь расхождение и защитишь своё решение.','In a project you compare predictions with test results, investigate discrepancies and defend your design.'],
['Екі топтың нәтижесін салыстырғанда олардың көлемі, бақылау уақыты мен дерек жинау тәсілі маңызды. Семинарда осы шарттың бірін өзгертіп, қорытындың қалай өзгеретінін тексересің.','На семинаре проверишь, как размер выборки, период и способ сбора данных влияют на вывод.','Test how sample size, timing and data collection affect a conclusion.'],
['Бір оқиғаны екі адам екі түрлі еске алуы мүмкін. Семинарда мәтіннің қашан, кім үшін жазылғанын анықтап, басқа дерекпен салыстырасың.','Сравнишь два свидетельства об одном событии с учётом времени и адресата.','Compare two accounts of one event, taking their date and audience into account.'],
['Шеберханада бір жұмыстың бірнеше нұсқасын сынайсың. Бір бөлшекті өзгертіп, қайта көрсеткенде көрерменнің әсері қалай өзгергенін байқайсың.','В мастерской изменишь одну деталь и проверишь, как меняется впечатление зрителя.','In a studio you change one detail and observe how the audience responds.'],
['Адамға не қажет екенін түсіну үшін кейде сұрақты басқаша қою керек. Практикада үлгі жағдайды талдап, келесі қадамды қарапайым тілмен түсіндіруді үйренесің.','На практике разберёшь запрос человека и научишься объяснять следующий шаг простыми словами.','In a practice case you clarify a request and explain the next step in plain language.']][a]
const about='<section class="sp-sec text42" id="s0"><h2>'+w('what')+'</h2>'+g.about[L].map(para).join('')+h(w('study'))+(g.path&&L?'':'<div class="sp-chips">'+g.study.map(t=>'<span>'+esc(T(t))+'</span>').join('')+'</div>')+'<div class="case43"><b>'+T(['Мысалмен түсінейік','Разберём на примере','A practical example'])+'</b>'+para(T(cases[j]))+'</div>'+(!L&&g.path?h('Өзің байқап көр')+para(g.exercise[0]):'')+'</section>'
const examples=[
['Оқушының қай қадамда қиналғанын анықтайды.|Жұмысына жеке пікір береді.|Келесі сабаққа жаңа мысал дайындайды.|Бір бағаға қарап қабілетін бағаламайды.|Оқушының орнына тапсырманы орындамайды.|Баланың қатесін көпке күлкі етпейді.','Находит трудный шаг.|Даёт обратную связь.|Подбирает новый пример.|Не судит по одной оценке.|Не решает за ученика.|Не высмеивает ошибку.','Identifies a difficult step.|Gives feedback.|Prepares a new example.|Does not judge by one mark.|Does not do the pupil’s work.|Never mocks a mistake.'],
['Жоба талаптарын нақтылайды.|Өлшем бірлігін тексереді.|Сынақ нәтижесін тіркейді.|Бір сынаққа қарап кепілдік бермейді.|Сызбадағы өзгерісті жасырмайды.|Арнайы рұқсатсыз жұмысқа кіріспейді.','Уточняет требования.|Сверяет единицы.|Фиксирует испытания.|Не даёт гарантий по одному тесту.|Не скрывает правки чертежей.|Не работает без допуска.','Clarifies requirements.|Checks units.|Logs test results.|Never guarantees performance after one test.|Documents design changes.|Respects licensing limits.'],
['Деректің толықтығын қарайды.|Көрсеткіштерді бір өлшемге келтіреді.|Тосын мәнді түпнұсқамен салыстырады.|Қатар өзгерген екі құбылысты себеп пен салдар деп қабылдамайды.|Бос ұяшықты нөл деп санамайды.|Бір мысалды барлығына телімейді.','Проверяет полноту данных.|Сверяет шкалы.|Проверяет выбросы.|Не путает связь с причиной.|Не заменяет пропуски нулями.|Не обобщает один случай.','Checks completeness.|Aligns scales.|Checks outliers.|Does not confuse correlation with cause.|Does not count blanks as zero.|Avoids generalising from one case.'],
['Авторын анықтайды.|Деректерді салыстырады.|Түсініксіз атауды түсіндіреді.|Пікірді факт деп ұсынбайды.|Дәйексөздің мәнін өзгертпейді.|Бір адамға қарап халыққа баға бермейді.','Уточняет авторство.|Сравнивает источники.|Поясняет термины.|Не выдаёт мнение за факт.|Не искажает цитаты.|Не судит о народе по одному человеку.','Checks authorship.|Compares sources.|Annotates terms.|Separates fact from opinion.|Preserves quotation meaning.|Avoids stereotypes.'],
['Топпен негізгі ойды келіседі.|Бірнеше нұсқаны сынайды.|Көрсетілімді талқылайды.|Басқаның туындысын иемденбейді.|Алғашқы нұсқамен шектелмейді.|Бір адамның талғамын бүкіл аудиторияға телімейді.','Обсуждает замысел.|Пробует варианты.|Разбирает показ.|Не присваивает чужое.|Не ограничивается черновиком.|Не судит по одному зрителю.','Discusses the concept.|Tests alternatives.|Reviews the showing.|Credits collaborators.|Revises drafts.|Avoids relying on one viewer.'],
['Адамның өтінішін нақтылайды.|Кездесудің нәтижесін тіркейді.|Басқа маман қажет пе, соны анықтайды.|Жеке мәліметті таратпайды.|Өз құзыретінен шықпайды.|Нәтижеге кепілдік бермейді.','Уточняет запрос.|Записывает итог.|Привлекает коллег.|Не разглашает данные.|Не превышает полномочий.|Не гарантирует исход.','Clarifies requests.|Records outcomes.|Involves colleagues.|Protects privacy.|Stays within scope.|Never guarantees outcomes.']][a][L].split('|')
const boundaries=T(['Ескірген құжатқа сүйенбейді.|Тексерілмеген ақпаратты таратпайды.|Әріптесінің атынан шешім қабылдамайды.|Қатені жасырмайды.|Келісілмеген мерзімді уәде етпейді.','Не опирается на устаревшие документы.|Не распространяет слухи.|Не решает за коллегу.|Не скрывает ошибки.|Не обещает несогласованные сроки.','Avoids outdated records.|Does not spread rumours.|Does not decide for colleagues.|Reports errors.|Avoids unconfirmed deadlines.']).split('|')
const moreWork=[
['Сабаққа дейін оқушының не білетінін сұрайды.|Бір тапсырманы бірнеше деңгейге бейімдейді.|Тақырыпты өз сөзімен түсіндіріп көруді ұсынады.','Выясняет исходные знания.|Адаптирует сложность задания.|Просит объяснить идею своими словами.','Checks prior knowledge.|Adapts task difficulty.|Invites learners to explain an idea in their own words.'],
['Нәтижені бастапқы есеппен салыстырады.|Ұсынылған өзгерістің шығынын есептейді.|Жұмыс сызбасын әріптестерімен келіседі.','Сравнивает результат с расчётом.|Оценивает стоимость изменений.|Согласует чертежи с коллегами.','Compares results with calculations.|Estimates the cost of changes.|Reviews plans with colleagues.'],
['Салыстыруға лайық уақыт аралығын таңдайды.|Нәтижені кестемен түсіндіреді.|Қай дерек жетіспейтінін атап көрсетеді.','Выбирает период сравнения.|Поясняет результат таблицей.|Отмечает пробелы в данных.','Selects a comparison period.|Explains results in a table.|Identifies missing data.'],
['Сөздің мағынасы уақыт өте қалай өзгергенін тексереді.|Дерекке түсініктеме жазады.|Бастапқы мәтіннің сақталған нұсқаларын іздейді.','Изучает изменение значений.|Комментирует источник.|Ищет версии оригинала.','Traces changing meanings.|Annotates sources.|Finds original versions.'],
['Көрерменнің пікірін жинайды.|Соңғы нұсқаны көрсетілімге дайындайды.|Дайындық уақытын жоспарлайды.','Собирает отзывы зрителей.|Готовит работу к показу.|Планирует подготовку.','Collects audience feedback.|Prepares the final showing.|Plans rehearsal time.'],
['Адамның сұрағын өз сөзімен қайталап, дұрыс түсінгенін тексереді.|Келесі кездесуді жоспарлайды.|Қабылдауға қандай құжат қажет екенін түсіндіреді.','Проверяет понимание запроса.|Планирует встречу.|Объясняет, какие нужны документы.','Checks understanding.|Plans follow-up meetings.|Explains required paperwork.']][a][L].split('|')
const panel=(cl,title,items)=>'<div class="sp-panel '+cl+'"><h2>'+w(title)+'</h2><ul>'+[...new Set(items)].slice(0,8).map(s=>'<li>'+esc(s)+'</li>').join('')+'</ul></div>'
const work='<section class="sp-sec sp-two2" id="s2">'+panel('ok','does',[...(g.path?rows.slice(0,2).map(r=>r[1]):g.does[L]),...examples.slice(0,3),...moreWork])+panel('no','dont',[...g.dont[L],...examples.slice(3),...boundaries])+'</section>'
const common=T(['Сұрақ қою. Нәтижені кім және қалай қолданатынын сұра.|Жоспарлау. Күрделі жұмысты шағын кезеңдерге бөл.|Түсіндіру. Терминге күнделікті өмірден мысал келтір.|Дәлдік. Екі жазба сәйкес келмесе, түпнұсқаны аш.|Бірлесу. Әріптесің жұмысты жалғастыра алатындай жазба қалдыр.|Кері байланыс. Бір ұсынысты сынап, нәтижесін салыстыр.|Өзіңді бағалау. Алғашқы жұмысыңмен салыстырып, не жақсарғанын ата.|Бейімделу. Уақыт қысқарса, ең маңызды қадамды таңда.','Вопросы. Узнай, кому нужен результат.|Планирование. Разбей работу на этапы.|Объяснение. Приведи бытовой пример.|Точность. Проверь оригинал записи.|Команда. Оставь заметки коллеге.|Отклик. Проверь одну рекомендацию.|Самооценка. Сравни версии работы.|Гибкость. Выдели приоритет.','Questioning. Ask who needs the result.|Planning. Split tasks into stages.|Clarity. Give an everyday example.|Precision. Check the original record.|Teamwork. Leave notes for colleagues.|Feedback. Test a suggestion.|Reflection. Compare drafts.|Adaptability. Prioritise under pressure.']).split('|')
const ss=g.skills.map(r=>[T(r[1]),T(r[2])])
if(g.path)ss.push([T(['Практикалық талдау','Практический разбор','Practical reasoning']),T(g.exercise)])
if(skill)ss.push([skill[2*L],skill[2*L+1]])
for(let x of common)if(!ss.some(s=>s[0]===x.split('.')[0]))ss.push([x.split('.')[0],x.slice(x.indexOf('.')+2)])
const skills='<section class="sp-sec" id="s3"><h2>'+w('skills')+'</h2><div class="sp-skills2">'+ss.slice(0,10).map(([name,desc],k)=>'<div class="sp-skill"><b>0'+(k+1)+'</b><div><b>'+esc(name)+'</b><span>'+esc(desc)+'</span></div></div>').join('')+'</div></section>'
return {gallery,about,roles,work,skills}
}
export function bind42(app){
 const rail=app.querySelector('.rail42'),d=app.querySelector('.zoom42')
 const size=rail.children?.length||8;let pos=0
 function show(n){
 pos=(n+size)%size
 rail.scrollLeft=pos*rail.clientWidth
 if(j===0){const r=g.roles[7];rows.push([T(r[1]),T(r[2]),T(r[3]),'p9',9])}
const more={B057:['a5'],B135:['a52','a107'],B036:['a55','a107'],B018:['a50'],B044:['a40','a54'],B091:['a54','108'],B031:['a100','a105'],B042:['a101','a91'],B050:['a68'],B055:['36','a36'],B140:['a41'],B046:['a39','a38'],B047:['a107','a108'],B049:['a39'],}
for(const id of more[g.code]||[]){
 const r=role(id)
 if(!rows.some(x=>x[0]===r[0]||x[3]===r[3]&&x[4]===r[4]))rows.push(r)
}
const photo=rail.children[pos].firstElementChild
 d.querySelector('.pic42').style.cssText=photo.style.cssText+';cursor:default;margin:10px 0'
 d.querySelector('b').textContent=photo.getAttribute('aria-label')
 app.querySelectorAll('[data-job]').forEach(b=>b.textContent=(pos+1)+' / '+size+' ↓')
 }
 rail.onscroll=()=>{if(!rail.clientWidth)return;pos=Math.max(0,Math.min(size-1,Math.round(rail.scrollLeft/rail.clientWidth)));app.querySelector('[data-job]').textContent=(pos+1)+' / '+size+' ↓'}
 app.querySelectorAll('[data-zoom],[data-step],[data-close],[data-job]').forEach(b=>b.onclick=()=>{
 if(b.hasAttribute('data-zoom')){show(+b.dataset.zoom);d.showModal()}
 else if(b.dataset.step)show(pos+Number(b.dataset.step))
 else {d.close();if(b.hasAttribute('data-job'))app.querySelector('#job42-'+pos).scrollIntoView({block:'center'})}
 })
 d.onkeydown=e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight')show(pos+(e.key==='ArrowLeft'?-1:1))}
}
