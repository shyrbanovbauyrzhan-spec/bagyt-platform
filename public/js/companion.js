// BAĞYT · the character that goes with the visitor from page to page, at the bottom of the screen.
// It has a seat of its own, in the bottom bar on phones and in the side bar elsewhere, so it never covers the page.
// A tap makes it jump out, show an emotion and say something for a few seconds.
import { tr } from './i18n.js?v=89';
import { charOf, myPet, wearNow } from './avatar.js?v=89';
import { act, flameSvg } from './pets.js?v=75';
import { preferences } from './startup.js?v=46';

const OFF = 'bagyt-companion-off';
// Pages where the character already stands on the page, and pages for typing.
const WITHOUT = ['test', 'road', 'avatar', 'games', 'chat', 's', 'auth', 'code', 'staff', 'onboarding', 'join', 'reset'];
// What each one likes to do and say.
const OWN = {
  Leopard: ['hop', ['Биікке шыққанды жақсы көремін!', 'Люблю забираться повыше!', 'I love climbing high!']],
  Eagle: ['look', ['Жоғарыдан бәрі анық көрінеді.', 'Сверху всё видно.', 'I can see everything from up here.']],
  Fox: ['wow', ['Менде бір ой бар!', 'У меня есть идея!', 'I have an idea!']],
  Bear: ['stretch', ['Керіліп алсам, күш кіреді.', 'Потянусь, и сил прибавится.', 'A good stretch gives me strength.']],
  Wolf: ['cheer', ['Мен қасыңдамын!', 'Я рядом!', 'I’m right beside you!']],
  Owl: ['doze', ['Көзімді жұмып, ойланып тұрмын…', 'Закрыл глаза и думаю…', 'Eyes closed, just thinking…']],
  Lion: ['cheer', ['Қане, алға!', 'Ну что, вперёд!', 'Come on, forward!']],
  Horse: ['dance', ['Бір орында тұра алмаймын!', 'Не могу стоять на месте!', 'I can’t stand still!']],
  Saiga: ['hop', ['Жарысамыз ба?', 'Побежали наперегонки?', 'Shall we race?']],
  Panda: ['giggle', ['Асықпа, бәріне үлгересің.', 'Не спеши, всё успеешь.', 'Take your time.']],
  Penguin: ['dance', ['Қарашы, билеп жатырмын!', 'Смотри, как я танцую!', 'Look, I’m dancing!']],
  Dragon: ['toss', ['Отпен ойнап жүрмін, қорықпа!', 'Играю с огоньком, не бойся!', 'Just playing with fire, don’t worry!']],
};
const ANY = [
  ['giggle', ['Ой, қытығым келді!', 'Ой, щекотно!', 'Hey, that tickles!']],
  ['wave', ['Сәлем!', 'Привет!', 'Hi!']],
  ['spin', ['Айналып кеттім!', 'Кручусь!', 'Wheee!']],
  ['dance', ['Билейік пе?', 'Потанцуем?', 'Shall we dance?']],
];
const ON_PAGE = {
  specialties: ['look', ['Қай мамандық қызық екен?', 'Какая профессия тебе интересна?', 'Which career looks interesting?']],
  universities: ['look', ['Қай қалада оқығың келеді?', 'В каком городе хочешь учиться?', 'Which city would you like to study in?']],
  grants: ['toss', ['Грант туралы осы жерден оқы.', 'Про гранты читай здесь.', 'Read about grants here.']],
  applicant: ['wave', ['Түсу жолын бірге қарайық.', 'Давай посмотрим, как поступить.', 'Let’s see how to apply.']],
  consultation: ['cheer', ['Бұл сен туралы кітап!', 'Это книга о тебе!', 'This book is about you!']],
  tests: ['cheer', ['Дайын болсаң, бастайық.', 'Готов? Начнём.', 'Start when you are ready.']],
};

let box, page = '', taps = 0, quiet;

function build() {
  box = document.createElement('div');
  box.className = 'cp';
  box.innerHTML = '<button type="button" class="cp-pet"></button><div class="cp-talk" hidden><p role="status"></p><button type="button"></button></div>';
  document.body.append(box);
  box.querySelector('.cp-pet').onclick = tap;
  box.querySelector('.cp-talk button').onclick = () => { preferences.setItem(OFF, '1'); hush(); draw(); };
  addEventListener('scroll', () => { if (box.classList.contains('up')) hush(); }, { passive: true });
}

function hush() {
  clearTimeout(quiet);
  box.querySelector('.cp-talk').hidden = true;
  box.classList.remove('up');
}

function react([name, text]) {
  box.querySelector('p').textContent = tr(text);
  box.querySelector('.cp-talk button').textContent = tr(['Жасыру', 'Скрыть', 'Hide']);
  box.querySelector('.cp-talk').hidden = false;
  box.classList.add('up');
  act(box.querySelector('.pet'), name);
  clearTimeout(quiet);
  quiet = setTimeout(hush, 4500);
}

function tap() {
  if (preferences.getItem(OFF)) { preferences.removeItem(OFF); draw(); react(ANY[1]); return; }
  const own = OWN[charOf().id];
  const turn = taps++ % 3;
  react(turn === 0 ? own : turn === 1 ? ON_PAGE[page] || ANY[0] : ANY[Math.floor(Math.random() * ANY.length)]);
}

function draw() {
  const off = !!preferences.getItem(OFF), pet = box.querySelector('.cp-pet');
  box.classList.toggle('off', off);
  pet.setAttribute('aria-label', off ? tr(['Кейіпкерді шақыру', 'Позвать героя', 'Call my hero']) : tr([charOf().name.kk, charOf().name.ru, charOf().name.en]));
  const look = off ? 'off' : `${charOf().id} ${JSON.stringify(wearNow())}`;
  if (pet.dataset.look === look) return;
  pet.dataset.look = look;
  pet.innerHTML = off ? flameSvg() : myPet('burn', { size: 0.9 });
}

/** Called after every page change. name is the first part of the address, '' on the home page. */
export function companion(name) {
  if (!box) build();
  const moved = page !== name;
  page = name;
  hush();
  // The public home page introduces the characters itself.
  box.hidden = WITHOUT.includes(name) || document.body.classList.contains('landing');
  document.body.classList.toggle('with-cp', !box.hidden);
  if (box.hidden) return;
  draw();
  if (moved && ON_PAGE[name]) setTimeout(() => { if (page === name) act(box.querySelector('.pet'), ON_PAGE[name][0]); }, 900);
}
