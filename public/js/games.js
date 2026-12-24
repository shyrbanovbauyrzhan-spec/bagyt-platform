// BAĞYT · three short games for a rest between tests. They never touch test results.
import { tr } from './i18n.js?v=81';
import { CHARACTERS, myPet } from './avatar.js?v=81';
import { petSvg } from './pets.js?v=75';

const photo = (name) => `<img src="img/home/${name}.webp" alt="" width="300" height="300" decoding="async">`;
const shuffle = (list) => {
  const mixed = [...list];
  for (let i = mixed.length - 1; i > 0; i--) { const k = Math.floor(Math.random() * (i + 1)); [mixed[i], mixed[k]] = [mixed[k], mixed[i]]; }
  return mixed;
};

const JOBS = [
  ['agro', ['Агроном', 'Агроном', 'Agronomist'], ['Жапырақты үлкейткішпен қарап, өсімдік неге ауырғанын іздеп жүр.', 'Рассматривает лист через лупу и ищет, чем болеет растение.', 'Looks at a leaf through a lens to find out why the plant is sick.']],
  ['plane', ['Авиатехник', 'Авиатехник', 'Aircraft technician'], ['Ұшар алдында ұшақтың шассиін тексеріп жатыр.', 'Проверяет шасси самолёта перед вылетом.', 'Checks the landing gear before the flight.']],
  ['arch', ['Археолог', 'Археолог', 'Archaeologist'], ['Жер астынан шыққан құмыраға қарап, оның қай заманнан қалғанын анықтайды.', 'По найденному в земле кувшину определяет, какой он эпохи.', 'Works out how old a jug dug out of the ground is.']],
  ['vet', ['Мал дәрігері', 'Ветеринар', 'Vet'], ['Сиырдың жағдайын қарап, жазып алып жатыр.', 'Осматривает корову и записывает, как она себя чувствует.', 'Examines a cow and writes down how it is doing.']],
  ['law', ['Заңгер', 'Юрист', 'Lawyer'], ['Сотта сөйлеп, адамның құқығын қорғап тұр.', 'Выступает в суде и защищает права человека.', 'Speaks in court to defend a person’s rights.']],
  ['cam', ['Оператор', 'Оператор', 'Camera operator'], ['Құлаққап киіп, концертті тікелей эфирге түсіріп отыр.', 'В наушниках снимает концерт для прямого эфира.', 'Films a concert live with headphones on.']],
  ['data', ['Дерек талдаушы', 'Аналитик данных', 'Data analyst'], ['Экрандағы графиктерден жауап іздейді.', 'Ищет ответы в графиках на экране.', 'Looks for answers in the charts on the screen.']],
  ['lab', ['Зертхана маманы', 'Лаборант', 'Lab specialist'], ['Пробиркадағы қанды зерттеп жатыр.', 'Исследует кровь в пробирке.', 'Studies a blood sample in a test tube.']],
  ['sew', ['Сән дизайнері', 'Модельер', 'Fashion designer'], ['Ою-өрнекті киімнің эскизін сызып отыр.', 'Рисует эскиз одежды с орнаментом.', 'Sketches clothes with an ornament.']],
  ['robot', ['Робот инженері', 'Инженер роботов', 'Robotics engineer'], ['Зауыттағы робот қолды ноутбуктен баптап жатыр.', 'Настраивает с ноутбука робота-манипулятор на заводе.', 'Sets up a robot arm in a factory from a laptop.']],
  ['build', ['Құрылыс инженері', 'Инженер-строитель', 'Civil engineer'], ['Сызбаны ашып, салынып жатқан үймен салыстырып тұр.', 'Сверяет чертёж со строящимся домом.', 'Compares the drawing with the building going up.']],
  ['pilot', ['Ұшқыш', 'Пилот', 'Pilot'], ['Кабинада отыр, жүздеген адамды межелі жерге жеткізеді.', 'Сидит в кабине и доставит сотни людей до места.', 'Sits in the cockpit and will take hundreds of people where they need to go.']],
];
const DAYS = [
  ['doc', ['Дәрігердің күні', 'День врача', 'A doctor’s day'], [
    ['Науқастан қай жері ауыратынын сұрайды', 'Спрашивает пациента, что болит', 'Asks the patient what hurts'], ['Талдауға жібереді', 'Отправляет на анализы', 'Sends the patient for tests'], ['Талдауға қарап, диагноз қояды', 'По анализам ставит диагноз', 'Makes a diagnosis from the results'], ['Ем жазып береді', 'Назначает лечение', 'Prescribes treatment']]],
  ['build', ['Құрылыс инженерінің ісі', 'Работа инженера-строителя', 'A civil engineer’s work'], [
    ['Жердің топырағын зерттейді', 'Изучает грунт на участке', 'Studies the soil on the site'], ['Үйдің сызбасын есептейді', 'Рассчитывает чертёж дома', 'Calculates the drawings'], ['Іргетас құюды қадағалайды', 'Следит, как заливают фундамент', 'Oversees the foundation'], ['Дайын үйді тексеріп, тапсырады', 'Проверяет и сдаёт готовый дом', 'Checks and hands over the building']]],
  ['photog', ['Журналистің күні', 'День журналиста', 'A journalist’s day'], [
    ['Не жазатынын таңдайды', 'Выбирает тему', 'Picks a topic'], ['Оқиғаны көрген адамдармен сөйлеседі', 'Говорит с очевидцами', 'Talks to people who saw it'], ['Айтқандарын басқа жерден тексереді', 'Проверяет их слова по другим источникам', 'Checks what they said elsewhere'], ['Мақаласын жариялайды', 'Публикует статью', 'Publishes the article']]],
  ['sew', ['Сән дизайнерінің ісі', 'Работа модельера', 'A fashion designer’s work'], [
    ['Киімнің эскизін сызады', 'Рисует эскиз', 'Draws a sketch'], ['Матасын таңдайды', 'Подбирает ткань', 'Chooses the fabric'], ['Пішіп, тігеді', 'Кроит и шьёт', 'Cuts and sews'], ['Кигізіп көріп, жөндейді', 'Примеряет и подгоняет', 'Fits and adjusts it']]],
  ['it', ['Қосымша жасау', 'Как делают приложение', 'Making an app'], [
    ['Адамдарға не керегін сұрайды', 'Узнают, что нужно людям', 'Asks people what they need'], ['Экрандардың суретін салады', 'Рисуют экраны', 'Draws the screens'], ['Кодын жазады', 'Пишут код', 'Writes the code'], ['Қатесін тауып, түзетеді', 'Находят и исправляют ошибки', 'Finds and fixes the bugs']]],
];

