import json, glob, os, io, sys
H = os.path.dirname(os.path.abspath(__file__))
files = sys.argv[1:] or sorted(glob.glob(os.path.join(H, 'out', '*.json')))
topics = []
for f in files:
    for t in json.load(io.open(f, encoding='utf-8')):
        keep = {k: t[k] for k in ('id', 'name', 'aliases', 'legend', 'basic', 'b5', 'news') if k in t}
        keep['news'] = [{k: x[k] for k in ('en', 'zh', 'outlet', 'title', 'date', 'url') if k in x} for x in keep.get('news', [])]
        topics.append(keep)
# 有專屬連接詞主題時，從總覽主題拿掉那些單字別名，讓輸入 until 直接找到 until 主題
SPECIFIC = {'until', 'because', 'so', 'although', 'though', 'when', 'while', 'before', 'after', 'as soon as', 'if', 'both', 'either', 'neither', 'not only'}
if any(t['id'] == 'until' for t in topics):
    for t in topics:
        if t['id'] not in ('until', 'because-so', 'although', 'when-while', 'before-after', 'as-soon-as', 'if-cond', 'paired', 'whether-if'):
            t['aliases'] = [a for a in t['aliases'] if a.lower().strip() not in SPECIFIC]
ids = [t['id'] for t in topics]
assert len(ids) == len(set(ids)), 'duplicate ids'
io.open('C:/MyProjects/hero-review/docs/sentences.js', 'w', encoding='utf-8').write(
    '// 句子產生器例句庫：basic＝1200 基本字、b5＝康軒 B5 單字、news＝國際新聞原句（含來源）\nconst SENT = ' + json.dumps(topics, ensure_ascii=False, indent=0) + ';\n')
print(len(topics), 'topics;', sum(len(t['basic']) + len(t['b5']) + len(t['news']) for t in topics), 'sentences')
