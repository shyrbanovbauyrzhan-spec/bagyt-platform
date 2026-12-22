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
.jobs42.career-options{margin-top:16px}
.career-photo{margin:0 0 12px;overflow:hidden;border-radius:14px;background:#edf4fa}
.career-photo-tile{width:100%;aspect-ratio:1;background-color:#e5edf4;background-repeat:no-repeat;background-size:400% 400%}
.career-photo figcaption{color:#38546c;padding:7px 10px;font-size:.79rem;line-height:1.35}
.career-options article h3{font-size:1.06rem}
.sp-page .jobs42 .career-photo h3{font-size:.82rem;line-height:1.38;margin:0}
.jobs42 .career-field{margin:10px 0;line-height:1.55}
.jobs42 .career-field b{color:#18366b}
.jobs42 .career-field:last-child{margin-bottom:0}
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