export const GAME_LIST = [
  { id: 'pairs', name: ['Жұбын тап', 'Найди пару', 'Find the pairs'], lead: ['Екі бірдей кейіпкерді есіңде сақта', 'Запомни двух одинаковых героев', 'Remember where the twins are'], cover: () => ['Fox', 'Owl'].map((id) => petSvg(id, 'burn', { still: true })).join('') },
  { id: 'who', name: ['Бұл кімнің ісі?', 'Чья это работа?', 'Whose job is it?'], lead: ['Не істеп жатқанына қарап, мамандығын тап', 'Угадай профессию по делу', 'Guess the job from the work'], cover: () => photo('plane') + photo('arch') },
  { id: 'day', name: ['Немен басталады?', 'С чего всё начинается?', 'What comes first?'], lead: ['Істі ретімен қой', 'Расставь дела по порядку', 'Put the work in order'], cover: () => photo('doc') + photo('sew') },
];

export function gameMenu(root, won) {
  root.innerHTML = `<div class="gm-list">${GAME_LIST.map((g) => `<a href="#/games/${g.id}"><span class="gm-cover">${g.cover()}</span><span><b>${tr(g.name)}</b><small>${tr(g.lead)}</small>${won.includes(g.id) ? `<em>${tr(['Ұттың', 'Выиграно', 'Won'])}</em>` : ''}</span></a>`).join('')}</div>`;
}

