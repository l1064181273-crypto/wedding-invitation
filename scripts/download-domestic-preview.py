"""Download the public sample set used for the temporary local preview.
Photographs retain the original photographer's rights; this script grants no reuse license.
"""
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor
import subprocess, json
ROOT = Path(__file__).resolve().parents[1]
PAGE = 'https://jinbuphoto.com/works/matdir-cand-32ffe30b369c51/'
BASE = 'https://jinbuphoto.com/assets/images/works/matdir-cand-32ffe30b369c51'
folder = Path('/tmp/wedding-forest-photos')
folder.mkdir(exist_ok=True)
def fetch(i):
    url = f'{BASE}/{i:02}.webp'
    dest = folder / f'{i:02}.webp'
    subprocess.run(['curl','--fail','--silent','--show-error','--location','--max-time','35',url,'-o',str(dest)],check=True)
    return {'file': dest.name, 'source': url}
with ThreadPoolExecutor(max_workers=6) as pool:
    photos = list(pool.map(fetch, range(1,13)))
(ROOT / 'docs/domestic-photo-sources.json').write_text(json.dumps({'page':PAGE,'usage':'临时本地设计预览网图；摄影作品版权归原作者，未获得开放再分发许可。正式请柬替换本人照片。','photos':photos},ensure_ascii=False,indent=2)+'\n')
print('Downloaded',len(photos),'photos')
