// BAĞYT · a few questions about the ÄLEUET test itself, between its last question and the result.
// The test is saved before they appear. They never hold the result back: every way out of the page opens it,
// and the answers are sent in the background, again on the next visit if there was no connection.
import { tr } from './i18n.js?v=89';

/** The switch of the questions: false hides them everywhere. */
export const ASK = true;

// kind: stars (1 to 5), one, many. young: the same question for a student, who is addressed as "сен" and "ты". The keys are stored; an old key must keep its meaning.
export const QUESTIONS = [
  { key: 'overall', kind: 'stars', text: ['Тест жалпы қалай болды?', 'Как вам тест?', 'How was the test?'], young: ['Тест жалпы қалай болды?', 'Как тебе тест?', 'How was the test?'], short: ['Жалпы баға', 'Общая оценка', 'Overall'] },
  { key: 'clear', kind: 'one', text: ['Сұрақтар түсінікті болды ма?', 'Вопросы были понятны?', 'Were the questions clear?'], options: [
    ['all', ['Бәрі түсінікті', 'Все понятны', 'All of them']], ['some', ['Кейбірі түсініксіз', 'Некоторые непонятны', 'Some were not']], ['few', ['Көбі түсініксіз', 'Большинство непонятны', 'Most were not']]] },
  { key: 'length', kind: 'one', text: ['Тесттің ұзақтығы қалай?', 'Как вам длина теста?', 'How was the length?'], young: ['Тесттің ұзақтығы қалай?', 'Как тебе длина теста?', 'How was the length?'], options: [
    ['short', ['Қысқа', 'Короткий', 'Short']], ['right', ['Дәл келді', 'В самый раз', 'Just right']], ['long', ['Ұзақ', 'Длинный', 'Long']]] },
  { key: 'trouble', kind: 'many', text: ['Тапсыру кезінде қандай қиындық болды? Бірнешеуін белгілеуге болады', 'Какие трудности были? Можно отметить несколько', 'What was difficult? You can pick several'], short: ['Қандай қиындық болды', 'Какие трудности были', 'What was difficult'], options: [
    ['none', ['Болған жоқ', 'Не было', 'Nothing']], ['slow', ['Сайт баяу ашылды', 'Сайт работал медленно', 'The site was slow']], ['small', ['Жазуы ұсақ', 'Мелкий текст', 'The text was small']],
    ['time', ['Уақыт жетпеді', 'Не хватило времени', 'Not enough time']], ['choice', ['Екі жауаптың бірін таңдау қиын', 'Трудно выбрать из двух ответов', 'Hard to choose between two answers']], ['other', ['Басқа', 'Другое', 'Something else']]] },
  { key: 'friend', kind: 'one', text: ['Тестті досыңызға ұсынасыз ба?', 'Посоветуете тест другу?', 'Would you recommend it to a friend?'],
    young: ['Тестті досыңа ұсынасың ба?', 'Посоветуешь тест другу?', 'Would you recommend it to a friend?'], options: [
    ['yes', ['Иә', 'Да', 'Yes']], ['maybe', ['Мүмкін', 'Возможно', 'Maybe']], ['no', ['Жоқ', 'Нет', 'No']]] },
];
const NOTE = ['Ұсынысыңыз немесе ескертуіңіз болса, жазыңыз (міндетті емес)', 'Предложения и замечания (необязательно)', 'Suggestions or remarks (optional)'];
const NOTE_YOUNG = ['Ұсынысың немесе ескертуің болса, жаз (міндетті емес)', 'Предложения и замечания (необязательно)', 'Suggestions or remarks (optional)'];