/** onWin(id) is called every time the student wins and returns the thing earned by it, if any. */
export function playGame(root, id, onWin) {
  const game = GAME_LIST.find((g) => g.id === id);
  root.innerHTML = `<div class="gm"><div class="gm-top"><a class="link" href="#/games">← ${tr(['Ойындар', 'Игры', 'Games'])}</a><b class="gm-score" aria-live="polite"></b></div><h1>${tr(game.name)}</h1><div class="gm-field"></div></div>`;
  const field = root.querySelector('.gm-field');
  const score = (text) => { root.querySelector('.gm-score').textContent = text; };
  const again = () => playGame(root, id, onWin);
  const finish = (won, title, text) => {
    const thing = won && onWin(id);
    field.innerHTML = `<div class="gm-end">${myPet(won ? 'joy' : 'burn', { size: 1 })}<h2>${title}</h2><p>${text}</p>${thing ? `<p><b>${tr(['Жаңа зат', 'Новая вещь', 'New item'])}: ${tr([thing.name.kk, thing.name.ru, thing.name.en])}</b></p>` : ''}<div><button type="button" class="sh-btn">${tr(['Тағы ойнау', 'Сыграть ещё', 'Play again'])}</button><a class="link" href="#/games">${tr(['Басқа ойын', 'Другая игра', 'Another game'])}</a></div></div>`;
    field.querySelector('button').onclick = again;
  };
  ({ pairs, who, day })[id](field, score, finish);
}

function pairs(field, score, finish) {
  const cards = shuffle(shuffle(CHARACTERS).slice(0, 6).flatMap((c) => [c, c]));
  let first = null, busy = false, moves = 0, left = 6;
  field.innerHTML = `<div class="gm-cards">${cards.map((c, i) => `<button type="button" data-i="${i}" aria-label="${tr(['Жабық карта', 'Закрытая карта', 'Closed card'])}"><span>${petSvg(c.id, 'burn', { still: true })}</span></button>`).join('')}</div>`;
  const show = () => score(tr([`${moves} қадам`, `Ходов: ${moves}`, `${moves} moves`]));
  show();
  field.firstChild.onclick = ({ target }) => {
    const card = target.closest('button');
    if (!card || busy || card.classList.contains('up')) return;
    const c = cards[card.dataset.i];
    card.classList.add('up');
    card.setAttribute('aria-label', tr([c.name.kk, c.name.ru, c.name.en]));
    if (!first) { first = card; return; }
    moves++; show();
    const other = first; first = null;
    if (cards[other.dataset.i] === c) {
      [card, other].forEach((x) => x.classList.add('ok'));
      if (--left === 0) setTimeout(() => field.isConnected && finish(true, tr(['Бәрін таптың!', 'Все пары найдены!', 'You found them all!']), tr([`${moves} қадамда бітірдің.`, `Потребовалось ходов: ${moves}.`, `It took ${moves} moves.`])), 700);
      return;
    }
    busy = true;
    setTimeout(() => { [card, other].forEach((x) => { x.classList.remove('up'); x.setAttribute('aria-label', tr(['Жабық карта', 'Закрытая карта', 'Closed card'])); }); busy = false; }, 850);
  };
}

const praise = (ok) => (ok ? tr(['Дұрыс!', 'Верно!', 'Right!']) : tr(['Жоқ, дұрысы мынау', 'Нет, правильно вот так', 'Not quite. Here is the right one']));

