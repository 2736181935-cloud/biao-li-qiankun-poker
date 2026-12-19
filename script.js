const suits = [
  { name: "红桃", symbol: "♥", color: "red", world: "表世界", tone: "白昼现世", era: "古代常规王朝" },
  { name: "方块", symbol: "♦", color: "red", world: "表世界", tone: "白昼现世", era: "古代常规王朝" },
  { name: "黑桃", symbol: "♠", color: "black", world: "里世界", tone: "黑夜暗面", era: "近古开放通商时代" },
  { name: "梅花", symbol: "♣", color: "black", world: "里世界", tone: "黑夜暗面", era: "近古开放通商时代" }
];

const ranks = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];

const identities = {
  "红桃-A": [1, "皇子/皇女牌", "皇室子嗣。皇帝可健在或大病垂危，圣明或昏聩由设定决定。"],
  "黑桃-A": [1, "皇子/皇女牌", "皇室子嗣。皇帝可健在或大病垂危，圣明或昏聩由设定决定。"],
  "方块-A": [11, "亲王牌", "同姓宗室王或异姓功臣王，可摄政权倾朝野，也可闲散富贵。"],
  "梅花-A": [11, "亲王牌", "同姓宗室王或异姓功臣王，可摄政权倾朝野，也可闲散富贵。"],
  "红桃-2": [2, "世子/贵女牌", "出身世家，父母存亡与是否撑起家族大梁均由设定决定。"],
  "黑桃-2": [2, "世子/贵女牌", "出身世家，父母存亡与是否撑起家族大梁均由设定决定。"],
  "方块-2": [12, "医生牌", "可为太医、云游方士、民间游医或隐世神医。"],
  "梅花-2": [12, "医生牌", "可为太医、云游方士、民间游医或隐世神医。"],
  "红桃-3": [3, "商人牌", "不入仕，可为大富商或小商贾；核心 OC 通常适合皇商级别。"],
  "黑桃-3": [3, "商人牌", "不入仕，可为大富商或小商贾；核心 OC 通常适合皇商级别。"],
  "方块-3": [13, "乐师/画师牌", "可上达宫廷丹青，下至市井卖艺，天然适合穿梭多场景。"],
  "梅花-3": [13, "乐师/画师牌", "可上达宫廷丹青，下至市井卖艺，天然适合穿梭多场景。"],
  "红桃-4": [4, "朝中新贵牌", "新入朝堂，前途无量但根基未稳，可为状元、探花、翰林新人。"],
  "黑桃-4": [4, "朝中新贵牌", "新入朝堂，前途无量但根基未稳，可为状元、探花、翰林新人。"],
  "方块-4": [14, "权臣牌", "文官体系顶点，丞相、首辅或天子近臣，可忠可奸。"],
  "梅花-4": [14, "权臣牌", "文官体系顶点，丞相、首辅或天子近臣，可忠可奸。"],
  "红桃-5": [5, "锦衣卫/暗卫组织牌", "隶属侦缉、暗卫、密探系统，效忠对象与权势强弱待定。"],
  "黑桃-5": [5, "锦衣卫/暗卫组织牌", "隶属侦缉、暗卫、密探系统，效忠对象与权势强弱待定。"],
  "方块-5": [15, "海外归客/探险家牌", "自西方或远陆归来，带回见闻、奇物、思想乃至危机。"],
  "梅花-5": [15, "海外归客/探险家牌", "自西方或远陆归来，带回见闻、奇物、思想乃至危机。"],
  "红桃-6": [6, "青楼牌", "必须身在其中，可为花魁或卖艺不卖身官伎；妹妹禁抽。"],
  "黑桃-6": [6, "青楼牌", "必须身在其中，可为花魁或卖艺不卖身官伎；妹妹禁抽。"],
  "方块-6": [16, "地方豪强牌", "在京城地位未必高，在当地却近似土皇帝。"],
  "梅花-6": [16, "地方豪强牌", "在京城地位未必高，在当地却近似土皇帝。"],
  "红桃-7": [7, "国师牌", "钦天监或类似机构出身，负责术数、占卜、祭祀、天象。"],
  "黑桃-7": [7, "国师牌", "钦天监或类似机构出身，负责术数、占卜、祭祀、天象。"],
  "方块-7": [17, "情报贩子/风媒牌", "朝堂江湖灰色纽带，经营情报网络，只为利益或私人目标服务。"],
  "梅花-7": [17, "情报贩子/风媒牌", "朝堂江湖灰色纽带，经营情报网络，只为利益或私人目标服务。"],
  "红桃-8": [8, "后妃牌", "帝王后宫人物，权力大小由设定决定，特殊情况可为垂帘太后。"],
  "黑桃-8": [8, "后妃牌", "帝王后宫人物，权力大小由设定决定，特殊情况可为垂帘太后。"],
  "方块-8": [18, "僧/道/教士牌", "游离于世俗权力边缘，可出世可入世。"],
  "梅花-8": [18, "僧/道/教士牌", "游离于世俗权力边缘，可出世可入世。"],
  "红桃-9": [9, "将军牌", "可出征可留京，可凭军功立身，也可世袭罔替。"],
  "黑桃-9": [9, "将军牌", "可出征可留京，可凭军功立身，也可世袭罔替。"],
  "方块-9": [19, "山野隐士/方外高人牌", "远离红尘，却因才华、恩怨或重大秘密被卷入事件。"],
  "梅花-9": [19, "山野隐士/方外高人牌", "远离红尘，却因才华、恩怨或重大秘密被卷入事件。"],
  "红桃-10": [10, "异国/异族牌", "可为使者、传教士、质子、流亡王族；族属视时代决定。"],
  "黑桃-10": [10, "异国/异族牌", "可为使者、传教士、质子、流亡王族；族属视时代决定。"],
  "方块-10": [20, "铸器师/巧匠牌", "宫廷御用或隐于市井，掌握军工、机关、精密器械等关键技术。"],
  "梅花-10": [20, "铸器师/巧匠牌", "宫廷御用或隐于市井，掌握军工、机关、精密器械等关键技术。"]
};

