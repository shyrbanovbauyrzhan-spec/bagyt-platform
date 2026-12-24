import {galleryStyle} from './role-gallery.js?v=77'
import rolePaths from './role-paths54.js?v=55';
import careerPaths, { additionalPaths } from './career-paths.js'
import cases from './cases43.js'
import {jobs} from './jobs42.js'
import lessons from './lessons45.js'
import {mechanics} from './mechanics45.js'
import careerVisuals from './career-visuals.js?v=58';
import serviceProfiles from './service-profiles.js?v=59';
import studyPreviews from './study-previews.js?v=59';

function careerPhoto(code, index, title) {
  const tile = careerVisuals[code]?.[index];
  if (tile == null) return '';
  const atlas = Math.floor(tile / 16);
  const column = tile % 4;
  const row = Math.floor(tile / 4) % 4;
  const safeTitle = String(title).replace(/[&<>]/g, char => ({'&':'&amp;', '<':'&lt;', '>':'&gt;'}[char]));
  return `<figure class="career-photo">
    <div class="career-photo-tile" aria-hidden="true" data-photo="./media/career-work/${atlas}.webp"
      style="background-position:${column * 100 / 3}% ${row * 100 / 3}%"></div>
    <figcaption><h3>${safeTitle}</h3></figcaption>
  </figure>`;
}
export function guide(g,groups,L,T,w,esc,careers){
const j=groups.indexOf(g),i=g.index
const pic=(n,k)=>['p'+n,k]
const a=j<22?[2,2,0,2,2,5,0,0,5,0,5,2,2,5,0,3,2,2,3,3,3,1][j]:
[1,2,3,48,49,50,57,60,61,62,79,80,81,82,110,111].includes(i)?0:

[0,46,47,51,52,53,58,59,106,107].includes(i)?3:i>=83&&i<=105?4:
[42,55,56,71,72,73,74,75,76].includes(i)?5:
i>=36&&i<=45||[4,5,30,34,43,54,63,68,69,70,77,78,108].includes(i)?2:1
const m=g.code==='B056'?mechanics[L]:null
const lesson=lessons[g.code]
const service = serviceProfiles[g.code];
const profile = L < 2 ? service?.[L === 0 ? 'kk' : 'ru'] : null;
const studyExample = L === 0 ? studyPreviews[g.code] : lesson?.[2 * L - 1];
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
 const img=g.path?['fields'+(i>>4),i%16]:j>=14?['roles40',g.idx*2+k]:j===0&&k===7?pic(9,9):pic([12,18,5,3,13,1,28][j>>1],j%2*8+(j===0&&k===8?7:k))
 rows.push([T(r[1]),T(r[2]),T(r[3]),...img,k>=4||j===14+2||g.code==='B062'||g.code==='B036'&&k===1||g.code==='B041'&&k===1])
 })
}
const photo=(r,k)=>`<button type="button" class="pic42" data-zoom="${k}" aria-label="${esc(r[0])}" data-photo="./${r[3]}.webp" style="background-position:${r[4]%4*100/3}% ${Math.floor(r[4]/4)*100/3}%"></button>`
const controls=rows.length===1?'<div class="bar42"><button data-job>1 / 1 ↓</button></div>':'<div class="bar42"><button data-step="-1">‹</button><button data-job>1 / '+rows.length+' ↓</button><button data-step="1">›</button></div>'
const gallery=`${galleryStyle}<div class="album42"><div class="rail42">${rows.map((r,k)=>`<figure>${photo(r,k)}<figcaption>${esc(r[0])}</figcaption></figure>`).join('')}</div>${controls}</div>
<dialog class="zoom42"><div class="bar42"><b></b><button data-close>×</button></div><div class="pic42"></div>${controls}</dialog>`
const add=T(['Қосымша оқу немесе тәжірибе қажет','Нужна дополнительная подготовка или опыт','Further training or experience needed'])
const h=x=>'<h3 class="sp-h3">'+esc(x)+'</h3>',para=x=>'<p>'+esc(x)+'</p>'
const moreRoles = (rolePaths[g.code] || []).map(item => [item[L * 2], item[L * 2 + 1]]);
const supplementalRoles = moreRoles.length ? h(T(['Осы саладағы басқа жұмыс бағыттары', 'Другие направления работы', 'Other work in this field'])) +
  '<ul>' + moreRoles.map(([title, description]) => '<li><strong>' + esc(title) + '</strong> · ' + esc(description) + '</li>').join('') +
  '</ul>' + para(T(['Әр лауазымның тәжірибе және даярлық талабын бөлек тексеріңіз.', 'Уточняйте требования к опыту и подготовке для конкретной должности.', 'Check the experience and training requirements for each role.'])) : '';
const entryPath = T(careerPaths[g.code] || additionalPaths[g.code]);
const careerField = (label, content) => content ? `<p class="career-field"><b>${T(label)}</b> · ${esc(content)}</p>` : '';
const taskField = content => careerField(['Нақты не істейді?', 'Какие задачи выполняет?', 'What does the role involve?'], content);
const skillField = content => careerField(['Қандай дағды керек?', 'Какие нужны навыки?', 'What skills are needed?'], content);
const workplaceField = content => careerField(['Қайда жұмыс істейді?', 'Где работает?', 'Where do they work?'], content);
const distinct = (...items) => [...new Set(items.flat().filter(Boolean))];
const careerOptions = careers ? `<div class="jobs42 career-options">${careers.roles.map((role, index) => `
  <article data-career-option>
    ${careerPhoto(g.code, index, role.title) || `<h3>${esc(role.title)}</h3>`}
    ${taskField(role.task)}
    ${skillField(role.skills)}
    ${workplaceField(role.workplace)}
  </article>`).join('')}</div>` : '';
