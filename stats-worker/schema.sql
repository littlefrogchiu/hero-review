CREATE TABLE IF NOT EXISTS ev (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  ts INTEGER NOT NULL,      -- 毫秒時間戳
  day TEXT NOT NULL,        -- 台灣時間日期 YYYY-MM-DD
  t TEXT NOT NULL,          -- visit | play
  did TEXT,                 -- 瀏覽器隨機產生的匿名裝置代號
  dev TEXT,                 -- tablet | phone | desktop
  u TEXT,                   -- 單元
  g TEXT,                   -- 遊戲
  m TEXT,                   -- 玩法
  n INTEGER,                -- 作答題數
  r INTEGER,                -- 答對題數
  sc INTEGER,               -- 得分
  k TEXT                    -- 句子產生器查詢的文法主題
);
CREATE INDEX IF NOT EXISTS ev_day ON ev(day);
CREATE INDEX IF NOT EXISTS ev_t_day ON ev(t, day);