const fates = {
  A: ["A", "千夫所指", "现状为阶下囚、罪人，或背负重大罪名。"],
  2: ["B", "众矢之的", "主事件围绕此人展开；若是皇子皇女，主线大概率为夺嫡。"],
  3: ["C", "命比纸薄", "无法根治的旧疾、残疾、慢性毒伤或长期病弱。"],
  4: ["D", "一语成谶", "身负宏大或可怕预言，旁人态度与命运轨迹因此改变。"],
  5: ["E", "怀璧其罪", "拥有珍贵、特殊或蕴含力量之物，因此招来危险与觊觎。"],
  6: ["F", "雾锁迷津", "真实出身、父母或过往存在重大空白，成为剧情伏笔。"],
  7: ["G", "公竟渡河", "将为理想、爱情、知己或信念作出重大牺牲。"],
  8: ["H", "逆水行舟", "家族、学派、技艺或效忠势力日薄西山，仍试图挽回。"],
  9: ["I", "薪火相传", "背负必须继承或守护的传承，荣耀与枷锁并存。"],
  10: ["J", "身在曹营", "身处一方却心向另一方，本次故事必须完成一次背叛。"]
};

const identityCards = Object.values(identities).reduce((acc, item) => {
  if (!acc.some(existing => existing[0] === item[0])) acc.push(item);
  return acc;
}, []).sort((a, b) => a[0] - b[0]);

const newGameBtn = document.querySelector("#newGameBtn");
const eraBtn = document.querySelector("#eraBtn");
const identityBtn = document.querySelector("#identityBtn");
const fateBtn = document.querySelector("#fateBtn");
const addOcBtn = document.querySelector("#addOcBtn");
const clearBtn = document.querySelector("#clearBtn");
const dramaMode = document.querySelector("#dramaMode");
const resultScroll = document.querySelector("#resultScroll");
const mainCard = document.querySelector("#mainCard");
const rosterCount = document.querySelector("#rosterCount");
const rosterList = document.querySelector("#rosterList");
const tabs = document.querySelectorAll(".tab");
const introGate = document.querySelector("#introGate");
const enterBtn = document.querySelector("#enterBtn");
const drawAura = document.querySelector("#drawAura");
const sparkField = document.querySelector("#sparkField");
const royalOmen = document.querySelector("#royalOmen");
const royalCrown = document.querySelector("#royalCrown");
const royalTitle = document.querySelector("#royalTitle");
const royalText = document.querySelector("#royalText");
const duelOmen = document.querySelector("#duelOmen");

let state = createEmptyState();
let effectTimer = null;
let royalTimer = null;
function createEmptyState() {
  return {
    deck: [],
    eraCard: null,
    main: null,
    mainRevealed: false,
    fateCards: [],
    fateStageDone: false,
    bonds: [],
    eventZone: [],
    dualRoyalShown: false,
    roster: [],
    log: [],
    started: false
  };
}

function makeDeck() {
  const deck = [];
  suits.forEach(suit => ranks.forEach(rank => deck.push({ ...suit, rank, key: `${suit.name}-${rank}` })));
  deck.push({ name: "大王", symbol: "王", rank: "大王", color: "joker", world: "王权事件", key: "大王" });
  deck.push({ name: "小王", symbol: "伪", rank: "小王", color: "joker", world: "王权事件", key: "小王" });
  return shuffle(deck);
}

