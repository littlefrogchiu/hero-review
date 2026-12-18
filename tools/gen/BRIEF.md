# Brief: example-sentence bank for a 國中英語 "sentence generator"

Folder: C:/Users/littl/AppData/Local/Temp/claude/s/289400815959/scratchpad/gen
Students (Taiwan, grade 9) type a grammar keyword (e.g. 「完成式」) and get 10 example sentences showing that grammar point:
sentences 1–5 use only 國一/國二 vocabulary, 6–8 use 國三 (康軒 Book 5) vocabulary, 9–10 are real news sentences.
Grammar words are shown in colour; every sentence has a Chinese translation. The site shows a random 10 out of a larger pool, so you write MORE than 10 per topic.

## Output
Write ONE file `out/{AGENT}.json` (UTF-8, valid JSON array of topics):
```json
[{
  "id": "pp",
  "name": "現在完成式",
  "aliases": ["完成式", "現在完成式", "have p.p.", "present perfect", "已經", "for since", "have been to"],
  "legend": [{"c": 1, "label": "have / has"}, {"c": 2, "label": "過去分詞 p.p."}, {"c": 3, "label": "時間線索（for / since / already / yet）"}],
  "basic": [ {"en": "I {1:have} {2:finished} my homework {3:already}.", "zh": "我{3:已經}{2:寫完}功課了。"} ],
  "b5":    [ {"en": "We {1:have} {2:celebrated} Christmas Eve together {3:since} 2020.", "zh": "我們從 2020 年起就一起{2:慶祝}平安夜。"} ],
  "news":  [ {"en": "...verbatim sentence with {1:..} marks...", "zh": "...", "outlet": "BBC News", "title": "headline", "date": "2026-10-02", "url": "https://..."} ]
}]
```
- **Colour marks**: wrap the grammar words in `{n:text}`, n = 1, 2 or 3, matching `legend` (2–3 legend entries per topic, each a short Chinese label naming that part of the structure, e.g. 「比較級 -er / more」「than」). Every sentence must have at least one mark; marks must not nest; keep the visible text otherwise identical to the real sentence. In `zh`, mark the matching Chinese words with the same numbers where it is natural (optional but nice; e.g. 「{3:已經}」「{2:比}」).
- `aliases`: 6–12 things a student might type: Chinese names (with and without 式/子句 etc.), English names, key words of the structure (e.g. "which", "who", "than", "have to"), common textbook labels.
- Counts per topic: **basic 8, b5 5, news 3** (minimum; more basic/b5 is welcome).

## Sentence rules
- **basic**: every word must be in the 會考 1200 basic list (`words1200.txt`), allowing normal inflections (plurals, -ed/-ing/-s, comparatives, irregular verb forms), pronouns, numbers and simple personal/place names. 6–14 words. Natural, everyday teen topics (school, family, food, sports, weekends, pets, games…). Vary subjects, tenses and sentence types (statement / negative / question) when the grammar allows.
- **b5**: must contain at least one word or phrase from the 康軒 Book 5 list (`words_book5.txt`, e.g. celebrate, delivery, discount, engineer, foreign, knowledge, success, appear, cheat, product…); all other words from words1200.txt. 7–16 words. Use the Book 5 word naturally.
- **news**: REAL sentences copied verbatim from mainstream English news sites (BBC, NPR, CNN, The Guardian, AP, Reuters, CBS, NBC, Al Jazeera English, Taipei Times, Focus Taiwan, Time, etc.), ≤ 25 words, clearly using the topic's grammar. You MUST download the article page (e.g. with curl + Python, which worked best before; WebFetch often fails for BBC/Guardian/AP/NPR) and confirm the sentence appears word for word (only curly quotes may be normalised). Never invent or "fix" a news sentence. Content suitable for 14-year-olds: no violent crime, sexual content, gore, war casualties, suicide or party politics; prefer science, sport, tech, animals, environment, culture, food, travel, Taiwan. Give outlet, headline (`title`), date, url. At least 2 different outlets per topic. Any year is fine.
- **Grammar accuracy matters most**: every sentence must be a clear, correct example of the topic, and the coloured parts must be exactly the structure's key words. Translations: natural 繁體中文 (Taiwan usage).
- No duplicate sentences inside a topic. Don't reuse the textbook's own example sentences.

## Checking (required)
Run `python check.py out/{AGENT}.json` (set PYTHONIOENCODING=utf-8). It checks counts, colour marks, translations, the basic sentences' words against the 1200 list, that b5 sentences contain a Book 5 word, and news length/source. Fix everything it reports until it prints `problems 0`. "NOTE" lines about a capitalised first word are fine only when that word is a name.

Reply with: topics written, counts, outlets used, and anything you were unsure about.

## Your topics
{TOPICS}
