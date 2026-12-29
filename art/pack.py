# Trims the drawings and notes where each belongs: python art/pack.py <folder>
import sys, os, json
from PIL import Image
S = sys.argv[1] + '/'; O = 'public/art/'; os.makedirs(O, exist_ok=True); at = {}
Image.open(S + 'back.png').convert('RGB').save(O + 'back.webp', quality=84, method=6)
for n in ['laptop', 'bird', 'mail', 'kite', 'plane', 'cloud', 'lock']:
    m = Image.open(S + n + '.png').convert('RGBA'); b = m.getbbox(); m.crop(b).save(O + n + '.webp', quality=88, method=6)
    at[n] = [round(v, 2) for v in (b[0] / m.width * 100, b[1] / m.height * 100, (b[2] - b[0]) / m.width * 100)]; print(n, b, os.path.getsize(O + n + '.webp') // 1024, 'KB')
print('back', os.path.getsize(O + 'back.webp') // 1024, 'KB')
del at['lock']; open('src/scene.json', 'w').write(json.dumps(at))
