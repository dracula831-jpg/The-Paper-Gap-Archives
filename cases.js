// ==========================================================================
// 紙隙檔案室 (The Paper-Gap Archives) - 獨立案件資料庫 (cases.js)
// 在 window.CASE_DATA 陣列末端新增物件，大廳就會自動長出新的案件資料夾！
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
        }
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
    }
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
        ]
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
    }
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
        ]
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
        ]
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
    }
  }
];
