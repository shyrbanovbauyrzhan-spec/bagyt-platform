// 3D illustrations: Microsoft Fluent Emoji (MIT licence) — https://github.com/microsoft/fluentui-emoji
const B = 'https://cdn.jsdelivr.net/gh/microsoft/fluentui-emoji@main/assets/';
const SKIN = new Set(['Boy', 'Girl', 'Man', 'Woman', 'Person', 'Teacher', 'Student', 'Scientist', 'Technologist', 'Artist', 'Mechanic', 'Farmer', 'Health worker', 'Cook', 'Singer', 'Pilot', 'Judge', 'Office worker', 'Factory worker', 'Firefighter', 'Detective', 'Astronaut', 'Superhero', 'Mage', 'Waving hand', 'Thumbs up', 'Raising hands', 'Flexed biceps', 'Person running', 'Person juggling']);
export const flUrl = (name) => {
  const snake = name.toLowerCase().replace(/ /g, '_');
  return SKIN.has(name) ? `${B}${encodeURIComponent(name)}/Default/3D/${snake}_3d_default.png` : `${B}${encodeURIComponent(name)}/3D/${snake}_3d.png`;
};
export const fl = (name, size = 48, cls = '') => `<img class="fl ${cls}" src="${flUrl(name)}" width="${size}" height="${size}" alt="" loading="lazy" crossorigin="anonymous" onerror="this.style.visibility='hidden'">`;