function who(field, score, finish) {
  const rounds = shuffle(JOBS).slice(0, 8);
  let n = 0, right = 0;
  const next = () => {
    if (n === rounds.length) {
      const won = right >= 6;
      return finish(won, won ? tr(['Мамандықтарды жақсы білесің!', 'Ты хорошо знаешь профессии!', 'You know your careers!']) : tr(['Жақсы талпыныс!', 'Хорошая попытка!', 'Good try!']), tr([`${rounds.length} сұрақтың ${right} дұрыс.${won ? '' : ' Алтауын тапсаң, ұтасың.'}`, `Верных ответов: ${right} из ${rounds.length}.${won ? '' : ' Для победы нужно шесть.'}`, `${right} of ${rounds.length} right.${won ? '' : ' Six wins the game.'}`]));
    }
    const job = rounds[n];
    const options = shuffle([job, ...shuffle(JOBS.filter((j) => j !== job)).slice(0, 3)]);
    score(`${n + 1} / ${rounds.length}`);
    field.innerHTML = `<div class="gm-who">${photo(job[0])}<div><h2>${tr(job[2])}</h2><div class="gm-options">${options.map((o) => `<button type="button" data-j="${o[0]}">${tr(o[1])}</button>`).join('')}</div><p class="gm-say" aria-live="polite"></p></div></div>`;
    const box = field.querySelector('.gm-options');
    box.onclick = ({ target }) => {
      const b = target.closest('button');
      if (!b || box.dataset.done) return;
      box.dataset.done = 1;
      const ok = b.dataset.j === job[0];
      if (ok) right++;
      b.classList.add(ok ? 'ok' : 'no');
      box.querySelector(`[data-j="${job[0]}"]`).classList.add('ok');
      field.querySelector('.gm-say').innerHTML = `<b>${praise(ok)}</b> <button type="button" class="sh-btn">${tr(['Келесі', 'Дальше', 'Next'])}</button>`;
      field.querySelector('.gm-say button').onclick = () => { n++; next(); };
    };
  };
  next();
}

function day(field, score, finish) {
  const rounds = shuffle(DAYS).slice(0, 3);
  let n = 0, slips = 0;
  const next = () => {
    if (n === rounds.length) {
      const won = slips <= 3;
      return finish(won, won ? tr(['Бәрі орнында!', 'Всё на своих местах!', 'Everything is in place!']) : tr(['Реті енді белгілі болды!', 'Теперь порядок понятен!', 'Now you know the order!']), slips ? tr([`${slips} рет жаңылдың.${won ? '' : ' Үштен артық жаңылмасаң, ұтасың.'}`, `Ошибок: ${slips}.${won ? '' : ' Для победы их должно быть не больше трёх.'}`, `${slips} slips.${won ? '' : ' Three or fewer wins the game.'}`]) : tr(['Бірде-бір рет жаңылмадың.', 'Ни одной ошибки.', 'Not a single slip.']));
    }
    const [pic, title, steps] = rounds[n];
    let at = 0;
    score(`${n + 1} / ${rounds.length}`);
    field.innerHTML = `<div class="gm-who">${photo(pic)}<div><h2>${tr(title)}</h2><p>${tr(['Алдымен не істейді? Ретімен бас.', 'Что идёт первым? Нажимай по порядку.', 'What comes first? Tap in order.'])}</p><div class="gm-options one">${shuffle(steps.map((s, i) => [s, i])).map(([s, i]) => `<button type="button" data-i="${i}"><i></i>${tr(s)}</button>`).join('')}</div><p class="gm-say" aria-live="polite"></p></div></div>`;
    field.querySelector('.gm-options').onclick = ({ target }) => {
      const b = target.closest('button');
      if (!b || b.classList.contains('ok')) return;
      if (Number(b.dataset.i) !== at) {
        slips++;
        b.classList.remove('no'); void b.offsetWidth; b.classList.add('no');
        field.querySelector('.gm-say').textContent = tr(['Одан бұрын бір іс бар.', 'До этого есть ещё одно дело.', 'Something comes before that.']);
        return;
      }
      b.classList.remove('no'); b.classList.add('ok');
      b.querySelector('i').textContent = ++at;
      field.querySelector('.gm-say').textContent = '';
      if (at === steps.length) {
        field.querySelector('.gm-say').innerHTML = `<b>${praise(true)}</b> <button type="button" class="sh-btn">${tr(['Келесі', 'Дальше', 'Next'])}</button>`;
        field.querySelector('.gm-say button').onclick = () => { n++; next(); };
      }
    };
  };
  next();
}