const LATER = 'bagyt-feedback';
/** Sends what is waiting on this device, if this person wrote it. site: { sb, preferences, me: the id }. */
export async function sendFeedback({ sb, preferences, me }) {
  const text = preferences.getItem(LATER);
  if (!text) return;
  try {
    const { person, session, answers, note } = JSON.parse(text);
    if (person !== me) return;
    const { error } = await sb.rpc('save_feedback', { p_session: session, p_answers: answers, p_note: note });
    // Answers about a deleted test will never be accepted.
    if (!error || /NOT_FOUND|BAD_ANSWERS/.test(error.message)) { if (preferences.getItem(LATER) === text) preferences.removeItem(LATER); }
  } catch (error) { console.warn(error); }
}

/** Shows the questions and resolves when the person wants the result. */
export function askFeedback(root, session, site) {
  const say = (adult, young) => tr(site.young ? young : adult);
  const option = (q, value, label) => `<label><input type="${q.kind === 'many' ? 'checkbox' : 'radio'}" name="${q.key}" value="${value}"><span>${label}</span></label>`;
  const stars = (q) => `<div class="fb-stars">${[5, 4, 3, 2, 1].map((n) => `<input type="radio" id="fb-${n}" name="${q.key}" value="${n}"><label for="fb-${n}" aria-label="${n}">★</label>`).join('')}</div>`;
  root.innerHTML = `<section class="surface pad narrow fb"><h1>${tr(['Тест бітті, рақмет!', 'Тест пройден, спасибо!', 'The test is done, thank you!'])}</h1>
    <p>${say(['Нәтижеңіз сақталды. Тестті жақсарту үшін бірнеше сұраққа жауап беріңізші. Бұл жауаптар нәтижеге әсер етпейді.', 'Ваш результат сохранён. Ответьте, пожалуйста, на несколько вопросов, чтобы мы улучшили тест. На результат это не влияет.', 'Your result is saved. Please answer a few questions to help us improve the test. They do not change your result.'],
      ['Нәтижең сақталды. Тестті жақсарту үшін бірнеше сұраққа жауап берші. Бұл жауаптар нәтижеге әсер етпейді.', 'Твой результат сохранён. Ответь, пожалуйста, на несколько вопросов, чтобы мы улучшили тест. На результат это не влияет.', 'Your result is saved. Please answer a few questions to help us improve the test. They do not change your result.'])}</p>
    <form class="form">${QUESTIONS.map((q) => `<fieldset><legend>${tr((site.young && q.young) || q.text)}</legend>${q.kind === 'stars' ? stars(q) : `<div class="fb-options">${q.options.map(([value, label]) => option(q, value, tr(label))).join('')}</div>`}</fieldset>`).join('')}
      <label>${say(NOTE, NOTE_YOUNG)}<textarea name="note" rows="3" maxlength="1000"></textarea></label>
      <button class="btn primary">${tr(['Нәтижемді көру', 'Показать результат', 'See my result'])}</button>
      <button type="button" class="btn ghost" data-skip>${tr(['Өткізіп жіберу', 'Пропустить', 'Skip'])}</button></form></section>`;
  scrollTo(0, 0);
  const form = root.querySelector('form');
  // "Nothing was difficult" and a difficulty exclude each other.
  form.onchange = ({ target }) => {
    if (target.name !== 'trouble' || !target.checked) return;
    form.querySelectorAll('[name=trouble]').forEach((box) => { if (box !== target && (target.value === 'none' || box.value === 'none')) box.checked = false; });
  };
  return new Promise((resolve) => {
    form.querySelector('[data-skip]').onclick = () => resolve();
    form.onsubmit = (e) => {
      e.preventDefault();
      const data = new FormData(form), answers = {}, note = String(data.get('note') || '').trim();
      for (const q of QUESTIONS) {
        const chosen = data.getAll(q.key);
        if (chosen.length) answers[q.key] = q.kind === 'many' ? chosen : q.kind === 'stars' ? +chosen[0] : chosen[0];
      }
      if (note || Object.keys(answers).length) {
        site.preferences.setItem(LATER, JSON.stringify({ person: site.me, session, answers, note }));
        sendFeedback(site);
      }
      resolve();
    };
  });
}
