# 檢查句子產生器題庫：python check.py out/T01.json [more files]
# basic 句：每個字都要在 1200 單字表（允許字形變化、不規則動詞、專有名詞、數字）
# b5 句：至少含一個康軒 B5（國三）字詞例句表的字，其餘字在 1200 或 B5 表內
# news 句：≤ 25 字，需有 outlet/url
import json, re, sys, os, io
sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')
H = os.path.dirname(os.path.abspath(__file__))
W12 = set(open(os.path.join(H, 'words1200.txt'), encoding='utf-8').read().split('\n'))
B5 = set(open(os.path.join(H, 'words_book5.txt'), encoding='utf-8').read().split('\n'))
SINGLE12 = {w for w in W12 if ' ' not in w}
B5SINGLE = {p for w in B5 for p in re.split(r'[ /()=]+', w) if p and p.isalpha()}
B5PHRASE = {w for w in B5 if ' ' in w}
B5HEAD = {re.sub(r'[^a-z]', '', w.split('(')[0].split('=')[0]) for w in B5 if ' ' not in w.split(' (')[0].strip()} | {'notebook', 'centimeter', 'pound', 'sounding'}
IRR = {}
vsrc = open('C:/MyProjects/hero-review/docs/verbs.js', encoding='utf-8').read()
for row in re.findall(r'\["([^"]+)","([^"]+)","([^"]+)"', vsrc):
    base = row[0].split(' / ')[0]
    for f in row[1:]:
        for x in f.split(' / '):
            IRR[x.strip()] = base
IRR.update({'is': 'be', 'am': 'be', 'are': 'be', 'was': 'be', 'were': 'be', 'been': 'be', 'being': 'be', 'has': 'have', 'had': 'have', 'does': 'do', 'did': 'do', 'done': 'do',
            'children': 'child', 'men': 'man', 'women': 'woman', 'teeth': 'tooth', 'feet': 'foot', 'mice': 'mouse', 'people': 'people', 'better': 'good', 'best': 'good',
            'worse': 'bad', 'worst': 'bad', 'more': 'many', 'most': 'many', 'less': 'little', 'least': 'little', 'further': 'far', 'farther': 'far', 'leaves': 'leaf', 'knives': 'knife',
            'lives': 'life', 'wives': 'wife', 'potatoes': 'potato', 'tomatoes': 'tomato', 'heroes': 'hero', 'could': 'can', 'would': 'will', 'should': 'shall', 'might': 'may',
            'me': 'i', 'my': 'i', 'mine': 'i', 'myself': 'i', 'him': 'he', 'his': 'he', 'himself': 'he', 'her': 'she', 'hers': 'she', 'herself': 'she', 'us': 'we', 'our': 'we',
            'ours': 'we', 'ourselves': 'we', 'them': 'they', 'their': 'they', 'theirs': 'they', 'themselves': 'they', 'your': 'you', 'yours': 'you', 'yourself': 'you',
            'yourselves': 'you', 'its': 'it', 'itself': 'it', "won't": 'will', "can't": 'can', 'cannot': 'can', "shan't": 'shall', 'an': 'a', 'whom': 'who', 'whose': 'who',
            'lain': 'lie', 'fries': 'fries', 'ok': 'ok', 'okay': 'ok', 'tv': 'tv', 'mrt': 'mrt'})
FUNC = {'a', 'the', 'to', 'of', 'not', 'neither', 'nor', 'shall', 'yes', 'no', 'oh', 'o\'clock', 'p.m.', 'a.m.', 'mr.', 'mrs.', 'ms.', 'dr.', 'mr', 'mrs', 'ms', 'dr', 'st'}

def lemmas(w):
    c = {w}
    if w in IRR: c.add(IRR[w])
    for suf, rep in [('ies', 'y'), ('ied', 'y'), ('ier', 'y'), ('iest', 'y'), ('ily', 'y'), ('es', ''), ('s', ''), ('ed', ''), ('ed', 'e'), ('d', ''), ('ing', ''), ('ing', 'e'),
                     ('er', ''), ('er', 'e'), ('est', ''), ('est', 'e'), ('ly', ''), ('ly', 'le'), ('ful', ''), ('ness', ''), ('ies', 'ie')]:
        if w.endswith(suf) and len(w) > len(suf) + 1:
            b = w[:-len(suf)] + rep
            c.add(b)
            if len(b) > 2 and b[-1] == b[-2] and b[-1] not in 'aeiou': c.add(b[:-1])   # stopped -> stop
    return c

