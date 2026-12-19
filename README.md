# 紙隙檔案室（The Paper-Gap Archives）

一款專為**國小中年級孩子與大人都能一起玩**而設計的繁體中文互動式懸疑閱讀解謎網頁遊戲。不考死板的讀後選擇題，而是把「閱讀理解」藏進泛黃便條、紀錄卡、潮汐曲線與藏頭詩裡——用**親手在文字裡畫線找證據**、**跨檔案抓矛盾**與**解密鎖**，喚醒真正的閱讀好奇心。

## 專案檔案結構

```text
paper-gap-archives/
├── index.html   # 主網頁骨架（檔案室桌面、閱讀解謎工作台、證據夾板、結案火漆章）
├── style.css    # 仿舊亞麻宣紙與牛皮紙美學樣式表（含響應式與大字閱讀模式）
├── app.js       # 遊戲邏輯、Web Audio 擬真音效合成、zh-TW 語音朗讀與 localStorage 存檔
├── cases.js     # 獨立案件資料庫（收錄 3 樁原創完整案件與專屬 SVG 圖表）
└── README.md    # 專案說明與擴充新案件教學
```

## 收錄案件

1. **`ARCHIVE-001`《消失的第 7 頁》**（入門・親子首選）：含警衛室 SVG 紀錄卡、螢光筆畫線抓證據、跨檔案天氣矛盾對質。
2. **`ARCHIVE-002`《半夜響起的四點鐘》**（進階・動腦推薦）：含老掛鐘齒輪圖解與時間軸 SVG、互動撥盤銅鎖解密。
3. **`ARCHIVE-003`《會說話的無人島瓶中信》**（挑戰・壓軸大案）：含藏頭詩逐字解碼、潮汐曲線 SVG、海蝕洞地圖 SVG 與海上救援派遣台。

## 遊戲特色

- **雙模式一鍵切換**：頂部隨時切換 `🌱 親子提示模式`（線索句帶極淡虛線、連錯兩次顯示溫柔指引）與 `🔍 大人偵探模式`（純淨文本，完全靠細讀與邏輯推理）。
- **沉浸式互動音效**：內建 Web Audio API 即時合成翻紙、螢光筆畫線、鐘聲與火漆蓋章音效（免外掛音檔）。
- **逐頁語音朗讀**：整合瀏覽器原生 Web Speech API（`zh-TW`），孩子卡關或大人累了都能一鍵聽故事。
- **結案共讀討論卡**：每案破關後附贈 2 題親子討論題與 1 則真實世界科普／歷史小彩蛋，把網頁閱讀延伸回生活與實體書。

## 部署到 GitHub Pages（3 步驟）

1. 在 GitHub 建立新的 **Public** 儲存庫（例如 `paper-gap-archives`）。
2. 將 `index.html`、`style.css`、`app.js`、`cases.js`、`README.md` 五個檔案上傳到儲存庫**最外層根目錄**，點擊 **Commit changes**。
3. 前往 **Settings > Pages**，將 **Branch** 設為 `main`（`/ (root)`）並儲存，約 1 分鐘後即可獲得免費線上遊玩網址。

## 如何在 GitHub 擴充第四樁案件（`ARCHIVE-004`）

直接點擊編輯 `cases.js`，在 `window.CASE_DATA = [ ... ]` 陣列末端新增一個物件即可，大廳與進度計數會自動更新：

```javascript
{
  "id": "ARCHIVE-004",
  "code": "ARCHIVE-004",
  "title": "新案件名稱",
  "difficulty": "進階・動腦推薦",
  "stars": 2,
  "themeIcon": "🕯️",
  "curiosityTag": "觀察推理",
  "readTime": "約 5 分鐘",
  "teaser": "大廳資料夾上的簡短懸疑鉤子……",
  "stages": [
    {
      "id": "doc-4-1",
      "tabLabel": "檔案一｜標題",
      "docType": "便條",
      "docDate": "2026-12-19",
      "author": "署名",
      "taskType": "highlight",
      "taskTitle": "提示玩家在文字裡點出哪一句。",
      "hint": "卡關時的溫柔提醒。",
      "diagram": "",
      "requiredClues": ["c4-clue-1"],
      "paragraphs": [
        "這是一般文字，[[c4-clue-1|這一句是可點擊的關鍵證據]]。"
      ],
      "clues": {
        "c4-clue-1": {
          "label": "證據標題",
          "summary": "顯示在證據夾板的精簡摘要。",
          "feedback": "找到線索時的回饋文字。"
        }
      }
    }
  ],
  "epilogue": {
    "title": "結案真相標題",
    "body": "完整真相故事……",
    "discussionPrompts": ["親子討論題一", "親子討論題二"],
    "scienceNoteTitle": "真實知識小彩蛋",
    "scienceNote": "跟案件有關的真實知識。",
    "keywords": "關鍵字一 · 關鍵字二"
  }
}
```