function shuffle(cards) {
  const copy = [...cards];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function startNewGame() {
  triggerDrawEffect("shuffle");
  const oldRoster = state.roster;
  state = createEmptyState();
  state.roster = oldRoster;
  state.deck = makeDeck();
  state.started = true;
  state.log.push("新牌局已洗牌。");
  resetCurrentCard();
  renderResult();
  renderRoster();
  updateControls();
}

function drawEra() {
  if (!ensureStarted() || state.eraCard) return;
  triggerDrawEffect("era");
  const card = state.deck.shift();
  state.eraCard = card;
  mainCard.className = 'revealed-card';
  mainCard.innerHTML = printCard(card, '时代牌');
  mainCard.setAttribute('aria-label', '时代牌 ' + cardLabel(card));
  dealAnimation(false);
  collectSpecial(card, state.eventZone, state.bonds);
  state.log.push(`时代牌：${cardLabel(card)}。`);
  renderResult();
  updateControls();
}

function drawIdentity() {
  if (!ensureStarted() || !state.eraCard || state.main) return;
  triggerDrawEffect("identity");
  const skipped = [];
  while (state.deck.length && !state.main) {
    const card = state.deck.shift();
    if (isIdentityCard(card)) {
      state.main = card;
      state.mainRevealed = false;
      state.log.push(`主身份牌已抽出，点击牌面揭晓结果。`);
      renderMainCard(card, false);
    } else {
      collectSpecial(card, state.eventZone, state.bonds);
      skipped.push(cardLabel(card));
    }
  }
  if (skipped.length) state.log.push(`身份前置牌入区：${skipped.join("、")}。`);
  renderResult();
  updateControls();
}

function drawFateAndBonds() {
  if (!ensureStarted() || !state.main || !state.mainRevealed) return;
  if (state.fateStageDone || state.fateCards.length >= 3) return;
  triggerDrawEffect("fate");

  const before = state.fateCards.length;
  const revealed = [];
  let flips = 0;
  while (state.deck.length && state.fateCards.length < 3) {
    const card = state.deck.shift();
    flips += 1;
    revealed.push(cardLabel(card));
    if (isFateCard(card)) state.fateCards.push(card);
    else collectSpecial(card, state.eventZone, state.bonds);
    if (!dramaMode.checked && flips >= 3) break;
  }

  const gained = state.fateCards.length - before;
  state.fateStageDone = true;
  if (state.fateCards.length) {
    const fate = state.fateCards[0];
    mainCard.innerHTML = printCard(fate, fates[fate.rank][0]);
    mainCard.setAttribute('aria-label', '宿命牌 ' + cardLabel(fate));
    dealAnimation(false);
  }
  state.log.push(`宿命/羁绊阶段翻出：${revealed.join("、") || "无牌"}；新增宿命 ${gained} 道。`);
  renderResult();
  updateControls();
}

function addCurrentOc() {
  if (!state.main || !state.mainRevealed) return;
  triggerDrawEffect("roster");
  const mainInfo = identities[state.main.key];
  state.roster.push({
    id: state.roster.length + 1,
    eraCard: state.eraCard,
    card: state.main,
    mainInfo,
    fates: [...state.fateCards],
    bonds: [...state.bonds],
    events: [...state.eventZone],
    deckLeft: state.deck.length
  });
  state.log.push(`已将第 ${state.roster.length} 名 OC 收录入群像名册。`);
  state.main = null;
  state.mainRevealed = false;
  state.fateCards = [];
  state.fateStageDone = false;
  state.bonds = [];
  resetCurrentCard();
  renderResult();
  renderRoster();
  updateControls();
}

function ensureStarted() {
  if (state.started) return true;
  startNewGame();
  return true;
}

function isIdentityCard(card) { return identities[card.key]; }
function isFateCard(card) { return fates[card.rank]; }
function isBondCard(card) { return ["J", "Q", "K"].includes(card.rank); }
function isJoker(card) { return card.rank === "大王" || card.rank === "小王"; }
function collectSpecial(card, eventZone, bonds) {
  if (isJoker(card)) {
    eventZone.push(card);
    if (hasDualKings(eventZone) && !state.dualRoyalShown) {
      state.dualRoyalShown = true;
      triggerDualRoyalOmen();
    } else {
      triggerRoyalOmen(card);
    }
  }
  if (isBondCard(card)) bonds.push(card);
}

function renderResult() {
  if (!state.started) {
    resultScroll.innerHTML = `<div class="empty-state"><span>未启封</span><p>点击“新开牌局”洗牌，再依次抽时代、主身份、宿命/羁绊；也可以把当前角色加入群像名册。</p></div>`;
    return;
  }

  const era = state.eraCard ? formatEra(state.eraCard) : "尚未抽取时代牌";
  const mainInfo = state.main ? identities[state.main.key] : null;
  const mainMarkup = state.main
    ? state.mainRevealed
      ? `<strong>${state.main.name}${state.main.rank} · ${mainInfo[0]} ${mainInfo[1]}</strong><p>${state.main.world} / ${state.main.tone}。${mainInfo[2]}</p>`
      : `<strong>主身份牌已封存</strong><p>点击牌背翻开，揭晓身份、表里世界与后续宿命入口。</p>`
    : `<strong>尚未抽取主身份</strong><p>点击“抽主身份”，系统会翻到第一张 A-10，并把沿途 J/Q/K、大小王放入对应区域。</p>`;

  const fateMarkup = !state.mainRevealed && state.main
    ? "<p>主身份尚未揭晓，宿命暂不可启封。</p>"
    : state.fateCards.length
    ? state.fateCards.map(card => {
      const fate = fates[card.rank];
      return `<p><b>${card.name}${card.rank}</b> · ${fate[0]}【${fate[1]}】：${fate[2]}</p>`;
    }).join("")
    : "<p>当前角色尚未绑定宿命。强剧情模式会抽到 3 道宿命；关闭后只翻 3 张，可能没有宿命。</p>";

  const bondMarkup = state.bonds.length
    ? state.bonds.map(card => `<p><b>${card.name}${card.rank}</b> · ${bondName(card.rank)}：${bondHint(card)}</p>`).join("")
    : "<p>未翻出 J/Q/K，默认可按主身份自由补充 NPC 羁绊。</p>";

  const eventText = formatEventText(state.eventZone);
  const promptText = state.main && state.mainRevealed
    ? makePrompt(state, mainInfo)
    : state.main
      ? "先翻开主身份牌，再整合宿命、羁绊与王权事件。"
      : "先抽出主身份，再整合宿命、羁绊与王权事件。";
  const logMarkup = state.log.slice(-5).map(item => `<p>${item}</p>`).join("");

  resultScroll.innerHTML = `
    <div class="result-list">
      <article class="result-item"><span>时代牌</span><strong>${era}</strong><p>时代决定异国、探险家与宫廷开放程度。</p></article>
      <article class="result-item"><span>主身份</span>${mainMarkup}</article>
      <article class="result-item"><span>宿命札</span><strong>${state.fateCards.length ? `${state.fateCards.length} 道命数` : "未定宿命"}</strong>${fateMarkup}</article>
      <article class="result-item"><span>羁绊区</span><strong>${state.bonds.length ? `${state.bonds.length} 张羁绊牌` : "未现羁绊牌"}</strong>${bondMarkup}</article>
      <article class="result-item"><span>王权事件</span><strong>${eventText}</strong><p>${promptText}</p></article>
      <article class="result-item"><span>牌局记录</span><strong>余牌 ${state.deck.length} 张</strong>${logMarkup}</article>
    </div>`;
}

function renderMainCard(card, revealed = true) {
  state.mainRevealed = revealed;
  mainCard.className = `revealed-card drawn ${card.color}${revealed ? "" : " flipped can-flip"}`;
  mainCard.setAttribute("aria-label", revealed ? "主身份牌已翻开" : "点击翻开主身份牌");
  mainCard.innerHTML = revealed ? identityFace(card) :
    '<div class="card-face covered"><img class="artwork" src="assets/arc-0.webp" alt=""><span class="card-title">点此翻牌</span></div>';
  dealAnimation(mainCard.classList.contains("flipped"));
}

function revealMainCard() {
  if (!state.main || state.mainRevealed) return;
  triggerDrawEffect("reveal");
  state.mainRevealed = true;
  mainCard.innerHTML = identityFace(state.main);
  mainCard.classList.remove("flipped", "can-flip");
  dealAnimation(false);
  mainCard.setAttribute("aria-label", "主身份牌已翻开");
  state.log.push(`主身份揭晓：${cardLabel(state.main)}。`);
  renderResult();
  updateControls();
}

function resetCurrentCard() {
  mainCard.className = "revealed-card";
  mainCard.setAttribute("aria-label", "点击翻开主身份牌");
  mainCard.getAnimations().forEach(animation => animation.cancel());
  mainCard.innerHTML = '<div class="card-face card-front"><img class="artwork" src="assets/arc-0.webp" alt=""></div>';
  mainCard.setAttribute('aria-label','待抽牌');
}

function formatEra(card) {
  return isJoker(card)
    ? `${card.rank}启局：${card.rank === "大王" ? "正统皇权极盛或重建法统" : "皇权失序、伪王当道"}`
    : `${card.name}${card.rank}：${card.era}`;
}

function formatEventText(eventZone) {
  const hasTrue = eventZone.some(card => card.rank === "大王");
  const hasFalse = eventZone.some(card => card.rank === "小王");
  if (hasTrue && hasFalse) return "大小王齐出，【真王假王·表里世界对峙】强制开启。";
  if (hasTrue) return "大王出现：正统皇权明确存在，皇室线权重上升。";
  if (hasFalse) return "小王出现：伪王权或幕后操盘者正在暗处施压。";
  return "大小王未出，本局不强制开启皇权大主线。";
}

function cardLabel(card) {
  return isJoker(card) ? card.rank : `${card.name}${card.rank}`;
}

function bondName(rank) {
  return rank === "J" ? "近卫属臣位" : rank === "Q" ? "内眷贵女位" : "王权位";
}

function bondHint(card) {
  if (card.rank === "J") return `同花色主君或贵人天然牵连，可为暗卫、谋士、侍从、护卫。`;
  if (card.rank === "Q") return `可生成后妃、贵女、公主、花魁、家眷或政治婚姻对象。`;
  return `可生成帝王、亲王、宗室、皇子皇女或权力核心。`;
}

function makePrompt(game, mainInfo) {
  const f = game.fateCards.map(card => fates[card.rank][1]).join("、") || "无宿命";
  return `写作引子：一个身在${game.main.world}的${mainInfo[1]}，被${f}牵引入局。先写 TA 最想隐瞒的秘密，再写 TA 必须面对的第一场局。`;
}

function hasDualKings(eventZone) {
  return eventZone.some(card => card.rank === "大王") && eventZone.some(card => card.rank === "小王");
}

function makeSavedPrompt(item) {
  const f = item.fates.map(card => fates[card.rank][1]).join("、") || "无宿命";
  return `档案引子：一个身在${item.card.world}的${item.mainInfo[1]}，被${f}牵引入局。回看 TA 的秘密、阵营与第一场局。`;
}

function clearResult() {
  triggerDrawEffect("clear");
  state = createEmptyState();
  resetCurrentCard();
  renderResult();
  renderRoster();
  updateControls();
}

function renderRoster() {
  rosterCount.textContent = `${state.roster.length} 人入局`;
  if (!state.roster.length) {
    rosterList.innerHTML = "<p>尚未收录 OC。完成主身份后可加入群像角色。</p>";
    return;
  }
  rosterList.innerHTML = state.roster.map(item => {
    const fateNames = item.fates.map(card => fates[card.rank][1]).join("、") || "无宿命";
    return `<button class="roster-card" type="button" data-roster-id="${item.id}" aria-label="查看第 ${item.id} 人 ${item.mainInfo[1]} 的抽卡详情">
      <span>第 ${item.id} 人 · ${item.card.name}${item.card.rank}</span>
      <strong>${item.mainInfo[1]}</strong>
      <p>${item.card.world}。宿命：${fateNames}。</p>
      <em>查看详情</em>
    </button>`;
  }).join("");
}

function viewRosterDetail(id) {
  const item = state.roster.find(entry => entry.id === id);
  if (!item) return;
  renderSavedOcDetail(item);
  renderSavedCard(item.card);
  rosterList.querySelectorAll(".roster-card").forEach(card => {
    card.classList.toggle("active", Number(card.dataset.rosterId) === id);
  });
  triggerDrawEffect("roster");
  document.querySelector(".oracle-panel").scrollIntoView({ behavior: "smooth", block: "start" });
}

function renderSavedOcDetail(item) {
  const fateMarkup = item.fates.length
    ? item.fates.map(card => {
      const fate = fates[card.rank];
      return `<p><b>${card.name}${card.rank}</b> · ${fate[0]}【${fate[1]}】：${fate[2]}</p>`;
    }).join("")
    : "<p>该角色未绑定宿命札。</p>";

  const bondMarkup = item.bonds.length
    ? item.bonds.map(card => `<p><b>${card.name}${card.rank}</b> · ${bondName(card.rank)}：${bondHint(card)}</p>`).join("")
    : "<p>该角色未翻出 J/Q/K，可按主身份自由补 NPC 羁绊。</p>";

  resultScroll.innerHTML = `
    <div class="result-list">
      <article class="result-item"><span>群像档案</span><strong>第 ${item.id} 人 · ${item.card.name}${item.card.rank}</strong><p>这是已收录 OC 的抽卡详情。继续抽新角色不会覆盖此档案。</p></article>
      <article class="result-item"><span>时代牌</span><strong>${item.eraCard ? formatEra(item.eraCard) : "未记录时代牌"}</strong><p>该角色入局时的时代背景。</p></article>
      <article class="result-item"><span>主身份</span><strong>${item.card.name}${item.card.rank} · ${item.mainInfo[0]} ${item.mainInfo[1]}</strong><p>${item.card.world} / ${item.card.tone}。${item.mainInfo[2]}</p></article>
      <article class="result-item"><span>宿命札</span><strong>${item.fates.length ? `${item.fates.length} 道命数` : "无宿命"}</strong>${fateMarkup}</article>
      <article class="result-item"><span>羁绊区</span><strong>${item.bonds.length ? `${item.bonds.length} 张羁绊牌` : "未现羁绊牌"}</strong>${bondMarkup}</article>
      <article class="result-item"><span>王权事件</span><strong>${formatEventText(item.events)}</strong><p>${makeSavedPrompt(item)}</p></article>
      <article class="result-item"><span>收录记录</span><strong>收录时余牌 ${item.deckLeft} 张</strong><p>点击“抽主身份”可继续用当前余牌生成下一名群像角色。</p></article>
    </div>`;
}

function renderSavedCard(card) {
  mainCard.className = `revealed-card drawn ${card.color}`;
  mainCard.setAttribute("aria-label", "群像名册中的主身份牌");
  mainCard.innerHTML = identityFace(card);
  dealAnimation(mainCard.classList.contains("flipped"));
}

function updateControls() {
  guideStep();
  newGameBtn.disabled = !state.started;
  const started = state.started;
  eraBtn.disabled = !started || Boolean(state.eraCard);
  identityBtn.disabled = !started || !state.eraCard || Boolean(state.main);
  fateBtn.disabled = !started || !state.main || !state.mainRevealed || state.fateStageDone || state.fateCards.length >= 3;
  addOcBtn.disabled = !started || !state.main || !state.mainRevealed;
}

function renderRuleCards() {
  document.querySelector("#identities").innerHTML = `<div class="card-grid">${identityCards.map(item => `
    <article class="rule-card" data-mark="${item[0]}">
      <small>身份 ${item[0]}</small>
      <h3>${item[1]}</h3>
      <p>${item[2]}</p>
    </article>`).join("")}</div>`;

  document.querySelector("#fates").innerHTML = `<div class="card-grid">${Object.entries(fates).map(([rank, fate]) => `
    <article class="rule-card" data-mark="${fate[0]}">
      <small>实体牌 ${rank} / 宿命 ${fate[0]}</small>
      <h3>${fate[1]}</h3>
      <p>${fate[2]}</p>
    </article>`).join("")}</div>`;
}

function bindTabs() {
  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      tabs.forEach(item => item.classList.remove("active"));
      document.querySelectorAll(".tab-panel").forEach(panel => panel.classList.remove("active"));
      tab.classList.add("active");
      document.querySelector(`#${tab.dataset.tab}`).classList.add("active");
    });
  });
}

