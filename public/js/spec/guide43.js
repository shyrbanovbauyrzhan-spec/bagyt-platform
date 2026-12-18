import cases from './cases43.js'
import {jobs} from './jobs42.js'
import lessons from './lessons45.js'
import {mechanics} from './mechanics45.js'
export function guide(g,groups,L,T,w,esc,skill){
const j=groups.indexOf(g),i=g.index
const pic=(n,k)=>['p'+n,k]
const a=j<22?[2,2,0,2,2,5,0,0,5,0,5,2,2,5,0,3,2,2,3,3,3,1][j]:
[1,2,3,48,49,50,57,60,61,62,79,80,81,82,110,111].includes(i)?0:

[0,46,47,51,52,53,58,59,106,107].includes(i)?3:i>=83&&i<=105?4:
[42,55,56,71,72,73,74,75,76].includes(i)?5:
i>=36&&i<=45||[4,5,30,34,43,54,63,68,69,70,77,78,108].includes(i)?2:1
const m=g.code==='B056'?mechanics[L]:null
const lesson=lessons[g.code]
const omitted={B002:[2,7],B020:[7],B079:[2,3],B041:[7],B003:[1,2],B001:[7],B058:[6],B158:[3],B019:[7]}
const rows=[]
if(m){
 m[2].split('\n').forEach((line,k)=>{const [name,description]=line.split('|');rows.push([name,description,'','prof45',k,k>1])})
}else if(lesson){
 const tile=({4:4,5:5,7:6,8:7,9:8,10:9,11:10,12:11,13:12,14:13,15:14,16:15})[i]
 const img=tile?['prof45',tile]:['fields'+(i>>4),i%16]
 const main=g.roles[0],second=jobs[i]
 rows.push([i===0&&L===2?'Museum specialist':T(main[1]),L?lesson[2*L-2]:g.copy[2],L?'':g.copy[1],...img,[11,12,13,38,39,47,71,72,73,74,75,76,78].includes(i)])
 if(![3,13,35,43,46,51,64,65,76,87,89,90,99,107].includes(i)&&second[L]!==rows[0][0])rows.push([second[L],second[L+3],'',...pic([23,22,9,6,19,24,29][i>>4],i%16),true])
}else{
 g.roles.forEach((r,k)=>{
 if(omitted[g.code]?.includes(k))return
 const img=j>=14?['roles40',g.idx*2+k]:j===0&&k===7?pic(9,9):pic([12,18,5,3,13,1,28][j>>1],j%2*8+(j===0&&k===8?7:k))
 rows.push([T(r[1]),T(r[2]),T(r[3]),...img,k>=4||j===14+2||g.code==='B062'||g.code==='B036'&&k===1||g.code==='B041'&&k===1])
 })
}
const photo=(r,k)=>`<button type="button" class="pic42" data-zoom="${k}" aria-label="${esc(r[0])}" data-photo="./${r[3]}.webp" style="background-position:${r[4]%4*100/3}% ${Math.floor(r[4]/4)*100/3}%"></button>`
const controls=rows.length===1?'<div class="bar42"><button data-job>1 / 1 ↓</button></div>':'<div class="bar42"><button data-step="-1">‹</button><button data-job>1 / '+rows.length+' ↓</button><button data-step="1">›</button></div>'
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
.jobs42{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));gap:16px}
.jobs42 article{max-width:650px;min-width:0;overflow-wrap:anywhere;padding:13px;border:1px solid #dce7f5;border-radius:22px;background:#fff;box-shadow:0 6px 18px #15376709}
.jobs42 small{display:block;color:#315c93;margin-top:10px;font-weight:600}
.jobs42 p,.text42 p,.text42 li{line-height:1.65;margin:8px 0}
.zoom42{border:none;border-radius:20px;width:min(92vw,64vh,640px);padding:16px;color:#173562;margin:auto}
.zoom42::backdrop{background:#0b2045cc}
.zoom42[open]{position:fixed;inset:0;z-index:90;max-height:90vh;overflow:auto}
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
.sp-page .text42 p{max-width:78ch;font-size:17px;line-height:1.72;margin:12px 0}.sp-page .sp-skill span{display:block;margin-top:6px;line-height:1.55}.sp-page .sp-skill div{min-width:0}.sp-page .jobs42 article:only-child{grid-column:1/-1}.bar42:has([data-job]:only-child){justify-content:center}
</style><div class="album42"><div class="rail42">${rows.map((r,k)=>`<figure>${photo(r,k)}<figcaption>${esc(r[0])}</figcaption></figure>`).join('')}</div>${controls}</div>
<dialog class="zoom42"><div class="bar42"><b></b><button data-close>×</button></div><div class="pic42"></div>${controls}</dialog>`
const add=T(['Қосымша оқу немесе тәжірибе қажет','Нужна дополнительная подготовка или опыт','Further training or experience needed'])
const h=x=>'<h3 class="sp-h3">'+esc(x)+'</h3>',para=x=>'<p>'+esc(x)+'</p>'
const roles=`<section class="sp-sec" id="s1"><h2>${w('who')}</h2><div class="jobs42">${rows.map((r,k)=>`<article id="job42-${k}">${photo(r,k)}<h3>${esc(r[0])}</h3>${r[2]?'<div class="sp-where">'+esc(r[2])+'</div>':''}${para(r[1])}${r[5]?'<small>'+add+'</small>':''}</article>`).join('')}</div></section>`
const study=[
['Сабақта бала дұрыс жауап берді делік. Оның тақырыпты шынымен түсінгенін қалай байқайсың? Практикада бір ойды екі тәсілмен түсіндіріп, оқушыға жаңа мысал ұсынасың.','На практике объяснишь одну идею двумя способами и дашь новый пример, чтобы проверить понимание.','During teaching practice you explain an idea two ways and use a fresh example to check understanding.'],
['Оқу жобасында әуелі сызбадан немесе өлшеу кестесінен бастайсың. Есеп пен сынақ нәтижесі сәйкес болмаса, айырманың себебін іздеп, қандай өзгеріс ұсынатыныңды қорғайсың.','В проекте сравнишь расчёт с испытанием, объяснишь расхождение и защитишь своё решение.','In a project you compare predictions with test results, investigate discrepancies and defend your design.'],
['Екі топтың нәтижесін салыстырғанда олардың көлемі, бақылау уақыты мен дерек жинау тәсілі маңызды. Семинарда осы шарттың бірін өзгертіп, қорытындың қалай өзгеретінін тексересің.','На семинаре проверишь, как размер выборки, период и способ сбора данных влияют на вывод.','Test how sample size, timing and data collection affect a conclusion.'],
['Бір оқиғаны екі адам екі түрлі еске алуы мүмкін. Семинарда мәтіннің қашан, кім үшін жазылғанын анықтап, басқа дерекпен салыстырасың.','Сравнишь два свидетельства об одном событии с учётом времени и адресата.','Compare two accounts of one event, taking their date and audience into account.'],
['Шеберханада бір жұмыстың бірнеше нұсқасын сынайсың. Бір бөлшекті өзгертіп, қайта көрсеткенде көрерменнің әсері қалай өзгергенін байқайсың.','В мастерской изменишь одну деталь и проверишь, как меняется впечатление зрителя.','In a studio you change one detail and observe how the audience responds.'],
['Адамға не қажет екенін түсіну үшін кейде сұрақты басқаша қою керек. Практикада үлгі жағдайды талдап, келесі қадамды қарапайым тілмен түсіндіруді үйренесің.','На практике разберёшь запрос человека и научишься объяснять следующий шаг простыми словами.','In a practice case you clarify a request and explain the next step in plain language.']][a]

const context=[
['Сабақтың соңында оқушы жаңа мысалды өз бетімен шеше ала ма? Мұғалім осыған қарап келесі сабақты жоспарлайды.','Урок продолжается и после звонка. По работам класса учитель решает, кому нужна другая подсказка, а кто готов к более сложной задаче.','After class, pupil work tells the teacher who needs a different explanation and who is ready for a challenge.'],
['Бір шешім қағазда тиімді көрінуі мүмкін. Іс жүзінде оның қанша уақытқа шыдайтынын, құнын және күтімін де ескеру керек.','Удачное решение должно работать в реальных условиях. Поэтому до начала проекта выясняют, кто будет пользоваться результатом, какую нагрузку он должен выдержать и как его будут обслуживать.','Practical design starts with the people using the system, the demands it must meet and how it will be maintained.'],
['Сандарға қарап шешім қабылдау үшін оларды қалай жинағанын түсіну маңызды. Кейде орташа көрсеткіштің артында үлкен айырмашылық жатады.','В работе приходится объяснять, почему изменился показатель. Иногда изменилось само явление, а иногда просто стали иначе собирать данные. От этого зависит, какое решение примет команда.','A change in a figure can reflect a real trend or a new way of collecting data. The distinction matters to the people making decisions.'],
['Бір оқиға туралы екі дерек әртүрлі мәлімет беруі мүмкін. Маман оларды кім, қашан және қандай мақсатпен жазғанын тексереді.','Два источника могут по-разному описывать одно событие. Чтобы понять причину, важно знать, кто оставил запись, когда это произошло и для кого она предназначалась.','When two accounts differ, authorship, timing and intended audience help explain why.'],
['Бір ойды әртүрлі тәсілмен жеткізуге болады. Автор бірнеше нұсқаны салыстырып, көрермен қандай детальды бірінші байқайтынын бақылайды.','Много времени уходит на пробы. Меняя одну деталь, автор проверяет, что теперь замечает зритель или слушатель и сохранился ли первоначальный замысел.','Much of the work is trying alternatives and observing how a small change affects the audience.'],
['Кездесу адамның сұрағын тыңдаудан басталады. Маман жағдайды нақтылап, келесі қадамды түсінікті тілмен айтады.','Работа начинается с разговора. Одну и ту же просьбу люди могут понимать по-разному, поэтому специалист задаёт уточняющие вопросы и договаривается о следующем шаге.','A conversation clarifies what someone needs and helps agree on a practical next step.']
][a][L]
const lead=L===1?openings[g.code]:null
const day=lesson&&L===1?rows[0][0]+' '+rows[0][1][0].toLowerCase()+rows[0][1].slice(1):rows[0][1]
const intro=m?m[0].split('\n'):lesson?(lead?[lead,day]:[day,context]):g.about[L]
const topics=m?m[1].split('\n'):[...(lesson&&L?[lesson[2*L-1]]:[]),T(study)]
const choice=g.code==='B060'?para(T(['ҰБТ-да химиямен бірге биологияны немесе физиканы таңдауға болады.','На ЕНТ к химии можно выбрать биологию или физику.','For the UNT, chemistry can be paired with biology or physics.'])):''
const about='<section class="sp-sec text42" id="s0"><h2>'+w('what')+'</h2>'+choice+intro.map(para).join('')+h(w('study'))+(m||g.path&&L?'':'<div class="sp-chips">'+g.study.map(t=>'<span>'+esc(T(t))+'</span>').join('')+'</div>')+topics.map(para).join('')+'<div class="case43"><b>'+T(['Мысалмен түсінейік','Разберём на примере','A practical example'])+'</b>'+para(T(cases[j]))+'</div></section>'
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

const work='<section class="sp-sec sp-two2" id="s2">'+panel('ok','does',m?m[3].split('|'):[...(g.path?rows.map(r=>r[1]):g.does[L]),...examples.slice(0,3),...moreWork,...g.path?[T(['Нәтижесін түсіндіреді.','Объясняет, как проверить результат работы.','Explains how to verify the result.'])]:[]])+panel('no','dont',m?m[4].split('|'):[...g.dont[L],...examples.slice(3),...boundaries])+'</section>'
const common=m?m[5].split('|'):T([
'Сұрақ қоя білу. Тапсырманы өз сөзіңмен қайталап, нәтиже кімге керек екенін анықтау.|Жоспарлау. Ең соңғы мерзімнен бастап, әр кезеңге қанша уақыт кететінін есептеу.|Түсіндіру. Күрделі ұғымды бір таныс мысалмен түсіндіріп, тыңдаушының не ұққанын сұрау.|Дәлдік. Екі есептегі сан сәйкес келмесе, мерзімі мен өлшем бірлігін салыстыру.|Бірлесу. Әріптеске істелген жұмыс пен ашық қалған сұрақтарды бөлек көрсету.|Кері байланыс. Нақты қай тұсты жақсартуға болатынын сұрап, түзетуден кейінгі нәтижені салыстыру.|Сыни ойлау. Алғашқы ойыңды жоққа шығаратын мысал іздеп көру.|Бейімделу. Уақыт қысқарса, сапаға әсер етпей нені кейінге қалдыруға болатынын анықтау.',
'Умение задавать вопросы. Пересказать задачу своими словами и уточнить, кому и для чего нужен результат.|Планирование. Отметить срок сдачи и рассчитать время на каждый этап, включая проверку.|Ясная речь. Объяснить сложный термин на знакомом примере и попросить собеседника пересказать смысл.|Точность. Если в двух отчётах разные цифры, сравнить периоды и единицы измерения, прежде чем искать ошибку.|Командная работа. Передать коллеге, что уже сделано, какой вопрос остался открытым и от кого ждут ответа.|Работа с замечаниями. Попросить показать конкретный недостаток и сравнить результат до и после правки.|Критическое мышление. Найти пример, который мог бы опровергнуть первое объяснение, и проверить его.|Гибкость. Если срок сократился, оценить, что можно перенести, сохранив качество основной работы.',
'Asking questions. Restate the task and clarify who will use the result and why.|Planning. Work back from a deadline and allow time for review.|Clear communication. Explain a term with a familiar example and check understanding.|Accuracy. Compare time periods and units before treating a difference between reports as an error.|Teamwork. Tell a colleague what is done, what remains open and whose input is needed.|Feedback. Ask for a specific concern and compare the work before and after a revision.|Critical thinking. Look for a case that would disprove your first explanation.|Adaptability. When time is short, identify what can wait without sacrificing quality.'
]).split('|')
const ss=m?[]:g.skills.map(r=>[T(r[1]),T(r[2])])
if(!m&&skill)ss.push([skill[2*L],skill[2*L+1]])
for(let x of common)if(!ss.some(s=>s[0]===x.split('.')[0]))ss.push([x.split('.')[0],x.slice(x.indexOf('.')+2)])
const skills='<section class="sp-sec" id="s3"><h2>'+w('skills')+'</h2><div class="sp-skills2">'+ss.slice(0,10).map(([name,desc],k)=>'<div class="sp-skill"><b>0'+(k+1)+'</b><div><b>'+esc(name)+'</b><span>'+esc(desc)+'</span></div></div>').join('')+'</div></section>'
return {gallery,about,roles,work,skills}
}
let activePhotos;
export function bind42(app){
 activePhotos?.disconnect();
 const rail=app.querySelector('.rail42'),d=app.querySelector('.zoom42')
 if(!rail||!d)return
 const loadPhoto=photo=>{photo.style.backgroundImage=`url("${photo.dataset.photo}")`}
 const photos=app.querySelectorAll('[data-photo]')
 if(typeof IntersectionObserver==='function'){
  activePhotos=new IntersectionObserver((entries,observer)=>{
   for(const entry of entries)if(entry.isIntersecting){loadPhoto(entry.target);observer.unobserve(entry.target)}
  },{rootMargin:'180px'})
  photos.forEach(photo=>activePhotos.observe(photo))
 }else photos.forEach(loadPhoto)
 const size=rail.children.length;let pos=0
 if(!size)return
 function show(n){
 pos=(n+size)%size
 rail.scrollLeft=pos*rail.clientWidth
const photo=rail.children[pos].firstElementChild
 loadPhoto(photo)
 d.querySelector('.pic42').style.cssText=photo.style.cssText+';cursor:default;margin:10px 0'
 d.querySelector('b').textContent=photo.getAttribute('aria-label')
 app.querySelectorAll('[data-job]').forEach(b=>b.textContent=(pos+1)+' / '+size+' ↓')
 }
 rail.onscroll=()=>{if(!rail.clientWidth)return;pos=Math.max(0,Math.min(size-1,Math.round(rail.scrollLeft/rail.clientWidth)));app.querySelector('[data-job]').textContent=(pos+1)+' / '+size+' ↓'}
 app.querySelectorAll('[data-zoom],[data-step],[data-close],[data-job]').forEach(b=>b.onclick=()=>{
 if(b.hasAttribute('data-zoom')){show(+b.dataset.zoom);if(typeof d.showModal==='function')d.showModal();else d.setAttribute('open','')}
 else if(b.dataset.step)show(pos+Number(b.dataset.step))
 else {if(typeof d.close==='function')d.close();else d.removeAttribute('open');if(b.hasAttribute('data-job'))app.querySelector('#job42-'+pos).scrollIntoView({block:'center'})}
 })
 d.onkeydown=e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight')show(pos+(e.key==='ArrowLeft'?-1:1))}
}

const openings={
 "B009": "Знать, как решить уравнение, и понять ход мысли семиклассника — два разных умения. Здесь учатся обоим. Например, если ребёнок правильно повторяет правило, но теряется в текстовой задаче, учитель помогает ему самому составить уравнение.",
 "B010": "На уроке физики важнее всего момент, когда привычное явление вызывает вопрос. Почему ложка в стакане кажется сломанной? Учитель помогает перейти от догадки к наблюдению, а затем к закону преломления света.",
 "B120": "Здесь готовят преподавателей для колледжей и учебных мастерских. Нужно знать своё ремесло и понимать, как новичок осваивает его с нуля. Одна из трудных задач — вовремя отойти в сторону и дать студенту самому найти причину ошибки.",
 "B054": "Физика ищет общие правила за наблюдаемыми явлениями. Почему одни материалы пропускают свет, а другие отражают? Можно ли предсказать это по их строению? Ответ ищут с помощью теории, компьютерных расчётов и эксперимента.",
 "B055": "Внутри группы есть два близких пути. Математика учит строить модели и доказывать, когда решение верно. Статистика нужна там, где данные неполные и приходится оценивать неопределённость. Обе пригодятся, например, чтобы спланировать очередь в поликлинике.",
 "B059": "Когда ты отправляешь голосовое сообщение, оно проходит через телефон, радиоканал, оборудование оператора и проводные линии. Здесь разбираются, как соединить эти участки и где искать причину задержки, если собеседник слышит только обрывки фраз.",
 "B162": "Как тепло от котельной попадает в дальний дом квартала? По пути часть энергии теряется, а потребность в тепле меняется вместе с погодой. Задача теплоэнергетики — обеспечить нужный режим, не тратя лишнего топлива.",
 "B063": "Представь теплицу, где температура должна оставаться стабильной и в пасмурное утро, и в солнечный полдень. Датчик сообщает температуру, контроллер сравнивает её с заданной и регулирует оборудование. Именно такую связь между измерением и действием изучают на автоматизации.",
 "B065": "В автобусном парке две машины одного возраста могут требовать совершенно разного ухода. Одна ездит по трассе, другая весь день тормозит на остановках. На этом направлении учатся понимать, как условия эксплуатации влияют на ресурс техники.",
 "B066": "Судно неделями работает вдали от берега. Экипажу приходится поддерживать движение, электроснабжение и работу бортовых систем собственными силами. При выборе программы смотри, готовят ли здесь специалистов машинного отделения, электрооборудования или судовождения.",
 "B067": "У каждого самолёта есть техническая история. В ней отражены часы налёта, осмотры и замены деталей. Здесь учатся понимать устройство воздушного судна и по совокупности данных определять, какое обслуживание ему предстоит.",
 "B167": "Это направление для тех, кто хочет работать в кабине воздушного судна. Полёт начинается задолго до взлёта, с изучения погоды, маршрута и возможных изменений. Важная часть профессии — чётко распределять задачи внутри экипажа.",
 "B165": "Магистраль соединяет удалённые пункты. Даже небольшое изменение её пути может потребовать другой насыпи, дополнительного перехода или переноса коммуникаций. Поэтому будущую трассу оценивают целиком и по отдельным участкам.",
 "B265": "Главный объект здесь — поезд и его оборудование. Когда состав проходит поворот, колёса, тележки и кузов воспринимают разные усилия. Инженеру важно связать то, что происходит в движении, с тем, что он увидит на осмотре в депо.",
 "B166": "Там, где дорога пересекает реку, овраг или другую трассу, появляется отдельная инженерная задача. Мост или путепровод должен обходиться без лишних опор, пропускать транспорт и сохранять устойчивость при смене сезонов.",
 "B061": "Стальная пружина возвращается в исходную форму, а согнутая скрепка остаётся кривой. Материаловедение связывает такое поведение с внутренним строением вещества и тем, как его обрабатывали.",
 "B161": "Инженерия материалов начинается с требований к будущей вещи. Для спортивного шлема важны малая масса и способность поглощать энергию удара. Приходится сравнивать материалы и сочетать слои с разными свойствами.",
 "B064": "На чертеже две детали идеально подходят друг к другу. В цехе у каждой есть небольшие отклонения от заданного размера. Здесь учатся организовывать изготовление так, чтобы детали из разных партий всё равно можно было собрать вместе.",
 "B069": "От кирпича, бетона или стекла ожидают определённых свойств. Но состав сырья и условия на линии меняются. Технологу нужно понимать, на каком этапе возникает дефект и можно ли заметить его до выпуска большой партии.",
 "B070": "Удачный образец куртки ещё предстоит повторить в нескольких размерах и сотнях экземпляров. Для этого нужно заранее знать, как материал растягивается, садится после стирки и ведёт себя в шве.",
 "B071": "Полезное ископаемое может располагаться близко к поверхности или глубоко под землёй. Форма залежи и свойства окружающих пород определяют, как организуют работы, где проложат пути и какая техника понадобится.",
 "B171": "Между рудой или металлическим ломом и готовым сплавом лежит несколько стадий переработки. Металлургия объясняет, как на каждом этапе изменяются состав и свойства металла и почему даже небольшая примесь может повлиять на качество партии.",
 "B172": "Лист для корпуса холодильника и металлическая заготовка сложной формы проходят разную обработку. Здесь изучают, как под усилием металл меняет форму и сохраняет её после снятия нагрузки.",
 "B173": "Даже на одном поле вода распределяется неравномерно. На возвышенности растениям может не хватать влаги, в низине она застаивается. Гидромелиорация объединяет орошение, отвод лишней воды и работу с состоянием почвы.",
 "B175": "В доме открывают кран и сразу получают воду нужного качества. За этим стоят станция подготовки, насосы, резервуары и трубы. После использования вода уходит по другому пути, который тоже нужно спроектировать и обслуживать.",
 "B074": "Чтобы дом появился на участке, нужно связать проект, расчёт конструкций и работу стройплощадки. Например, от выбранного расположения колонн зависит, получится ли сделать большой зал без опор посередине и сколько материала потребуется.",
 "B126": "Под ровной поверхностью дороги скрывается несколько слоёв. Если вода задерживается в основании, покрытие может разрушиться уже после нескольких циклов замерзания. Поэтому здесь изучают и саму дорогу, и участок земли под ней.",
 "B176": "Гидротехнические сооружения помогают накапливать воду и управлять её движением. При проектировании приходится думать и о сухом лете, и о весеннем паводке, и о том, сколько воды потребуется населённым пунктам ниже по течению.",
 "B082": "У одной реки может быть несколько пользователей. Город берёт питьевую воду, фермеры поливают поля, а для жизни самой реки нужен достаточный сток. Специалисты этого направления выясняют, сколько воды доступно в разные месяцы и как её распределить.",
 "B081": "Землеустройство отвечает на вопрос, как организовать территорию, чтобы ею было удобно пользоваться. Красивое деление на равные участки может оказаться неудачным, если один владелец лишится подъезда, а другой — доступа к воде.",
 "B183": "Посев и уборку нужно завершить в короткий сезон. Более мощная машина может не дать выигрыша, если поле маленькое или почва слишком влажная. Здесь учатся связывать возможности техники с задачами конкретного хозяйства.",
 "B076": "Представь, что одни весы показывают килограмм, а другие — на десять граммов меньше. Метрология помогает понять, насколько точен прибор. Стандартизация задаёт единые требования, а оценка соответствия показывает, выполнены ли они.",
 "B094": "В школе стало душно, и к концу урока дети быстро устают. Чтобы понять возможные причины, нужно изучить условия в классе и результаты измерений. В разных программах акцент может быть на гигиене среды или условиях труда.",
 "B097": "Безопасность здания начинается ещё на этапе проекта. Как из большого зала смогут выйти посетители, в том числе люди с ограниченной подвижностью? Какие особенности помещения нужно учесть при организации работы? Эти вопросы разбирают специалисты по пожарной профилактике.",
 "B060": "Допустим, в лаборатории получили стакан нового материала. Что изменится, если заводу понадобится выпускать тонны такого продукта каждый день? Большой объём медленнее нагревается и иначе перемешивается. Химическая инженерия соединяет знания о веществах с расчётом оборудования и целой производственной линии."
}
