"""Makes the small picture and the job name for every card in the catalogue of specialties.
Run after changing public/js/spec/profiles:  python3 scripts/career-cards.py   (needs Pillow)"""
import functools, json, pathlib
from PIL import Image

public = pathlib.Path(__file__).parent.parent / 'public'
folder = public / 'img' / 'jobs'
folder.mkdir(exist_ok=True)

@functools.cache
def sheet(name):
    return Image.open(public / f'{name}.webp').convert('RGB')

cards = {}
for file in sorted((public / 'js/spec/profiles').glob('*.json')):
    profile = json.loads(file.read_text())
    pick = next(i for i, role in enumerate(profile['kk']['roles']) if role.get('photo'))
    name, tile = profile['kk']['roles'][pick]['photo']
    picture = sheet(name)
    side = picture.width / 4
    x, y = tile % 4 * side, tile // 4 * side
    inset = 3  # the pictures touch each other in the sheet
    picture.crop((round(x + inset), round(y + inset), round(x + side - inset), round(y + side * .8 - inset))).resize((320, 256), Image.LANCZOS).save(folder / f'{file.stem}.webp', quality=68, method=6)
    cards[file.stem] = [profile[lang]['roles'][pick]['title'] for lang in ('kk', 'ru')]
rows = ',\n'.join(f'  {code}: {json.dumps(titles, ensure_ascii=False)}' for code, titles in cards.items())
(public / 'js/spec/cards.js').write_text(f'// Made by scripts/career-cards.py: who works in each group of specialties, in Kazakh and Russian.\nexport const cards = {{\n{rows},\n}};\n')