const guideButton = document.querySelector('#guideButton');
const nextStep = document.querySelector('#nextStep');
const tip = document.querySelector('#tip');
const hint = document.querySelector('#stepHint');
const helpToggle = document.querySelector('#helpToggle');
const modeToggle = document.querySelector('#modeHelp');
const modeLabel = dramaMode.closest('label');
let anchor = null;
let pinned = false;

function stepExplanation() {
  if (!state.started) return ['洗牌开局','洗好一副 54 张的牌。接下来先抽时代，再为这个时代里的角色抽身份。'];
  if (!state.eraCard) return ['第一步 · 抽时代牌','只抽一张，整局共用。红色为常规王朝，黑色为开放通商时代。大小王会开启王权事件。这张牌决定时代，下一张身份牌才决定角色。'];
  if (!state.main && !state.deck.some(isIdentityCard)) return ['身份牌已用完','重新洗牌会更换时代。已收录的角色会留在本页名册中。'];
  if (!state.main) return ['第二步 · 抽主身份','抽到第一张 A 至 10 就停，先扣在桌上。途中遇到 J、Q、K 会记作羁绊，大小王记作王权事件。下一步由你亲手翻开。'];
  if (!state.mainRevealed) return ['第三步 · 翻开身份牌','身份已经抽好。点击牌背或下方按钮揭晓，红牌属于白昼朝堂，黑牌属于暗夜江湖。翻开后可以抽宿命，也可以直接收录身份。'];
  if (!state.fateStageDone) return ['第四步 · 抽宿命与羁绊', (dramaMode.checked ? '强剧情已开，会继续翻到集齐 3 张宿命牌或牌堆耗尽。' : '强剧情已关，最多翻 3 张，可能一张宿命牌也没有。') + 'A 至 10 记作宿命，J、Q、K 记作羁绊，大小王触发王权事件。每个角色只能抽一次。'];
  return ['第五步 · 收录角色','把当前身份、宿命、羁绊和事件记入本页名册。之后可用同一时代的剩余牌抽下一人。想保留当前画面可暂不收录，直接新开局会丢弃未收录的角色。刷新页面会清空名册。'];
}
function modeExplanation() {
  return ['强剧情模式 · ' + (dramaMode.checked ? '已开启' : '已关闭'), '开启时，遇到羁绊和王牌会继续翻，直到凑齐 3 道宿命或用完牌堆。关闭时最多翻 3 张，比如抽到 J、Q、7，就有两段羁绊、一道宿命。切换只影响下一次抽取。'];
}
function hideHint() {
  hint.hidden = true;
  anchor = null;
  pinned = false;
  for (const button of [helpToggle, modeToggle]) button.setAttribute('aria-expanded','false');
}
function placeHint() {
  if (!anchor) return;
  const box = anchor.getBoundingClientRect();
  const width = hint.offsetWidth;
  const height = hint.offsetHeight;
  const x = Math.max(10, Math.min(innerWidth - width - 10, box.left + (box.width - width)/2));
  const above = box.top - height - 12;
  const below = box.bottom + 12;
  const roomBelow = below + height + 8 <= innerHeight;
  const top = roomBelow && anchor !== mainCard ? below : above >= 8 ? above : below;
  hint.style.left = x + 'px';
  hint.style.top = Math.max(8, Math.min(innerHeight-height-8, top)) + 'px';
}
function explain(target, getText, sticky = false) {
  hideHint();
  anchor = target;
  pinned = sticky;
  const [title, text] = getText();
  hint.querySelector('strong').textContent = title;
  hint.querySelector('p').textContent = text;
  hint.hidden = false;
  if (sticky) target.setAttribute('aria-expanded','true');
  placeHint();
}
function watchHint(target, getText) {
  target.setAttribute('aria-describedby','stepHint');
  target.addEventListener('pointerenter', event => {
    if (event.pointerType !== 'touch' && !pinned) explain(target,getText);
  });
  target.addEventListener('focus', () => {
    if (target.matches(':focus-visible') && !pinned) explain(target,getText);
  });
  for (const type of ['pointerleave','blur']) {
    target.addEventListener(type, () => { if (anchor === target && !pinned) hideHint(); });
  }
}
watchHint(nextStep,stepExplanation);
watchHint(mainCard,stepExplanation);
watchHint(modeLabel,modeExplanation);
watchHint(dramaMode,modeExplanation);
watchHint(addOcBtn,()=>['只收录身份','现在就把身份和已有羁绊记入名册，跳过该角色的宿命抽取。收录后无法补抽。想要完整身世，请先抽宿命。']);
watchHint(newGameBtn,()=>['新开牌局','换一副新牌，重新确定时代。已收录的人物留在名册，未收录的角色会丢失。']);
watchHint(clearBtn,()=>['清空本局','清除当前牌局和本页所有已收录角色，此操作无法撤销。']);
for (const [button, getText] of [[helpToggle,stepExplanation],[modeToggle,modeExplanation]]) {
  button.addEventListener('click', () => {
    if (anchor === button && pinned) hideHint();
    else explain(button,getText,true);
  });
}
document.addEventListener('pointerdown', event => {
  if (!event.target.closest('#helpToggle,#modeHelp')) hideHint();
});
document.addEventListener('keydown', event => { if (event.key==='Escape') hideHint(); });
window.addEventListener('resize',placeHint);
window.addEventListener('scroll',hideHint,{passive:true});
dramaMode.addEventListener('change', () => {
  if (matchMedia('(hover:hover)').matches) explain(modeLabel,modeExplanation);
  else hideHint();
});

