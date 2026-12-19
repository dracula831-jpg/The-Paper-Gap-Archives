// ==========================================================================
// 紙隙檔案室 (The Paper-Gap Archives) - 獨立案件資料庫 (cases.js)
// 完整收錄 11 樁原創繁體中文懸疑閱讀案件（台灣歷史謎團 × 科普觀察 × 日常推理）
// 在 window.CASE_DATA 陣列末端新增物件，大廳與篩選計數就會自動更新！
// ==========================================================================
window.CASE_DATA = [
  {
    "id": "ARCHIVE-001",
    "code": "ARCHIVE-001",
    "title": "消失的第 7 頁",
    "difficulty": "入門・親子首選",
    "stars": 1,
    "themeIcon": "📖",
    "curiosityTag": "空間觀察・抓矛盾",
    "readTime": "約 5 分鐘",
    "teaser": "市立圖書館的百年手繪星圖，在昨晚大暴雨後少了第 7 頁。桌邊留著一杯乾掉的茶，和一張破綻百出的說明信……",
    "stages": [
      {
        "id": "doc-1-1",
        "tabLabel": "檔案一｜館長便條",
        "docType": "緊急手寫便條",
        "docDate": "2026-10-15 08:10",
        "author": "林館長",
        "taskType": "highlight",
        "taskTitle": "讀讀便條，直接點出「說明第 7 頁並不是被暴力撕破」的那一句。",
        "hint": "提示：找找看便條中提到「切口」怎麼樣的那一句喔！",
        "diagram": "",
        "requiredClues": [
          "c1-clean-cut"
        ],
        "paragraphs": [
          "昨晚閉館後一切如常，但今天一早打開珍本櫃，卻發現館藏《百年手繪星圖》竟然少了一頁。",
          "奇怪的是，[[c1-decoy-tea|書桌旁邊只留下一只早已喝乾的瓷杯，聞起來有淡淡的烏龍茶香]]。而且大廳窗戶的黃銅鎖扣，是從屋內好好推上的。",
          "我蹲下來仔細檢查書背，[[c1-clean-cut|發現第 7 頁的切口非常整齊，像是被細線小心拆下，並不是慌忙亂扯破的]]。到底是誰做的？我先調出警衛室昨晚的紀錄。"
        ],
        "clues": {
          "c1-clean-cut": {
            "label": "無損拆頁切口",
            "summary": "第 7 頁切口整齊，像用細線小心拆下，並非暴力撕毀。",
            "feedback": "眼神真銳利！能這麼平穩地拆下一頁，代表對方可能懂得古書裝訂，而且並不急著毀掉這本書。"
          },
          "c1-decoy-tea": {
            "label": "乾掉的烏龍茶杯",
            "summary": "桌上留著乾掉的茶杯。",
            "isDecoy": true,
            "decoyMsg": "茶杯確實是個有趣的小細節，不過它還不能證明「第 7 頁是怎麼被取下來的」。再找找看描述紙張邊緣的句子！"
          }
        }
      },
      {
        "id": "doc-1-2",
        "tabLabel": "檔案二｜警衛紀錄",
        "docType": "出入與天氣紀錄",
        "docDate": "2026-10-14 晚間",
        "author": "警衛室值班員",
        "taskType": "highlight",
        "taskTitle": "對照紀錄卡找出 2 個重要線索：① 昨晚的天氣轉變 ② 最後離開館內的人的異狀。",
        "hint": "提示：一個在講「19:40 以後的雨勢」，另一個在講「周先生走出側門時的樣子」喔！",
        "diagram": "\n<div class=\"artifact-wrap\">\n  <svg viewBox=\"0 0 640 280\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"警衛室出入與天氣紀錄卡\" style=\"width:100%;height:auto;display:block;border-radius:10px;background:#fcf7ea;border:1.5px solid #c9b896;\">\n    <!-- 格線與紅線標題 -->\n    <rect x=\"0\" y=\"0\" width=\"640\" height=\"48\" fill=\"#efe4cc\"/>\n    <line x1=\"0\" y1=\"48\" x2=\"640\" y2=\"48\" stroke=\"#9e2a2b\" stroke-width=\"2\"/>\n    <line x1=\"0\" y1=\"52\" x2=\"640\" y2=\"52\" stroke=\"#9e2a2b\" stroke-width=\"0.8\"/>\n    <text x=\"24\" y=\"31\" font-family=\"Noto Sans TC, sans-serif\" font-size=\"16\" font-weight=\"700\" fill=\"#2c241d\">市立圖書館・警衛室出入與天氣紀錄卡（2026-10-14 晚間）</text>\n    <text x=\"530\" y=\"30\" font-family=\"JetBrains Mono, monospace\" font-size=\"11\" fill=\"#9e2a2b\">LOG #1014</text>\n\n    <!-- 欄位標題 -->\n    <rect x=\"18\" y=\"64\" width=\"604\" height=\"30\" fill=\"#e5d6b7\" rx=\"4\"/>\n    <text x=\"34\" y=\"84\" font-family=\"Noto Sans TC, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#4a3d31\">時間</text>\n    <text x=\"115\" y=\"84\" font-family=\"Noto Sans TC, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#4a3d31\">人員／事件</text>\n    <text x=\"330\" y=\"84\" font-family=\"Noto Sans TC, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#4a3d31\">天氣與門口備註</text>\n\n    <!-- 紀錄列 -->\n    <g font-family=\"Noto Sans TC, sans-serif\" font-size=\"12.5\" fill=\"#2c241d\">\n      <!-- 19:15 -->\n      <line x1=\"18\" y1=\"130\" x2=\"622\" y2=\"130\" stroke=\"#dfd1b2\" stroke-dasharray=\"3,3\"/>\n      <text x=\"30\" y=\"117\" font-family=\"JetBrains Mono, monospace\" font-weight=\"700\">19:15</text>\n      <text x=\"115\" y=\"117\">清潔員 林阿姨 離開</text>\n      <text x=\"330\" y=\"117\" fill=\"#5b4d3f\">晴時多雲，廣場乾燥</text>\n\n      <!-- 19:40 雨勢警報 -->\n      <rect x=\"18\" y=\"132\" width=\"604\" height=\"34\" fill=\"#dfecf2\" opacity=\"0.72\"/>\n      <line x1=\"18\" y1=\"166\" x2=\"622\" y2=\"166\" stroke=\"#b9cfd9\"/>\n      <text x=\"30\" y=\"153\" font-family=\"JetBrains Mono, monospace\" font-weight=\"700\" fill=\"#1e4964\">19:40</text>\n      <text x=\"115\" y=\"153\" font-weight=\"700\" fill=\"#1e4964\">氣象站：強降雨開始</text>\n      <text x=\"330\" y=\"153\" font-weight=\"700\" fill=\"#1e4964\">⚡ 大暴雨！館前廣場積水</text>\n\n      <!-- 20:05 -->\n      <line x1=\"18\" y1=\"200\" x2=\"622\" y2=\"200\" stroke=\"#dfd1b2\" stroke-dasharray=\"3,3\"/>\n      <text x=\"30\" y=\"187\" font-family=\"JetBrains Mono, monospace\" font-weight=\"700\">20:05</text>\n      <text x=\"115\" y=\"187\">實習生 陳宇 離開</text>\n      <text x=\"330\" y=\"187\" fill=\"#5b4d3f\">撐透明傘快步跑走，鞋底滴水</text>\n\n      <!-- 20:40 -->\n      <rect x=\"18\" y=\"202\" width=\"604\" height=\"32\" fill=\"#faebd2\" opacity=\"0.75\"/>\n      <line x1=\"18\" y1=\"234\" x2=\"622\" y2=\"234\" stroke=\"#dfd1b2\" stroke-dasharray=\"3,3\"/>\n      <text x=\"30\" y=\"223\" font-family=\"JetBrains Mono, monospace\" font-weight=\"700\" fill=\"#8b4d12\">20:40</text>\n      <text x=\"115\" y=\"223\" font-weight=\"700\" fill=\"#8b4d12\">內線：志工 周先生</text>\n      <text x=\"330\" y=\"223\" fill=\"#8b4d12\">電話說來拿眼鏡（沒經正門）</text>\n\n      <!-- 20:52 -->\n      <rect x=\"18\" y=\"234\" width=\"604\" height=\"34\" fill=\"#f7e1df\" opacity=\"0.78\"/>\n      <text x=\"30\" y=\"256\" font-family=\"JetBrains Mono, monospace\" font-weight=\"700\" fill=\"#842029\">20:52</text>\n      <text x=\"115\" y=\"256\" font-weight=\"700\" fill=\"#842029\">周先生 從大廳側門走出</text>\n      <text x=\"330\" y=\"256\" font-weight=\"700\" fill=\"#842029\">放回鑰匙，身上全乾、沒拿傘</text>\n    </g>\n  </svg>\n</div>\n",
        "requiredClues": [
          "c1-rain",
          "c1-zhou-dry"
        ],
        "paragraphs": [
          "補充說明：[[c1-rain|昨晚從 19:40 開始就下起大暴雨，館前廣場到處積水，連陳宇離開時都撐著傘、鞋底滴水]]。",
          "[[c1-decoy-chen|20:05 離開的實習生陳宇平常都有關燈的習慣，離開前也確實在大廳簽了退]]。",
          "比較奇怪的是 20:40 我接到珍本室的內線電話，志工周先生說他來拿眼鏡，可是我根本沒看到他從正門進來。更怪的是，[[c1-zhou-dry|20:52 周先生從大廳側門走出來放鑰匙時，身上竟然全乾，手上也沒有帶傘]]。"
        ],
        "clues": {
          "c1-rain": {
            "label": "19:40 起大暴雨",
            "summary": "昨晚 19:40 起館外下著大暴雨，廣場積水、進館會淋濕。",
            "feedback": "收下關鍵天氣紀錄！把這個時間點記在夾板上，等一下一定派得上用場。"
          },
          "c1-zhou-dry": {
            "label": "周先生身上全乾沒拿傘",
            "summary": "20:52 從側門走出放鑰匙時，身上全乾也沒有帶傘。",
            "feedback": "對！明明外面在下大暴雨，他卻全乾又沒帶傘，這太不合常理了！"
          },
          "c1-decoy-chen": {
            "label": "陳宇準時簽退",
            "summary": "陳宇 20:05 離開並簽退。",
            "isDecoy": true,
            "decoyMsg": "陳宇 20:05 離開前撐傘又滴水，完全符合暴雨的天氣，沒有異常。找找天氣轉變和周先生的紀錄！"
          }
        }
      },
      {
        "id": "doc-1-3",
        "tabLabel": "檔案三｜周先生說明信",
        "docType": "手寫回信",
        "docDate": "2026-10-15 09:00",
        "author": "志工 周先生",
        "taskType": "contradiction",
        "taskTitle": "第一步：點出說明信中「跟警衛紀錄矛盾」的那一句！第二步：從夾板挑出能拆穿他的證據。",
        "hint": "提示：找找看周先生說昨晚「騎腳踏車」時天氣怎麼樣的那句話。",
        "diagram": "",
        "requiredClues": [
          "c1-dry-lie"
        ],
        "contradictTarget": "c1-dry-lie",
        "contradictProofId": "c1-rain",
        "contradictPrompt": "你抓到了破綻！現在請從下方「已收集的證據」裡，選出直接拆穿這句話的那張卡片：",
        "contradictOptions": [
          "c1-rain",
          "c1-clean-cut",
          "c1-zhou-dry"
        ],
        "paragraphs": [
          "林館長您好，聽說星圖少了第 7 頁，我也嚇了一跳。",
          "[[c1-dry-lie|昨晚八點半，我騎腳踏車經過公園時晚風乾爽得很，所以連傘都沒帶就跑回來拿眼鏡]]，全程待不到十分鐘。",
          "[[c1-decoy-glasses|我的老花眼鏡忘在櫃檯旁邊的收納盒裡，拿到之後我就立刻趕回家休息了]]，真的沒有隨便翻動珍貴的古書，希望館長早日找到那一頁。"
        ],
        "clues": {
          "c1-dry-lie": {
            "label": "宣稱「八點半晚風乾爽」",
            "summary": "周先生自稱昨晚八點半騎腳踏車時晚風乾爽、沒帶傘。",
            "feedback": "太棒了！這句話跟警衛室的紀錄明顯打架！快點選出能拆穿他的證據卡。"
          },
          "c1-decoy-glasses": {
            "label": "拿了老花眼鏡",
            "summary": "周先生說拿完眼鏡就回家。",
            "isDecoy": true,
            "decoyMsg": "拿眼鏡本身並不奇怪喔，仔細看他在信裡怎麼形容「昨晚八點半的天氣」！"
          }
        },
        "contradictSuccessMsg": "🎯 正中要害！警衛紀錄寫著 19:40 就下起大暴雨，直接拆穿了他「八點半晚風乾爽」的謊言！下一份書套便條已解鎖。",
        "contradictWrongMsg": "這張線索跟「八點半晚風乾爽」沒有直接打架喔，再挑一張跟天氣有關的紀錄卡！"
      },
      {
        "id": "doc-1-4",
        "tabLabel": "檔案四｜最終推理",
        "docType": "書套裡的折紙便條",
        "docDate": "2026-10-15 10:15",
        "author": "偵查推理結案",
        "taskType": "deduce",
        "taskTitle": "最後一步！綜合所有線索：為什麼昨晚下著大暴雨，周先生走出側門時卻「全乾、沒拿傘」，還誤以為外面很乾爽？",
        "hint": "提示：想想看他 20:40 沒有走正門，那他昨晚可能一直待在「哪裡」？",
        "diagram": "",
        "requiredClues": [],
        "paragraphs": [
          "我們拿著警衛室的天氣紀錄再回去查看珍本室，結果在《百年星圖》的布套夾層裡，發現了一張用細字寫的小便條：",
          "「防潮乾燥箱設定 45%，明早 09:30 前壓平歸位——週三驚喜展用。」",
          "這下終於想通了！想想看，為什麼周先生會說出和暴雨完全相反的藉口呢？"
        ],
        "deduceQuestion": "最合理的真相推測是哪一個？",
        "deduceOptions": [
          {
            "label": "A. 他其實有防水雨衣，只是把它塞進星圖書套裡藏起來",
            "correct": false,
            "explain": "如果真的剛從外面騎車淋雨回來，還是會知道昨晚在下大暴雨呀！他連下雨都不知道才奇怪。"
          },
          {
            "label": "B. 他傍晚起就一直待在沒有窗戶的館內地下室，根本沒走出大樓",
            "correct": true,
            "explain": "完全正解！因為一直待在無窗的地下修補室，所以沒經正門、身上全乾，也完全不知道外面從 19:40 就下起大暴雨！"
          },
          {
            "label": "C. 警衛室的電子時鐘壞掉了，暴雨其實是昨天中午下的",
            "correct": false,
            "explain": "不對喔，20:05 離開的陳宇當時撐著傘、鞋底也滴著水，代表那時確實正在下雨！"
          }
        ]
      }
    ],
    "epilogue": {
      "title": "一場溫柔的秘密搶救！",
      "body": "被拆穿後，周先生不好意思地紅了臉。原來他傍晚 18:30 就躲在沒有窗戶的地下古書修補室整理百年展品，根本沒聽見外面 19:40 下起大暴雨！20:40 他走上樓巡視，赫然發現天窗悄悄滲出一滴水，差點毀了攤開的《百年星圖》第 7 頁。\n\n他懂古書裝訂，怕明天開館一翻頁紙張就會碎掉，便用細棉線無損拆下活頁，送進防潮乾燥箱壓平搶救。因為他想留到隔天展覽開幕給館長驚喜，一時慌張才瞎編「八點半騎車吹乾風」，反而露出了最可愛的破綻！而那杯乾掉的烏龍茶，其實是他傍晚 18:00 等膠水乾時喝的。",
      "discussionPrompts": [
        "如果你是林館長，聽完周先生的理由後，會先謝謝他還是提醒他下次一定要先說？為什麼？",
        "如果周先生早一點說實話，故事還會出現「說謊被拆穿」的誤會嗎？"
      ],
      "scienceNoteTitle": "真實知識小彩蛋：古書怎麼搶救？",
      "scienceNote": "真正的圖書館古籍修復師遇到書頁受潮，絕對不會用吹風機猛吹，也不會直接拿膠帶黏（膠帶會變黃發脆），而是會先用吸水紙和「無酸紙」夾層輕輕壓平、慢慢控濕乾燥。裝訂古書時也常用細棉線，方便未來需要修補時「無損拆開再重新縫合」喔！",
      "keywords": "古書修復 · 無酸紙 · 線裝書"
    },
    "category": "日常推理"
  },
  {
    "id": "ARCHIVE-002",
    "code": "ARCHIVE-002",
    "title": "半夜響起的四點鐘",
    "difficulty": "進階・動腦推薦",
    "stars": 2,
    "themeIcon": "🕰️",
    "curiosityTag": "時間邏輯・齒輪謎題",
    "readTime": "約 6 分鐘",
    "teaser": "爺爺停擺三十年的老掛鐘，昨天半夜竟然清脆敲了四聲！可是表姊堅持自己沒聽見，小雅的鬧鐘還顯示著一個怪時間……",
    "stages": [
      {
        "id": "doc-2-1",
        "tabLabel": "檔案一｜小雅日記",
        "docType": "筆記本殘頁",
        "docDate": "2026-11-03 早上",
        "author": "五年級的小雅",
        "taskType": "highlight",
        "taskTitle": "點出日記裡「顯示時間跟『四下鐘聲』明顯對不起來」的那一句。",
        "hint": "提示：找找看小雅「回頭看床頭電子鬧鐘」時看到幾點幾分。",
        "diagram": "",
        "requiredClues": [
          "c2-two-forty"
        ],
        "paragraphs": [
          "爺爺書房牆上那座老掛鐘，聽媽媽說已經壞了三十年，指針永遠停在 03:15 不動。",
          "可是昨晚半夜我突然醒來，清楚聽到客廳傳來「噹、噹、噹、噹」整整四聲沉沉的鐘響！我偷偷探頭一看，書房門縫竟然透出暖橘色的燈光。",
          "怪事來了，[[c2-two-forty|我縮回棉被看了一眼床頭電子鬧鐘，螢幕清清楚楚亮著 02:40]]。[[c2-decoy-wind|窗外的風呼呼吹著，書房的門縫好像還飄出一股淡淡的潤滑油味]]。"
        ],
        "clues": {
          "c2-two-forty": {
            "label": "電子鐘顯示 02:40",
            "summary": "小雅聽見 4 下鐘聲，但床頭電子鬧鐘當時顯示 02:40。",
            "feedback": "抓到第一個矛盾點！既然電子鬧鐘顯示 02:40，老掛鐘怎麼會敲出像 4 點整的四下呢？繼續看下一份檔案！"
          },
          "c2-decoy-wind": {
            "label": "飄出潤滑油味",
            "summary": "書房飄出淡淡的潤滑油味。",
            "isDecoy": true,
            "decoyMsg": "嗯，潤滑油味暗示有人真的修好了鐘！但這裡要找的是「跟四下鐘聲對不起來的具體時間」喔。"
          }
        }
      },
      {
        "id": "doc-2-2",
        "tabLabel": "檔案二｜保養筆記",
        "docType": "鐘錶齒輪手記",
        "docDate": "1996 年舊頁（紅筆補記）",
        "author": "爺爺",
        "taskType": "highlight",
        "taskTitle": "看看圖解與筆記，點出說明「現在整點報時會怎麼算錯」的規則句子。",
        "hint": "提示：找找看紅筆補寫提到「多敲幾下」的那一句！",
        "diagram": "\n<div class=\"artifact-wrap\">\n  <svg viewBox=\"0 0 640 230\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"老掛鐘報時齒輪規則示意圖\" style=\"width:100%;height:auto;display:block;border-radius:10px;background:#fcf7ea;border:1.5px solid #c9b896;\">\n    <rect x=\"0\" y=\"0\" width=\"640\" height=\"42\" fill=\"#efe4cc\"/>\n    <text x=\"24\" y=\"27\" font-family=\"Noto Sans TC, sans-serif\" font-size=\"14.5\" font-weight=\"700\" fill=\"#2c241d\">老掛鐘保養圖解・停擺前狀態與報時齒輪偏移</text>\n\n    <!-- 左側老鐘示意 -->\n    <g transform=\"translate(115, 132)\">\n      <circle cx=\"0\" cy=\"0\" r=\"66\" fill=\"#fffaf0\" stroke=\"#8a6230\" stroke-width=\"6\"/>\n      <circle cx=\"0\" cy=\"0\" r=\"58\" fill=\"none\" stroke=\"#c8b087\" stroke-width=\"1.5\" stroke-dasharray=\"3,4\"/>\n      <text x=\"0\" y=\"-40\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"12\" font-weight=\"700\" fill=\"#2c241d\">12</text>\n      <text x=\"42\" y=\"4\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"12\" font-weight=\"700\" fill=\"#2c241d\">3</text>\n      <text x=\"0\" y=\"47\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"12\" font-weight=\"700\" fill=\"#2c241d\">6</text>\n      <text x=\"-42\" y=\"4\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"12\" font-weight=\"700\" fill=\"#2c241d\">9</text>\n      <!-- 停在 3:15 -->\n      <line x1=\"0\" y1=\"0\" x2=\"31\" y2=\"5\" stroke=\"#2c241d\" stroke-width=\"4\" stroke-linecap=\"round\"/>\n      <line x1=\"0\" y1=\"0\" x2=\"45\" y2=\"0\" stroke=\"#9e2a2b\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n      <circle cx=\"0\" cy=\"0\" r=\"4\" fill=\"#a67c37\"/>\n      <text x=\"0\" y=\"84\" text-anchor=\"middle\" font-family=\"Noto Sans TC, sans-serif\" font-size=\"11.5\" fill=\"#6b5c4d\">三十年來指針停在 03:15</text>\n    </g>\n\n    <!-- 箭頭與齒輪規則卡片 -->\n    <g transform=\"translate(230, 68)\">\n      <rect x=\"0\" y=\"0\" width=\"382\" height=\"132\" rx=\"10\" fill=\"#fffdf7\" stroke=\"#c9b896\" stroke-width=\"1.5\"/>\n      <text x=\"18\" y=\"28\" font-family=\"Noto Sans TC, sans-serif\" font-size=\"13.5\" font-weight=\"700\" fill=\"#9e2a2b\">⚙ 報時齒輪偏移規則（爺爺的鉛筆註記）</text>\n\n      <rect x=\"18\" y=\"42\" width=\"160\" height=\"36\" rx=\"6\" fill=\"#f3ebd6\"/>\n      <text x=\"98\" y=\"65\" text-anchor=\"middle\" font-family=\"Noto Sans TC, sans-serif\" font-size=\"12.5\" fill=\"#2c241d\">原本 01:00 → 敲 1 下</text>\n      <text x=\"195\" y=\"65\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"14\" font-weight=\"700\" fill=\"#9e2a2b\">→</text>\n      <rect x=\"212\" y=\"42\" width=\"152\" height=\"36\" rx=\"6\" fill=\"#fae5e3\"/>\n      <text x=\"288\" y=\"65\" text-anchor=\"middle\" font-family=\"Noto Sans TC, sans-serif\" font-size=\"12.5\" font-weight=\"700\" fill=\"#842029\">現在會敲 3 下 (+2)</text>\n\n      <rect x=\"18\" y=\"86\" width=\"160\" height=\"34\" rx=\"6\" fill=\"#f3ebd6\"/>\n      <text x=\"98\" y=\"108\" text-anchor=\"middle\" font-family=\"Noto Sans TC, sans-serif\" font-size=\"12.5\" fill=\"#2c241d\">原本 半點 → 只敲 1 下</text>\n      <text x=\"195\" y=\"108\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"14\" font-weight=\"700\" fill=\"#3f6a52\">→</text>\n      <rect x=\"212\" y=\"86\" width=\"152\" height=\"34\" rx=\"6\" fill=\"#e6f0ea\"/>\n      <text x=\"288\" y=\"108\" text-anchor=\"middle\" font-family=\"Noto Sans TC, sans-serif\" font-size=\"12.5\" font-weight=\"700\" fill=\"#2e543f\">現在仍敲 1 下 (不變)</text>\n    </g>\n  </svg>\n</div>\n",
        "requiredClues": [
          "c2-plus-two"
        ],
        "paragraphs": [
          "這座 1968 年的老掛鐘，原本每到整點就敲對應的數字，每到半點只輕輕敲一下。",
          "前陣子我試著拆開清潔，卻不小心滑手——[[c2-plus-two|報時齒輪偏了兩格，害得它只要真正到了「整點」，都會比實際時間多敲兩下]]！至於半點，還是維持敲一下不變。",
          "[[c2-decoy-spring|發條只要轉滿十二圈就能走一整週，記得千萬不要硬轉過頭]]。"
        ],
        "clues": {
          "c2-plus-two": {
            "label": "整點會「多敲兩下」",
            "summary": "報時齒輪偏移，每次整點敲的次數 = 實際整點 + 2 下。",
            "feedback": "線索串起來了！它敲了 4 下，減掉多出來的 2 下，其實暗示的真正的整點時間是……？再翻一頁驗證！"
          },
          "c2-decoy-spring": {
            "label": "發條轉滿十二圈",
            "summary": "上發條的保養提醒。",
            "isDecoy": true,
            "decoyMsg": "這是保養發條的小技巧，不是報時敲錯次數的原因喔。找紅筆提到的齒輪偏移句子！"
          }
        }
      },
      {
        "id": "doc-2-3",
        "tabLabel": "檔案三｜便利貼與訊息",
        "docType": "媽媽便利貼 & 表姊訊息",
        "docDate": "2026-11-03 中午",
        "author": "媽媽與表姊",
        "taskType": "highlight",
        "taskTitle": "點出解開「為什麼小雅鬧鐘會顯示 02:40」的關鍵句子！",
        "hint": "提示：看看媽媽留在桌上的便利貼，是不是有人「偷調」了小雅的鬧鐘？",
        "diagram": "\n<div class=\"artifact-wrap\">\n  <svg viewBox=\"0 0 640 160\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"昨晚深夜時間軸紀錄圖\" style=\"width:100%;height:auto;display:block;border-radius:10px;background:#fcf7ea;border:1.5px solid #c9b896;\">\n    <rect x=\"0\" y=\"0\" width=\"640\" height=\"36\" fill=\"#efe4cc\"/>\n    <text x=\"22\" y=\"24\" font-family=\"Noto Sans TC, sans-serif\" font-size=\"13.5\" font-weight=\"700\" fill=\"#2c241d\">昨晚深夜事件時間軸（表姊降噪耳機區間）</text>\n\n    <!-- 主時間軸 -->\n    <line x1=\"48\" y1=\"92\" x2=\"592\" y2=\"92\" stroke=\"#8a7a68\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n\n    <!-- 表姊耳機區間 01:40 - 02:20 -->\n    <rect x=\"190\" y=\"76\" width=\"160\" height=\"32\" rx=\"16\" fill=\"#274463\" opacity=\"0.18\" stroke=\"#274463\" stroke-width=\"1.5\" stroke-dasharray=\"4,3\"/>\n    <text x=\"270\" y=\"96\" text-anchor=\"middle\" font-family=\"Noto Sans TC, sans-serif\" font-size=\"11\" font-weight=\"700\" fill=\"#274463\">🎧 表姊戴降噪耳機</text>\n\n    <!-- 刻度節點 -->\n    <circle cx=\"80\" cy=\"92\" r=\"6\" fill=\"#6b5c4d\"/>\n    <text x=\"80\" y=\"122\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"11\" fill=\"#4a3d31\">01:00</text>\n    <text x=\"80\" y=\"64\" text-anchor=\"middle\" font-family=\"Noto Sans TC, sans-serif\" font-size=\"10.5\" fill=\"#6b5c4d\">全家熄燈</text>\n\n    <circle cx=\"190\" cy=\"92\" r=\"6\" fill=\"#274463\"/>\n    <text x=\"190\" y=\"122\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"11\" fill=\"#274463\">01:40</text>\n    <text x=\"190\" y=\"64\" text-anchor=\"middle\" font-family=\"Noto Sans TC, sans-serif\" font-size=\"10.5\" fill=\"#274463\">開始錄音</text>\n\n    <circle cx=\"270\" cy=\"92\" r=\"7.5\" fill=\"#9e2a2b\"/>\n    <text x=\"270\" y=\"140\" text-anchor=\"middle\" font-family=\"Noto Sans TC, sans-serif\" font-size=\"11\" font-weight=\"700\" fill=\"#9e2a2b\">❓ 鐘聲謎團時刻</text>\n\n    <circle cx=\"350\" cy=\"92\" r=\"6\" fill=\"#274463\"/>\n    <text x=\"350\" y=\"122\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"11\" fill=\"#274463\">02:20</text>\n    <text x=\"350\" y=\"64\" text-anchor=\"middle\" font-family=\"Noto Sans TC, sans-serif\" font-size=\"10.5\" fill=\"#274463\">摘下耳機</text>\n\n    <circle cx=\"430\" cy=\"92\" r=\"6\" fill=\"#a67c37\"/>\n    <text x=\"430\" y=\"122\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"11\" font-weight=\"700\" fill=\"#a67c37\">02:40</text>\n    <text x=\"430\" y=\"64\" text-anchor=\"middle\" font-family=\"Noto Sans TC, sans-serif\" font-size=\"10.5\" fill=\"#a67c37\">小雅電子鐘顯示</text>\n\n    <circle cx=\"560\" cy=\"92\" r=\"6\" fill=\"#6b5c4d\"/>\n    <text x=\"560\" y=\"122\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"11\" fill=\"#4a3d31\">04:00</text>\n    <text x=\"560\" y=\"64\" text-anchor=\"middle\" font-family=\"Noto Sans TC, sans-serif\" font-size=\"10.5\" fill=\"#6b5c4d\">安靜無聲</text>\n  </svg>\n</div>\n",
        "requiredClues": [
          "c2-fast-40"
        ],
        "paragraphs": [
          "【表姊的訊息】：小雅你是不是作夢？昨晚 01:40 到 02:20 我戴著降噪耳機在陽台錄 Podcast，什麼聲音都沒聽到；後來睡前走到客廳喝水時，大概四點鐘吧，家裡安靜得要命！",
          "【媽媽留在冰箱上的便利貼】：對不起啦小雅，[[c2-fast-40|昨天下午我怕你今天校外教學賴床，偷偷把你床頭電子鬧鐘調快了 40 分鐘]]，等等回家再幫你調回來喔！"
        ],
        "clues": {
          "c2-fast-40": {
            "label": "電子鬧鐘被調快 40 分鐘",
            "summary": "小雅的鬧鐘比真正時間快 40 分鐘（顯示 02:40 時，其實是 02:00）。",
            "feedback": "太神啦！兩條完全獨立的線索竟然算出「一模一樣的時刻」——這就是交叉驗證的威力！"
          }
        }
      },
      {
        "id": "doc-2-4",
        "tabLabel": "檔案四｜時間解密鎖",
        "docType": "書房銅鎖時計盤",
        "docDate": "解鎖爺爺的秘密",
        "author": "互動時鐘解鎖",
        "taskType": "time_lock",
        "taskTitle": "轉動下方的老掛鐘指針，撥出「昨晚老掛鐘真正響起鐘聲」的正確時間！",
        "hint": "提示：4 下減 2 下是多少？而 02:40 減去調快的 40 分鐘又是多少？",
        "diagram": "",
        "requiredClues": [],
        "targetHour": 2,
        "targetMinute": 0,
        "paragraphs": [
          "現在你手上有兩把計算鑰匙：",
          "• 報時齒輪：老鐘敲了 4 下，但整點會「多敲 2 下」",
          "• 媽媽的便利貼：電子鐘顯示 02:40，但其實「調快了 40 分鐘」",
          "算出那個吻合的時刻，撥動下方的銅鐘指針，就能打開爺爺的秘密抽屜！"
        ],
        "startHour": 3,
        "startMinute": 15,
        "bellCount": 2,
        "submitLabel": "🔔 確認撥定時間",
        "doneLabel": "✓ 銅鎖已解開",
        "successMsg": "噹——噹——！老銅鎖喀噠一聲打開了！4 下減 2 下＝02:00，電子鬧鐘 02:40 減 40 分＝02:00，完美吻合！",
        "wrongMsg": "目前撥在 {time}，銅鎖還沒有動靜。檢查看看：4 − 2＝？以及 02:40 − 40 分＝？"
      }
    ],
    "epilogue": {
      "title": "噹——噹——三十年的生日禮物！",
      "body": "時鐘指針一轉到 02:00，書房裡響起兩聲渾厚溫柔的銅鈴聲。原來這三十年間奶奶總說最懷念當年兩人結婚時那座老掛鐘的聲音，但爺爺忙於工作一直沒時間修好。\n\n這個月爺爺偷偷查書買零件，每天等大家睡熟、家裡最安靜的時候才開暖黃檯燈鑽研齒輪。昨晚真正時間「凌晨 02:00」，他終於讓老鐘重新走動！表姊剛好在 01:40–02:20 戴著降噪耳機錄音，所以完美錯過了兩點的鐘聲。至於多敲的兩下嘛——爺爺笑說：「明天白天我再把它調回準點，今晚就先多敲兩下當成驚喜彩蛋吧！」",
      "discussionPrompts": [
        "為什麼媽媽覺得「調快 40 分鐘」很有趣，但有時候在生活裡反而會讓人嚇一跳或誤會時間？",
        "如果小雅當時「沒有」再去看爺爺的筆記，她可能會誤會什麼事情？"
      ],
      "scienceNoteTitle": "真實知識小彩蛋：老掛鐘怎麼「數出現在幾點」？",
      "scienceNote": "機械老掛鐘裡藏著一塊像蝸牛殼一樣、一階一階變深的金屬片，叫做「蝸牛輪（Snail Cam）」。指針走到幾點，小槓桿就會掉進對應深度的階梯，決定小鐵錘要連續敲幾下！另外，降噪耳機並不是靠棉花堵住耳朵而已，而是用麥克風先聽見外面的聲音，再發出「相反形狀的聲波」把噪音抵消掉！",
      "keywords": "機械鐘 · 蝸牛輪 · 主動降噪聲波"
    },
    "category": "日常推理"
  },
  {
    "id": "ARCHIVE-003",
    "code": "ARCHIVE-003",
    "title": "會說話的無人島瓶中信",
    "difficulty": "挑戰・壓軸大案",
    "stars": 3,
    "themeIcon": "🍾",
    "curiosityTag": "藏頭密碼・潮汐圖表",
    "readTime": "約 7 分鐘",
    "teaser": "青嶼外海飄來一只蜂蠟封口的玻璃瓶，裡面藏著一首怪怪的六行短詩。它真的只是普通童詩，還是一封指向某座海蝕洞的座標信？",
    "stages": [
      {
        "id": "doc-3-1",
        "tabLabel": "檔案一｜漂流怪詩",
        "docType": "玻璃瓶內羊皮紙",
        "docDate": "2026-11-18 拾獲於漁港",
        "author": "未知寄件人",
        "taskType": "acrostic",
        "taskTitle": "這首詩好像藏了暗號！試著把「每一行的第一個字」依序點出來，解開隱藏的秘密！",
        "hint": "提示：只看最左邊直著排成一列的「每行第 1 個字」喔！",
        "diagram": "",
        "requiredClues": [
          "c3-acrostic"
        ],
        "poemLines": [
          "南風輕吹過古老的海岸，",
          "側身躲進會唱歌的石牆，",
          "礁影在月光下拉得好長好長，",
          "洞口藏著一隻褪色的黃鴨，",
          "退去藍色的海浪才能通行，",
          "潮水落到最低點時快來找我！"
        ],
        "acrosticClue": {
          "id": "c3-acrostic",
          "label": "藏頭密碼：南側礁洞退潮",
          "summary": "詩句首字直讀為「南・側・礁・洞・退・潮」，同時提到「褪色的黃鴨」記號！"
        },
        "paragraphs": [
          "今天早上巡港人員在岸邊撿到一只用蜂蠟牢牢封住的玻璃瓶，倒出來一張邊緣捲曲、散發著淡淡鹽味的小紙條。正面沒有寫地址，只有短短六行詩：",
          "如果橫著讀，像是在描寫美麗的海邊風景；但如果直著讀「暗號」呢？點開下面的每一行試試看！"
        ],
        "acrosticSuccessMsg": "✨ 藏頭暗號解開了！「南・側・礁・洞・退・潮」——原來寫瓶中信的人早把地點藏進詩裡了！"
      },
      {
        "id": "doc-3-2",
        "tabLabel": "檔案二｜潮汐曲線",
        "docType": "海巡署無線電通聯",
        "docDate": "2026-11-18 07:30",
        "author": "澎湖海巡值班站",
        "taskType": "highlight",
        "taskTitle": "仔細看潮汐曲線圖與無線電記錄，點出說明「洞口要什麼條件才安全」的那一句。",
        "hint": "提示：找找看有寫到「白天」、「退潮」和「公尺」數字的那句話！",
        "diagram": "\n<div class=\"artifact-wrap\">\n  <svg viewBox=\"0 0 640 270\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"澎湖外海今日潮汐曲線圖\" style=\"width:100%;height:auto;display:block;border-radius:10px;background:#fcf7ea;border:1.5px solid #c9b896;\">\n    <rect x=\"0\" y=\"0\" width=\"640\" height=\"42\" fill=\"#e1ecee\"/>\n    <text x=\"22\" y=\"27\" font-family=\"Noto Sans TC, sans-serif\" font-size=\"14.5\" font-weight=\"700\" fill=\"#1e3c4c\">海巡署・澎湖外海今日潮汐觀測曲線（單位：公尺）</text>\n\n    <!-- 座標系: X 60..600 (00:00..24:00 -> 22.5px/hr), Y 62 (3.0m) .. 224 (0.0m) -> 54px/m -->\n    <!-- 安全步行乾潮陰影 (<= 1.2m -> y >= 159.2) -->\n    <rect x=\"60\" y=\"159\" width=\"540\" height=\"65\" fill=\"#d9ecdf\" opacity=\"0.55\"/>\n    <text x=\"592\" y=\"216\" text-anchor=\"end\" font-family=\"Noto Sans TC, sans-serif\" font-size=\"11\" font-weight=\"700\" fill=\"#2e5c42\">安全區域：低於 1.2m</text>\n\n    <!-- 格線 -->\n    <g stroke=\"#d4c7ae\" stroke-width=\"1\" stroke-dasharray=\"3,4\">\n      <line x1=\"60\" y1=\"62\" x2=\"600\" y2=\"62\"/>\n      <line x1=\"60\" y1=\"116\" x2=\"600\" y2=\"116\"/>\n      <line x1=\"60\" y1=\"170\" x2=\"600\" y2=\"170\"/>\n      <line x1=\"60\" y1=\"224\" x2=\"600\" y2=\"224\"/>\n    </g>\n\n    <!-- 洞口淹沒警戒線 1.2m (y = 224 - 1.2*54 = 159.2) -->\n    <line x1=\"60\" y1=\"159\" x2=\"600\" y2=\"159\" stroke=\"#9e2a2b\" stroke-width=\"2\" stroke-dasharray=\"7,4\"/>\n    <text x=\"66\" y=\"153\" font-family=\"Noto Sans TC, sans-serif\" font-size=\"11\" font-weight=\"700\" fill=\"#9e2a2b\">⚠ 海蝕洞淹沒線（1.2m 以上無法進入）</text>\n\n    <!-- Y軸刻度 -->\n    <g font-family=\"JetBrains Mono, monospace\" font-size=\"11\" fill=\"#4a3d31\" text-anchor=\"end\">\n      <text x=\"52\" y=\"66\">3.0</text>\n      <text x=\"52\" y=\"120\">2.0</text>\n      <text x=\"52\" y=\"174\">1.0</text>\n      <text x=\"52\" y=\"228\">0.0</text>\n    </g>\n\n    <!-- 白天背景微微標示 (06:00=195 .. 18:00=465) -->\n    <rect x=\"195\" y=\"48\" width=\"270\" height=\"14\" fill=\"#f7e3a5\" rx=\"3\"/>\n    <text x=\"330\" y=\"59\" text-anchor=\"middle\" font-family=\"Noto Sans TC, sans-serif\" font-size=\"10\" font-weight=\"700\" fill=\"#825f12\">☀ 白天日照時段（06:00 – 18:00）</text>\n\n    <!-- 潮汐曲線: 00:00(1.5m)->04:00(2.6m)->10:00(0.45m)->11:00(0.4m)->12:00(0.6m)->16:30(2.7m)->22:30(0.8m)->24:00(1.2m) -->\n    <path d=\"M 60,143 C 95,112 120,84 150,84 C 195,84 245,199 285,199 C 308,202 320,202 330,192 C 365,154 398,78 431,78 C 470,78 525,180 566,180 C 580,180 590,169 600,159\"\n          fill=\"none\" stroke=\"#1e5b78\" stroke-width=\"3.5\" stroke-linecap=\"round\"/>\n\n    <!-- 關鍵資料點 -->\n    <circle cx=\"150\" cy=\"84\" r=\"5\" fill=\"#9e2a2b\"/>\n    <text x=\"150\" y=\"75\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"10.5\" font-weight=\"700\" fill=\"#9e2a2b\">04:00 (2.6m)</text>\n\n    <circle cx=\"308\" cy=\"202\" r=\"6.5\" fill=\"#2e7048\"/>\n    <text x=\"308\" y=\"185\" text-anchor=\"middle\" font-family=\"Noto Sans TC, sans-serif\" font-size=\"11\" font-weight=\"700\" fill=\"#2e5c42\">白天最低潮 0.4m</text>\n\n    <circle cx=\"431\" cy=\"78\" r=\"5\" fill=\"#9e2a2b\"/>\n    <text x=\"431\" y=\"70\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"10.5\" font-weight=\"700\" fill=\"#9e2a2b\">16:30 (2.7m)</text>\n\n    <circle cx=\"566\" cy=\"180\" r=\"5\" fill=\"#4a5a6a\"/>\n    <text x=\"556\" y=\"170\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"10\" fill=\"#4a5a6a\">22:30 (0.8m)</text>\n\n    <!-- X軸時間標籤 -->\n    <g font-family=\"JetBrains Mono, monospace\" font-size=\"11\" fill=\"#4a3d31\" text-anchor=\"middle\">\n      <text x=\"60\" y=\"246\">00:00</text>\n      <text x=\"150\" y=\"246\">04:00</text>\n      <text x=\"240\" y=\"246\">08:00</text>\n      <text x=\"308\" y=\"246\" font-weight=\"700\" fill=\"#2e5c42\">10–12</text>\n      <text x=\"420\" y=\"246\">16:00</text>\n      <text x=\"510\" y=\"246\">20:00</text>\n      <text x=\"600\" y=\"246\">24:00</text>\n    </g>\n  </svg>\n</div>\n",
        "requiredClues": [
          "c3-tide-rule"
        ],
        "paragraphs": [
          "收到玻璃瓶通報，已比對今日潮汐資料。青嶼南岸的礁洞地勢較低，[[c3-decoy-boat|大型巡邏艇無法靠岸，必須改派橡皮艇並等隊員涉水步行過去]]。",
          "請特別注意地形安全限制：[[c3-tide-rule|一定要選在白天退潮、水位低於 1.2 公尺的最低潮時段進入，晚上視線太暗絕對禁止冒險]]。請對照圖表選出正確的出發時間！"
        ],
        "clues": {
          "c3-tide-rule": {
            "label": "白天退潮低於 1.2m",
            "summary": "必須在白天（06–18時）且水位低於 1.2m 時進入；對照曲線為 10:00–12:00 乾潮！",
            "feedback": "太準了！記得同時檢查兩個條件：「白天」而且「低於 1.2 公尺」！曲線上的 22:30 雖然也低，但是晚上不能進去喔。"
          },
          "c3-decoy-boat": {
            "label": "改派橡皮艇",
            "summary": "大船無法靠岸需改派橡皮艇。",
            "isDecoy": true,
            "decoyMsg": "這是派船方式，還沒提到「海蝕洞水位多低、什麼時候進去才安全」喔。再找找有數字 1.2 公尺的那句！"
          }
        }
      },
      {
        "id": "doc-3-3",
        "tabLabel": "檔案三｜漁民回憶與地圖",
        "docType": "手繪海蝕洞簡圖",
        "docDate": "2026-11-18 08:15",
        "author": "老漁民 陳阿伯",
        "taskType": "highlight",
        "taskTitle": "青嶼周邊好幾個岩縫很相似。點出能確認「我們找對了那座洞口」的特別記號！",
        "hint": "提示：找找看跟第一頁詩裡「第四行」呼應的小東西！",
        "diagram": "\n<div class=\"artifact-wrap\">\n  <svg viewBox=\"0 0 640 280\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"無人島海域與海蝕洞簡圖\" style=\"width:100%;height:auto;display:block;border-radius:10px;background:#dceaf0;border:1.5px solid #a9bcc4;\">\n    <!-- 海浪紋理 -->\n    <path d=\"M 20,40 q 12,-7 24,0 t 24,0 M 510,55 q 12,-7 24,0 t 24,0 M 40,220 q 12,-7 24,0 t 24,0 M 520,235 q 12,-7 24,0 t 24,0\" fill=\"none\" stroke=\"#99b8c7\" stroke-width=\"2\" stroke-linecap=\"round\"/>\n\n    <!-- 小島輪廓 -->\n    <path d=\"M 230,90 C 260,55 370,50 415,92 C 455,130 460,175 412,212 C 365,245 255,235 218,192 C 185,155 200,120 230,90 Z\"\n          fill=\"#e9dcc1\" stroke=\"#b39b74\" stroke-width=\"2.5\"/>\n    <!-- 島內草坡 -->\n    <path d=\"M 262,112 C 292,86 355,88 382,118 C 402,140 398,166 368,184 C 330,204 275,196 254,166 C 238,144 245,126 262,112 Z\"\n          fill=\"#bcc89d\" opacity=\"0.72\"/>\n    <text x=\"320\" y=\"152\" text-anchor=\"middle\" font-family=\"Noto Serif TC, serif\" font-size=\"17\" font-weight=\"700\" fill=\"#4f4837\">青嶼無人島</text>\n\n    <!-- 四方地標 -->\n    <!-- 北：玄武岩燈塔 -->\n    <circle cx=\"320\" cy=\"54\" r=\"9\" fill=\"#9e2a2b\"/>\n    <rect x=\"315\" y=\"34\" width=\"10\" height=\"14\" fill=\"#fffaf0\" stroke=\"#9e2a2b\" stroke-width=\"1.5\"/>\n    <text x=\"320\" y=\"25\" text-anchor=\"middle\" font-family=\"Noto Sans TC, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#2c241d\">北側玄武岩燈塔</text>\n\n    <!-- 東：珊瑚白沙灣 -->\n    <circle cx=\"448\" cy=\"145\" r=\"8\" fill=\"#d9a03d\"/>\n    <text x=\"466\" y=\"149\" font-family=\"Noto Sans TC, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#2c241d\">東側珊瑚白沙灣</text>\n\n    <!-- 南：礁石洞（海蝕洞） -->\n    <path d=\"M 304,225 A 16,14 0 0,1 336,225 Z\" fill=\"#3a332e\"/>\n    <text x=\"320\" y=\"254\" text-anchor=\"middle\" font-family=\"Noto Sans TC, sans-serif\" font-size=\"12.5\" font-weight=\"700\" fill=\"#274463\">南側礁石洞（退潮可入）</text>\n    <!-- 黃鴨提示符號 -->\n    <circle cx=\"350\" cy=\"222\" r=\"5\" fill=\"#f0c430\" stroke=\"#8a6c11\" stroke-width=\"1\"/>\n\n    <!-- 西：沉船淺礁 -->\n    <polygon points=\"192,140 206,154 184,154\" fill=\"#6b5c4d\"/>\n    <text x=\"174\" y=\"152\" text-anchor=\"end\" font-family=\"Noto Sans TC, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#2c241d\">西側沉船淺礁</text>\n\n    <!-- 羅盤 -->\n    <g transform=\"translate(565, 92)\">\n      <circle cx=\"0\" cy=\"0\" r=\"28\" fill=\"#fffaf0\" stroke=\"#8a7a68\" stroke-width=\"1.5\"/>\n      <polygon points=\"0,-22 5,-3 -5,-3\" fill=\"#9e2a2b\"/>\n      <polygon points=\"0,22 5,3 -5,3\" fill=\"#6b5c4d\"/>\n      <text x=\"0\" y=\"-32\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"11\" font-weight=\"700\" fill=\"#9e2a2b\">N 北</text>\n      <text x=\"0\" y=\"42\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"10.5\" fill=\"#4a3d31\">S 南</text>\n      <text x=\"35\" y=\"4\" font-family=\"JetBrains Mono, monospace\" font-size=\"10.5\" fill=\"#4a3d31\">E</text>\n      <text x=\"-43\" y=\"4\" font-family=\"JetBrains Mono, monospace\" font-size=\"10.5\" fill=\"#4a3d31\">W</text>\n    </g>\n  </svg>\n</div>\n",
        "requiredClues": [
          "c3-duck-mark"
        ],
        "paragraphs": [
          "青嶼那一帶的海風大，我年輕時遇上驟雨，也曾經划著小船躲進南邊礁洞裡過。",
          "[[c3-decoy-basalt|北邊玄武岩燈塔底下全是陡峭崖壁，浪大的時候根本靠不過去]]。",
          "南側其實有三個黑漆漆的洞口，如果你們要去找，記得對準詩裡寫的記號——[[c3-duck-mark|聽說前幾年島上的小學老師跟學生，曾在其中一個洞口綁過一隻褪色的黃色塑膠鴨]]，那就是唯一藏有故事的地方啦！"
        ],
        "clues": {
          "c3-duck-mark": {
            "label": "記號：褪色黃色塑膠鴨",
            "summary": "南側三個相似洞口中，綁有「褪色黃色塑膠鴨」的那一座才是目標！",
            "feedback": "首尾呼應太精彩了！第一頁的詩句和陳阿伯的話完全接上了！"
          },
          "c3-decoy-basalt": {
            "label": "北邊燈塔峭壁",
            "summary": "北側玄武岩燈塔無法靠岸。",
            "isDecoy": true,
            "decoyMsg": "這是幫我們排除北側的資訊喔！請點出能確認「正確洞口記號」的那一句。"
          }
        }
      },
      {
        "id": "doc-3-4",
        "tabLabel": "檔案四｜救援派遣台",
        "docType": "海巡任務確認單",
        "docDate": "準備出發！",
        "author": "紙隙檔案室・指揮桌",
        "taskType": "dispatch",
        "taskTitle": "最後總考驗！根據夾板上的三份證據，蓋下正確的「地點、時段、確認記號」印章，發出派遣令！",
        "hint": "提示：回頭檢查「藏頭詩六個字」、「潮汐圖上白天的最低點」與「漁民阿伯說的黃色記號」。",
        "diagram": "",
        "requiredClues": [],
        "paragraphs": [
          "所有檔案已經在夾板上拼成一張完整的藏寶圖。請慎重選出三個欄位，別讓隊員跑錯島角或撞上漲潮的大浪！"
        ],
        "dispatchFields": [
          {
            "key": "location",
            "label": "① 目標地點",
            "options": [
              "北側玄武岩燈塔",
              "東側珊瑚白沙灣",
              "南側礁石洞",
              "西側沉船淺礁"
            ],
            "answer": "南側礁石洞",
            "wrongMsg": "地點不對喔！回頭拼一下藏頭詩的前四個字：「南・側・礁・洞」！"
          },
          {
            "key": "window",
            "label": "② 安全出發時段",
            "options": [
              "04:00 滿潮 (2.6m)",
              "10:00–12:00 白天乾潮 (0.4m)",
              "16:30 滿潮 (2.7m)",
              "22:30 夜間次乾潮 (0.8m)"
            ],
            "answer": "10:00–12:00 白天乾潮 (0.4m)",
            "wrongMsg": "時段有點危險喔！再看一眼潮汐曲線圖：一定要選「白天」且水位「低於 1.2m」的時候！"
          },
          {
            "key": "signal",
            "label": "③ 洞口確認記號",
            "options": [
              "紅色救生圈",
              "白色貝殼風鈴",
              "褪色黃色塑膠鴨",
              "藍色漁網浮球"
            ],
            "answer": "褪色黃色塑膠鴨",
            "wrongMsg": "確認記號記錯囉！翻看第一頁的第四行詩句和陳阿伯的提醒。"
          }
        ],
        "submitLabel": "🚤 發出海上救援派遣令",
        "doneLabel": "✓ 救援座標已發出",
        "successMsg": "🎯 座標、潮汐時段與確認記號全部正確！海巡橡皮艇於上午 10:30 準時抵達南側礁洞！"
      }
    ],
    "epilogue": {
      "title": "海蝕洞裡的十五年時空膠囊！",
      "body": "上午 10:30，海浪退到腳踝以下，露出一條布滿海菜的濕亮石路。我們循著洞口那隻被海風吹得褪色的小黃鴨走進微涼的礁洞——幸好，這不是什麼可怕的遇難求救！\n\n在乾燥的岩壁凹處，靜靜躺著一只纏滿防水膠帶的鐵餅乾盒，上面寫著一行閃亮的粉筆字：「給十幾年後的偵探：我是當年青嶼國小的四年級學生小帆！我們跟老師在退潮時藏了這個時空膠囊，把藏頭詩丟進大海。如果你讀懂詩裡的秘密、又算準了潮汐來到這裡，恭喜你打開我們留給未來的大海故事！」\n\n盒子裡裝著泛黃卻完好的護貝海玻璃明信片、澎湖候鳥水彩畫，還有一支沒用完的原子筆，邀你在最後一頁寫下今天的故事。",
      "discussionPrompts": [
        "如果讓你也藏一個「紙隙時空膠囊」，你想在裡面放哪三樣能代表今天的東西？",
        "試試看！能不能用你自己的名字，或者「我想吃冰淇淋」這幾個字，寫一首短短的藏頭詩？"
      ],
      "scienceNoteTitle": "真實知識小彩蛋：為什麼海浪每天會「兩漲兩退」？",
      "scienceNote": "月球（還有遠方的太陽）的引力會像看不見的大磁鐵一樣輕輕拉扯地球上的海水，加上地球本身每天自轉一圈，所以大部分靠海的地方一天通常會經歷兩次「滿潮」和兩次「乾潮」喔！出門到潮間帶或海蝕洞探險前，一定要先查當地潮汐表，才不會被回漲的海水困住！",
      "keywords": "潮汐成因 · 月球引力 · 藏頭詩"
    },
    "category": "科普觀察"
  },
  {
    "id": "ARCHIVE-004",
    "code": "ARCHIVE-004",
    "category": "台灣歷史",
    "title": "紅磚城牆裡的秘密信",
    "difficulty": "入門・親子首選",
    "stars": 1,
    "themeIcon": "🧱",
    "curiosityTag": "台灣歷史・三合土解密",
    "readTime": "約 5 分鐘",
    "teaser": "台南安平古堡的老紅磚牆扛過三百多年颱風卻紋風不動！修繕時發現一張號稱 1635 年的古帳單，裡面竟然藏著一個穿越時空的破綻……",
    "stages": [
      {
        "id": "doc-4-1",
        "tabLabel": "檔案一｜老工匠手記",
        "docType": "修繕抄本殘頁",
        "docDate": "17 世紀・熱蘭遮城",
        "author": "台南老磚匠",
        "taskType": "highlight",
        "taskTitle": "讀讀古早工匠手記，點出說明「當時用什麼天然材料當牆磚黏著劑」的那一句！",
        "hint": "提示：找找看手記裡提到「蚵殼灰」、「糯米」和「糖水」的那一句喔！",
        "diagram": "",
        "requiredClues": [
          "c4-mortar"
        ],
        "paragraphs": [
          "海邊風雨又鹹又大，光靠黃泥疊紅磚，不到兩年就會被海風吹垮。",
          "[[c4-decoy-ship|這批厚實的紅磚是從遠方坐帆船壓船艙運來的，搬上岸時大家都汗流浹背]]。",
          "幸好老師傅教了我們最堅固的「三合土」秘方：[[c4-mortar|把燒成粉的蚵殼灰、濃稠的糯米汁和黑糖水攪拌均勻，夾進紅磚縫裡乾透後比石頭還要硬]]！"
        ],
        "clues": {
          "c4-mortar": {
            "label": "三合土：蚵殼灰＋糯米＋糖水",
            "summary": "三百多年前築城是用蚵殼灰、糯米汁與糖水調和黏合紅磚。",
            "feedback": "太厲害了！原來三百多年前就能靠廚房與海邊常見的食材，做出超級堅固的天然黏著劑！"
          },
          "c4-decoy-ship": {
            "label": "紅磚坐帆船壓艙運來",
            "summary": "紅磚是搭帆船當壓艙石運抵安平。",
            "isDecoy": true,
            "decoyMsg": "這是紅磚怎麼運來的有趣歷史喔，但還不是「黏住磚頭的天然材料」！再往下讀一句看看。"
          }
        }
      },
      {
        "id": "doc-4-2",
        "tabLabel": "檔案二｜實驗室檢驗",
        "docType": "文資顯微化驗報告",
        "docDate": "2026-08-20",
        "author": "文化資產保存中心",
        "taskType": "highlight",
        "taskTitle": "對照檢驗圖，找出 2 個科學證據：① 樣本裡真的驗出什麼 ② 確定完全沒有什麼現代材料。",
        "hint": "提示：一個在講「蚵殼碳酸鈣與糯米澱粉」，另一個在講「完全沒驗出 1824 年才發明的東西」喔！",
        "diagram": "\n<div class=\"artifact-wrap\">\n  <svg viewBox=\"0 0 640 240\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"安平古堡老紅磚牆三合土成分檢驗圖\" style=\"width:100%;height:auto;display:block;border-radius:10px;background:#fcf7ea;border:1.5px solid #c9b896;\">\n    <rect x=\"0\" y=\"0\" width=\"640\" height=\"42\" fill=\"#efe4cc\"/>\n    <text x=\"22\" y=\"27\" font-family=\"Noto Sans TC, sans-serif\" font-size=\"14.5\" font-weight=\"700\" fill=\"#2c241d\">文資實驗室・安平古堡老牆灰縫顯微檢驗報告</text>\n\n    <!-- 左側紅磚牆剖面 -->\n    <g transform=\"translate(26, 62)\">\n      <rect x=\"0\" y=\"0\" width=\"230\" height=\"148\" rx=\"8\" fill=\"#f3ead5\" stroke=\"#c7b084\" stroke-width=\"1.5\"/>\n      <!-- 紅磚排列與白色三合土灰縫 -->\n      <rect x=\"14\" y=\"14\" width=\"94\" height=\"32\" rx=\"3\" fill=\"#b44c3a\"/>\n      <rect x=\"118\" y=\"14\" width=\"98\" height=\"32\" rx=\"3\" fill=\"#a84332\"/>\n      <rect x=\"14\" y=\"56\" width=\"54\" height=\"32\" rx=\"3\" fill=\"#a84332\"/>\n      <rect x=\"78\" y=\"56\" width=\"94\" height=\"32\" rx=\"3\" fill=\"#bc5340\"/>\n      <rect x=\"182\" y=\"56\" width=\"34\" height=\"32\" rx=\"3\" fill=\"#a84332\"/>\n      <rect x=\"14\" y=\"98\" width=\"102\" height=\"32\" rx=\"3\" fill=\"#bc5340\"/>\n      <rect x=\"126\" y=\"98\" width=\"90\" height=\"32\" rx=\"3\" fill=\"#b44c3a\"/>\n      <!-- 放大鏡圈選灰縫 -->\n      <circle cx=\"114\" cy=\"51\" r=\"20\" fill=\"rgba(255,250,235,0.45)\" stroke=\"#274463\" stroke-width=\"3\"/>\n      <line x1=\"129\" y1=\"66\" x2=\"146\" y2=\"83\" stroke=\"#274463\" stroke-width=\"4\" stroke-linecap=\"round\"/>\n      <text x=\"115\" y=\"144\" text-anchor=\"middle\" font-family=\"Noto Sans TC, sans-serif\" font-size=\"11\" font-weight=\"700\" fill=\"#5f5041\">300 年老紅磚與乳白色灰縫</text>\n    </g>\n\n    <!-- 右側成分化驗條 -->\n    <g transform=\"translate(278, 62)\">\n      <rect x=\"0\" y=\"0\" width=\"336\" height=\"148\" rx=\"8\" fill=\"#fffdf7\" stroke=\"#c9b896\" stroke-width=\"1.5\"/>\n      <text x=\"16\" y=\"26\" font-family=\"Noto Sans TC, sans-serif\" font-size=\"13\" font-weight=\"700\" fill=\"#274463\">🔬 灰縫樣本 #1634 成分檢測結果</text>\n\n      <text x=\"16\" y=\"54\" font-family=\"Noto Sans TC, sans-serif\" font-size=\"12\" fill=\"#2c241d\">🐚 蚵殼灰（碳酸鈣）</text>\n      <rect x=\"155\" y=\"42\" width=\"142\" height=\"14\" rx=\"7\" fill=\"#3f6a52\"/>\n      <text x=\"304\" y=\"53\" font-family=\"JetBrains Mono, monospace\" font-size=\"11\" font-weight=\"700\" fill=\"#3f6a52\">檢出</text>\n\n      <text x=\"16\" y=\"84\" font-family=\"Noto Sans TC, sans-serif\" font-size=\"12\" fill=\"#2c241d\">🍚 糯米支鏈澱粉＆糖</text>\n      <rect x=\"155\" y=\"72\" width=\"118\" height=\"14\" rx=\"7\" fill=\"#a67c37\"/>\n      <text x=\"280\" y=\"83\" font-family=\"JetBrains Mono, monospace\" font-size=\"11\" font-weight=\"700\" fill=\"#a67c37\">檢出</text>\n\n      <text x=\"16\" y=\"114\" font-family=\"Noto Sans TC, sans-serif\" font-size=\"12\" fill=\"#2c241d\">🪨 現代波特蘭水泥</text>\n      <rect x=\"155\" y=\"102\" width=\"142\" height=\"14\" rx=\"7\" fill=\"#f3e2e0\" stroke=\"#9e2a2b\" stroke-dasharray=\"3,2\"/>\n      <text x=\"226\" y=\"113\" text-anchor=\"middle\" font-family=\"Noto Sans TC, sans-serif\" font-size=\"10.5\" font-weight=\"700\" fill=\"#9e2a2b\">0%（未檢出！）</text>\n\n      <text x=\"16\" y=\"137\" font-family=\"Noto Sans TC, sans-serif\" font-size=\"10.5\" fill=\"#6b5c4d\">註：波特蘭水泥直到 1824 年才在英國取得專利</text>\n    </g>\n  </svg>\n</div>\n",
        "requiredClues": [
          "c4-starch",
          "c4-no-cement"
        ],
        "paragraphs": [
          "我們取下安平古堡殘蹟外牆的一小粒乳白灰縫進行化驗，[[c4-starch|結果確實測出大量蚵殼碳酸鈣與糯米支鏈澱粉，證明工匠手記記載屬實]]。",
          "更重要的是時間鑑定結果：[[c4-no-cement|整片十七世紀原牆裡「完全沒有現代波特蘭水泥」，因為波特蘭水泥直到 1824 年才在英國被發明出來]]。",
          "[[c4-decoy-banyan|牆邊盤根錯節的老榕樹氣根雖然緊抓著紅磚，但我們已請樹醫妥善保護]]。"
        ],
        "clues": {
          "c4-starch": {
            "label": "驗出蚵殼鈣與糯米澱粉",
            "summary": "化驗確認老牆灰縫含碳酸鈣與支鏈澱粉，印證三合土配方。",
            "feedback": "科學驗證成功！老工匠真的沒有吹牛！"
          },
          "c4-no-cement": {
            "label": "1824 年前沒有現代水泥",
            "summary": "原牆完全沒有波特蘭水泥（1824 年才發明）。",
            "feedback": "記住「1824 年才發明現代水泥」這張關鍵時間卡，等一下馬上抓出假古董！"
          },
          "c4-decoy-banyan": {
            "label": "牆邊老榕樹氣根",
            "summary": "老榕樹氣根抓著紅磚牆。",
            "isDecoy": true,
            "decoyMsg": "老榕樹是安平古蹟的著名風景，但不是灰縫的化學化驗結果喔！看看上面兩段。"
          }
        }
      },
      {
        "id": "doc-4-3",
        "tabLabel": "檔案三｜可疑古帳單",
        "docType": "泛黃修繕請款單",
        "docDate": "落款：西元 1635 年",
        "author": "署名模糊",
        "taskType": "contradiction",
        "taskTitle": "第一步：點出這張 1635 年帳單裡「不可能出現在當時」的破綻！第二步：選出拆穿它的證據卡。",
        "hint": "提示：1635 年比 1824 年早了快兩百年喔，帳單裡出現了哪種現代建材？",
        "diagram": "",
        "requiredClues": [
          "c4-fake-bill"
        ],
        "contradictTarget": "c4-fake-bill",
        "contradictProofId": "c4-no-cement",
        "contradictPrompt": "抓到穿越時空的破綻了！請選出直接拆穿這張 1635 年帳單的證據卡：",
        "contradictOptions": [
          "c4-no-cement",
          "c4-mortar",
          "c4-starch"
        ],
        "contradictSuccessMsg": "🎯 完美抓包！波特蘭水泥 1824 年才發明，1635 年的帳單不可能買到三十包水泥！這張紙絕對是後人惡作劇或活動道具！",
        "contradictWrongMsg": "這張線索還沒辦法直接證明「1635 年買不到水泥」喔！再挑一張寫著年份的檢驗證據。",
        "paragraphs": [
          "西元 1635 年秋，熱蘭遮城南牆修補採購清單如下：",
          "[[c4-decoy-bamboo|向安平漁村採買竹梯六座、麻繩二十捆，並請木匠修補了瞭望台階梯]]。",
          "[[c4-fake-bill|另向洋行購入現代波特蘭水泥三十包與鋼筋十捆，用來補強紅磚牆角]]。共計銀兩若干，特此請款。"
        ],
        "clues": {
          "c4-fake-bill": {
            "label": "1635 年竟寫買「現代水泥」",
            "summary": "落款 1635 年的帳單竟記載購買現代波特蘭水泥與鋼筋。",
            "feedback": "抓到了！1635 年怎麼會有現代水泥和鋼筋？快選出證據卡戳破它！"
          },
          "c4-decoy-bamboo": {
            "label": "採買竹梯與麻繩",
            "summary": "向漁村買竹梯與麻繩修階梯。",
            "isDecoy": true,
            "decoyMsg": "竹梯跟麻繩在古代早就有了，沒有穿越時空喔！往下看下一句買了什麼怪東西。"
          }
        }
      },
      {
        "id": "doc-4-4",
        "tabLabel": "檔案四｜最終推理",
        "docType": "帳單背面鉛筆小字",
        "docDate": "真相大白",
        "author": "博物館教育組",
        "taskType": "deduce",
        "taskTitle": "最後一題！把帳單翻過來，背面寫著「安平小小歷史偵探營 測試道具 #3」。想想看：三百多年前在台南安平築城，為什麼大家特別喜歡用「蚵殼灰」？",
        "hint": "提示：想想安平靠在哪裡？當地居民吃完哪種海鮮會留下超多外殼？",
        "diagram": "",
        "requiredClues": [],
        "paragraphs": [
          "幸好只是博物館志工不小心掉在牆邊的「歷史偵探營道具」，真正三百多年前的紅磚老牆完好無缺！",
          "不過這件事反而讓我們發現一個超酷的台灣歷史智慧——為什麼當年在台南安平蓋城堡，古人要特地把「蚵殼」燒成灰來築牆呢？"
        ],
        "deduceQuestion": "最符合台南安平地理與歷史的推論是哪一個？",
        "deduceOptions": [
          {
            "label": "A. 因為台南安平靠海盛產牡蠣（蚵仔），就地取材燒蚵殼做成石灰最方便又環保",
            "correct": true,
            "explain": "完全正解！安平沿海遍布蚵棚與牡蠣殼，古人就地取材把蚵殼燒成「蚵殼灰」，再拌入糯米汁與糖水做成超級堅固的三合土！"
          },
          {
            "label": "B. 因為蚵殼在晚上會自己發螢光，可以幫守城士兵當路燈",
            "correct": false,
            "explain": "哈哈，蚵殼可不會自己發光喔！想想台南沿海最多的是什麼海產！"
          },
          {
            "label": "C. 因為古代台灣沒有石頭，也沒有紅磚，整座城堡全部都是用蚵殼堆起來的",
            "correct": false,
            "explain": "不對喔，前面檔案有提到紅磚是搭船壓艙運來的，蚵殼灰是用來當作磚縫間的黏著劑！"
          }
        ]
      }
    ],
    "epilogue": {
      "title": "蚵殼與糯米寫下的三百年建築傳奇！",
      "body": "把這張「1635 年買現代水泥」的假帳單交回服務台後，館員哈哈大笑直誇我們眼力超好！原來那是去年親子歷史偵探營遺落的道具卡，故意放進穿越時空的建材考驗大家有沒有認真看年份。\n\n而真正支撐台南安平古堡（舊稱熱蘭遮城）走過三百多年風雨與地震的功臣，正是台灣先民就地取材的智慧——「三合土」。把安平海邊隨手可得的牡蠣殼燒成蚵殼灰，拌入黑糖水與煮稠的糯米漿，竟成了連現代科學家都讚嘆的超級古老黏著劑！",
      "discussionPrompts": [
        "除了台南安平古堡，你在台灣還看過哪些用「紅磚」或「古老石頭」蓋成的老建築？",
        "如果你是三百年前的小工匠，身邊沒有便利商店也沒有現代水泥，你還會想用大自然裡的什麼東西來蓋房子？"
      ],
      "scienceNoteTitle": "真實歷史與化學彩蛋：糯米三合土為什麼這麼硬？",
      "scienceNote": "現代材料科學家研究發現，糯米裡富含「支鏈澱粉」，當它和蚵殼灰裡的「碳酸鈣」混合後，澱粉會像微小的控制師一樣，讓碳酸鈣結晶變得非常細密均勻，大幅減少裂縫、不怕海風鹽分侵蝕，這就是為什麼古老的糯米灰漿甚至比部分早期水泥還耐震！",
      "keywords": "安平古堡 · 熱蘭遮城 · 三合土 · 蚵殼灰"
    }
  },
  {
    "id": "ARCHIVE-005",
    "code": "ARCHIVE-005",
    "category": "台灣歷史",
    "title": "大稻埕茶箱的暗號",
    "difficulty": "進階・動腦推薦",
    "stars": 2,
    "themeIcon": "🍵",
    "curiosityTag": "台灣歷史・藏頭茶歌",
    "readTime": "約 6 分鐘",
    "teaser": "1880 年代的台北大稻埕碼頭，一箱頂級台灣茶在裝船前被貼錯去向單！幸好老茶師在木箱蓋寫了一首六行茶歌，藏著出口路線的秘密……",
    "stages": [
      {
        "id": "doc-5-1",
        "tabLabel": "檔案一｜木箱茶歌",
        "docType": "毛筆茶箱暗號",
        "docDate": "1885 年春・大稻埕",
        "author": "老茶師 阿成伯",
        "taskType": "acrostic",
        "taskTitle": "這首六行採茶歌其實是出貨暗號！把「每一行的第一個字」依序點出來，解開這箱茶要去哪裡！",
        "hint": "提示：由上往下，把每一行「最左邊的第 1 個字」點亮拼在一起喔！",
        "diagram": "",
        "requiredClues": [
          "c5-acrostic"
        ],
        "poemLines": [
          "淡淡焙火香氣飄滿整條街，",
          "水波拍打河岸催促快啟程，",
          "裝滿春茶木箱印上金字號，",
          "船帆揚起順著河風向北行，",
          "送出島嶼最甜的蜜香滋味，",
          "美麗寶島名聲傳遍大洋岸！"
        ],
        "acrosticClue": {
          "id": "c5-acrostic",
          "label": "藏頭暗號：淡水裝船送美",
          "summary": "茶歌首字直讀為「淡・水・裝・船・送・美」——到淡水港裝船送往美國！"
        },
        "acrosticSuccessMsg": "✨ 茶歌暗號解開了！「淡・水・裝・船・送・美」——這箱茶要先運往淡水港，再搭大船送到美國！",
        "paragraphs": [
          "大稻埕碼頭天還沒亮就擠滿挑茶的苦力，可是剛烘焙好的這批頭等茶箱，外頭的出貨單竟然淋濕糊掉了。",
          "學徒阿明急得滿頭大汗，突然看到木箱內蓋上老茶師親筆寫著六行採茶歌——直著讀讀看，裡面藏了出貨指令！"
        ]
      },
      {
        "id": "doc-5-2",
        "tabLabel": "檔案二｜河道水深圖",
        "docType": "淡水河航運紀錄",
        "docDate": "1885 年・稅關通告",
        "author": "淡水港務書記",
        "taskType": "highlight",
        "taskTitle": "對照河道剖面圖，點出「為什麼不能讓遠洋大輪船直接開進大稻埕碼頭載茶」的關鍵句！",
        "hint": "提示：找找看提到「沙洲水淺」以及必須改用哪種船接駁的那句話！",
        "diagram": "\n<div class=\"artifact-wrap\">\n  <svg viewBox=\"0 0 640 230\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"1880年代大稻埕至淡水港河運水深剖面圖\" style=\"width:100%;height:auto;display:block;border-radius:10px;background:#fcf7ea;border:1.5px solid #c9b896;\">\n    <rect x=\"0\" y=\"0\" width=\"640\" height=\"40\" fill=\"#e1ecee\"/>\n    <text x=\"22\" y=\"26\" font-family=\"Noto Sans TC, sans-serif\" font-size=\"14\" font-weight=\"700\" fill=\"#1e3c4c\">1880 年代・大稻埕至淡水出海口航道水深剖面圖</text>\n\n    <!-- 水面線 -->\n    <rect x=\"20\" y=\"96\" width=\"600\" height=\"96\" fill=\"#cde4ed\"/>\n    <!-- 河床斜坡（左淺右深） -->\n    <path d=\"M 20,142 L 245,148 L 365,176 L 620,188 L 620,192 L 20,192 Z\" fill=\"#c7b084\"/>\n    <path d=\"M 20,142 L 245,148 L 365,176 L 620,188\" fill=\"none\" stroke=\"#8a714c\" stroke-width=\"2.5\"/>\n\n    <!-- 大稻埕碼頭（左側淺水區） -->\n    <rect x=\"24\" y=\"66\" width=\"110\" height=\"30\" rx=\"4\" fill=\"#9e2a2b\"/>\n    <text x=\"79\" y=\"85\" text-anchor=\"middle\" font-family=\"Noto Sans TC, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#fffaf0\">大稻埕茶行碼頭</text>\n\n    <!-- 平底小戎克船 -->\n    <g transform=\"translate(155, 72)\">\n      <path d=\"M 0,24 L 84,24 L 72,38 L 12,38 Z\" fill=\"#8b5a2b\"/>\n      <polygon points=\"40,2 68,20 40,20\" fill=\"#fffdf7\" stroke=\"#8b5a2b\" stroke-width=\"1.5\"/>\n      <text x=\"42\" y=\"54\" text-anchor=\"middle\" font-family=\"Noto Sans TC, sans-serif\" font-size=\"11\" font-weight=\"700\" fill=\"#274463\">平底小戎克船</text>\n      <text x=\"42\" y=\"68\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"10\" fill=\"#3f6a52\">吃水僅 1.2m ✓</text>\n    </g>\n\n    <!-- 順流箭頭 -->\n    <path d=\"M 262,112 L 348,112\" stroke=\"#1e5b78\" stroke-width=\"2.5\" stroke-dasharray=\"5,3\"/>\n    <polygon points=\"354,112 344,107 344,117\" fill=\"#1e5b78\"/>\n    <text x=\"306\" y=\"104\" text-anchor=\"middle\" font-family=\"Noto Sans TC, sans-serif\" font-size=\"10.5\" font-weight=\"700\" fill=\"#1e5b78\">順淡水河接駁</text>\n\n    <!-- 淡水深水港＆遠洋蒸汽輪船 -->\n    <g transform=\"translate(382, 54)\">\n      <path d=\"M 10,42 L 195,42 L 178,76 L 26,76 Z\" fill=\"#2c3e50\"/>\n      <rect x=\"52\" y=\"24\" width=\"90\" height=\"18\" fill=\"#fffaf0\" stroke=\"#2c3e50\" stroke-width=\"1.5\"/>\n      <rect x=\"78\" y=\"8\" width=\"16\" height=\"16\" fill=\"#9e2a2b\"/>\n      <rect x=\"104\" y=\"8\" width=\"16\" height=\"16\" fill=\"#9e2a2b\"/>\n      <text x=\"102\" y=\"64\" text-anchor=\"middle\" font-family=\"Noto Sans TC, sans-serif\" font-size=\"11.5\" font-weight=\"700\" fill=\"#fffaf0\">遠洋輪船（往紐約）</text>\n      <text x=\"102\" y=\"96\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"10.5\" font-weight=\"700\" fill=\"#9e2a2b\">吃水深 5.5m（限淡水港停靠）</text>\n    </g>\n\n    <text x=\"110\" y=\"214\" text-anchor=\"middle\" font-family=\"Noto Sans TC, sans-serif\" font-size=\"11.5\" font-weight=\"700\" fill=\"#6b5c4d\">上游沙洲淺水區（約 2m）</text>\n    <text x=\"485\" y=\"214\" text-anchor=\"middle\" font-family=\"Noto Sans TC, sans-serif\" font-size=\"11.5\" font-weight=\"700\" fill=\"#1e4964\">淡水出海口深水港（6m 以上）</text>\n  </svg>\n</div>\n",
        "requiredClues": [
          "c5-shallow-river"
        ],
        "paragraphs": [
          "本季外銷歐美的烏龍茶數量大增，各茶行務必留意淡水河道吃水限制。",
          "[[c5-shallow-river|大稻埕河段沙洲堆積、水深只有約兩公尺，遠洋大輪船無法開進來，所有茶箱都必須先由平底小戎克船順流運到淡水港再換裝大船]]。",
          "[[c5-decoy-street|大稻埕貴德街的洋行紅磚騎樓下，每天下午都能聽見撿茶女工邊工作邊聊天]]。"
        ],
        "clues": {
          "c5-shallow-river": {
            "label": "水淺須用平底小戎克船接駁",
            "summary": "大稻埕水淺，需先用平底小戎克船運到淡水港換乘遠洋大船。",
            "feedback": "讀懂河道水深圖了！大船進不了大稻埕，難怪要「小船接大船」！"
          },
          "c5-decoy-street": {
            "label": "貴德街撿茶女工",
            "summary": "貴德街騎樓下有許多撿茶女工。",
            "isDecoy": true,
            "decoyMsg": "這是大稻埕當年超有名的繁華風景，但還沒解釋「為什麼遠洋大船不能直接開來載茶」喔！"
          }
        }
      },
      {
        "id": "doc-5-3",
        "tabLabel": "檔案三｜茶葉檢驗單",
        "docType": "洋行品茶驗收單",
        "docDate": "1885-05-12",
        "author": "洋行買辦",
        "taskType": "highlight",
        "taskTitle": "碼頭上有好幾種茶箱，點出這批頂級外銷茶的「外箱專屬金字麥頭」與特殊香氣由來！",
        "hint": "提示：找找看寫著英文「Formosa Oolong」以及被哪種小小昆蟲咬過的那一句！",
        "diagram": "",
        "requiredClues": [
          "c5-formosa-oolong"
        ],
        "paragraphs": [
          "本次送往紐約拍賣的頭等茶，不是普通的粗茶，而是全場最珍貴的一箱。",
          "[[c5-decoy-tin|為了防止漫長海運受潮，每個木箱內層都細心焊上一層薄錫箔再封蓋]]。",
          "請務必核對貨櫃記號：[[c5-formosa-oolong|這批茶葉夏天曾被小綠葉蟬輕輕咬過、帶著天然蜂蜜果香，外箱刷有金色「Formosa Oolong」字樣]]，千萬別跟普通紅茶搞混！"
        ],
        "clues": {
          "c5-formosa-oolong": {
            "label": "麥頭：Formosa Oolong 蜜香茶",
            "summary": "經小綠葉蟬咬過帶天然蜜香，外箱印有金色 Formosa Oolong。",
            "feedback": "收進證據夾板！原來連小小昆蟲都在幫台灣茶加分呢！"
          },
          "c5-decoy-tin": {
            "label": "木箱內焊錫箔防潮",
            "summary": "茶箱內層封錫箔防海運受潮。",
            "isDecoy": true,
            "decoyMsg": "內層封錫箔是所有外銷茶箱都會做的防潮工法喔！再找找這箱茶專屬的英文金色記號。"
          }
        }
      },
      {
        "id": "doc-5-4",
        "tabLabel": "檔案四｜碼頭託運台",
        "docType": "大稻埕出口報關單",
        "docDate": "準備起航！",
        "author": "紙隙檔案室・碼頭貨棧",
        "taskType": "dispatch",
        "taskTitle": "幫學徒阿明補填出口託運單！核對夾板上的三個證據，別把這箱頂級台灣茶送上錯的船！",
        "hint": "提示：回頭對照「藏頭茶歌（淡水裝船送美）」、「河道水深圖」與「金色英文麥頭」。",
        "diagram": "",
        "requiredClues": [],
        "submitLabel": "⛵ 蓋章放行・裝船啟航",
        "doneLabel": "✓ 茶箱已安全送抵淡水港",
        "successMsg": "🎯 報關資訊全對！平底小戎克船順著淡水河輕快出發，順利把 Formosa Oolong 接駁上前往紐約的遠洋輪船！",
        "paragraphs": [
          "夕陽快落到觀音山後頭了，大船就等這最後一箱茶！快選出正確的三項託運資料："
        ],
        "dispatchFields": [
          {
            "key": "boat",
            "label": "① 大稻埕出發接駁船",
            "options": [
              "吃水 5.5m 遠洋蒸汽大船",
              "吃水 1.2m 平底小戎克船",
              "高山獨木舟"
            ],
            "answer": "吃水 1.2m 平底小戎克船",
            "wrongMsg": "大稻埕沙洲水深只有兩公尺喔！遠洋大船會擱淺，快看看河道剖面圖該用哪種船！"
          },
          {
            "key": "port",
            "label": "② 換裝遠洋大船的港口",
            "options": [
              "淡水港（送往美國）",
              "花蓮港（送往南極）",
              "日月潭碼頭"
            ],
            "answer": "淡水港（送往美國）",
            "wrongMsg": "港口不對喔！把第一頁藏頭茶歌的六個字再念一遍：「淡・水・裝・船・送・美」！"
          },
          {
            "key": "mark",
            "label": "③ 確認外箱專屬記號",
            "options": [
              "藍色鐵錨圖案",
              "金色 Formosa Oolong",
              "紅色香蕉貼紙"
            ],
            "answer": "金色 Formosa Oolong",
            "wrongMsg": "外箱記號看錯囉！回頭翻一下檔案三的洋行驗收單。"
          }
        ]
      }
    ],
    "epilogue": {
      "title": "從台北河岸飄香到紐約的台灣茶傳奇！",
      "body": "平底小戎克船乘著退潮順流而下，傍晚前穩穩把這箱金色「Formosa Oolong」送上停在淡水出海口的遠洋輪船。幾個月後，這股帶著天然蜜香的台灣茶在紐約大受歡迎，讓全世界記住了「Formosa（福爾摩沙）」這個名字！\n\n原來，19 世紀的大稻埕就是靠著這條「山區種茶 → 大稻埕烘焙精製 → 小船順淡水河 → 淡水港裝大船」的黃金路線，一步步變成當年北台灣最繁華熱鬧的商業中心喔！",
      "discussionPrompts": [
        "為什麼很多台灣的老街跟熱鬧城市（像大稻埕、鹿港、安平）以前都蓋在「河邊或海港」旁邊？",
        "你猜茶農第一次發現茶葉被「小綠葉蟬」咬得捲捲的時候，原本是開心還是傷腦筋？後來怎麼變成意外的禮物？"
      ],
      "scienceNoteTitle": "真實歷史與生態彩蛋：「著涎」的天然蜜香秘密",
      "scienceNote": "1869 年蘇格蘭商人約翰・陶德（John Dodd）與台灣商人李春生首度將「Formosa Oolong」直接運往紐約，一炮而紅！而小綠葉蟬吸食茶芽汁液（俗稱「著涎」）時，茶樹為了保護自己，會啟動防禦機制分泌一種特別的芳香物質來吸引蜘蛛幫忙趕走葉蟬——沒想到人類把這種茶葉揉捻烘焙後，竟然變成超迷人的蜂蜜與熟果香（這也是台灣東方美人茶珍貴的秘密）！",
      "keywords": "大稻埕 · Formosa Oolong · 淡水河航運 · 小綠葉蟬"
    }
  },
  {
    "id": "ARCHIVE-006",
    "code": "ARCHIVE-006",
    "category": "台灣歷史",
    "title": "阿里山小火車的倒退秘密",
    "difficulty": "進階・動腦推薦",
    "stars": 2,
    "themeIcon": "🚂",
    "curiosityTag": "台灣鐵道・力學爬坡",
    "readTime": "約 6 分鐘",
    "teaser": "小宇搭阿里山森林小火車上山，火車開到「第一分道」竟然突然停住，接著往後倒退開！網路上還有人說那是開過頭迷路了，真相到底是……",
    "stages": [
      {
        "id": "doc-6-1",
        "tabLabel": "檔案一｜小宇乘車筆記",
        "docType": "旅行手繪日記",
        "docDate": "2026-07-11 清晨",
        "author": "四年級的小宇",
        "taskType": "highlight",
        "taskTitle": "讀讀小宇的日記，點出描述火車在第一分道「最讓他覺得不可思議」的動作！",
        "hint": "提示：找找看火車停下來之後，「車尾」變成什麼、往哪邊開的那一句！",
        "diagram": "",
        "requiredClues": [
          "c6-reverse"
        ],
        "paragraphs": [
          "今天天還沒亮，我和爸爸在嘉義搭上紅白相間的阿里山森林小火車，窗外全是一層層雲海和高大的檜木。",
          "[[c6-decoy-bento|火車經過奮起湖站時，我們還買了熱騰騰的鐵路便當，車廂裡香噴噴的]]。",
          "可是開到高高的「第一分道」時怪事發生了——[[c6-reverse|火車對著山壁煞車停住，站務員扳動鐵軌開關後，火車竟然倒退著開，原本的車尾變成前面，而且窗外樹梢卻越來越矮]]！我嚇一跳，我們不是要上山嗎？"
        ],
        "clues": {
          "c6-reverse": {
            "label": "碰壁後倒退開、樹梢卻變矮",
            "summary": "火車停在第一分道後倒退行駛，但高度似乎還在上升（樹梢變矮）。",
            "feedback": "好細心的觀察！「倒退開，樹梢卻越來越矮」——這表示火車正在「往高處」倒退喔！"
          },
          "c6-decoy-bento": {
            "label": "奮起湖鐵路便當",
            "summary": "在奮起湖買了鐵路便當。",
            "isDecoy": true,
            "decoyMsg": "奮起湖便當超好吃，但不是第一分道的怪現象喔！看看下一段火車做了什麼神祕動作。"
          }
        }
      },
      {
        "id": "doc-6-2",
        "tabLabel": "檔案二｜鐵道工程圖",
        "docType": "登山鐵路爬坡手冊",
        "docDate": "百年鐵道技術檔案",
        "author": "林鐵工程師",
        "taskType": "highlight",
        "taskTitle": "對照「之字形折返線」示意圖，找出說明「為什麼要一進一退」以及「其實一直在往上爬」的那一句！",
        "hint": "提示：找找看提到「鋼輪摩擦力」和「之字形折返線」的那一句喔！",
        "diagram": "\n<div class=\"artifact-wrap\">\n  <svg viewBox=\"0 0 640 245\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"阿里山森林鐵路之字形折返線爬坡原理圖\" style=\"width:100%;height:auto;display:block;border-radius:10px;background:#fcf7ea;border:1.5px solid #c9b896;\">\n    <rect x=\"0\" y=\"0\" width=\"640\" height=\"40\" fill=\"#e6efe8\"/>\n    <text x=\"22\" y=\"26\" font-family=\"Noto Sans TC, sans-serif\" font-size=\"14\" font-weight=\"700\" fill=\"#234734\">阿里山林業鐵路・「之字形折返線（火車碰壁）」爬坡示意圖</text>\n\n    <!-- 山坡背景 -->\n    <polygon points=\"30,215 610,215 610,55 430,80 260,128\" fill=\"#d7e3cf\" opacity=\"0.8\"/>\n\n    <!-- 第一段前進（往右上方斜坡） -->\n    <line x1=\"65\" y1=\"205\" x2=\"435\" y2=\"152\" stroke=\"#2c241d\" stroke-width=\"4\"/>\n    <text x=\"235\" y=\"196\" font-family=\"Noto Sans TC, sans-serif\" font-size=\"11.5\" font-weight=\"700\" fill=\"#234734\">① 往前開上坡 →</text>\n\n    <!-- 第一分道止衝擋（碰壁） -->\n    <rect x=\"435\" y=\"140\" width=\"12\" height=\"22\" fill=\"#9e2a2b\"/>\n    <text x=\"456\" y=\"156\" font-family=\"Noto Sans TC, sans-serif\" font-size=\"11.5\" font-weight=\"700\" fill=\"#9e2a2b\">第一分道（切換轉轍器！）</text>\n\n    <!-- 第二段倒退爬坡（往左上方繼續升高！） -->\n    <line x1=\"425\" y1=\"152\" x2=\"185\" y2=\"108\" stroke=\"#9e2a2b\" stroke-width=\"4\" stroke-dasharray=\"8,4\"/>\n    <text x=\"325\" y=\"122\" font-family=\"Noto Sans TC, sans-serif\" font-size=\"11.5\" font-weight=\"700\" fill=\"#9e2a2b\">← ② 倒退開「繼續爬高」</text>\n\n    <!-- 第二分道止衝擋 -->\n    <rect x=\"173\" y=\"96\" width=\"12\" height=\"22\" fill=\"#274463\"/>\n    <text x=\"42\" y=\"112\" font-family=\"Noto Sans TC, sans-serif\" font-size=\"11\" font-weight=\"700\" fill=\"#274463\">第二分道再切換</text>\n\n    <!-- 第三段再度前進爬往阿里山站 -->\n    <line x1=\"192\" y1=\"108\" x2=\"565\" y2=\"62\" stroke=\"#274463\" stroke-width=\"4\"/>\n    <text x=\"390\" y=\"75\" font-family=\"Noto Sans TC, sans-serif\" font-size=\"11.5\" font-weight=\"700\" fill=\"#274463\">③ 再往前開直達山頂站 →</text>\n\n    <!-- 紅火車小圖示 -->\n    <rect x=\"278\" y=\"122\" width=\"44\" height=\"16\" rx=\"3\" fill=\"#c0392b\" transform=\"rotate(10 300 130)\"/>\n    <circle cx=\"288\" cy=\"138\" r=\"3\" fill=\"#2c241d\"/>\n    <circle cx=\"310\" cy=\"142\" r=\"3\" fill=\"#2c241d\"/>\n\n    <!-- 右下對比框 -->\n    <rect x=\"30\" y=\"54\" width=\"210\" height=\"40\" rx=\"6\" fill=\"#fffdf7\" stroke=\"#c9b896\"/>\n    <text x=\"42\" y=\"71\" font-family=\"Noto Sans TC, sans-serif\" font-size=\"11\" font-weight=\"700\" fill=\"#2c241d\">鋼輪抓地力限制：坡度須小於 6.25%</text>\n    <text x=\"42\" y=\"87\" font-family=\"Noto Sans TC, sans-serif\" font-size=\"10.5\" fill=\"#6b5c4d\">用較長「之」字緩坡換取安全高度！</text>\n  </svg>\n</div>\n",
        "requiredClues": [
          "c6-zigzag-rule"
        ],
        "paragraphs": [
          "阿里山山勢陡峭，從平地嘉義（海拔 30 公尺）一路爬升到超過 2,200 公尺的高山。",
          "[[c6-zigzag-rule|因為火車鋼輪與鋼軌之間的摩擦力有限，直接衝太陡的斜坡會打滑，工程師便設計「之字形折返線」，讓列車一進一退斜斜往上爬，每次倒退其實都在繼續升高海拔]]。",
          "[[c6-decoy-cypress|以前這條鐵路是為了運送紅檜與扁柏原木而建造的，如今已轉型成世界聞名的觀光文化資產]]。"
        ],
        "clues": {
          "c6-zigzag-rule": {
            "label": "之字形折返線：一進一退皆在爬升",
            "summary": "因鋼輪摩擦力限制不能直爬陡坡，用折返線一進一退持續升高海拔。",
            "feedback": "收下核心工程證據！原來「倒退」不是回頭下山，而是斜斜換另一條更高的山路繼續往上爬！"
          },
          "c6-decoy-cypress": {
            "label": "昔日運送紅檜與扁柏",
            "summary": "早期為林業運木鐵路。",
            "isDecoy": true,
            "decoyMsg": "這是阿里山林鐵珍貴的歷史背景，不過我們要找的是解釋「火車為什麼要倒退爬坡」的工程原理喔！"
          }
        }
      },
      {
        "id": "doc-6-3",
        "tabLabel": "檔案三｜網路流言截圖",
        "docType": "旅遊論壇貼文",
        "docDate": "2026-07-10",
        "author": "網友 阿強",
        "taskType": "contradiction",
        "taskTitle": "第一步：點出這篇旅遊貼文裡「完全搞錯事實」的那句謠言！第二步：用夾板上的證據拆穿它。",
        "hint": "提示：看看網友怎麼亂猜火車「倒退開」的原因！",
        "diagram": "",
        "requiredClues": [
          "c6-rumor"
        ],
        "contradictTarget": "c6-rumor",
        "contradictProofId": "c6-zigzag-rule",
        "contradictPrompt": "抓到網路假消息了！快從夾板選出能直接糾正他的工程證據卡：",
        "contradictOptions": [
          "c6-zigzag-rule",
          "c6-reverse"
        ],
        "contradictSuccessMsg": "🎯 破解謠言！阿里山小火車在第一分道「碰壁倒退」並不是走錯路回嘉義，而是走上「之字形折返線」繼續安全爬高！",
        "contradictWrongMsg": "小宇的筆記只描述了看到的現象，選那張「林鐵工程師的之字形折返線原理卡」才最有力喔！",
        "paragraphs": [
          "大家千萬別被嚇到，我上次搭阿里山小火車也有遇過倒退開！",
          "[[c6-decoy-fog|那天下過午後雷陣雨，整個山谷白茫茫的一片，連前面車廂都差點看不清楚]]。",
          "我猜啦，[[c6-rumor|火車突然停下來倒退開，一定是不小心開過頭撞到死路、沒辦法轉彎，只好倒車開回山下的嘉義市區]]！"
        ],
        "clues": {
          "c6-rumor": {
            "label": "謠言：開過頭只好倒車回山下",
            "summary": "網友誤以為火車碰壁是開過頭迷路、倒車回嘉義。",
            "feedback": "抓到破綻！他完全誤會「火車碰壁」了，快拿出工程手冊證據糾正他！"
          },
          "c6-decoy-fog": {
            "label": "山谷起大霧",
            "summary": "午後雷陣雨後山谷起霧。",
            "isDecoy": true,
            "decoyMsg": "阿里山下午的確常起霧，這句沒錯喔！找找看他對「火車倒退」亂猜的那一句。"
          }
        }
      },
      {
        "id": "doc-6-4",
        "tabLabel": "檔案四｜最終推理",
        "docType": "車掌叔叔的隨堂考",
        "docDate": "抵達阿里山站",
        "author": "林鐵資深車掌",
        "taskType": "deduce",
        "taskTitle": "最後一個超帥的真實冷知識！小宇下車時發現：上山時，重重的「火車頭（機車頭）」竟然掛在列車的「最後面（靠山下那一端）」用推的，而不是在前面拉！你猜為什麼？",
        "hint": "提示：想像一下，如果在陡峭的山坡上，萬一車廂之間的連接掛鉤鬆開了……火車頭在「下方」能做什麼？",
        "diagram": "",
        "requiredClues": [],
        "paragraphs": [
          "車掌叔叔笑著說：「恭喜你們讀懂了『火車碰壁』的秘密！不過你們剛才上下車時，有沒有注意到火車頭掛在哪一端？」",
          "上山時，火車頭掛在「靠山下的尾端」往上推；下山時，火車頭仍然在「靠山下的前端」頂著煞車慢慢放行。這樣設計有一個非常重要的安全理由！"
        ],
        "deduceQuestion": "為什麼登山小火車一定要把火車頭保持在「靠山下那一端」？",
        "deduceOptions": [
          {
            "label": "A. 為了防止萬一車廂掛鉤斷裂或鬆脫時，客車廂往下滑落，火車頭可以從下方頂住煞車",
            "correct": true,
            "explain": "完全正解！火車頭永遠在「下坡那一側」，萬一發生連接器故障，客車廂也不會失控滑下山谷，是最貼心的百年登山安全智慧！"
          },
          {
            "label": "B. 因為火車司機喜歡看最後面的風景，不想看前面的樹林",
            "correct": false,
            "explain": "哈哈不是為了看風景啦！事實上為了確保安全，最前面那一節客車廂也會有車長瞭望並用無線電跟司機聯絡喔。"
          },
          {
            "label": "C. 因為用推的比用拉的省下九成柴油，可以不用加油",
            "correct": false,
            "explain": "把一樣重的車廂推上山或拉上山，需要的能量幾乎一樣喔！關鍵是「萬一掛鉤鬆開時的安全保護」。"
          }
        ]
      }
    ],
    "epilogue": {
      "title": "會跳舞的百年登山小火車！",
      "body": "小宇終於笑開懷！原來阿里山小火車在第一分道「一進、一退、再前進」的神奇走法，是全世界極少數還在運作的經典登山鐵路工法——「之字形折返線（Switchback）」，台灣人還幫它取了個超可愛的綽號叫「火車碰壁」！\n\n為了幫沒有防滑輪胎的鋼鐵火車安全爬上兩千多公尺的峻嶺，除了之字形折返線，阿里山鐵路還用了「獨立山螺旋路線」（像剝橘子皮一樣繞著山頭轉三圈爬升），再加上「機車頭永遠在靠山下那端頂住」的守護設計，讓這條百年鐵路成為台灣的驕傲。",
      "discussionPrompts": [
        "你走路爬很陡的樓梯或山坡時，覺得「直直衝上去」比較輕鬆，還是「走彎彎曲曲的緩坡」比較省力？為什麼？",
        "下次有機會搭阿里山小火車，你最想觀察哪一個細節（火車碰壁、螺旋繞山，還是火車頭掛在哪一端）？"
      ],
      "scienceNoteTitle": "真實物理與鐵道彩蛋：斜面省力與靜摩擦力",
      "scienceNote": "火車的鋼輪和鋼軌接觸面積非常小，好處是滾動阻力極低、平地跑起來很省力；缺點則是「抓地力（靜摩擦力）」比汽車橡膠輪胎小得多，一般鐵路坡度只要超過千分之 40～60 就容易打滑！用「拉長路線長度（斜面原理）」來換取較緩的坡度，正是物理學裡最經典的「斜面省力」應用。",
      "keywords": "阿里山林業鐵路 · 之字形折返線 · 斜面原理 · 火車碰壁"
    }
  },
  {
    "id": "ARCHIVE-007",
    "code": "ARCHIVE-007",
    "category": "科普觀察",
    "title": "陽台盆栽的隱形偷葉賊",
    "difficulty": "入門・親子首選",
    "stars": 1,
    "themeIcon": "🐛",
    "curiosityTag": "昆蟲觀察・鳥糞擬態",
    "readTime": "約 5 分鐘",
    "teaser": "媽媽種在陽台的金桔樹連續三天少了好多嫩葉，葉面旁還留著神秘小黑粒。弟弟說兇手一定是麻雀，但陽台明明裝了細孔防鳥網……",
    "stages": [
      {
        "id": "doc-7-1",
        "tabLabel": "檔案一｜陽台觀察筆記",
        "docType": "現場勘查紀錄",
        "docDate": "2026-05-06 07:45",
        "author": "姊姊 晴晴",
        "taskType": "highlight",
        "taskTitle": "讀讀現場筆記，點出 2 個關鍵線索：① 證明大型鳥類進不來的原因 ② 葉片被咬的形狀與旁邊的小線索。",
        "hint": "提示：找找看寫著「細格防鳥網」和「整齊弧形咬痕、深綠色小圓粒」的這兩句喔！",
        "diagram": "",
        "requiredClues": [
          "c7-net",
          "c7-bite-frass"
        ],
        "paragraphs": [
          "媽媽最寶貝的陽台金桔盆栽，這三天每天早上都會少掉三四片嫩葉！",
          "我先檢查了陽台四周，[[c7-net|整個陽台外圍去年就裝了孔洞不到一公分寬的細格防鳥網，連體型最小的麻雀也絕對飛不進來]]。",
          "接著我蹲下來仔細看盆栽，[[c7-bite-frass|發現葉片邊緣是一個個平滑整齊的弧形咬痕，而且下方葉面和花盆土上掉著好幾顆深綠色的小圓粒]]。[[c7-decoy-pot|昨天傍晚剛澆過水，咖啡色陶盆摸起來還涼涼的]]。"
        ],
        "clues": {
          "c7-net": {
            "label": "陽台裝有細格防鳥網",
            "summary": "防鳥網孔洞不到一公分，麻雀根本不可能飛進陽台。",
            "feedback": "收下超強不在場證明！這張證據等等一定能幫麻雀洗清冤屈！"
          },
          "c7-bite-frass": {
            "label": "弧形咬痕＋深綠小圓粒",
            "summary": "葉緣有平滑弧形缺口，正下方掉著深綠色小圓粒（蟲糞）。",
            "feedback": "專業自然觀察眼！平滑弧形咬痕配上深綠色圓粒，這可是某種小昆蟲留下的簽名喔！"
          },
          "c7-decoy-pot": {
            "label": "陶盆摸起來涼涼的",
            "summary": "昨天傍晚剛澆過水。",
            "isDecoy": true,
            "decoyMsg": "這是正常的澆水紀錄喔！再找找看跟「防鳥網」和「葉子咬痕」有關的句子。"
          }
        }
      },
      {
        "id": "doc-7-2",
        "tabLabel": "檔案二｜昆蟲偽裝圖鑑",
        "docType": "自然教室圖鑑影本",
        "docDate": "台灣常見蝶類篇",
        "author": "自然科 吳老師",
        "taskType": "highlight",
        "taskTitle": "看看圖鑑與插畫，點出說明「柑橘鳳蝶幼蟲小時候怎麼把自己藏起來」的那一句！",
        "hint": "提示：找找看提到牠長得像什麼「讓鳥類不敢吃」的東西喔！",
        "diagram": "\n<div class=\"artifact-wrap\">\n  <svg viewBox=\"0 0 640 220\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"柑橘鳳蝶幼蟲偽裝階段對照圖\" style=\"width:100%;height:auto;display:block;border-radius:10px;background:#fcf7ea;border:1.5px solid #c9b896;\">\n    <rect x=\"0\" y=\"0\" width=\"640\" height=\"40\" fill=\"#e6efe8\"/>\n    <text x=\"22\" y=\"26\" font-family=\"Noto Sans TC, sans-serif\" font-size=\"14\" font-weight=\"700\" fill=\"#234734\">昆蟲觀察圖鑑・柑橘鳳蝶幼蟲的兩階段「隱身術」</text>\n\n    <!-- 左卡片：1~4齡 鳥糞擬態 -->\n    <g transform=\"translate(26, 56)\">\n      <rect x=\"0\" y=\"0\" width=\"276\" height=\"146\" rx=\"10\" fill=\"#fffdf7\" stroke=\"#c9b896\" stroke-width=\"1.5\"/>\n      <text x=\"16\" y=\"24\" font-family=\"Noto Sans TC, sans-serif\" font-size=\"12.5\" font-weight=\"700\" fill=\"#5f5041\">① 小時候（1～4 齡）：鳥糞擬態</text>\n      <!-- 金桔葉 -->\n      <ellipse cx=\"138\" cy=\"78\" rx=\"84\" ry=\"26\" fill=\"#78a665\" stroke=\"#4d753e\" stroke-width=\"2\"/>\n      <line x1=\"60\" y1=\"78\" x2=\"216\" y2=\"78\" stroke=\"#5a8549\" stroke-width=\"1.5\"/>\n      <!-- 像鳥糞的黑白幼蟲 -->\n      <path d=\"M 108,76 Q 124,62 142,74 Q 158,84 170,74\" fill=\"none\" stroke=\"#3b2f26\" stroke-width=\"14\" stroke-linecap=\"round\"/>\n      <path d=\"M 126,69 Q 138,71 148,77\" fill=\"none\" stroke=\"#fbf8ef\" stroke-width=\"11\" stroke-linecap=\"round\"/>\n      <text x=\"138\" y=\"122\" text-anchor=\"middle\" font-family=\"Noto Sans TC, sans-serif\" font-size=\"11.5\" fill=\"#2c241d\">褐黑＋白斑，讓鳥類誤以為是鳥大便</text>\n      <text x=\"138\" y=\"138\" text-anchor=\"middle\" font-family=\"Noto Sans TC, sans-serif\" font-size=\"10.5\" fill=\"#9e2a2b\" font-weight=\"700\">（其實躲在陽台葉面上大口吃嫩葉！）</text>\n    </g>\n\n    <!-- 右卡片：5齡 終齡幼蟲＋橘紅臭角 -->\n    <g transform=\"translate(338, 56)\">\n      <rect x=\"0\" y=\"0\" width=\"276\" height=\"146\" rx=\"10\" fill=\"#fffdf7\" stroke=\"#c9b896\" stroke-width=\"1.5\"/>\n      <text x=\"16\" y=\"24\" font-family=\"Noto Sans TC, sans-serif\" font-size=\"12.5\" font-weight=\"700\" fill=\"#2e5c42\">② 長大後（終齡）：翠綠保護色＋臭角</text>\n      <ellipse cx=\"138\" cy=\"78\" rx=\"84\" ry=\"26\" fill=\"#78a665\" stroke=\"#4d753e\" stroke-width=\"2\"/>\n      <!-- 翠綠肥幼蟲 -->\n      <path d=\"M 96,78 Q 132,64 174,78\" fill=\"none\" stroke=\"#53b349\" stroke-width=\"18\" stroke-linecap=\"round\"/>\n      <!-- 假眼斑 -->\n      <circle cx=\"164\" cy=\"74\" r=\"3\" fill=\"#2c241d\"/>\n      <!-- 橘紅 Y 字臭角 -->\n      <path d=\"M 178,74 L 194,58 M 178,74 L 200,68\" stroke=\"#e65100\" stroke-width=\"3.5\" stroke-linecap=\"round\"/>\n      <text x=\"138\" y=\"122\" text-anchor=\"middle\" font-family=\"Noto Sans TC, sans-serif\" font-size=\"11.5\" fill=\"#2c241d\">受驚嚇時伸出橘紅 Y 字「臭角」</text>\n      <text x=\"138\" y=\"138\" text-anchor=\"middle\" font-family=\"Noto Sans TC, sans-serif\" font-size=\"10.5\" fill=\"#e65100\" font-weight=\"700\">散發濃郁柑橘氣味嚇退天敵！</text>\n    </g>\n  </svg>\n</div>\n",
        "requiredClues": [
          "c7-poop-mimic"
        ],
        "paragraphs": [
          "種了金桔、檸檬或柚子樹的陽台，最常吸引「柑橘鳳蝶」媽媽悄悄飛來葉背產下黃色小圓卵。",
          "[[c7-poop-mimic|柑橘鳳蝶的幼蟲剛孵化到四齡前，身體是黑褐色帶著白斑，靜靜趴在葉面上簡直跟一團「鳥大便」一模一樣，藉此騙過天敵]]！",
          "[[c7-decoy-butterfly|等牠化蛹羽化成蝶後，黑色翅膀上會帶著美麗的黃白色斑紋，只喝花蜜不再啃葉子]]。"
        ],
        "clues": {
          "c7-poop-mimic": {
            "label": "幼蟲偽裝成「鳥大便」",
            "summary": "柑橘鳳蝶 1～4 齡幼蟲呈現黑褐配白斑，擬態成鳥糞躲在葉面。",
            "feedback": "哇！原來眼皮底下那團「鳥大便」根本是偽裝大師！"
          },
          "c7-decoy-butterfly": {
            "label": "成蝶只喝花蜜",
            "summary": "成蝶有黃白斑紋，以吸食花蜜為主。",
            "isDecoy": true,
            "decoyMsg": "這是成蝶的樣子喔！找找看「幼蟲小時候怎麼偽裝躲天敵」的那一句。"
          }
        }
      },
      {
        "id": "doc-7-3",
        "tabLabel": "檔案三｜弟弟的破案報告",
        "docType": "彩色筆手寫報告",
        "docDate": "2026-05-06 08:10",
        "author": "弟弟 阿寶",
        "taskType": "contradiction",
        "taskTitle": "第一步：點出弟弟報告裡「被陽台環境直接打臉」的那句推論！第二步：挑出拆穿它的證據卡。",
        "hint": "提示：找找看弟弟一口咬定「誰飛進來留下鳥大便」的那一句！",
        "diagram": "",
        "requiredClues": [
          "c7-brother-guess"
        ],
        "contradictTarget": "c7-brother-guess",
        "contradictProofId": "c7-net",
        "contradictPrompt": "弟弟被假鳥糞騙倒啦！選出直接拆穿「麻雀飛進陽台」的證據卡：",
        "contradictOptions": [
          "c7-net",
          "c7-bite-frass",
          "c7-poop-mimic"
        ],
        "contradictSuccessMsg": "🎯 偵破誤會！陽台明明裝了不到一公分的細格防鳥網，麻雀根本飛不進來——葉子上那團「鳥大便」其實是正在大吃嫩葉的鳳蝶寶寶！",
        "contradictWrongMsg": "我們要先證明「麻雀不可能飛進陽台」喔！挑出跟陽台防護網有關的那張證據卡。",
        "paragraphs": [
          "姊姊不用再查了，我已經破案啦！",
          "[[c7-brother-guess|我剛剛看到金桔葉片正中央黏著一團黑白相間的鳥大便，這證明一定是貪吃的麻雀飛進我們陽台偷吃嫩葉]]！",
          "[[c7-decoy-scarecrow|我打算用色紙摺一個迷你稻草人插在花盆裡，明天就把牠嚇跑]]！"
        ],
        "clues": {
          "c7-brother-guess": {
            "label": "誤判：麻雀飛進來留鳥大便",
            "summary": "弟弟看到黑白團就斷定麻雀飛進陽台偷吃葉子。",
            "feedback": "抓到破綻！麻雀真的進得來嗎？快挑出證據卡跟弟弟解釋！"
          },
          "c7-decoy-scarecrow": {
            "label": "想摺迷你稻草人",
            "summary": "弟弟想做稻草人插花盆。",
            "isDecoy": true,
            "decoyMsg": "迷你稻草人很可愛耶！但破綻在上面那句「麻雀飛進陽台」的推理喔。"
          }
        }
      },
      {
        "id": "doc-7-4",
        "tabLabel": "檔案四｜最終推理",
        "docType": "放大鏡近距離觀察",
        "docDate": "2026-05-06 08:30",
        "author": "姊弟聯手觀察",
        "taskType": "deduce",
        "taskTitle": "姊姊拿樹枝輕輕碰了一下那團「鳥大便」，牠竟然動起來，還從頭頂彈出兩根橘紅色的 Y 字形軟角，散發出一股濃濃的橘子皮味！這對橘紅小角是做什麼用的？",
        "hint": "提示：牠沒有牙齒也沒有毒刺，遇上天敵靠近時，突然伸出亮橘色的角又放臭味，是想做什麼？",
        "diagram": "",
        "requiredClues": [],
        "paragraphs": [
          "弟弟嚇得睜大眼睛：「哇！鳥大便長腳還會伸出橘色的天線！」",
          "湊近一聞，空氣裡飄著一股好濃、帶點酸辛的柑橘味道。猜猜看，鳳蝶幼蟲這對叫做「臭角」的秘密武器有什麼作用？"
        ],
        "deduceQuestion": "柑橘鳳蝶幼蟲受到驚嚇時伸出「橘紅 Y 字臭角」的真正用途是？",
        "deduceOptions": [
          {
            "label": "A. 嚇唬並用濃烈氣味驅趕想吃牠的天敵（如鳥類或胡蜂），對人類其實無毒",
            "correct": true,
            "explain": "完全正解！這對「臭角」沒有毒也不會咬人，是用鮮豔橘紅色加上濃縮的柑橘氣味來嚇跑天敵的秘密防禦武器！"
          },
          {
            "label": "B. 用來接收手機 Wi-Fi 訊號，通知蝴蝶媽媽過來接牠回家",
            "correct": false,
            "explain": "哈哈太有創意了！但蝴蝶寶寶可不需要 Wi-Fi，牠只是想嚇跑靠近的敵人保護自己！"
          },
          {
            "label": "C. 因為吃太多金桔葉子，頭上長出了兩根真的小金桔樹枝",
            "correct": false,
            "explain": "不對喔，等牠感覺安全之後，這對橘紅臭角還會慢慢縮回頭裡面收起來呢！"
          }
        ]
      }
    ],
    "epilogue": {
      "title": "陽台上的迷你生命教室！",
      "body": "得知「偷葉賊」原來是即將變成美麗蝴蝶的柑橘鳳蝶寶寶，弟弟馬上收起迷你稻草人，改拿筆記本每天幫牠量身高！\n\n原來防鳥網孔洞不到一公分，雖然擋住了麻雀，但細小的鳳蝶媽媽還是能在網邊伸進腹部產卵（或者趁開窗時飛進來）。姊弟倆決定和媽媽約法三章：分幾片嫩葉當作毛毛蟲的「營養午餐」，一起靜靜等待牠蛻皮變成綠油油的終齡幼蟲、結成帶蛹，最後展翅飛向藍天！",
      "discussionPrompts": [
        "大自然裡還有哪些動物會用「長得像別的東西（擬態）」或「保護色」來躲避天敵？",
        "如果家裡盆栽出現毛毛蟲，你會選擇趕走牠、留幾片葉子觀察牠長大，還是幫牠搬到公園的柑橘樹上？"
      ],
      "scienceNoteTitle": "真實自然觀察彩蛋：怎麼在樹叢裡找到「隱形毛毛蟲」？",
      "scienceNote": "專業生態觀察家有個超實用的尋寶技巧——「先找大便，再往上看」！如果你在盆栽土面或下方葉子發現一顆顆深綠色小圓粒（蟲糞），別急著亂翻整棵樹，順著蟲糞的正上方往葉背與嫩枝細看，九成機率就能抓到正在假裝樹葉或鳥糞的鳳蝶寶寶囉！",
      "keywords": "柑橘鳳蝶 · 鳥糞擬態 · 臭角 · 生態觀察"
    }
  },
  {
    "id": "ARCHIVE-008",
    "code": "ARCHIVE-008",
    "category": "科普觀察",
    "title": "會自己變色的蝴蝶翅膀",
    "difficulty": "進階・動腦推薦",
    "stars": 2,
    "themeIcon": "🦋",
    "curiosityTag": "光學科普・奈米結構色",
    "readTime": "約 6 分鐘",
    "teaser": "標本箱裡的寶藍色大閃蝶翅膀，滴上一滴透明酒精後瞬間變成青綠色，等酒精乾掉又變回寶藍色！難道是藍色染料在變魔術？",
    "stages": [
      {
        "id": "doc-8-1",
        "tabLabel": "檔案一｜自然實驗單",
        "docType": "科展實驗紀錄",
        "docDate": "2026-09-14 下午",
        "author": "五年級 小傑",
        "taskType": "highlight",
        "taskTitle": "讀讀小傑的實驗紀錄，點出「證明藍色並不是被酒精洗掉的顏料」的那一句！",
        "hint": "提示：找找看滴在白衛生紙上的酒精有沒有顏色，以及酒精揮發乾掉後發生了什麼事！",
        "diagram": "",
        "requiredClues": [
          "c8-no-dye"
        ],
        "paragraphs": [
          "自然老師借我一片早已掉落的摩爾佛蝶（大閃蝶）小翅膀碎片，在陽光下閃著像金屬一樣耀眼的寶藍色。",
          "[[c8-decoy-back|奇妙的是，當我把這片翅膀翻到背面、對著天花板燈光透過去看時，竟然變成暗暗的咖啡色]]。",
          "更神奇的事來了：我用滴管滴了一滴無色透明的酒精上去，翅膀立刻「刷」一聲變成青綠色！[[c8-no-dye|可是底下墊著的白衛生紙完全沒染出一絲藍色顏料，而且等兩分鐘酒精乾掉後，翅膀竟然又變回原本閃亮的寶藍色]]！"
        ],
        "clues": {
          "c8-no-dye": {
            "label": "沒染出藍色素、乾掉變回寶藍",
            "summary": "白紙沒沾到藍色顏料，酒精揮發後翅膀自動恢復寶藍色。",
            "feedback": "超棒的實驗觀察！如果真是顏料被洗掉，衛生紙會變藍、乾掉也變不回來才對！"
          },
          "c8-decoy-back": {
            "label": "逆光透視變成咖啡色",
            "summary": "背光透視翅膀看起來是咖啡色。",
            "isDecoy": true,
            "decoyMsg": "這個發現其實也超關鍵（代表本身只有棕色基底色素）！但這題先找「證明酒精沒有洗掉藍色顏料」的那一句喔。"
          }
        }
      },
      {
        "id": "doc-8-2",
        "tabLabel": "檔案二｜電子顯微鏡圖",
        "docType": "奈米結構光學解說",
        "docDate": "科學館特展資料",
        "author": "光學研究員 林博士",
        "taskType": "highlight",
        "taskTitle": "對照奈米顯微圖解，點出解釋「摩爾佛蝶的藍色究竟是怎麼來的」那一句！",
        "hint": "提示：找找看寫著「結構色」和像「微小百葉窗／聖誕樹」一樣排列的那句話！",
        "diagram": "\n<div class=\"artifact-wrap\">\n  <svg viewBox=\"0 0 640 230\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"藍色大閃蝶奈米結構色與酒精變色原理圖\" style=\"width:100%;height:auto;display:block;border-radius:10px;background:#fcf7ea;border:1.5px solid #c9b896;\">\n    <rect x=\"0\" y=\"0\" width=\"640\" height=\"40\" fill=\"#e3ecf5\"/>\n    <text x=\"22\" y=\"26\" font-family=\"Noto Sans TC, sans-serif\" font-size=\"14\" font-weight=\"700\" fill=\"#1e3c5c\">光學顯微圖解・為什麼摩爾佛蝶滴了透明酒精會變綠色？</text>\n\n    <!-- 左：原本填滿空氣 → 反射藍光 -->\n    <g transform=\"translate(26, 56)\">\n      <rect x=\"0\" y=\"0\" width=\"276\" height=\"154\" rx=\"10\" fill=\"#f0f6fc\" stroke=\"#a6bdd4\" stroke-width=\"1.5\"/>\n      <text x=\"138\" y=\"24\" text-anchor=\"middle\" font-family=\"Noto Sans TC, sans-serif\" font-size=\"12.5\" font-weight=\"700\" fill=\"#1e4b8a\">平常：奈米縫隙裡是「空氣」</text>\n      <!-- 樹狀奈米結構 -->\n      <g stroke=\"#5b4d3f\" stroke-width=\"3\">\n        <line x1=\"90\" y1=\"115\" x2=\"90\" y2=\"55\"/>\n        <line x1=\"72\" y1=\"68\" x2=\"108\" y2=\"68\"/>\n        <line x1=\"72\" y1=\"84\" x2=\"108\" y2=\"84\"/>\n        <line x1=\"72\" y1=\"100\" x2=\"108\" y2=\"100\"/>\n        <line x1=\"185\" y1=\"115\" x2=\"185\" y2=\"55\"/>\n        <line x1=\"167\" y1=\"68\" x2=\"203\" y2=\"68\"/>\n        <line x1=\"167\" y1=\"84\" x2=\"203\" y2=\"84\"/>\n        <line x1=\"167\" y1=\"100\" x2=\"203\" y2=\"100\"/>\n      </g>\n      <!-- 反射藍光箭頭 -->\n      <path d=\"M 138,96 L 138,40\" stroke=\"#1d63dc\" stroke-width=\"4\"/>\n      <polygon points=\"138,34 132,45 144,45\" fill=\"#1d63dc\"/>\n      <text x=\"138\" y=\"135\" text-anchor=\"middle\" font-family=\"Noto Sans TC, sans-serif\" font-size=\"11.5\" font-weight=\"700\" fill=\"#1d63dc\">只放大反射「藍光」波段（無藍色色素）</text>\n    </g>\n\n    <!-- 右：滴入透明酒精 → 折射率改變 → 反射綠光 -->\n    <g transform=\"translate(338, 56)\">\n      <rect x=\"0\" y=\"0\" width=\"276\" height=\"154\" rx=\"10\" fill=\"#eaf6ef\" stroke=\"#9ec4ad\" stroke-width=\"1.5\"/>\n      <text x=\"138\" y=\"24\" text-anchor=\"middle\" font-family=\"Noto Sans TC, sans-serif\" font-size=\"12.5\" font-weight=\"700\" fill=\"#1f6b47\">滴酒精後：縫隙填滿「液體」</text>\n      <!-- 液體填充底色 -->\n      <rect x=\"64\" y=\"54\" width=\"148\" height=\"62\" rx=\"6\" fill=\"rgba(125, 206, 160, 0.35)\"/>\n      <g stroke=\"#5b4d3f\" stroke-width=\"3\">\n        <line x1=\"90\" y1=\"115\" x2=\"90\" y2=\"55\"/>\n        <line x1=\"72\" y1=\"68\" x2=\"108\" y2=\"68\"/>\n        <line x1=\"72\" y1=\"84\" x2=\"108\" y2=\"84\"/>\n        <line x1=\"72\" y1=\"100\" x2=\"108\" y2=\"100\"/>\n        <line x1=\"185\" y1=\"115\" x2=\"185\" y2=\"55\"/>\n        <line x1=\"167\" y1=\"68\" x2=\"203\" y2=\"68\"/>\n        <line x1=\"167\" y1=\"84\" x2=\"203\" y2=\"84\"/>\n        <line x1=\"167\" y1=\"100\" x2=\"203\" y2=\"100\"/>\n      </g>\n      <!-- 反射綠光箭頭 -->\n      <path d=\"M 138,96 L 138,40\" stroke=\"#1e8e54\" stroke-width=\"4\"/>\n      <polygon points=\"138,34 132,45 144,45\" fill=\"#1e8e54\"/>\n      <text x=\"138\" y=\"135\" text-anchor=\"middle\" font-family=\"Noto Sans TC, sans-serif\" font-size=\"11.5\" font-weight=\"700\" fill=\"#1e8e54\">光程改變 → 反射「綠光」（乾掉即復原）</text>\n    </g>\n  </svg>\n</div>\n",
        "requiredClues": [
          "c8-structural-color"
        ],
        "paragraphs": [
          "把摩爾佛蝶翅膀放到電子顯微鏡下放大一萬倍，你會看到令人屏息的奇景。",
          "[[c8-structural-color|它的翅膀裡根本沒有一滴藍色色素，而是靠表面一層層像微小聖誕樹般的奈米鱗片結構，精準把陽光裡的藍光波段放大反射出來，這叫做「結構色」]]。",
          "[[c8-decoy-rain|這些奈米紋路同時也有超強防水效果，雨滴落在翅膀上會滾成水珠滑落，不會把蝴蝶淋重]]。"
        ],
        "clues": {
          "c8-structural-color": {
            "label": "無藍色素・奈米鱗片「結構色」",
            "summary": "靠奈米級層狀鱗片結構只放大反射藍光，稱為結構色。",
            "feedback": "收下核心光學知識！沒有顏料也能閃出最純粹的藍光，大自然真是頂級奈米工程師！"
          },
          "c8-decoy-rain": {
            "label": "奈米結構超強防水",
            "summary": "雨滴會滾落不會淋濕翅膀。",
            "isDecoy": true,
            "decoyMsg": "這個防水功能超酷的！但還沒解釋「耀眼藍色是怎麼產生的」喔，看看上面那一段。"
          }
        }
      },
      {
        "id": "doc-8-3",
        "tabLabel": "檔案三｜校刊錯誤報導",
        "docType": "校園科學小報草稿",
        "docDate": "2026-09-15 校稿前",
        "author": "小記者 凱凱",
        "taskType": "contradiction",
        "taskTitle": "第一步：點出校刊草稿裡「寫錯實驗結果」的那一句！第二步：用夾板證據幫小記者更正。",
        "hint": "提示：看看小記者是不是誤以為「藍色顏料被溶掉、再也變不回來」了？",
        "diagram": "",
        "requiredClues": [
          "c8-wrong-report"
        ],
        "contradictTarget": "c8-wrong-report",
        "contradictProofId": "c8-no-dye",
        "contradictPrompt": "幸好趕在校刊印出來前抓到了！快選出直接推翻這句錯誤報導的實驗證據卡：",
        "contradictOptions": [
          "c8-no-dye",
          "c8-structural-color"
        ],
        "contradictSuccessMsg": "🎯 校稿成功！酒精根本沒有洗掉藍色顏料，衛生紙是白的、乾掉後翅膀也完好變回寶藍色！",
        "contradictWrongMsg": "再比對一下，這句話說「顏料溶解、再也變不回來」，用小傑「白紙沒染色且乾掉就恢復」的實測證據最能直接打臉喔！",
        "paragraphs": [
          "【校園科學快報】本週自然教室出現了變色蝴蝶大驚奇！",
          "[[c8-decoy-lab|五年級的小傑在老師指導下，使用已自然脫落的標本碎片進行安全觀察實驗]]。",
          "不過好可惜，[[c8-wrong-report|酒精把翅膀上的藍色染料全部溶解洗掉了，害得蝴蝶翅膀變成青綠色之後就再也變不回原來的寶藍色]]。"
        ],
        "clues": {
          "c8-wrong-report": {
            "label": "錯寫：藍色染料被溶掉變不回來",
            "summary": "校刊誤稱酒精溶解了藍色染料且無法復原。",
            "feedback": "抓到錯誤報導了！快拿出實驗紀錄證據幫校刊修正！"
          },
          "c8-decoy-lab": {
            "label": "使用脫落碎片安全實驗",
            "summary": "在老師指導下用脫落碎片實驗。",
            "isDecoy": true,
            "decoyMsg": "這句是對的，做自然觀察確實要愛護標本與生命喔！找下一句寫錯變色原因的地方。"
          }
        }
      },
      {
        "id": "doc-8-4",
        "tabLabel": "檔案四｜最終推理",
        "docType": "光學小偵探結案考",
        "docDate": "2026-09-15",
        "author": "林博士的提問",
        "taskType": "deduce",
        "taskTitle": "最後推理！既然翅膀上沒有藍顏料，為什麼「滴入透明酒精」填進奈米縫隙時，反射出來的光會從寶藍變成青綠，等酒精乾掉（縫隙變回空氣）又變回寶藍？",
        "hint": "提示：看看檔案二的光學圖解！縫隙裡原本是「空氣」，換成「液體」之後，改變了光線在縫隙裡走的什麼？",
        "diagram": "",
        "requiredClues": [],
        "paragraphs": [
          "林博士笑著稱讚小傑：「你做了一個跟大學物理實驗室一模一樣的經典實驗！」",
          "透明的酒精本身沒有綠色，翅膀本身也沒有藍顏料。那麼，讓顏色從藍變綠、又從綠變回藍的真正魔法是什麼呢？"
        ],
        "deduceQuestion": "最正確的科學解釋是哪一個？",
        "deduceOptions": [
          {
            "label": "A. 酒精填滿奈米縫隙取代空氣，改變了光線折射與干涉的波長，所以反射出綠光；揮發後變回空氣就恢復藍光",
            "correct": true,
            "explain": "完全正解！結構色取決於奈米縫隙寬度與裡頭介質（空氣 vs 液體）的折射率。換成酒精改變了光程，反射色便偏移到綠色；酒精一揮發就神奇復原！"
          },
          {
            "label": "B. 因為透明酒精遇上蝴蝶翅膀會發生化學爆炸，製造出綠色的銅鏽",
            "correct": false,
            "explain": "如果產生化學變化變成銅鏽，酒精乾掉後就變不回原本的寶藍色了喔！"
          },
          {
            "label": "C. 因為酒精讓溫度下降，蝴蝶鱗片冷得發抖所以變成綠色",
            "correct": false,
            "explain": "這不是因為冷喔！關鍵在於液體填進原本充滿空氣的奈米縫隙，改變了光線的折射與干涉。"
          }
        ]
      }
    ],
    "epilogue": {
      "title": "不褪色的奈米寶石翅膀！",
      "body": "更正完校刊草稿後，全班同學都跑來圍觀這場「無色酒精變出青綠翅膀」的光學魔術！\n\n原來，一般顏料曬久了太陽容易褪色，但摩爾佛蝶的「結構色」是靠物理上的奈米幾何形狀反射特定色光，只要奈米結構沒有被壓扁破壞，過了一百年依然像剛羽化一樣閃耀寶藍光澤！現在許多科學家正模仿這種蝴蝶翅膀，設計不需化學染料就能變色的環保電子紙與防偽鈔票技術呢！",
      "discussionPrompts": [
        "你在生活裡看過哪些「本身沒有顏料，卻會隨角度閃出彩色光澤」的東西？（提示：肥皂泡泡、光碟片、孔雀羽毛或油漬！）",
        "如果你是未來的發明家，想把這種「永遠不褪色、也不用化學染料」的結構色用在什麼物品上？"
      ],
      "scienceNoteTitle": "真實科學彩蛋：台灣也有閃耀「結構色」的蝴蝶！",
      "scienceNote": "不只南美洲的摩爾佛蝶，台灣山林裡常見的「琉璃翠鳳蝶」、「烏鴉鳳蝶」和「紫斑蝶」，翅膀上在陽光下會隨角度閃出藍紫或翠綠光澤的鱗片，全都是「結構色（光的干涉）」的傑作！下次走步道看到蝴蝶在陽光下閃閃發亮，仔細看看牠們隨角度變換的夢幻色彩吧！",
      "keywords": "結構色 · 奈米鱗片 · 光的干涉 · 仿生科技"
    }
  },
  {
    "id": "ARCHIVE-009",
    "code": "ARCHIVE-009",
    "category": "科普觀察",
    "title": "消失在正午的日晷影子",
    "difficulty": "挑戰・壓軸大案",
    "stars": 3,
    "themeIcon": "☀️",
    "curiosityTag": "台灣地理・天文時鐘鎖",
    "readTime": "約 6 分鐘",
    "teaser": "夏至那天在嘉義北回歸線太陽館，廣場直立石柱的影子竟然憑空消失！但同一刻台北表哥拍到的旗桿卻還有影子，而且小晴的手錶還走快了……",
    "stages": [
      {
        "id": "doc-9-1",
        "tabLabel": "檔案一｜嘉義明信片",
        "docType": "夏至現場明信片",
        "docDate": "2026-06-21 夏至",
        "author": "小晴（嘉義水上）",
        "taskType": "highlight",
        "taskTitle": "讀讀明信片，點出描述「嘉義太陽館廣場上出現了什麼神奇現象」的那一句！",
        "hint": "提示：找找看寫著「夏至那天」石柱影子怎麼樣的那句話！",
        "diagram": "",
        "requiredClues": [
          "c9-no-shadow"
        ],
        "paragraphs": [
          "表哥你好！我們全家今天開車來嘉義水上鄉的「北回歸線太陽館」玩，太陽大到眼睛都快睜不開了！",
          "[[c9-decoy-ice|我們剛在廣場旁邊買了古早味冰棒，不到三分鐘就開始滴水啦]]。",
          "剛剛竟然拍到超扯的一幕——[[c9-no-shadow|在夏至（6 月 21 日）這一天，站在北回歸線標誌旁的直立石柱，地上竟然完全沒有影子，像被太陽一口吃掉一樣]]！你快看看台北的旗桿是不是也沒影子？"
        ],
        "clues": {
          "c9-no-shadow": {
            "label": "夏至嘉義石柱「立竿無影」",
            "summary": "6/21 夏至當天，嘉義水上北回歸線旁的直立石柱影子完全消失。",
            "feedback": "太神奇了！怎麼可能大太陽底下反而完全沒有影子？翻開下一份天文館資料找答案！"
          },
          "c9-decoy-ice": {
            "label": "冰棒三分鐘就融化",
            "summary": "天氣炎熱冰棒很快滴水。",
            "isDecoy": true,
            "decoyMsg": "夏至天氣的確超級熱！不過這題要找出的是「石柱影子發生了什麼神奇現象」喔。"
          }
        }
      },
      {
        "id": "doc-9-2",
        "tabLabel": "檔案二｜太陽仰角圖",
        "docType": "天文館展覽看板",
        "docDate": "北回歸線特展",
        "author": "天文館解說員",
        "taskType": "highlight",
        "taskTitle": "對照太陽仰角圖，找出「為什麼嘉義沒影子、同一刻台北卻還有短短朝北影子」的科學原因！",
        "hint": "提示：找找看寫著「北緯 23.5 度」、「頭頂 90 度直射」和「台北更偏北」的那一句！",
        "diagram": "\n<div class=\"artifact-wrap\">\n  <svg viewBox=\"0 0 640 240\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"夏至正午嘉義北回歸線與台北太陽仰角對照圖\" style=\"width:100%;height:auto;display:block;border-radius:10px;background:#fcf7ea;border:1.5px solid #c9b896;\">\n    <rect x=\"0\" y=\"0\" width=\"640\" height=\"40\" fill=\"#f7e7c1\"/>\n    <text x=\"22\" y=\"26\" font-family=\"Noto Sans TC, sans-serif\" font-size=\"14\" font-weight=\"700\" fill=\"#6b4b0e\">天文館觀測圖・夏至（6/21）正午 12:00 太陽仰角對照</text>\n\n    <!-- 左側：嘉義水上（北緯 23.5°） -->\n    <g transform=\"translate(26, 54)\">\n      <rect x=\"0\" y=\"0\" width=\"276\" height=\"166\" rx=\"10\" fill=\"#fffdf7\" stroke=\"#d4b982\" stroke-width=\"1.5\"/>\n      <text x=\"138\" y=\"22\" text-anchor=\"middle\" font-family=\"Noto Sans TC, sans-serif\" font-size=\"12.5\" font-weight=\"700\" fill=\"#9e2a2b\">嘉義水上（北回歸線 23.5°N）</text>\n      <!-- 太陽正上方 -->\n      <circle cx=\"138\" cy=\"54\" r=\"14\" fill=\"#f5b041\"/>\n      <!-- 垂直光線 -->\n      <line x1=\"138\" y1=\"72\" x2=\"138\" y2=\"102\" stroke=\"#e67e22\" stroke-width=\"2.5\" stroke-dasharray=\"4,3\"/>\n      <polygon points=\"138,106 133,98 143,98\" fill=\"#e67e22\"/>\n      <!-- 地面與立柱 -->\n      <line x1=\"36\" y1=\"146\" x2=\"240\" y2=\"146\" stroke=\"#8a7a68\" stroke-width=\"2.5\"/>\n      <rect x=\"132\" y=\"108\" width=\"12\" height=\"38\" fill=\"#5f5041\"/>\n      <text x=\"138\" y=\"161\" text-anchor=\"middle\" font-family=\"Noto Sans TC, sans-serif\" font-size=\"11.5\" font-weight=\"700\" fill=\"#9e2a2b\">仰角 90° 正直射 → 立竿無影！</text>\n    </g>\n\n    <!-- 右側：台北（北緯 25°） -->\n    <g transform=\"translate(338, 54)\">\n      <rect x=\"0\" y=\"0\" width=\"276\" height=\"166\" rx=\"10\" fill=\"#fffdf7\" stroke=\"#c9b896\" stroke-width=\"1.5\"/>\n      <text x=\"138\" y=\"22\" text-anchor=\"middle\" font-family=\"Noto Sans TC, sans-serif\" font-size=\"12.5\" font-weight=\"700\" fill=\"#274463\">台北（北緯 25.0°N，較偏北）</text>\n      <!-- 太陽稍偏南 -->\n      <circle cx=\"110\" cy=\"54\" r=\"14\" fill=\"#f5b041\"/>\n      <!-- 微斜光線 -->\n      <line x1=\"118\" y1=\"68\" x2=\"144\" y2=\"104\" stroke=\"#e67e22\" stroke-width=\"2.5\" stroke-dasharray=\"4,3\"/>\n      <polygon points=\"146,107 138,102 146,97\" fill=\"#e67e22\"/>\n      <!-- 地面、立柱與朝北短短影子 -->\n      <line x1=\"36\" y1=\"146\" x2=\"240\" y2=\"146\" stroke=\"#8a7a68\" stroke-width=\"2.5\"/>\n      <rect x=\"136\" y=\"108\" width=\"12\" height=\"38\" fill=\"#5f5041\"/>\n      <rect x=\"148\" y=\"143\" width=\"28\" height=\"5\" rx=\"2\" fill=\"#4a5a6a\"/>\n      <text x=\"198\" y=\"139\" font-family=\"Noto Sans TC, sans-serif\" font-size=\"10.5\" font-weight=\"700\" fill=\"#274463\">朝北短影</text>\n      <text x=\"138\" y=\"161\" text-anchor=\"middle\" font-family=\"Noto Sans TC, sans-serif\" font-size=\"11.5\" font-weight=\"700\" fill=\"#274463\">仰角約 88.5° → 仍有短短影子</text>\n    </g>\n  </svg>\n</div>\n",
        "requiredClues": [
          "c9-tropic-90"
        ],
        "paragraphs": [
          "地球自轉軸傾斜了約 23.5 度，讓太陽每年在南北回歸線之間來回移動。",
          "[[c9-tropic-90|嘉義水上正好位在北緯 23.5 度的北回歸線上，每年夏至正午太陽會精準來到頭頂正上方 90 度直射，造成「立竿無影」；而台北在更北邊的北緯 25 度，太陽光稍微從南方斜照，所以仍會留下短短朝北的影子]]。",
          "[[c9-decoy-winter|到了十二月冬至那天，太陽移到南回歸線，台灣正午的影子就會變得一年中最長]]。"
        ],
        "clues": {
          "c9-tropic-90": {
            "label": "北回歸線 23.5°N 夏至正午直射 90°",
            "summary": "夏至正午太陽在嘉義正頭頂 90° 無影；台北較北故有短影。",
            "feedback": "豁然開朗！原來不是太陽吃掉影子，而是影子正好躲在石柱自己的正下方！"
          },
          "c9-decoy-winter": {
            "label": "冬至影子一年中最長",
            "summary": "冬至太陽在南回歸線，台灣影子最長。",
            "isDecoy": true,
            "decoyMsg": "這是很棒的冬至對比知識，但我們要找的是「夏至嘉義沒影子、台北有短影」的原因喔！"
          }
        }
      },
      {
        "id": "doc-9-3",
        "tabLabel": "檔案三｜手錶對話紀錄",
        "docType": "表兄妹手機訊息",
        "docDate": "2026-06-21 下午",
        "author": "小晴與台北表哥",
        "taskType": "highlight",
        "taskTitle": "太陽館的「無影紀念章機器」需要輸入正確的標準時刻！點出揭曉小晴手錶誤差的那一句！",
        "hint": "提示：看看小晴拍完無影照時，她的手錶顯示幾點、又快了幾分鐘！",
        "diagram": "",
        "requiredClues": [
          "c9-watch-fast"
        ],
        "paragraphs": [
          "【台北表哥】：太酷了吧！我同一時間拍學校操場旗桿，真的還有一截短短朝北的影子！對了，你當時是幾點拍到無影奇景的？",
          "【小晴】：[[c9-watch-fast|我按下快門時看我的兔子手錶顯示 12:15，結果爸爸剛才幫我對時才發現，這支錶比標準時間整整快了 15 分鐘]]！難怪我覺得肚子還沒餓呢！"
        ],
        "clues": {
          "c9-watch-fast": {
            "label": "手錶顯示 12:15（快了 15 分鐘）",
            "summary": "小晴手錶快 15 分鐘，12:15 扣掉 15 分鐘才是真正標準時刻！",
            "feedback": "算出來了！快去下一頁轉動日晷時鐘鎖，領取你的夏至無影紀念章！"
          }
        }
      },
      {
        "id": "doc-9-4",
        "tabLabel": "檔案四｜日晷時間鎖",
        "docType": "太陽館銅製日晷鎖",
        "docDate": "解鎖無影紀念章",
        "author": "互動日晷解鎖",
        "taskType": "time_lock",
        "taskTitle": "轉動下方的日晷錶盤，撥出嘉義北回歸線出現「立竿無影」的正確標準時刻！",
        "hint": "提示：小晴手錶顯示 12:15，扣掉走快的 15 分鐘，正好是太陽在正頭頂的幾點鐘？",
        "diagram": "",
        "requiredClues": [],
        "startHour": 9,
        "startMinute": 30,
        "targetHour": 12,
        "targetMinute": 0,
        "bellCount": 3,
        "submitLabel": "☀️ 確認日晷時刻",
        "doneLabel": "✓ 無影紀念章已解鎖",
        "successMsg": "☀️ 噹噹噹！正午 12:00 太陽精準來到北緯 23.5 度正頭頂！12:15 減 15 分＝12:00，立竿無影紀念章解鎖成功！",
        "wrongMsg": "目前撥在 {time}，石柱還留著影子喔！算算看：12:15 扣掉調快的 15 分鐘是多少？",
        "paragraphs": [
          "綜合夾板上的天文與時間線索：",
          "• 天文館看板：夏至「正午」太陽直射北回歸線 90 度",
          "• 小晴的訊息：拍照時手錶顯示 12:15，但錶比標準時間「快了 15 分鐘」",
          "把日晷指針撥到那個「影子完全消失」的精準時刻吧！"
        ]
      }
    ],
    "epilogue": {
      "title": "站在地球傾角 23.5 度的陽光奇蹟上！",
      "body": "日晷指針一指到 12:00，太陽館印章機「喀嚓」蓋下一枚金燦燦的夏至太陽章！\n\n原來地球並不是直挺挺地繞著太陽轉，而是像一顆微微歪頭的陀螺（傾斜 23.5 度）。這讓北緯 23.5 度的「北回歸線」成為一年之中太陽能直射到的最北界線。每年 6 月 21 日前後夏至正午（實際真太陽時因經度會微差幾分鐘），站在嘉義水上、花蓮瑞穗或豐濱的北回歸線標誌下，就能親眼見證「陽光從頭頂筆直落下、影子躲進腳底」的天文奇觀！",
      "discussionPrompts": [
        "如果地球的自轉軸完全不傾斜（變成 0 度），猜猜看地球上還會不會有春夏秋冬四季變化？",
        "如果在夏至中午 12 點，把這根石柱搬到比嘉義更南邊的「屏東恆春」，太陽會從哪個方向照過來？影子又會倒向哪一邊？"
      ],
      "scienceNoteTitle": "真實地理彩蛋：穿過台灣四個地方的神秘緯線！",
      "scienceNote": "北回歸線經過全球大多是乾燥沙漠（如撒哈拉沙漠），唯獨穿過台灣時帶來豐沛季風與翠綠山海！台灣從西到東共有四處著名的北回歸線地標：澎湖虎井嶼、嘉義水上、花蓮瑞穗（舞鶴），以及海邊的花蓮豐濱靜浦。走一趟就能橫跨熱帶與副熱帶的交界線喔！",
      "keywords": "北回歸線 · 夏至立竿無影 · 地球傾角 23.5° · 嘉義水上"
    }
  },
  {
    "id": "ARCHIVE-010",
    "code": "ARCHIVE-010",
    "category": "科普觀察",
    "title": "黑面琵鷺的跨海暗號",
    "difficulty": "挑戰・壓軸大案",
    "stars": 3,
    "themeIcon": "🦩",
    "curiosityTag": "台灣生態・候鳥密碼",
    "readTime": "約 7 分鐘",
    "teaser": "台南七股濕地迎來腳上掛著「T69」腳環的國際稀客——黑面琵鷺！可是觀鳥站的紀錄簿淋濕了，只留下一首六行詩與半張東亞季風圖……",
    "stages": [
      {
        "id": "doc-10-1",
        "tabLabel": "檔案一｜賞鳥亭六行詩",
        "docType": "木牌觀鳥筆記詩",
        "docDate": "2026-11-22 清晨",
        "author": "七股生態志工 葉老師",
        "taskType": "acrostic",
        "taskTitle": "這首賞鳥詩裡藏著黑面琵鷺的「季節與目的地密碼」！依序點出每一行的第一個字吧！",
        "hint": "提示：由上而下，把每一行「最左邊的第一個字」點出來連成一句六字密碼！",
        "diagram": "",
        "requiredClues": [
          "c10-acrostic"
        ],
        "poemLines": [
          "秋色染紅了海堤邊的芒草花，",
          "風吹過曾文溪口捲起細碎浪花，",
          "南方溫暖的魚塭藏著滿桌點心，",
          "飛越兩千公里大海終於回到家，",
          "七彩夕陽映照雪白優雅的羽翼，",
          "股股淺灘裡牠們正低頭畫水花！"
        ],
        "acrosticClue": {
          "id": "c10-acrostic",
          "label": "藏頭暗號：秋風南飛七股",
          "summary": "詩句首字直讀為「秋・風・南・飛・七・股」——秋天乘風南飛至台南七股！"
        },
        "acrosticSuccessMsg": "✨ 候鳥暗號解開了！「秋・風・南・飛・七・股」——每到秋天，黑面琵鷺就會乘風南飛回到台南七股！",
        "paragraphs": [
          "七股賞鳥亭外頭，幾百隻雪白大鳥正整齊縮起單腳打盹。志工葉老師笑說，想幫腳環「T69」補建檔案，先把木牌上這首六行賞鳥詩裡的暗號找出來！"
        ]
      },
      {
        "id": "doc-10-2",
        "tabLabel": "檔案二｜跨海季風路線",
        "docType": "東亞候鳥衛星追蹤圖",
        "docDate": "2026 年秋季通報",
        "author": "國際鳥類繫放聯盟",
        "taskType": "highlight",
        "taskTitle": "對照衛星路線圖，點出說明黑面琵鷺「搭著什麼風、從哪裡飛來台灣度冬」的關鍵句！",
        "hint": "提示：找找看寫著「東北季風」和「朝鮮半島」的那一句喔！",
        "diagram": "\n<div class=\"artifact-wrap\">\n  <svg viewBox=\"0 0 640 240\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"黑面琵鷺東亞遷徙路線與東北季風示意圖\" style=\"width:100%;height:auto;display:block;border-radius:10px;background:#ddecf2;border:1.5px solid #a6bcc7;\">\n    <rect x=\"0\" y=\"0\" width=\"640\" height=\"40\" fill=\"#274463\"/>\n    <text x=\"22\" y=\"26\" font-family=\"Noto Sans TC, sans-serif\" font-size=\"14\" font-weight=\"700\" fill=\"#fffaf0\">濕地守護站・黑面琵鷺 T69 東亞跨海遷徙路線圖</text>\n\n    <!-- 簡易陸塊：朝鮮半島繁殖地（右上） -->\n    <path d=\"M 465,58 C 510,52 548,68 538,108 C 530,132 490,126 472,102 Z\" fill=\"#d9cbb0\" stroke=\"#9e8b69\" stroke-width=\"2\"/>\n    <circle cx=\"502\" cy=\"88\" r=\"6\" fill=\"#9e2a2b\"/>\n    <text x=\"502\" y=\"74\" text-anchor=\"middle\" font-family=\"Noto Sans TC, sans-serif\" font-size=\"11.5\" font-weight=\"700\" fill=\"#2c241d\">朝鮮半島周邊（夏・繁殖）</text>\n\n    <!-- 簡易台灣島與七股濕地（左下） -->\n    <path d=\"M 192,150 C 212,135 234,158 226,192 C 218,218 192,222 182,196 C 176,178 180,160 192,150 Z\" fill=\"#bdd19c\" stroke=\"#5e7a48\" stroke-width=\"2\"/>\n    <circle cx=\"186\" cy=\"192\" r=\"7\" fill=\"#9e2a2b\"/>\n    <text x=\"112\" y=\"196\" text-anchor=\"middle\" font-family=\"Noto Sans TC, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#9e2a2b\">台南七股濕地</text>\n    <text x=\"112\" y=\"212\" text-anchor=\"middle\" font-family=\"Noto Sans TC, sans-serif\" font-size=\"10.5\" fill=\"#274463\">（秋冬度冬・全球逾半棲息）</text>\n\n    <!-- 跨海遷徙弧線 -->\n    <path d=\"M 494,94 Q 355,105 196,186\" fill=\"none\" stroke=\"#9e2a2b\" stroke-width=\"3.5\" stroke-dasharray=\"8,5\"/>\n    <polygon points=\"192,188 205,188 199,177\" fill=\"#9e2a2b\"/>\n\n    <!-- 東北季風風向標示 -->\n    <g transform=\"translate(305, 86)\">\n      <rect x=\"0\" y=\"0\" width=\"144\" height=\"44\" rx=\"8\" fill=\"#fffdf7\" stroke=\"#274463\" stroke-width=\"1.5\"/>\n      <text x=\"72\" y=\"19\" text-anchor=\"middle\" font-family=\"Noto Sans TC, sans-serif\" font-size=\"11.5\" font-weight=\"700\" fill=\"#274463\">💨 秋冬東北季風順風</text>\n      <text x=\"72\" y=\"36\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"11\" fill=\"#5f5041\">飛行約 2,000 km ↙</text>\n    </g>\n\n    <!-- 湯匙嘴特寫圖框 -->\n    <g transform=\"translate(390, 152)\">\n      <rect x=\"0\" y=\"0\" width=\"224\" height=\"72\" rx=\"8\" fill=\"#fffdf7\" stroke=\"#c9b896\" stroke-width=\"1.5\"/>\n      <text x=\"14\" y=\"22\" font-family=\"Noto Sans TC, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#2c241d\">🥄 湯匙狀黑長嘴覓食法</text>\n      <text x=\"14\" y=\"42\" font-family=\"Noto Sans TC, sans-serif\" font-size=\"11\" fill=\"#5f5041\">插進淺水左右掃動、靠觸覺感應</text>\n      <text x=\"14\" y=\"59\" font-family=\"Noto Sans TC, sans-serif\" font-size=\"11\" fill=\"#3f6a52\" font-weight=\"700\">腳環 T69 ＝ 台灣繫放跨國護照</text>\n    </g>\n  </svg>\n</div>\n",
        "requiredClues": [
          "c10-monsoon"
        ],
        "paragraphs": [
          "黑面琵鷺是全球珍貴的瀕危候鳥，而台灣竟然是全世界超過一半黑面琵鷺最愛的度冬天堂！",
          "[[c10-monsoon|每年秋冬吹起強勁的東北季風時，黑面琵鷺會順風從朝鮮半島周邊起飛，橫越兩千公里大海來到溫暖的台南七股濕地過冬]]。",
          "[[c10-decoy-spring|等隔年春天吹起西南風、天氣回暖，牠們頭頂會長出金黃色的帥氣繁殖羽，再啟程飛回北方築巢]]。"
        ],
        "clues": {
          "c10-monsoon": {
            "label": "秋冬順東北季風從朝鮮半島南飛",
            "summary": "秋冬藉東北季風順風飛行約 2,000 公里至台南七股度冬。",
            "feedback": "太棒了！候鳥不只會認路，還懂得搭「東北季風免費順風車」省體力呢！"
          },
          "c10-decoy-spring": {
            "label": "春天長出金黃繁殖羽北返",
            "summary": "春天換上金黃繁殖羽飛回北方。",
            "isDecoy": true,
            "decoyMsg": "金黃色繁殖羽超帥氣！不過這段講的是「春天回去」，我們要找的是「秋冬怎麼南飛來台灣」喔。"
          }
        }
      },
      {
        "id": "doc-10-3",
        "tabLabel": "檔案三｜濕地覓食紀錄",
        "docType": "高倍望遠鏡觀察誌",
        "docDate": "2026-11-22 傍晚",
        "author": "志工 小芸",
        "taskType": "highlight",
        "taskTitle": "黑面琵鷺常常在天色昏暗甚至晚上出門找魚吃！點出揭曉牠「不用眼睛瞄準也能抓魚」的秘密武器！",
        "hint": "提示：找找看把扁扁像「湯匙」一樣的長嘴放進水裡怎麼動的那一句！",
        "diagram": "",
        "requiredClues": [
          "c10-spoon-bill"
        ],
        "paragraphs": [
          "很多人遠遠看，常常把黑面琵鷺跟公園的白鷺鷥搞混，其實牠們的吃飯絕招完全不同。",
          "[[c10-decoy-egret|小白鷺喜歡大白天睜大眼睛盯著水面，看到魚影就快狠準地一嘴啄下去]]。",
          "黑面琵鷺可酷多了：[[c10-spoon-bill|牠把扁平如湯匙般的黑色長嘴微微張開插進淺水，左右來回掃動，靠嘴裡敏銳的觸覺一碰到魚蝦立刻合嘴夾住]]，所以就算天黑水濁也照樣吃得飽飽的！"
        ],
        "clues": {
          "c10-spoon-bill": {
            "label": "秘密武器：湯匙長嘴左右掃水觸覺",
            "summary": "把扁平湯匙嘴插水左右掃動，靠觸覺感應魚蝦（夜晚也能覓食）。",
            "feedback": "收下最後一張生態證據卡！原來黑面琵鷺連嘴巴都藏著高科技觸覺雷達！"
          },
          "c10-decoy-egret": {
            "label": "小白鷺靠視覺瞄準啄魚",
            "summary": "小白鷺白天用眼睛看準再啄魚。",
            "isDecoy": true,
            "decoyMsg": "這是小白鷺的抓魚方式喔！我們要找的是「黑面琵鷺」的獨家覓食秘密武器。"
          }
        }
      },
      {
        "id": "doc-10-4",
        "tabLabel": "檔案四｜生態守護通報台",
        "docType": "國際候鳥 T69 登錄卡",
        "docDate": "完成登錄！",
        "author": "紙隙檔案室・七股濕地站",
        "taskType": "dispatch",
        "taskTitle": "壓軸大考驗！根據夾板上的三張線索卡，替黑面琵鷺 T69 完成國際生態登錄通報！",
        "hint": "提示：回頭檢查「藏頭詩六字」、「東北季風路線圖」與「湯匙嘴掃水覓食法」。",
        "diagram": "",
        "requiredClues": [],
        "submitLabel": "📡 送出 T69 國際生態登錄",
        "doneLabel": "✓ T69 護照檔案已完成建檔",
        "successMsg": "🎯 全部正確！黑面琵鷺 T69 的跨海護照已回傳至東亞候鳥聯盟，謝謝你一起守護台灣最美的濕地貴客！",
        "paragraphs": [
          "夕陽把曾文溪口染成一片金橘色，T69 正搖著湯匙嘴準備吃晚餐。請幫志工完成最後三項登錄確認："
        ],
        "dispatchFields": [
          {
            "key": "habitat",
            "label": "① 台灣主要度冬棲地",
            "options": [
              "阿里山高海拔森林",
              "台南七股曾文溪口濕地",
              "台北大稻埕騎樓"
            ],
            "answer": "台南七股曾文溪口濕地",
            "wrongMsg": "棲地選錯囉！把第一頁藏頭詩最後兩個字再念一次：「秋・風・南・飛・七・股」！"
          },
          {
            "key": "wind",
            "label": "② 南飛來台所搭的順風",
            "options": [
              "秋冬東北季風",
              "夏季颱風眼",
              "地底暖氣流"
            ],
            "answer": "秋冬東北季風",
            "wrongMsg": "風向不對喔！翻看檔案二的衛星路線圖，秋冬從朝鮮半島吹來的是什麼季風？"
          },
          {
            "key": "tool",
            "label": "③ 夜間也能抓魚的秘密武器",
            "options": [
              "尖鉤狀老鷹嘴俯衝",
              "扁平湯匙長嘴左右掃水觸覺",
              "用腳在岸邊挖洞設陷阱"
            ],
            "answer": "扁平湯匙長嘴左右掃水觸覺",
            "wrongMsg": "再看看檔案三的望遠鏡紀錄！黑面琵鷺把像「湯匙」的嘴放進淺水裡怎麼找魚呢？"
          }
        ]
      }
    ],
    "epilogue": {
      "title": "歡迎回家，跨越兩千公里的黑面舞者！",
      "body": "送出 T69 的登錄資料後，遠方日本與韓國的鳥類研究站立刻回傳一則好消息：「太棒了！T69 已經連續第六年平安回到台灣七股過冬！」\n\n原來，鳥類志工幫獲救康復的候鳥套上寫著編號的彩色腳環（台灣繫放常以 T 開頭），就像發給牠們一本國際護照。每當有人在數千公里外用望遠鏡讀出編號，全世界的保育夥伴就知道哪一片濕地與魚塭正默默餵飽這些勇敢的小小飛行家！",
      "discussionPrompts": [
        "如果我們把台南七股的淺灘魚塭全部填平蓋高樓，對千里迢迢飛來的黑面琵鷺會造成什麼影響？",
        "你覺得在賞鳥亭觀察野生候鳥時，我們應該保持「安靜遠看」還是「大聲拍手叫牠飛起來」？為什麼？"
      ],
      "scienceNoteTitle": "真實台灣生態彩蛋：從三百隻到超過七千隻的保育奇蹟！",
      "scienceNote": "1980 年代末期，全世界記錄到的黑面琵鷺曾經只剩下不到 300 隻，差點在地球上滅絕！但在台灣（尤其是台南七股、四草與高雄茄萣）以及東亞各國數十年來守護濕地、推動生態友善魚塭後，近年全球普查數量已經突破 6,900～7,000 隻，其中超過一半每年冬天都選擇住在台灣，是國際保育界津津樂道的奇蹟！",
      "keywords": "黑面琵鷺 · 七股濕地 · 候鳥遷徙 · 觸覺覓食"
    }
  },
  {
    "id": "ARCHIVE-011",
    "code": "ARCHIVE-011",
    "category": "台灣歷史",
    "title": "北門鎖鑰的沉默大砲",
    "difficulty": "挑戰・雙重解密",
    "stars": 3,
    "themeIcon": "🏰",
    "curiosityTag": "清法戰爭・建築密碼",
    "readTime": "約 6 分鐘",
    "teaser": "淡水山丘上的「北門鎖鑰」滬尾礮臺，被好多人誤以為曾在清法戰爭開砲打敗法軍！可是一翻開 1884 年的戰報與一張門額詩籤，它竟然藏著一個天大的時間秘密……",
    "stages": [
      {
        "id": "doc-11-1",
        "tabLabel": "檔案一｜礮臺詩籤",
        "docType": "夾在導覽摺頁的詩籤",
        "docDate": "淡水古蹟探訪",
        "author": "老管理員 留紙",
        "taskType": "acrostic",
        "taskTitle": "這首六行詩藏著淡水滬尾礮臺的「鎮守名號」！把每一行的第 1 個字依序點出來解碼吧！",
        "hint": "提示：只看每一行「最左邊的第 1 個字」，由上往下連成六個字喔！",
        "diagram": "",
        "requiredClues": [
          "c11-acrostic"
        ],
        "poemLines": [
          "淡江暮色映照著安靜的草坡，",
          "水面上曾漂過遠洋艦隊的煙霧，",
          "北望山丘卻找不著高高的磚牆，",
          "門額石刻寫下光緒十二年的記憶，",
          "鎖住河口要道靜靜望著大海，",
          "鑰匙般守在淡水不讓敵艦長驅！"
        ],
        "acrosticClue": {
          "id": "c11-acrostic",
          "label": "藏頭暗號：淡水北門鎖鑰",
          "summary": "詩句首字直讀為「淡・水・北・門・鎖・鑰」，且第四行悄悄留下清朝年份線索！"
        },
        "acrosticSuccessMsg": "✨ 暗號解開了！「淡・水・北・門・鎖・鑰」——而且你有注意到第四行提到的「光緒十二年」嗎？繼續翻開下一份檔案核對年份！",
        "paragraphs": [
          "走進新北市淡水區的滬尾礮臺，石刻大門上寫著氣勢宏偉的「北門鎖鑰」四個大字，可是四座大砲座裡卻空蕩蕩的。",
          "售票亭旁的老管理員笑著塞給我們一張泛黃詩籤，說讀懂裡頭的暗號，就能解開這座礮臺和清法戰爭的真正關係！"
        ]
      },
      {
        "id": "doc-11-2",
        "tabLabel": "檔案二｜戰史與剖面圖",
        "docType": "清法戰爭海防檔案",
        "docDate": "1884–1889 年",
        "author": "淡水文史研究站",
        "taskType": "highlight",
        "taskTitle": "對照時間軸與建築剖面圖，找出 2 個關鍵證據：① 戰爭與礮臺興建的年份差 ② 礮臺怎麼藏起自己。",
        "hint": "提示：一個在講「1884 年滬尾之役」和「1886 年起興建」，另一個在講「高厚土坡」的隱蔽式設計喔！",
        "diagram": "\n<div class=\"artifact-wrap\">\n  <svg viewBox=\"0 0 640 318\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"清法戰爭滬尾之役與滬尾礮臺興建時間軸暨隱蔽式構造剖面圖\" style=\"width:100%;height:auto;display:block;border-radius:10px;background:#fcf7ea;border:1.5px solid #c9b896;\">\n    <!-- 標題列 -->\n    <rect x=\"0\" y=\"0\" width=\"640\" height=\"40\" fill=\"#e9dfc7\"/>\n    <text x=\"22\" y=\"26\" font-family=\"Noto Sans TC, sans-serif\" font-size=\"14\" font-weight=\"700\" fill=\"#2c241d\">歷史檔案圖解・清法戰爭「滬尾之役」與滬尾礮臺興建對照</text>\n\n    <!-- 上半部：時間軸 -->\n    <rect x=\"18\" y=\"52\" width=\"604\" height=\"114\" rx=\"8\" fill=\"#fffdf7\" stroke=\"#d4c5a8\" stroke-width=\"1.2\"/>\n    <text x=\"34\" y=\"73\" font-family=\"Noto Sans TC, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#7c2824\">① 關鍵時間軸（先有戰爭，還是先有這座礮臺？）</text>\n    <line x1=\"64\" y1=\"112\" x2=\"576\" y2=\"112\" stroke=\"#8a7a68\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n\n    <!-- 1884 年節點 -->\n    <circle cx=\"152\" cy=\"112\" r=\"9\" fill=\"#9e2a2b\"/>\n    <text x=\"152\" y=\"96\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"12.5\" font-weight=\"700\" fill=\"#9e2a2b\">1884 年 10 月</text>\n    <text x=\"152\" y=\"135\" text-anchor=\"middle\" font-family=\"Noto Sans TC, sans-serif\" font-size=\"11.5\" font-weight=\"700\" fill=\"#2c241d\">清法戰爭「滬尾之役」</text>\n    <text x=\"152\" y=\"151\" text-anchor=\"middle\" font-family=\"Noto Sans TC, sans-serif\" font-size=\"10.5\" fill=\"#5f5041\">孫開華等部隊於沙崙伏擊擊退法軍</text>\n\n    <!-- 箭頭差兩年 -->\n    <rect x=\"274\" y=\"97\" width=\"92\" height=\"28\" rx=\"14\" fill=\"#faebd2\" stroke=\"#c59f56\" stroke-width=\"1.2\"/>\n    <text x=\"320\" y=\"115\" text-anchor=\"middle\" font-family=\"Noto Sans TC, sans-serif\" font-size=\"11\" font-weight=\"700\" fill=\"#855b14\">戰後加強海防 →</text>\n\n    <!-- 1886 年節點 -->\n    <circle cx=\"488\" cy=\"112\" r=\"9\" fill=\"#274463\"/>\n    <text x=\"488\" y=\"96\" text-anchor=\"middle\" font-family=\"JetBrains Mono, monospace\" font-size=\"12.5\" font-weight=\"700\" fill=\"#274463\">1886 年起興建</text>\n    <text x=\"488\" y=\"135\" text-anchor=\"middle\" font-family=\"Noto Sans TC, sans-serif\" font-size=\"11.5\" font-weight=\"700\" fill=\"#2c241d\">滬尾礮臺（題字：北門鎖鑰）</text>\n    <text x=\"488\" y=\"151\" text-anchor=\"middle\" font-family=\"Noto Sans TC, sans-serif\" font-size=\"10.5\" fill=\"#5f5041\">劉銘傳籌建，約 1889 年陸續完工</text>\n\n    <!-- 下半部：建築剖面圖對照 -->\n    <g transform=\"translate(18, 178)\">\n      <rect x=\"0\" y=\"0\" width=\"294\" height=\"126\" rx=\"8\" fill=\"#faf0ee\" stroke=\"#ddb5ab\" stroke-width=\"1.2\"/>\n      <text x=\"14\" y=\"21\" font-family=\"Noto Sans TC, sans-serif\" font-size=\"11.5\" font-weight=\"700\" fill=\"#842029\">傳統露明式砲台（容易被瞄準）</text>\n      <!-- 海面與軍艦砲線 -->\n      <rect x=\"10\" y=\"92\" width=\"110\" height=\"22\" fill=\"#bdd6e2\"/>\n      <polygon points=\"22,92 86,92 78,104 28,104\" fill=\"#4f5b66\"/>\n      <line x1=\"76\" y1=\"84\" x2=\"180\" y2=\"52\" stroke=\"#9e2a2b\" stroke-width=\"2\" stroke-dasharray=\"5,3\"/>\n      <polygon points=\"184,51 175,49 178,57\" fill=\"#9e2a2b\"/>\n      <!-- 高聳磚牆暴露砲身 -->\n      <rect x=\"184\" y=\"42\" width=\"66\" height=\"60\" fill=\"#b86b52\"/>\n      <rect x=\"168\" y=\"34\" width=\"24\" height=\"8\" rx=\"2\" fill=\"#3a332e\"/>\n      <line x1=\"120\" y1=\"102\" x2=\"282\" y2=\"102\" stroke=\"#8a7a68\" stroke-width=\"2\"/>\n      <text x=\"147\" y=\"119\" text-anchor=\"middle\" font-family=\"Noto Sans TC, sans-serif\" font-size=\"10.2\" fill=\"#7c2824\">牆高醒目 → 敵艦遠看就是清楚靶心</text>\n    </g>\n\n    <g transform=\"translate(328, 178)\">\n      <rect x=\"0\" y=\"0\" width=\"294\" height=\"126\" rx=\"8\" fill=\"#edf4ee\" stroke=\"#9ebfa9\" stroke-width=\"1.2\"/>\n      <text x=\"14\" y=\"21\" font-family=\"Noto Sans TC, sans-serif\" font-size=\"11.5\" font-weight=\"700\" fill=\"#234f36\">② 滬尾礮臺「隱蔽式」覆土設計</text>\n      <!-- 海面與飛過頭頂的砲彈線 -->\n      <rect x=\"10\" y=\"92\" width=\"90\" height=\"22\" fill=\"#bdd6e2\"/>\n      <polygon points=\"18,92 74,92 67,104 24,104\" fill=\"#4f5b66\"/>\n      <line x1=\"68\" y1=\"80\" x2=\"245\" y2=\"44\" stroke=\"#2e6b48\" stroke-width=\"2\" stroke-dasharray=\"5,3\"/>\n      <polygon points=\"250,43 241,41 243,49\" fill=\"#2e6b48\"/>\n      <!-- 高厚土坡遮蔽 -->\n      <path d=\"M 100,102 L 154,52 L 194,52 L 194,102 Z\" fill=\"#8f9e6d\" stroke=\"#5e6b42\" stroke-width=\"1.5\"/>\n      <!-- 藏在低處的兵房彈藥庫與後膛砲 -->\n      <rect x=\"194\" y=\"64\" width=\"38\" height=\"38\" fill=\"#d9cbb0\" stroke=\"#7c6e58\"/>\n      <text x=\"213\" y=\"87\" text-anchor=\"middle\" font-family=\"Noto Sans TC, sans-serif\" font-size=\"8.5\" fill=\"#4a3d31\">兵房</text>\n      <rect x=\"232\" y=\"54\" width=\"34\" height=\"48\" fill=\"#c7b99e\" stroke=\"#7c6e58\"/>\n      <text x=\"249\" y=\"82\" text-anchor=\"middle\" font-family=\"Noto Sans TC, sans-serif\" font-size=\"8.5\" fill=\"#4a3d31\">砲座</text>\n      <rect x=\"220\" y=\"48\" width=\"22\" height=\"6\" rx=\"2\" fill=\"#2c241d\" transform=\"rotate(-14 230 51)\"/>\n      <line x1=\"100\" y1=\"102\" x2=\"282\" y2=\"102\" stroke=\"#5e6b42\" stroke-width=\"2\"/>\n      <text x=\"147\" y=\"119\" text-anchor=\"middle\" font-family=\"Noto Sans TC, sans-serif\" font-size=\"10.2\" fill=\"#234f36\">土坡遮蔽低處砲座 → 敵艦很難瞄準！</text>\n    </g>\n  </svg>\n</div>\n",
        "requiredClues": [
          "c11-year-1886",
          "c11-hidden-design"
        ],
        "paragraphs": [
          "[[c11-decoy-courbet|1884 年清法戰爭期間，法軍遠東艦隊由孤拔將軍指揮，在基隆與淡水外海不斷發動攻擊與封鎖]]。",
          "[[c11-year-1886|當年 10 月的「滬尾之役」（光緒 10 年），清軍提督孫開華等部隊與地方鄉勇靠著沙崙樹叢伏擊擊退法軍；而眼前的滬尾礮臺，其實是戰後劉銘傳為了亡羊補牢，才在 1886 年（光緒 12 年）起聘請德國工程師興建的新式砲台]]。",
          "它和傳統城堡很不一樣：[[c11-hidden-design|外圍築起高厚的覆土斜坡、把兵房、彈藥庫和砲座都藏進低處，讓海上敵艦遠看很難直接瞄準，這就是「隱蔽式」防禦設計]]。"
        ],
        "clues": {
          "c11-year-1886": {
            "label": "1884 戰爭在先・1886 礮臺在後",
            "summary": "1884 年滬尾之役靠沙崙伏擊戰退敵；滬尾礮臺是戰後 1886 年起才興建。",
            "feedback": "收下最重要的歷史時間卡！原來「光緒十二年」就是 1886 年，足足晚了兩年呢！"
          },
          "c11-hidden-design": {
            "label": "隱蔽式高厚覆土設計",
            "summary": "用高厚土坡遮掩低處砲座、兵房與彈藥庫，防止敵艦輕易瞄準。",
            "feedback": "好聰明的工程智慧！難怪從淡水河邊往上看，根本不太看得出這裡藏著一座大砲台！"
          },
          "c11-decoy-courbet": {
            "label": "孤拔艦隊封鎖基隆淡水",
            "summary": "法軍孤拔將軍率艦隊在基隆與淡水外海封鎖攻擊。",
            "isDecoy": true,
            "decoyMsg": "這是清法戰爭的真實背景喔！不過這頁要找的是「戰爭與礮臺興建的年份差」以及「土坡隱蔽設計」那兩句。"
          }
        }
      },
      {
        "id": "doc-11-3",
        "tabLabel": "檔案三｜烏龍導覽單",
        "docType": "遊客自製部落格列印稿",
        "docDate": "2026-12-01",
        "author": "熱心網友 小蔡",
        "taskType": "contradiction",
        "taskTitle": "第一步：點出這篇部落格裡「跟歷史時間軸打架」的那一句烏龍！第二步：挑出證據卡拆穿它。",
        "hint": "提示：看看網友是不是把「1884 年打法軍的戰役」和「這座滬尾礮臺」混在一起了？",
        "diagram": "",
        "requiredClues": [
          "c11-myth"
        ],
        "contradictTarget": "c11-myth",
        "contradictProofId": "c11-year-1886",
        "contradictPrompt": "抓到超多人常搞混的歷史誤會了！快從夾板選出直接拆穿它的時間證據卡：",
        "contradictOptions": [
          "c11-year-1886",
          "c11-hidden-design",
          "c11-acrostic"
        ],
        "contradictSuccessMsg": "🎯 完美破案！滬尾礮臺是 1886 年戰後才動工興建的新式砲台，不可能在 1884 年開砲打法軍！真正守住淡水的是岸邊與林投樹叢裡的伏擊戰！",
        "contradictWrongMsg": "這張線索還沒辦法直接證明「1884 年時礮臺還沒蓋好」喔！快挑出寫著 1884 與 1886 年份對照的那張卡！",
        "paragraphs": [
          "淡水半日遊必去！我這次站在滬尾礮臺裡面拍了好多超帥的照片！",
          "[[c11-decoy-hill|礮臺四周綠樹成蔭，走進厚牆底下的兵房甬道裡，即使大熱天也感覺特別涼快]]。",
          "不過聽朋友說，[[c11-myth|1884 年清法戰爭打來時，孫開華將軍就是站在這座「北門鎖鑰」滬尾礮臺上，指揮英國阿姆斯壯大砲把登陸淡水沙崙的法軍直接轟回海裡]]，難怪今天裡面只剩空砲座！"
        ],
        "clues": {
          "c11-myth": {
            "label": "誤傳：1884 年靠滬尾礮臺轟退法軍",
            "summary": "部落格誤稱 1884 年清法戰爭時孫開華就在這座礮臺指揮大砲轟退法軍。",
            "feedback": "太犀利了！這可是連許多大人都會搞混的經典誤會，快拿出證據卡替它更正！"
          },
          "c11-decoy-hill": {
            "label": "綠樹成蔭甬道涼快",
            "summary": "厚牆甬道遮蔭涼爽，適合散步參觀。",
            "isDecoy": true,
            "decoyMsg": "這句遊記描述得很貼切喔！破綻在下面那句講到「1884 年站在這座礮臺轟退法軍」的說法。"
          }
        }
      },
      {
        "id": "doc-11-4",
        "tabLabel": "檔案四｜1886 海防規劃桌",
        "docType": "臺灣巡撫海防核定單",
        "docDate": "1886 年（光緒 12 年）",
        "author": "紙隙檔案室・劉銘傳總辦桌",
        "taskType": "dispatch",
        "taskTitle": "穿越回 1886 年幫劉銘傳完成滬尾礮臺核定單！依據夾板上的三份證據，蓋下正確的設計與歷史欄位！",
        "hint": "提示：回頭核對「藏頭詩六字」、「土坡隱蔽剖面圖」與「1884 戰後 1886 興建」的時間線。",
        "diagram": "",
        "requiredClues": [],
        "submitLabel": "🏛️ 蓋印核准・興建北門鎖鑰",
        "doneLabel": "✓ 滬尾礮臺設計案已核定",
        "successMsg": "🎯 全數核對正確！你親手把「北門鎖鑰」的正確歷史與隱蔽建築設計印進了淡水檔案冊！",
        "paragraphs": [
          "桌上鋪著嶄新的淡水河口海防藍圖。經歷過 1884 年清法戰爭的驚險勝利後，請幫巡撫劉銘傳確認這三項關鍵決定："
        ],
        "dispatchFields": [
          {
            "key": "plaque",
            "label": "① 門額石刻題字",
            "options": [
              "北門鎖鑰",
              "南灣明珠",
              "東港燈塔"
            ],
            "answer": "北門鎖鑰",
            "wrongMsg": "題字不對喔！翻回檔案一，把藏頭詩最後四個字連起來讀一遍：「北・門・鎖・鑰」！"
          },
          {
            "key": "design",
            "label": "② 防止敵艦瞄準的構造",
            "options": [
              "蓋成高高顯眼的紅色大塔樓",
              "築起高厚土坡、把砲座藏進低處的隱蔽式設計",
              "直接搭在沒有遮蔽的平緩沙灘上"
            ],
            "answer": "築起高厚土坡、把砲座藏進低處的隱蔽式設計",
            "wrongMsg": "這樣反而容易變成海上軍艦的大靶心！再看一眼檔案二的剖面圖吧！"
          },
          {
            "key": "era",
            "label": "③ 礮臺的正確興建背景",
            "options": [
              "1884 年清法戰爭前早已完工、直接轟沉法軍艦隊",
              "1884 年滬尾之役戰後，劉銘傳於 1886 年起加強海防興建",
              "1635 年安平古堡工匠順手多蓋的倉庫"
            ],
            "answer": "1884 年滬尾之役戰後，劉銘傳於 1886 年起加強海防興建",
            "wrongMsg": "時間搞混囉！記住我們剛破解的烏龍——它是 1884 年戰後，才從 1886 年起興建的喔！"
          }
        ]
      }
    ],
    "epilogue": {
      "title": "沉默卻強大的「北門鎖鑰」！",
      "body": "揭曉答案後，網友小蔡驚呼：「原來我一直以為大砲轟走法軍的是這裡，難怪石門刻著『光緒十二年』！」\n\n事實上，1884 年清法戰爭「滬尾之役」時，淡水原本的舊土壘砲台簡陋又在戰前多遭艦砲破壞，清軍能贏下這場在台少見的陸上大捷，靠的是孫開華等部隊、團練與鄉勇在沙崙樹叢裡奮勇伏擊。戰後，臺灣首任巡撫劉銘傳深深明白不能只靠運氣，才在 1886 年（光緒 12 年）起聘請德國工程師規劃、引進英國製阿姆斯壯後膛砲，打造出隱身土坡後的新式滬尾礮臺（約 1889 年陸續完工）。\n\n雖然這座礮臺後來沒有再對法國軍艦開過一砲，原始大砲也多已在日治時期拆除，但它卻靜靜見證了台灣走向海防現代化的轉捩點——下次去淡水走進涼爽的兵房甬道時，記得抬頭看看那四個沉穩的「北門鎖鑰」大字喔！",
      "discussionPrompts": [
        "打贏一場仗卻還是立刻花力氣加強新礮臺，你覺得劉銘傳是太擔心，還是想得很遠？生活裡有沒有類似「先做好準備」的例子？",
        "為什麼把礮臺「藏在土坡後面」反而比「蓋得高大威風」更安全？如果讓你設計一座保護家園的秘密基地，你會怎麼藏？"
      ],
      "scienceNoteTitle": "真實歷史與軍事科技彩蛋：什麼是「後膛砲」？",
      "scienceNote": "早期的老式大砲多半是「前膛砲」，砲兵得冒險站到砲口前面塞火藥跟砲彈，又慢又危險；滬尾礮臺引進的英國製「阿姆斯壯後膛砲」改從砲身後方裝填，不但裝彈速度快得多、射程與準確度提升，砲兵也能躲在厚實掩體後方操作。加上外牆刻意以覆土斜坡遮掩，成為台灣清法戰爭後海防現代化最具代表性的國定古蹟之一！",
      "keywords": "滬尾礮臺 · 清法戰爭 · 滬尾之役 · 劉銘傳 · 北門鎖鑰"
    }
  }
];
