const covers = {
  anketa: 'journal', types16: 'compass', gardner: 'planet', klimov: 'map',
  riasec: 'city', egogram: 'masks', enneagram: 'constellation',
  motivation: 'lantern', values: 'crystals', work_prefs: 'workshop',
  abilities: 'watering', psychotype: 'people', qabilet: 'armillary',
};

const workScenes = { N: 'nature', T: 'robot', H: 'people', S: 'symbols', A: 'studio' };

export const coverOf = (key) => covers[key] || 'map';
export const workScene = (type) => workScenes[type];

export function storyImage(scene, className = '') {
  return `<img class="story-image ${className}" src="media/test-stories/${scene}.webp" alt="" width="350" height="350" decoding="async">`;
}