const guideKey = 'poker-intro-v3';
let guideFocus;
function openGuide() {
  hideHint();
  guideFocus = document.activeElement;
  introGate.classList.remove('hidden');
  document.querySelector('.shell').inert = true;
  enterBtn.textContent = state.started ? '回到牌桌' : '洗牌开局';
  enterBtn.focus({preventScroll:true});
}
function enterExperience() {
  introGate.classList.add('hidden');
  document.querySelector('.shell').inert = false;
  try { localStorage.setItem(guideKey, 'seen'); } catch {}
  if (!state.started) startNewGame();
  (guideFocus === guideButton ? guideButton : nextStep).focus({preventScroll:true});
}
guideButton.addEventListener('click', openGuide);
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !introGate.classList.contains('hidden')) enterExperience();
});
function guideStep() {
  hideHint();
  const steps = [
    [!state.started,'洗牌开局','先洗一副牌，为你的第一个角色定下时代。', startNewGame],
    [!state.eraCard,'抽时代牌','第一张牌决定故事发生的时代。', drawEra],
    [!state.main && !state.deck.some(isIdentityCard),'重新洗牌','牌堆中的身份牌已用完。新局会保留本页名册。', startNewGame],
    [!state.main,'抽主身份','抽出一张身份牌。沿途遇到的人物牌和王牌会自动记下。', drawIdentity],
    [!state.mainRevealed,'翻开身份牌','轻点牌背，看看你身处白昼朝堂还是暗夜江湖。', revealMainCard],
    [!state.fateStageDone,'抽宿命与羁绊','再抽一次，为角色添上际遇与牵挂。', drawFateAndBonds],
    [true,'收录角色','收进本页名册后，可以在同一时代继续抽下一位角色。',addCurrentOc]
  ];
  const [,label,help,action] = steps.find(step => step[0]);
  nextStep.textContent = label;
  addOcBtn.hidden = state.fateStageDone;
  document.querySelector('.mode-options').hidden = state.fateStageDone;
  nextStep.onclick = () => {
    action();
    const selected = state.fateStageDone ? 2 : state.main ? 1 : 0;
    const result = resultScroll.querySelectorAll('.result-item')[selected];
    resultScroll.scrollTop = result ? result.offsetTop - resultScroll.querySelector('.result-item').offsetTop : 0;
  };
  tip.textContent = help;
  if (nextStep.matches(':hover') && matchMedia('(hover:hover)').matches) explain(nextStep,stepExplanation);

}
// Inset the cut-paper silhouettes inside the celestial dial.
function insignia(id) {
  const cell = id - 1;
  const x = (cell % 4) * 100 / 3;
  const y = Math.floor(cell / 4) * 25;
  return `<div class="portrait" aria-hidden="true">
    <svg viewBox="0 0 200 200" fill="none" stroke="currentColor">
      <circle cx="100" cy="100" r="88" opacity=".5" stroke-width=".8"/>
      <circle cx="100" cy="100" r="83" stroke-dasharray="1 5.52" stroke-width="3" opacity=".65"/>
      <circle cx="100" cy="100" r="76" opacity=".24"/>
      <path d="M100 2L103 12L100 22L97 12ZM100 178L103 188L100 198L97 188ZM2 100L12 97L22 100L12 103ZM178 100L188 97L198 100L188 103Z" fill="currentColor" stroke="none"/>
    </svg>
    <span class="figure" style="background-position:${x}% ${y}%"></span>
  </div>`;
}
function identityFace(card) {
  const [id, name] = identities[card.key];
  return `<div class="card-face card-front role-front">
    <b class="role-rank">${card.symbol} ${card.rank}　·　${card.world}</b>
    ${insignia(id)}
    <span class="role-name${name.length >= 8 ? " long" : ""}">${name.replace(/牌$/, "")}</span></div>
    <div class="card-face card-reverse" aria-hidden="true"><img src="assets/arc-0.webp" alt=""></div>`;
}
function printCard(card, caption) {
  const art = {红桃:1,方块:2,梅花:3,黑桃:4}[card.name] || 0;
  return `<div class="card-face card-front"><img class="artwork" src="assets/arc-${art}.webp" alt="">
  <b class="index">${card.symbol} ${card.rank}</b><span class="card-title">${caption}</span></div>
  <div class="card-face card-reverse" aria-hidden="true"><img src="assets/arc-0.webp" alt=""><span>点此翻牌</span></div>`;
}
function dealAnimation(faceDown) {
  mainCard.getAnimations().forEach(animation => animation.cancel());
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (faceDown) {
    mainCard.animate([
      {transform:'translate3d(-35px,20px,-110px) rotateZ(-14deg) rotateY(-28deg)'},
      {transform:'translate3d(6px,-16px,58px) rotateX(8deg) rotateY(10deg)'},
      {transform:'translateZ(26px)'}
    ],{duration:520,easing:'ease-out'});
    return;
  }
  const end = 0;
  mainCard.animate([
    {transform:'translate3d(-32px,28px,-120px) rotateZ(-13deg) rotateY(180deg)'},
    {transform:'translate3d(10px,-24px,112px) rotateX(13deg) rotateY(180deg)',offset:.39},
    {transform:'translate3d(0,-8px,72px) rotateY('+ 72 +'deg)',offset:.68},
    {transform:'translateZ(26px) rotateY('+end+'deg)'}
  ],{duration:880,easing:'cubic-bezier(.25,.65,.32,1)'});
}
function triggerDrawEffect(type = "draw") {
  if (!drawAura || !sparkField) return;
  if (effectTimer) window.clearTimeout(effectTimer);
  drawAura.classList.remove("active");
  void drawAura.offsetWidth;
  drawAura.classList.add("active");

  const sparkCount = type === "reveal" ? 22 : type === "fate" ? 18 : 14;
  sparkField.innerHTML = "";
  for (let i = 0; i < sparkCount; i += 1) {
    const spark = document.createElement("i");
    spark.className = "spark";
    spark.style.setProperty("--angle", `${Math.round((360 / sparkCount) * i + Math.random() * 16)}deg`);
    spark.style.animationDelay = `${Math.random() * 120}ms`;
    sparkField.appendChild(spark);
  }

  effectTimer = window.setTimeout(() => {
    sparkField.innerHTML = "";
    effectTimer = null;
  }, 1100);
}