const requirementLink = ['B084','BM086','BM087','BM088'].includes(g.code)
  ? ['Клиникалық практикаға жіберу талаптары', 'https://beta.egov.kz/services/3171']
  : ['B067','B167'].includes(g.code)
    ? ['Авиациялық персонал куәлігін алу тәртібі', 'https://caa.gov.kz/ru/deyatelnost/departament-licenzirovaniya/vydacha-svidetelstv-aviacionnogo-personala']
    : null;
const officialRequirements = careers && requirementLink
  ? `<p class="sp-note"><a href="${requirementLink[1]}" target="_blank" rel="noopener">${requirementLink[0]} ↗</a></p>`
  : '';
const picturedRoles = rows.map((r,k) => {
  const workplace = r[2] || (k === 0 && !g.path ? T(g.roles[0]?.[3]) : '');
  const duties = distinct(k === 0 ? careers?.task : '', r[1]);
  return `<article id="job42-${k}">${photo(r,k)}<h3>${esc(r[0])}</h3>
    ${duties.length ? taskField(duties[0]) : ''}${workplaceField(workplace)}
    ${k === 0 ? skillField(careers?.skills) : ''}${r[5] ? '<small>'+add+'</small>' : ''}</article>`;
}).join('');
const roles = `<section class="sp-sec" id="s1">
  <h2>${careers ? 'Оқуды бітірген соң кім болып жұмыс істеуге болады?' : w('who')}</h2>
  ${profile?.[3] || entryPath ? h(T(['Алғашқы жұмысты қайдан бастауға болады?', 'С чего начать после выпуска?', 'Where can you start after graduating?'])) + para(profile?.[3] || entryPath) : ''}
  <div class="jobs42">${picturedRoles}</div>
  ${careerOptions}${supplementalRoles}${officialRequirements}
</section>`;
const lead = L === 1 ? openings[g.code] : null;
const intro = m ? m[0].split('\n') : distinct(lead, g.about[L]).filter(text => text !== rows[0]?.[1]);
if (!intro.length && rows[0]?.[1]) intro.push(rows[0][1]);
const what = profile ? [profile[0]] : intro;
const about = `<section class="sp-sec text42" id="s0"><h2>${w('what')}</h2>${what.map(para).join('')}</section>`;
const workplaceScenario = T(cases[j]);
const caseNote = workplaceScenario ? '<div class="case43"><b>'+T(['Жұмыста кездесетін жағдай', 'Ситуация из работы', 'A workplace scenario'])+'</b>'+para(workplaceScenario)+'</div>' : '';

const panel = (cl,title,items) => '<div class="sp-panel '+cl+'"><h3>'+title+'</h3><ul>'+distinct(items).map(s=>'<li>'+esc(s)+'</li>').join('')+'</ul></div>';
const workTasks = m ? m[3].split('|') : g.path ? [] : g.does[L];
const considerations = m ? m[4].split('|') : g.dont[L];
const exercise = profile?.[4] || (L === 0 && g.path ? T(g.exercise) : '');
const sections = profile ? '' : [
  workTasks.length && panel('ok', w('does'), workTasks),
  considerations.length && panel('no', T(['Жұмыста нені ескеру керек?', 'Что учесть в работе?', 'What to watch for']), considerations),
].filter(Boolean).join('');
const work = `<section class="sp-sec text42" id="s2"><h2>${T(['Жұмыс күні қалай өтеді?', 'Как проходит рабочий день?', 'What does a workday look like?'])}</h2>
  ${profile ? para(profile[1]) : caseNote + (sections ? '<div class="sp-two2">'+sections+'</div>' : '')}
  ${exercise ? h(T(['Өзің байқап көр', 'Попробуй самостоятельно', 'Try it yourself']))+para(exercise) : ''}</section>`;

const ss = m ? m[5].split('|').map(item => [item.split('.')[0], item.slice(item.indexOf('.')+2)]) : g.skills.map(r => [T(r[1]), T(r[2])]);
// Added groups store the original topic list in Kazakh. The Russian and English
// lesson text carries the equivalent learning information for those languages.
const topics = g.path && L ? [] : distinct(g.study.map(T));
const skillCards = ss.map(([name,desc],k) => '<div class="sp-skill"><b>'+(k+1)+'</b><div><b>'+esc(name)+'</b><span>'+esc(desc)+'</span></div></div>').join('');
const skills = `<section class="sp-sec text42" id="s3"><h2>${T(['Оқуда нені үйренесің?', 'Чему учат на программе?', 'What will you study?'])}</h2>
  ${profile ? para(profile[2]) : distinct(m ? m[1].split('\n') : [], studyExample).map(para).join('')}
  ${topics.length && !profile ? '<ul>'+topics.map(topic => '<li>'+esc(topic)+'</li>').join('')+'</ul>' : ''}
  ${skillCards ? h(w('skills'))+'<div class="sp-skills2">'+skillCards+'</div>' : ''}${!skillCards && careers?.skills ? skillField(careers.skills) : ''}</section>`;

const references = service?.sources || [];
return {gallery,about,roles,work,skills,references}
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
