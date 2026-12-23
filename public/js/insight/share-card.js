// BAĞYT · the result on one tall picture (1080 × 1920) that a student can post. The same picture is a page of the PDF.
import { tr } from '../i18n.js?v=39';
import { storyImage } from '../test-stories.js?v=39';

const WIDTH = 1080, HEIGHT = 1920, GOLD = '#f4c765', SIDE = 90;
const loadImage = src => new Promise((resolve, reject) => { const image = new Image(); image.onload = () => resolve(image); image.onerror = () => reject(new Error('image')); image.src = src; });

async function scenePicture(scene) {
  const holder = document.createElement('div');
  holder.innerHTML = storyImage(scene);
  const node = holder.firstElementChild;
  if (node.tagName.toLowerCase() !== 'svg') return loadImage(node.src);
  node.setAttribute('width', 800); node.setAttribute('height', 560);
  return loadImage('data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(node)));
}

/** card: { name, title, tagline, scene, groups: [{ heading, items, color }] } */
export async function cardCanvas(card) {
  const family = getComputedStyle(document.body).fontFamily || 'sans-serif';
  await Promise.all(['400', '700'].map(weight => document.fonts.load(`${weight} 40px ${family}`, 'Қәғ'))).catch(() => {});
  const picture = await scenePicture(card.scene).catch(() => null);
  const canvas = Object.assign(document.createElement('canvas'), { width: WIDTH, height: HEIGHT }), paint = canvas.getContext('2d');
  const font = (size, weight = 700) => { paint.font = `${weight} ${size}px ${family}`; };
  /** Makes the letters smaller until the text fits into the width. */
  const fit = (text, size, width, weight = 700) => { do font(size, weight); while (paint.measureText(text).width > width && (size -= 2) > 20); return size; };
  const line = (text, x, y, size, color, weight = 700, width = WIDTH - SIDE * 2) => { fit(text, size, width, weight); paint.fillStyle = color; paint.fillText(text, x, y); };

  const sky = paint.createLinearGradient(0, 0, WIDTH * 0.4, HEIGHT);
  sky.addColorStop(0, '#0b1740'); sky.addColorStop(0.55, '#1c3580'); sky.addColorStop(1, '#4a3f8f');
  paint.fillStyle = sky; paint.fillRect(0, 0, WIDTH, HEIGHT);
  paint.fillStyle = '#ffffff';
  for (let i = 0; i < 60; i++) { paint.globalAlpha = 0.2 + (i % 5) * 0.12; paint.beginPath(); paint.arc((i * 397) % WIDTH, (i * 211) % 1000, 1.5 + i % 3, 0, 7); paint.fill(); }
  paint.globalAlpha = 1;

  paint.textAlign = 'center';
  line('BAĞYT', WIDTH / 2, 140, 46, GOLD);
  line(card.name ? tr([`${card.name} · менің нәтижем`, `${card.name} · мой результат`, `${card.name} · my result`]) : tr(['Менің нәтижем', 'Мой результат', 'My result']), WIDTH / 2, 208, 40, '#dbe5ff', 400);
  const size = 560, left = (WIDTH - size) / 2, top = 256;
  paint.fillStyle = GOLD; paint.beginPath(); paint.roundRect(left - 12, top - 12, size + 24, size + 24, 72); paint.fill();
  if (picture) {
    const width = picture.naturalWidth || 800, height = picture.naturalHeight || 560, scale = Math.max(size / width, size / height);
    paint.save(); paint.beginPath(); paint.roundRect(left, top, size, size, 60); paint.clip();
    paint.drawImage(picture, left + (size - width * scale) / 2, top + (size - height * scale) / 2, width * scale, height * scale); paint.restore();
  }
  line(card.title, WIDTH / 2, 935, 92, '#ffffff');
  line(card.tagline, WIDTH / 2, 997, 42, '#dbe5ff', 400);

  paint.textAlign = 'left';
  const gap = 24, start = 1046, block = (1800 - start - gap * (card.groups.length - 1)) / card.groups.length;
  card.groups.forEach((group, index) => {
    const y = start + index * (block + gap);
    paint.fillStyle = '#ffffff'; paint.beginPath(); paint.roundRect(SIDE - 20, y, WIDTH - SIDE * 2 + 40, block, 34); paint.fill();
    paint.fillStyle = group.color; paint.beginPath(); paint.roundRect(SIDE - 20, y, 16, block, [34, 0, 0, 34]); paint.fill();
    const step = Math.min(56, (block - 74) / group.items.length), used = 50 + step * group.items.length, from = y + (block - used) / 2;
    line(group.heading, SIDE + 24, from + 32, 34, group.color);
    group.items.forEach((item, at) => {
      const base = from + 50 + step * at + step * 0.72;
      paint.fillStyle = group.color; paint.beginPath(); paint.arc(SIDE + 36, base - 13, 9, 0, 7); paint.fill();
      line(item, SIDE + 62, base, 40, '#14264d', 700, WIDTH - SIDE * 2 - 70);
    });
  });
  paint.textAlign = 'center';
  line(tr(['Сен де өзіңді таны', 'Узнай и ты себя', 'Get to know yourself too']), WIDTH / 2, 1866, 36, GOLD);
  return canvas;
}

export const cardHtml = () => `<section class="rp-share"><div class="rp-share-image" role="img" aria-label="${tr(['Нәтиженің қысқаша суреті', 'Краткая картинка результата', 'A picture of the result'])}"></div>
  <div><h2>${tr(['Нәтижең бір суретте', 'Твой результат на одной картинке', 'Your result in one picture'])}</h2>
  <p>${tr(['Суретті телефоныңа сақтап ал. Қаласаң, Instagram-ға сал не достарыңа жібер.', 'Сохрани картинку в телефон. Если хочешь, выложи в Instagram или отправь друзьям.', 'Save the picture to your phone. Post it on Instagram or send it to friends if you like.'])}</p>
  <p class="rp-share-actions"><button type="button" class="btn primary" data-card="save" disabled>${tr(['Суретті сақтау', 'Сохранить картинку', 'Save the picture'])}</button>
  <button type="button" class="btn ghost" data-card="share" hidden>${tr(['Бөлісу', 'Поделиться', 'Share'])}</button></p></div></section>`;

/** Draws the picture into the page and connects its buttons. */
export async function bindCard(root, card) {
  const section = root.querySelector('.rp-share');
  try {
    const canvas = await cardCanvas(card), blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/jpeg', 0.92));
    if (!section.isConnected) return;
    section.querySelector('.rp-share-image').append(canvas);
    const file = new File([blob], 'BAGYT.jpg', { type: 'image/jpeg' });
    const save = section.querySelector('[data-card=save]'), share = section.querySelector('[data-card=share]');
    save.disabled = false;
    save.onclick = () => {
      const url = URL.createObjectURL(file);
      Object.assign(document.createElement('a'), { href: url, download: file.name }).click();
      setTimeout(() => URL.revokeObjectURL(url), 30000);
    };
    share.hidden = !navigator.canShare?.({ files: [file] });
    share.onclick = () => navigator.share({ files: [file] }).catch(() => { /* The student closed the share sheet. */ });
  } catch (error) { console.warn(error); section.remove(); }
}