function triggerRoyalOmen(card) {
  if (!royalOmen) return;
  const isTrueKing = card.rank === "大王";
  if (royalTimer) window.clearTimeout(royalTimer);
  royalOmen.classList.remove("active", "true-king", "false-king");
  void royalOmen.offsetWidth;
  royalOmen.classList.add("active", isTrueKing ? "true-king" : "false-king");
  royalOmen.setAttribute("aria-hidden", "false");
  royalCrown.textContent = isTrueKing ? "♛" : "♜";
  royalTitle.textContent = isTrueKing ? "大王 · 真王临朝" : "小王 · 伪冕夜行";
  royalText.textContent = isTrueKing
    ? "正统皇权入局，金玺落案，所有皇室线权重上升。"
    : "伪王权现身，赤黑暗冕压境，幕后操盘者开始收网。";
  triggerDrawEffect("reveal");
  royalTimer = window.setTimeout(() => {
    royalOmen.classList.remove("active");
    royalOmen.setAttribute("aria-hidden", "true");
    royalTimer = null;
  }, 2100);
}

function triggerDualRoyalOmen() {
  if (!duelOmen) return;
  if (royalTimer) window.clearTimeout(royalTimer);
  royalOmen.classList.remove("active", "true-king", "false-king");
  royalOmen.setAttribute("aria-hidden", "true");
  duelOmen.classList.remove("active");
  void duelOmen.offsetWidth;
  duelOmen.classList.add("active");
  duelOmen.setAttribute("aria-hidden", "false");
  triggerDrawEffect("reveal");
  royalTimer = window.setTimeout(() => {
    duelOmen.classList.remove("active");
    duelOmen.setAttribute("aria-hidden", "true");
    royalTimer = null;
  }, 3400);
}

newGameBtn.addEventListener("click", startNewGame);
eraBtn.addEventListener("click", drawEra);
identityBtn.addEventListener("click", drawIdentity);
fateBtn.addEventListener("click", drawFateAndBonds);
addOcBtn.addEventListener("click", addCurrentOc);
clearBtn.addEventListener("click", clearResult);
mainCard.addEventListener("click", revealMainCard);
mainCard.addEventListener("keydown", event => {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    revealMainCard();
  }
});
rosterList.addEventListener("click", event => {
  const card = event.target.closest(".roster-card");
  if (!card) return;
  viewRosterDetail(Number(card.dataset.rosterId));
});
enterBtn.addEventListener("click", enterExperience);
resetCurrentCard();
let seenGuide = false;
try { seenGuide = localStorage.getItem(guideKey) === 'seen'; } catch {}
if (!seenGuide) openGuide();
renderRuleCards();
renderResult();
renderRoster();
updateControls();
bindTabs();