def plain(s): return re.sub(r'\{\d:([^{}]*)\}', r'\1', s)

def tokens(s):
    s = plain(s).replace('’', "'").replace('“', '"').replace('”', '"')
    out = []
    for i, raw in enumerate(re.findall(r"[A-Za-z][A-Za-z.'\-]*|\d[\d,.:%$]*", s)):
        out.append((i, raw))
    return out

def known(raw, idx, allowed, sent_start_idx):
    if raw[0].isdigit(): return True
    w = raw.lower().strip(".'")
    if raw[0].isupper() and idx not in sent_start_idx and raw not in ('I',): return True   # 專有名詞
    if w in FUNC: return True
    parts = [w]
    for ct in ["n't", "'s", "'re", "'ll", "'ve", "'d", "'m"]:
        if w.endswith(ct) and w not in ("won't", "can't"):
            parts = [w[:-len(ct)]]; break
    if w in ("won't", "can't"): parts = [w]
    for p in parts:
        for h in re.split(r'-', p):
            if not h: continue
            if not (lemmas(h) & allowed): return False
    return True

def starts(s):
    toks = tokens(s); res = set()
    prev_end = True
    text = plain(s)
    idx = 0
    for m in re.finditer(r"[A-Za-z][A-Za-z.'\-]*|\d[\d,.:%$]*|[.?!:\"]", text):
        t = m.group(0)
        if t in '.?!:"': prev_end = True; continue
        if prev_end: res.add(idx)
        prev_end = False; idx += 1
    return res

def check_level(s, allowed):
    st = starts(s); bad = []
    for i, raw in tokens(s):
        if not known(raw, i, allowed, st):
            if i in st and raw[0].isupper() and raw.lower() not in allowed:
                print('   NOTE (sentence-initial capitalised word, OK only if it is a name):', raw, '|', plain(s))
            else:
                bad.append(raw)
    return bad

def has_b5(s):
    low = ' ' + re.sub(r'[^a-z\- ]', ' ', plain(s).lower()) + ' '
    if any(' ' + p + ' ' in low for p in B5PHRASE): return True
    for i, raw in tokens(s):
        if lemmas(raw.lower().strip(".'")) & B5HEAD: return True
    return False

def check_file(path):
    T = json.load(open(path, encoding='utf-8'))
    problems = 0
    for t in T:
        tag = f"[{t.get('id')}] {t.get('name')}"
        nb, n5, nn = len(t.get('basic', [])), len(t.get('b5', [])), len(t.get('news', []))
        if nb < 8 or n5 < 5 or nn < 3: print(tag, f'COUNT basic={nb} b5={n5} news={nn}'); problems += 1
        for k in ('basic', 'b5', 'news'):
            for x in t.get(k, []):
                if not re.search(r'\{\d:', x['en']): print(tag, k, 'NO COLOR MARK:', x['en']); problems += 1
                if '{' in plain(x['en']) or '}' in plain(x['en']): print(tag, k, 'BAD MARKUP:', x['en']); problems += 1
                if not x.get('zh'): print(tag, k, 'NO zh:', x['en']); problems += 1
        for x in t.get('basic', []):
            bad = check_level(x['en'], SINGLE12)
            if bad: print(tag, 'basic NOT-1200:', bad, '|', plain(x['en'])); problems += 1
        for x in t.get('b5', []):
            bad = check_level(x['en'], SINGLE12 | B5SINGLE)
            if bad: print(tag, 'b5 NOT-IN-LISTS:', bad, '|', plain(x['en'])); problems += 1
            if not has_b5(x['en']): print(tag, 'b5 NO BOOK5 WORD:', plain(x['en'])); problems += 1
        for x in t.get('news', []):
            if len(plain(x['en']).split()) > 25: print(tag, 'news TOO LONG:', plain(x['en'])); problems += 1
            if not x.get('url') or not x.get('outlet'): print(tag, 'news NO SOURCE'); problems += 1
    print(os.path.basename(path), 'topics', len(T), 'problems', problems)
    return problems

if __name__ == '__main__':
    total = sum(check_file(p) for p in sys.argv[1:])
    sys.exit(1 if total else 0)
