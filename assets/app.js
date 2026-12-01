/* 第二课互动脚本（语言单独成版）
   修改课程文字请编辑 CONTENT 对象，修改视觉样式请编辑 style.css。
   无账号、无数据上传、无本地持久化：模拟状态仅在当前页面内存中。
*/
(()=>{
'use strict';
const LOCALE="zh-TW";
const CONTENT={
  "brand": "樂齡數位生活學堂",
  "brandSub": "生活情境互動學習 · 第二課",
  "skip": "跳轉到主要內容",
  "contrast": "高對比",
  "normalContrast": "標準配色",
  "speech": "朗讀本頁",
  "stopSpeech": "停止朗讀",
  "speechUnsupported": "當前瀏覽器不支持語音朗讀。",
  "eyebrow": "第二課 · 隱私保護",
  "title": "林阿姨的手機裡，哪些事情要保密？",
  "subtitle": "家人合照、社區群組、陌生好友和手機權限——陪林阿姨解決四件生活小事，練習在分享前多想一步。",
  "chips": [
    "約45分鐘",
    "5個學習環節",
    "虛構生活故事",
    "無須登入"
  ],
  "navTitle": "今天的學習路線",
  "nav": [
    "認識隱私小故事",
    "哪些資料要保護",
    "四個生活判斷",
    "試試手機隱私設定",
    "守護隱私小測驗"
  ],
  "navTime": [
    "5分鐘",
    "10分鐘",
    "12分鐘",
    "10分鐘",
    "8分鐘"
  ],
  "teacherTitle": "帶課老師注意",
  "teacherDesc": "所有人物與對話均為虛構。建議先讓長者口頭表達，再點選作答。不得索取學員的真實地址、密碼、驗證碼、就醫資料或私人照片。",
  "progress": "課程位置",
  "part": "環節",
  "previous": "上一環節",
  "next": "進入下一環節",
  "correctLabel": "回答正確",
  "wrongLabel": "想一想",
  "friend": "林阿姨",
  "introTitle": "今天的林阿姨，遇到了四個“分享之前”的問題",
  "introLead": "上完第一課，林阿姨已經學會遇到陌生消息先核實。今天她開始用手機分享照片、參加群組，也發現“方便”和“保護隱私”有時候要一起考慮。",
  "introTiles": [
    [
      "上午 · 家庭合照",
      "拍到孫子和家門口，想放到公開相簿。"
    ],
    [
      "中午 · 社區群組",
      "鄰居問她能不能公佈活動報名名單。"
    ],
    [
      "下午 · 陌生好友",
      "一個不認識的人要加入她的聊天好友。"
    ],
    [
      "晚上 · 手機應用",
      "一個手電筒應用要求讀取通訊錄。"
    ]
  ],
  "introTipTitle": "今天的隱私口訣",
  "introTip": "先看內容 → 想想對象 → 確認同意 → 再來分享。能少給的資料，就少給。",
  "introActivity": "課堂聊一聊：你平常會把旅遊照片分享給誰？分享時有沒有發現照片中出現別人、門牌或車牌？不必展示真實照片。",
  "cardsTitle": "有些資料，適合先保護起來",
  "cardsLead": "下面有六張生活小卡片。請判斷：在公開群組或陌生網站裡，這項內容是否需要謹慎保護？可以逐張點選練習。",
  "cardsCount": "已判斷",
  "protect": "需要謹慎保護",
  "general": "通常可一般分享",
  "cards": [
    {
      "icon": "⌂",
      "title": "家裡的詳細住址",
      "desc": "照片中拍到了自家門牌和完整地址。",
      "kind": "private",
      "why": "完整住址可以關聯特定家庭，可能帶來上門騷擾或安全風險。公開前應遮蓋。"
    },
    {
      "icon": "☎",
      "title": "家人的手機號碼",
      "desc": "有人要你把全家聯絡方式發到公開群組。",
      "kind": "private",
      "why": "電話號碼可能聯絡到特定個人，不能因為是親友就代替他們同意公開。"
    },
    {
      "icon": "☁",
      "title": "明天天氣晴朗",
      "desc": "只是分享天氣預報，沒有指向特定人。",
      "kind": "public",
      "why": "一般天氣資訊本身通常不包含可識別個人的資料，可以正常交流。"
    },
    {
      "icon": "♡",
      "title": "醫院復診提醒截圖",
      "desc": "截圖顯示姓名、日期、看診科別與編號。",
      "kind": "private",
      "why": "醫療相關資料可能十分敏感，轉發前要隱藏姓名、編號及其他可識別內容。"
    },
    {
      "icon": "◉",
      "title": "孫子的正面照片",
      "desc": "面容清晰，可以辨識是哪位孩子。",
      "kind": "private",
      "why": "人臉可能識別特定個人，尤其涉及兒童，應先徵求本人及適當監護人同意。"
    },
    {
      "icon": "♧",
      "title": "社區公園開放時間",
      "desc": "是公開公告的開放時間，沒有個人資料。",
      "kind": "public",
      "why": "已公開的場所資訊通常可交流，但仍需注意公告來源與日期。"
    }
  ],
  "cardsTip": "這項練習討論的是「公開發布前是否要謹慎」，不是說每一項資料都絕對禁止分享。分享給可信的家人與公開發布到網路上，風險不同。",
  "scenarioTitle": "四件生活小事：林阿姨應該怎麼做？",
  "scenarioLead": "故事來自長者常見的手機使用情境。看完對話後，請替林阿姨挑選一種比較尊重隱私的做法。沒有計時，也不用輸入任何真實資料。",
  "scenarioCount": "已練習",
  "scenarios": [
    {
      "tag": "上午 · 家庭照片",
      "title": "孫子生日合照想公開",
      "context": "林阿姨拍到孫子吹蠟燭的可愛照片，背景還看得到家裡門牌。她想傳到公開社群平台。",
      "sender": "林阿姨的心裡話",
      "message": "“照片這麼好看，大家一定喜歡！我直接公開貼出去好嗎？”",
      "question": "發佈之前，哪一步比較妥當？",
      "choices": [
        "先詢問相關家人的意願，遮擋門牌等資訊，再決定分享範圍",
        "照片是自己拍的，就能隨時公開所有人",
        "只要不寫姓名，照片里有門牌也沒關係"
      ],
      "correct": 0,
      "good": "很妥當。拍攝者可以擁有照片，但照片里其他人的隱私仍要尊重。公開範圍和隱藏背景資訊同樣重要。",
      "bad": "先別急著公開。照片中的面孔與門牌可能透露身分或住處，應先確認意願並檢查畫面。",
      "takeaway": "提醒：先問、再遮、選對分享範圍。"
    },
    {
      "tag": "中午 · 社區活動",
      "title": "群組里要公佈所有報名者電話",
      "context": "社區志工要辦健走活動，另一位志工想把參加者姓名與手機號碼直接貼到公開社群。",
      "sender": "社區志工",
      "message": "“這樣最方便！我們把大家姓名、電話都公開，彼此好聯絡。”",
      "question": "林阿姨怎麼建議比較好？",
      "choices": [
        "方便最重要，全部公開",
        "只把必要資訊提供給負責聯絡的人員，先說明用途並尊重參與者意願",
        "把報名資料再轉發給其他群組備用"
      ],
      "correct": 1,
      "good": "正確！報名聯絡可以有正當需求，但不代表必須向所有人公開完整名單。依用途限制可接觸的人和資料範圍。",
      "bad": "資料越多人看到，越難控制轉傳。可由活動負責人保管必要資料，並採取適當的告知與保護措施。",
      "takeaway": "提醒：需要聯絡，不等於要公開所有資料。"
    },
    {
      "tag": "下午 · 陌生好友",
      "title": "“我是你鄰居”來加好友",
      "context": "林阿姨收到一個陌生頭像的好友邀請，對方表示自己住隔壁，想請她傳電話號碼及全家福照片。",
      "sender": "陌生帳號",
      "message": "“我是你隔壁鄰居！給我電話號碼，還有一張你家人的照片，方便以後互相照顧。”",
      "question": "最適合的做法是甚麼？",
      "choices": [
        "立即送出電話號碼和家庭照片",
        "不確認對方身分，先點接受才有禮貌",
        "先用現實中可信的方式確認身分，不急著透露資料"
      ],
      "correct": 2,
      "good": "做得對！不認識的人突然索取電話號碼或家庭照片，應先核實身分，也有權拒絕提供。",
      "bad": "保持禮貌不代表必須交出資料。可先向熟識鄰居核實，不要在陌生聊天里發送家庭資訊。",
      "takeaway": "提醒：對方自稱認識你，不代表真的認識。"
    },
    {
      "tag": "晚上 · 手機應用",
      "title": "手電筒為甚麼要讀取通訊錄？",
      "context": "林阿姨下載了一個手電筒應用。第一次打開時，應用希望取得手機內所有通訊錄資料。",
      "sender": "模擬手機權限提示",
      "message": "“此應用請求讀取通訊錄。請問是否允許？”",
      "question": "林阿姨應該如何判斷？",
      "choices": [
        "為了點亮手電筒，必須交出通訊錄",
        "先拒絕不必要權限，必要時換用手機原有手電筒功能",
        "看到“允許”就點，讓安裝快一點"
      ],
      "correct": 1,
      "good": "很好！手電筒通常不需要讀取通訊錄。權限應按使用目的判斷，能不授予就不授予。",
      "bad": "不是應用提出的每一種權限都需要同意。若功能與權限沒有明顯關係，先拒絕並查明原因。",
      "takeaway": "提醒：安裝軟體前，先看它想讀取甚麼。"
    }
  ],
  "scenarioTip": "案例中的建議是一般隱私保護原則。具體權限和法律要求，會因應用、分享方式及所在地而不同。",
  "settingsTitle": "幫林阿姨調整「模擬手機」的隱私開關",
  "settingsLead": "這是一部練習用的虛擬手機，不會讀取通訊錄，也不會更改你自己的手機。請嘗試把三項不必要的資料分享關閉。",
  "settingsScreen": "林阿姨 · 隱私設定模擬",
  "settingsCount": "已調好",
  "settingsItems": [
    {
      "icon": "⌖",
      "title": "向陌生應用持續分享位置",
      "desc": "關掉後，應用不能持續取得她的位置。導航時可根據需要臨時開啓。",
      "on": "允許持續獲取",
      "off": "已關閉持續獲取"
    },
    {
      "icon": "◎",
      "title": "允許陌生人通過帳號ID找我",
      "desc": "不用時可以關閉，讓不認識的人較難直接通過ID添加好友。",
      "on": "允許通過ID找到我",
      "off": "已關閉ID查找"
    },
    {
      "icon": "☷",
      "title": "讓不常用應用讀取通訊錄",
      "desc": "不必要的應用不該自動知道家人和朋友的聯絡電話。",
      "on": "允許讀取通訊錄",
      "off": "已關閉通訊錄權限"
    }
  ],
  "settingsSuccess": "三項模擬設定已完成。現在可以在自己的手機上，在老師或親友陪同下練習尋找對應設定。",
  "settingsHelpTitle": "在真實手機上怎麼找？",
  "settingsHelp": "通常可以從手機的「設定 → 應用程式 → 權限」查看位置、照片和通訊錄權限；聊天軟體的尋找好友設定通常在軟體內。不同品牌和版本的選單可能不同，本頁按鈕僅供模擬練習。",
  "settingsTip": "不要為了練習而安裝陌生應用程式；也不需要將自己的帳號、聯絡人或照片交給老師查看。",
  "quizTitle": "課後小測驗：隱私保護五件事",
  "quizLead": "讀完每道題，選擇你覺得最合適的做法。可以重復練習，沒有倒計時。",
  "quiz": [
    {
      "q": "一張公開照片里出現家門牌，應該怎麼做？",
      "opts": [
        "不必處理，照片是自己拍的",
        "確認要分享的對象，並遮住可能透露住處的資訊",
        "把地址寫得更清楚"
      ],
      "correct": 1,
      "why": "住址可能關聯到家庭，應減少無必要的公開。"
    },
    {
      "q": "社區報名名單里有鄰居的電話號碼，應該如何使用？",
      "opts": [
        "公開發到所有群組",
        "隨意傳給朋友",
        "只供必要的活動聯絡，並採取適當保護措施"
      ],
      "correct": 2,
      "why": "需要聯絡不代表可以不加限制地公開個人資料。"
    },
    {
      "q": "陌生人自稱是鄰居，向你要全家福和電話。",
      "opts": [
        "先核實身分，必要時拒絕提供",
        "直接發送",
        "讓他先發鏈接，再按指示操作"
      ],
      "correct": 0,
      "why": "保持禮貌與保護隱私可以同時做到。"
    },
    {
      "q": "一個手電筒應用要求讀取通訊錄，比較妥當的做法是？",
      "opts": [
        "點選全部允許",
        "先拒絕與功能無關的權限",
        "把通訊錄先發送給應用開發者"
      ],
      "correct": 1,
      "why": "權限應當與使用目的相稱，不能把資料交給不必要的應用。"
    },
    {
      "q": "如果家人不希望照片公開，你應該怎麼辦？",
      "opts": [
        "先尊重對方，不公開其可辨識照片",
        "偷偷發到另一個群組",
        "把照片發給所有鄰居"
      ],
      "correct": 0,
      "why": "分享照片前應尊重照片中人物的意願。"
    }
  ],
  "quizSubmit": "檢查我的答案",
  "quizRetry": "重新練習",
  "quizNeed": "請先回答全部5道題，再檢查答案。",
  "quizAll": "全部答對！你已經掌握本課的主要隱私保護原則。",
  "quizPass": "測驗完成。記住：分享之前，先看、先問、再決定。",
  "quizImprove": "可以再練一次。遇到不熟悉的情境，慢慢判斷就好。",
  "quizScore": "本次成績",
  "quizOutOf": "／5題",
  "quizPrint": "列印這一頁",
  "quizReminder": "課堂模擬測驗不需要帳號或姓名；作答只保留在目前頁面，重新整理後會重置。",
  "footer": "延伸閱讀（需連線）：",
  "sourceLaw": "臺灣《個人資料保護法》",
  "sourceLine": "LINE 官方隱私說明",
  "sourceAndroid": "Android 應用程式權限說明",
  "footerNote": "本教學網站不要求登入、不蒐集真實資料；所有案例均屬虛構，手機權限操作為模擬示範。",
  "storyName": "故事主角：林阿姨",
  "storyPreface": "林阿姨今年開始經常使用手機聯絡家人。今天她會學到：分享之前，多想一下誰可能看到這些資料。"
};
const s={step:0,font:20,contrast:false,classification:{},scenario:{},settings:[true,true,true],quiz:{},submitted:false,notice:''};
const q=(sel)=>document.querySelector(sel);
function btn(action, val, text, cls='outline-action', attr=''){
  return `<button type="button" class="${cls}" data-act="${action}" data-val="${val}" ${attr}>${text}</button>`;
}
function redraw(focusAct='',focusVal=''){
  const d=CONTENT; document.documentElement.lang=LOCALE;
  document.documentElement.style.setProperty('--fsize',s.font+'px');
  document.body.classList.toggle('highcontrast',s.contrast);
  q('#brand-name').textContent=d.brand; q('#brand-sub').textContent=d.brandSub;
  q('#contrast-btn').textContent=s.contrast?d.normalContrast:d.contrast;
  q('#speech-btn').textContent=d.speech;
  q('#hero').innerHTML=`<div class="eyebrow">${d.eyebrow}</div><h1>${d.title}</h1><p>${d.subtitle}</p><div class="chips">${d.chips.map(c=>`<span class="chip">${c}</span>`).join('')}</div>`;
  q('#aside').innerHTML=`<div class="side-box"><p class="side-top">${d.navTitle}</p><nav class="side-nav" aria-label="${d.navTitle}">${d.nav.map((n,i)=>`<button type="button" class="side-button ${i===s.step?'active':''}" data-act="step" data-val="${i}" ${i===s.step?'aria-current="step"':''}><span class="stepno">${i+1}</span><span>${n}<span class="steps-count" style="display:block">${d.navTime[i]}</span></span></button>`).join('')}</nav><div class="teacher-note"><strong>${d.teacherTitle}</strong>${d.teacherDesc}</div></div>`;
  q('#progress').innerHTML=`<div class="progress-line"><span>${d.progress}：${s.step+1} / 5</span><span>${d.nav[s.step]} · ${d.navTime[s.step]}</span></div><div class="track" role="progressbar" aria-valuemin="0" aria-valuemax="5" aria-valuenow="${s.step+1}" aria-label="${d.progress}"><div class="fill" style="width:${(s.step+1)*20}%"></div></div>`;
  let body='';
  if(s.step===0)body=intro();
  if(s.step===1)body=classify();
  if(s.step===2)body=scenarios();
  if(s.step===3)body=settings();
  if(s.step===4)body=quiz();
  const nav=`<div class="lesson-actions">${s.step>0?btn('step',s.step-1,'← '+d.previous):'<span></span>'}${s.step<4?btn('step',s.step+1,d.next+' →','big-action'):''}</div>`;
  q('#main').innerHTML=`<div class="sec-index"><span>${d.part} ${s.step+1}</span><span>${d.navTime[s.step]}</span></div>${body}${nav}`;
  q('#footer').innerHTML=`<div>${d.footer}</div><a href="https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=I0050021" target="_blank" rel="noopener noreferrer">${d.sourceLaw}</a><a href="https://help.line.me/line/smartphone?contentId=20027010&lang=zh-Hant" target="_blank" rel="noopener noreferrer">${d.sourceLine}</a><a href="https://support.google.com/android/answer/9431959?hl=zh-Hant" target="_blank" rel="noopener noreferrer">${d.sourceAndroid}</a><div>${d.footerNote}</div>`;
  if(focusAct){let el=[...document.querySelectorAll('button[data-act]')].find(z=>z.dataset.act===focusAct&&z.dataset.val===String(focusVal));if(el)el.focus({preventScroll:true});}
}
function intro(){const d=CONTENT;return `<div class="story-opening"><div class="story-avatar" aria-hidden="true">♧</div><div><strong>${d.storyName}</strong><p>${d.storyPreface}</p></div></div><h2>${d.introTitle}</h2><p class="lede">${d.introLead}</p><div class="tiles">${d.introTiles.map((t,i)=>`<div class="tile"><span class="num">0${i+1}</span><b>${t[0]}</b><p>${t[1]}</p></div>`).join('')}</div><div class="callout"><strong>${d.introTipTitle}</strong>${d.introTip}</div><div class="check-stripe">${d.introActivity}</div>`;}
function classify(){const d=CONTENT;return `<h2>${d.cardsTitle}</h2><p class="lede">${d.cardsLead}</p><p class="helper-note">${d.cardsCount}：${Object.keys(s.classification).length} / 6</p><div class="cards-grid">${d.cards.map((item,i)=>{const ans=s.classification[i];const answered=ans!==undefined;const good=ans===item.kind;return `<section class="privacy-card ${answered?'answered':''}"><span class="icon-box" aria-hidden="true">${item.icon}</span><h3>${item.title}</h3><p>${item.desc}</p><div class="answer-options">${btn('classify',i+'-private',d.protect,'answer-button '+(ans==='private'?'picked':''),`aria-pressed="${ans==='private'}"`)}${btn('classify',i+'-public',d.general,'answer-button '+(ans==='public'?'picked':''),`aria-pressed="${ans==='public'}"`)}</div>${answered?`<div class="feedback ${good?'correct':''}" role="status"><strong>${good?'✓ '+d.correctLabel:d.wrongLabel}：</strong>${item.why}</div>`:''}</section>`}).join('')}</div><div class="callout warning">${d.cardsTip}</div>`;}
function scenarios(){const d=CONTENT;return `<h2>${d.scenarioTitle}</h2><p class="lede">${d.scenarioLead}</p><p class="helper-note">${d.scenarioCount}：${Object.keys(s.scenario).length} / 4</p>${d.scenarios.map((sc,i)=>{let ans=s.scenario[i];let answered=ans!==undefined;return `<section class="scenario"><div class="scenario-title"><span class="scenario-tag">${sc.tag}</span><span>${sc.title}</span></div><div class="scenario-context">${sc.context}</div><div class="message-bubble"><span class="msg-from">${sc.sender}</span>${sc.message}</div><p class="question-prompt">${sc.question}</p><div class="answer-options">${sc.choices.map((t,j)=>btn('scenario',i+'-'+j,String.fromCharCode(65+j)+'. '+t,'answer-button '+(ans===j?'picked':''),`aria-pressed="${ans===j}"`)).join('')}</div>${answered?`<div class="feedback ${ans===sc.correct?'correct':''}" role="status"><strong>${ans===sc.correct?'✓ '+d.correctLabel:d.wrongLabel}：</strong>${ans===sc.correct?sc.good:sc.bad}<div class="takeaway">${sc.takeaway}</div></div>`:''}</section>`}).join('')}<div class="callout warning">${d.scenarioTip}</div>`;}
function settings(){const d=CONTENT;const done=s.settings.filter(v=>!v).length;return `<h2>${d.settingsTitle}</h2><p class="lede">${d.settingsLead}</p><div class="settings-grid"><div><div class="practice-phone" aria-label="${d.settingsScreen}"><div class="phone-top"></div><div class="screen"><div class="screen-head">${d.settingsScreen}</div>${d.settingsItems.map((it,i)=>`<div class="setting-row"><strong><span aria-hidden="true">${it.icon}</span> ${it.title}</strong><p>${it.desc}</p>${btn('toggle',i,`<span class="track-switch" aria-hidden="true"><span class="knob"></span></span><span>${s.settings[i]?it.on:it.off}</span>`,'toggle '+(!s.settings[i]?'safe':''),`role="switch" aria-checked="${s.settings[i]}" aria-label="${it.title}"`)}</div>`).join('')}</div></div></div><div><p class="helper-note">${d.settingsCount}：${done} / 3</p><div class="result" aria-live="polite"><h3>${d.settingsHelpTitle}</h3><p>${d.settingsHelp}</p></div>${done===3?`<div class="callout"><strong>✓ ${d.settingsSuccess}</strong></div>`:''}<div class="callout warning">${d.settingsTip}</div></div></div>`;}
function quiz(){const d=CONTENT;const answered=Object.keys(s.quiz).length;const score=d.quiz.reduce((n,item,i)=>n+(s.quiz[i]===item.correct?1:0),0);return `<h2>${d.quizTitle}</h2><p class="lede">${d.quizLead}</p><p class="helper-note">${answered} / 5</p>${d.quiz.map((item,i)=>{let ans=s.quiz[i];return `<section class="quiz-question"><h3>${i+1}. ${item.q}</h3><div class="answer-options">${item.opts.map((opt,j)=>btn('quiz',i+'-'+j,String.fromCharCode(65+j)+'. '+opt,'answer-button '+(ans===j?'picked':''),`aria-pressed="${ans===j}"`)).join('')}</div>${s.submitted?`<div class="feedback ${ans===item.correct?'correct':''}"><strong>${ans===item.correct?d.correctLabel:d.wrongLabel}：</strong>${item.why}</div>`:''}</section>`}).join('')}<div style="margin-top:20px">${btn('submit','',d.quizSubmit,'big-action')}${s.notice?`<div class="feedback" role="alert">${s.notice}</div>`:''}</div>${s.submitted?`<div class="quiz-score" role="status" aria-live="polite"><strong>${d.quizScore}：${score} ${d.quizOutOf}</strong><p>${score===5?d.quizAll:score>=4?d.quizPass:d.quizImprove}</p>${btn('retry','','↻ '+d.quizRetry)} ${btn('print','',d.quizPrint)}</div>`:''}<p class="small-caption">${d.quizReminder}</p>`;}
function speak(){const d=CONTENT;if(!('speechSynthesis' in window)){alert(d.speechUnsupported);return;}let syn=window.speechSynthesis;if(syn.speaking){syn.cancel();q('#speech-btn').textContent=d.speech;return;}let utter=new SpeechSynthesisUtterance(q('#main').innerText);utter.lang=LOCALE;utter.rate=.88;utter.onerror=utter.onend=()=>q('#speech-btn').textContent=d.speech;syn.speak(utter);q('#speech-btn').textContent=d.stopSpeech;}
function gotoStep(n){s.step=Math.max(0,Math.min(4,n));s.notice='';if('speechSynthesis' in window)window.speechSynthesis.cancel();redraw();q('#main').focus({preventScroll:true});window.scrollTo({top:0,behavior:'smooth'});}
document.addEventListener('click',e=>{const t=e.target.closest('button[data-act]');if(!t)return;const a=t.dataset.act,v=t.dataset.val;
 if(a==='step'){gotoStep(Number(v));return;}if(a==='speech'){speak();return;}if(a==='print'){window.print();return;}
 if(a==='font')s.font=Math.max(18,Math.min(36,s.font+(v==='up'?2:-2)));
 if(a==='contrast')s.contrast=!s.contrast;
 if(a==='classify'){const [id,k]=v.split('-');s.classification[Number(id)]=k;}
 if(a==='scenario'){const [id,k]=v.split('-');s.scenario[Number(id)]=Number(k);}
 if(a==='toggle')s.settings[Number(v)]=!s.settings[Number(v)];
 if(a==='quiz'){const [id,k]=v.split('-');s.quiz[Number(id)]=Number(k);s.submitted=false;s.notice='';}
 if(a==='submit'){if(Object.keys(s.quiz).length<5)s.notice=CONTENT.quizNeed;else{s.submitted=true;s.notice='';}}
 if(a==='retry'){s.quiz={};s.submitted=false;s.notice='';}
 if('speechSynthesis' in window)window.speechSynthesis.cancel();redraw(a,v);
});
redraw();
})();
