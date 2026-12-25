// BAĞYT · tasks a counsellor gives to students: the form, the list on a student's page and the inbox of answers.
import { getLang, tr } from './i18n.js?v=89';

const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const date = (value) => value ? new Date(value).toLocaleDateString(getLang() === 'en' ? 'en-GB' : 'ru-RU') : '';

const READY = [
  [['Жақының не істейді?', 'Кем работает твой близкий?', 'What does your relative do?'], ['Үйдегі бір адамнан жұмысы туралы бес сұрақ сұра: күні қалай өтеді, не қиын, не ұнайды, не үшін осыны таңдады, қайта таңдаса не істер еді. Ең қызық жауабын жаз.', 'Задай близкому пять вопросов о работе: как проходит день, что трудно, что нравится, почему выбрал эту работу, что сделал бы сейчас. Напиши самый интересный ответ.', 'Ask a relative five questions about their job: what a day is like, what is hard, what they enjoy, why they chose it and what they would do today. Write down the most interesting answer.']],
  [['Екі мамандықты салыстыр', 'Сравни две профессии', 'Compare two careers'], ['Кітабыңдағы екі мамандықты ал. Қайсысы саған жақын, неге? Әрқайсысының ұнаған және ұнамаған бір жағын жаз.', 'Возьми из своей книги две профессии. Какая тебе ближе и почему? Напиши по одному плюсу и минусу каждой.', 'Take two careers from your book. Which is closer to you, and why? Write one thing you like and dislike about each.']],
  [['Маманмен сөйлес', 'Поговори со специалистом', 'Talk to a professional'], ['Өзіңе ұнаған мамандықта істейтін бір адамды тап. Жұмысында күнде не істейтінін сұра. Естігеніңде не нәрсе күтпеген жерден шықты?', 'Найди человека, который работает в профессии, что тебе нравится. Спроси, что он делает каждый день. Что тебя удивило?', 'Find someone who does the job you like. Ask what they do every day. What surprised you?']],
  [['Университетті зертте', 'Изучи университет', 'Explore a university'], ['Мамандығың оқытылатын бір университетті ал. Қай пәндерден тапсырасың, былтыр грантқа қанша балл керек болды, жатақханасы бар ма? Тапқаныңды жаз.', 'Выбери университет, где учат твоей профессии. Какие предметы сдавать, сколько баллов нужно было на грант в прошлом году, есть ли общежитие? Напиши, что узнал.', 'Pick a university that teaches your career. Which exams do you need, what was the grant score last year, is there a dormitory? Write what you found.']],
  [['Бір күн байқап көр', 'Попробуй один день', 'Try it for a day'], ['Мамандығыңа ұқсас бір істі өзің істеп көр: видео құрастыр, тамақ әзірле, кішкентай балаға сабақ түсіндір, бағдарлама жаз. Не ұнады, не жалықтырды?', 'Сделай что-то похожее на работу мечты: смонтируй видео, приготовь блюдо, объясни урок младшему, напиши программу. Что понравилось, а что наскучило?', 'Do something close to your dream job: edit a video, cook, explain a lesson to a younger child, write a program. What did you enjoy and what bored you?']],
];

export const taskFormHtml = (title) => `<form class="form tk-form"><h2>${title}</h2>
  <label>${tr(['Дайын тапсырма', 'Готовое задание', 'Ready-made task'])}<select name="ready"><option value="">${tr(['Өзім жазамын', 'Напишу сам', 'I’ll write my own'])}</option>${READY.map(([name], i) => `<option value="${i}">${tr(name)}</option>`).join('')}</select></label>
  <label>${tr(['Атауы', 'Название', 'Title'])}<input name="title" maxlength="120" required></label>
  <label>${tr(['Не істеу керек', 'Что нужно сделать', 'What to do'])}<textarea name="body" rows="4" maxlength="1500"></textarea></label>
  <label>${tr(['Мерзімі', 'Срок', 'Due date'])}<input name="due" type="date"></label>
  <button class="btn primary">${tr(['Тапсырма беру', 'Дать задание', 'Give the task'])}</button></form>`;

/** students() returns the ids at the moment of sending. */
export function bindTaskForm(form, { sb, students, toast, fail, after }) {
  form.ready.onchange = () => {
    const ready = READY[form.ready.value];
    form.title.value = ready ? tr(ready[0]) : '';
    form.body.value = ready ? tr(ready[1]) : '';
  };
  form.onsubmit = async (event) => {
    event.preventDefault();
    const button = form.querySelector('button');
    if (button.disabled) return;
    button.disabled = true;
    try {
      const { data, error } = await sb.rpc('give_task', { p_students: students(), p_title: form.title.value, p_body: form.body.value, p_due: form.due.value || null });
      if (error) throw error;
      toast(tr([`Тапсырма ${data} оқушыға берілді`, `Задание получили: ${data}`, `Task given to ${data} student(s)`]));
      form.reset();
      after?.();
    } catch (error) { fail(error); } finally { button.disabled = false; }
  };
}

const STATUS = { open: ['wait', ['Орындап жүр', 'В работе', 'In progress']], sent: ['ok', ['Жауап келді', 'Есть ответ', 'Answer received']], done: ['', ['Қабылданды', 'Принято', 'Accepted']] };
/** names: { studentId: name } adds whose answer it is. */
export const taskListHtml = (tasks, names) => `<ul class="tk-list">${tasks.map((task) => `<li data-task="${task.id}"><div class="row between"><b>${names ? `<a class="link" href="#/counselor/student/${task.student_id}">${names[task.student_id] || '—'}</a> · ` : ''}${esc(task.title)}</b><span class="status ${STATUS[task.status][0]}">${tr(STATUS[task.status][1])}</span></div>
  ${task.due_on && task.status === 'open' ? `<small class="muted">${tr(['Мерзімі', 'Срок', 'Due'])}: ${date(task.due_on)}</small>` : ''}${task.answer ? `<p>${esc(task.answer)}</p>` : ''}
  ${task.status === 'sent' ? `<div class="inline wrap"><button type="button" class="btn small primary" data-act="ok">${tr(['Қабылдау', 'Принять', 'Accept'])}</button><input maxlength="1000" placeholder="${tr(['Не қосу керек?', 'Что доработать?', 'What should be added?'])}" aria-label="${tr(['Оқушыға түсініктеме', 'Комментарий ученику', 'Note for the student'])}"><button type="button" class="btn small" data-act="back">${tr(['Қайтару', 'Вернуть', 'Send back'])}</button></div>`
    : task.status === 'open' ? `<button type="button" class="btn small ghost" data-act="remove">${tr(['Өшіру', 'Удалить', 'Delete'])}</button>` : ''}</li>`).join('')}</ul>`;

export function bindTaskList(root, { sb, fail, after }) {
  root.querySelectorAll('[data-task]').forEach((row) => row.querySelectorAll('[data-act]').forEach((button) => {
    button.onclick = async () => {
      const act = button.dataset.act, p_task = row.dataset.task, note = row.querySelector('input')?.value || null;
      button.disabled = true;
      try {
        const { error } = act === 'remove' ? await sb.rpc('remove_task', { p_task }) : await sb.rpc('review_task', { p_task, p_ok: act === 'ok', p_note: note });
        if (error) throw error;
        after();
      } catch (error) { button.disabled = false; fail(error); }
    };
  }));
}
