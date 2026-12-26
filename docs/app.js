const SYSTEM = {
  standard: "BX / UX",
  custom: "CX",
  expand: "CXエクスパンド"
};

const CATALOG = {
  analysisLockChips: ["エンペラー", "ワルキューレ", "プラチップ"],
  standardBlades: [
    "ドランソード", "ヘルズサイズ", "ウィザードアロー", "ナイトシールド",
    "ドランソードV2", "ヘルズサイズV2", "ウィザードアローV2", "ナイトシールドV2",
    "コバルトドレイク", "ナイトランス", "シャークエッジ", "レオンクロー",
    "ヴァイパーテイル", "ライノホーン", "ドランダガー", "ヘルズチェイン",
    "フェニックスフェザー", "フェニックスウイング", "ワイバーンゲイル",
    "ユニコーンスティング", "スフィンクスカウル", "ティラノビート",
    "ヴァイスタイガー", "ブラックシェル", "ホエールウェーブ", "ベアスクラッチ",
    "クリムゾンガルーダ", "プテラスイング", "シノビナイフ", "マンモスタスク",
    "クロコクランチ", "シェルタードレイク", "トリケラプレス", "サムライスチール",
    "トリケラスパイキー", "ティラノロア", "サムライカリバー", "ゴートタックル",
    "シャークギル", "コバルトドラグーン", "ドランストライク", "ヘブンズリング",
    "ドランバスター", "ヘルズハンマー", "ヘルズネザー（ノーマル）", "ヘルズネザー（ロー）", "ウィザードロッド", "シノビシャドウ",
    "エアロペガサス", "レオンクレスト", "フェニックスラダー", "シルバーウルフ",
    "サムライセイバー", "ナイトメイル", "インパクトドレイク", "ゴーストサークル",
    "ゴーレムロック", "スコーピオスピア", "シャークスケイル", "ワイバーンホバー",
    "マミーカース", "オロチクラスタ", "クロックミラージュ", "メテオドラグーン",
    "バレットグリフォン", "グローリーワルキューレ", "ラスタードラグーン", "ジークスペリオン",
    "バニッシュルシファー", "ホルスシャッター",
    "ドランザースパイラル", "ドライガースラッシュ", "ドラシエルシールド",
    "ドラグーンストーム", "ライトニングエルドラゴ（ア）", "ライトニングエルドラゴ（連）",
    "ストームペガシス", "ロックレオーネ", "ビクトリーヴァルキリー",
    "ゼノエクスカリバー", "ストームスプリガン", "アイアンマン", "サノス",
    "スパイダーマン", "ヴェノム", "ルーク・スカイウォーカー", "ダース・ベイダー",
    "マンダロリアン", "モフ・ギデオン", "オプティマスプライム", "メガトロン",
    "オプティマスプライマル", "スタースクリーム"
  ],
  lockChips: [
    "ドラン", "ウィザード", "ペルセウス", "ヘルズ", "ライノ", "フォックス",
    "ペガサス", "ケルベロス", "ホエール", "ソル", "ウルフ", "フェニックス",
    "バハムート", "ナイト", "ラグナ", "ユニコーン", "クロコ",
    "ワルキューレ（メタル）", "エンペラー（メタル）"
  ],
  mainBlades: [
    "ブレイブ", "アーク", "ダーク", "リーパー", "ブラッシュ", "ブラスト",
    "フレイム", "ボルト", "ハント", "マイト", "フレア", "エクリプス"
  ],
  overBlades: ["B（ブレイク）", "G（ガード）", "F（フロー）", "P（ピーク）", "O（アウター）", "T（タフ）", "W（ウエイト）"],
  metalBlades: ["ブリッツ", "フォートレス", "レイジ", "デルタ", "ウイップ", "トレッド", "フォース"],
  assistBlades: [
    "S（スラッシュ）", "J（ジャギー）", "H（ヘビー）", "K（ナックル）",
    "O（オッド）", "R（ラウンド）", "B（バンパー）", "C（チャージ）",
    "A（アサルト）", "M（マッシブ）", "F（フリー）", "V（ヴァーチカル）",
    "T（ターン）", "D（デュアル）", "E（イレイズ）", "W（ウィール）",
    "Z（ジリオン）", "Q（クエル）"
  ],
  ratchets: [
    "0-60", "0-70", "0-80", "1-50", "1-60", "1-70", "1-80",
    "2-60", "2-70", "2-80", "3-60", "3-70", "3-80",
    "4-50", "4-60", "4-70", "4-80", "5-50", "5-60", "5-70", "5-80",
    "6-60", "6-70", "6-80", "7-60", "7-70", "7-80", "8-70", "8-80",
    "9-60", "9-70", "9-80", "4-55", "7-55", "9-65", "3-85", "M-65", "M-85",
    "Tr（ターボ・一体型）", "Op（オペレート・一体型）"
  ],
  bits: [
    "F（フラット）", "LF（ローフラット）", "R（ラッシュ）", "GF（ギヤフラット）",
    "A（アクセル）", "Q（クエイク）", "C（サイクロン）", "LC（ローサイクロン）", "L（レベル）",
    "RA（ラバーアクセル）", "LR（ローラッシュ）", "V（ボルテックス）",
    "GR（ギアラッシュ）", "UF（アンダーフラット）", "J（ジョルト）",
    "I（イグニッション）", "FF（フリーフラット）", "Tr（ターボ・一体型）",
    "T（テーパー）", "MT（メタルテーパー）", "P（ポイント）", "LP（ローポイント）", "HT（ハイテーパー）", "GP（ギヤポイント）",
    "H（ヘキサ）", "U（ユナイト）", "E（エレベート）", "TP（トランスポイント）",
    "K（キック）", "Z（ザップ）", "M（マージ）", "TK（トランスキック）",
    "GU（ギヤユナイト）", "Op（オペレート・一体型）",
    "B（ボール）", "O（オーブ）", "MO（メタルオーブ）", "GB（ギヤボール）", "DB（ディスクボール）",
    "G（グライド）", "FB（フリーボール）", "LO（ローオーブ）",
    "WB（ウォールボール）", "Y（イールディング）", "Nr（ナロー）",
    "N（ニードル）", "HN（ハイニードル）", "S（スパイク）", "GN（ギヤニードル）",
    "MN（メタルニードル）", "D（ドット）", "BS（バウンドスパイク）",
    "UN（アンダーニードル）", "W（ウェッジ）", "WW（ウォールウェッジ）",
    "DS（ディスクスパイク）"
  ]
};

const FINISHES = [
  "スピンフィニッシュ",
  "オーバーフィニッシュ",
  "バーストフィニッシュ",
  "エクストリームフィニッシュ",
  "その他"
];

const FINISH_SHORT = {
  "スピンフィニッシュ": "スピン",
  "オーバーフィニッシュ": "オーバー",
  "バーストフィニッシュ": "バースト",
  "エクストリームフィニッシュ": "エクストリーム",
  "その他": "その他"
};

const FINISH_POINTS = {
  "スピンフィニッシュ": 1,
  "オーバーフィニッシュ": 2,
  "バーストフィニッシュ": 2,
  "エクストリームフィニッシュ": 3,
  "その他": 0
};

const collator = new Intl.Collator("ja-JP", { numeric: true, sensitivity: "base" });
const sorted = values => [...values].sort(collator.compare);

const emptyBey = () => ({
  system: SYSTEM.standard,
  blade: "",
  lockChip: "",
  mainBlade: "",
  overBlade: "",
  metalBlade: "",
  assistBlade: "",
  ratchet: "",
  bit: ""
});

function normalizeBey(bey = {}) {
  const normalized = { ...emptyBey(), ...bey };
  // 分割前に保存されたデータは従来形状の「ノーマル」として引き継ぐ。
  if (normalized.blade === "ヘルズネザー") {
    normalized.blade = "ヘルズネザー（ノーマル）";
  }
  return normalized;
}

const states = {
  my: emptyBey(),
  opponent: emptyBey(),
  analysis: emptyBey()
};

let records = [];
let favorites = [];
let db;
let deleteCandidateID = null;
let toastTimer;

const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];

class BattleDatabase {
  static open() {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open("BeyLogX", 2);
      request.onupgradeneeded = () => {
        const database = request.result;
        if (!database.objectStoreNames.contains("battles")) {
          const store = database.createObjectStore("battles", { keyPath: "id" });
          store.createIndex("playedAt", "playedAt");
        }
        if (!database.objectStoreNames.contains("favoriteBeys")) {
          database.createObjectStore("favoriteBeys", { keyPath: "id" });
        }
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  static transact(storeName, mode, operation) {
    return new Promise((resolve, reject) => {
      const transaction = db.transaction(storeName, mode);
      const store = transaction.objectStore(storeName);
      const request = operation(store);
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
      transaction.onerror = () => reject(transaction.error);
    });
  }

  static all() { return this.transact("battles", "readonly", store => store.getAll()); }
  static put(record) { return this.transact("battles", "readwrite", store => store.put(record)); }
  static remove(id) { return this.transact("battles", "readwrite", store => store.delete(id)); }
  static allFavorites() { return this.transact("favoriteBeys", "readonly", store => store.getAll()); }
  static putFavorite(favorite) { return this.transact("favoriteBeys", "readwrite", store => store.put(favorite)); }
  static removeFavorite(id) { return this.transact("favoriteBeys", "readwrite", store => store.delete(id)); }
}

function makeSelect(label, key, options, state, blankLabel = "未選択") {
  const wrapper = document.createElement("label");
  wrapper.className = "field";
  const caption = document.createElement("span");
  caption.textContent = label;
  const select = document.createElement("select");
  select.dataset.key = key;

  const blank = document.createElement("option");
  blank.value = "";
  blank.textContent = blankLabel;
  select.append(blank);

  for (const value of sorted(options)) {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = value;
    select.append(option);
  }
  select.value = state[key] ?? "";
  select.addEventListener("change", () => {
    state[key] = select.value;
    if (state === states.analysis) renderAnalysis();
  });

  wrapper.append(caption, select);
  return wrapper;
}

function renderConfiguration(containerID, state, { analysis = false } = {}) {
  const container = document.getElementById(containerID);
  container.replaceChildren();

  const systemField = makeSelect(
    "シリーズ",
    "system",
    Object.values(SYSTEM),
    state,
    "シリーズを選択"
  );
  systemField.querySelector("select").addEventListener("change", () => {
    clearHiddenComponents(state);
    renderConfiguration(containerID, state, { analysis });
    if (analysis) renderAnalysis();
  });
  container.append(systemField);

  const note = document.createElement("p");
  note.className = "system-note";
  note.textContent = {
    [SYSTEM.standard]: "ブレードを1つ選択",
    [SYSTEM.custom]: "ロックチップ＋メイン＋アシスト",
    [SYSTEM.expand]: "ロックチップ＋オーバー＋メタル＋アシスト"
  }[state.system] ?? "";
  container.append(note);

  if (state.system === SYSTEM.standard) {
    const bladeField = makeSelect("ブレード", "blade", CATALOG.standardBlades, state);
    container.append(bladeField);

    // BX-52: show a stock-part shortcut only when Luster Dragoon is selected.
    // This changes only the ratchet and bit; the user's other selections
    // and saved battle records remain untouched.
    if (!analysis) {
      const stockButton = document.createElement("button");
      stockButton.type = "button";
      stockButton.className = "secondary-button";
      stockButton.textContent = "BX-52 純正構成（6-60 / LC）を入力";
      const updateStockButton = () => {
        stockButton.hidden = state.blade !== "ラスタードラグーン";
      };
      bladeField.querySelector("select").addEventListener("change", updateStockButton);
      stockButton.addEventListener("click", () => {
        if (state.blade !== "ラスタードラグーン") return;
        state.ratchet = "6-60";
        state.bit = "LC（ローサイクロン）";
        renderConfiguration(containerID, state, { analysis });
      });
      updateStockButton();
      container.append(stockButton);
    }
  } else if (state.system === SYSTEM.custom) {
    container.append(
      makeSelect("ロックチップ", "lockChip", analysis ? CATALOG.analysisLockChips : CATALOG.lockChips, state),
      makeSelect("メインブレード", "mainBlade", CATALOG.mainBlades, state),
      makeSelect("アシストブレード", "assistBlade", CATALOG.assistBlades, state)
    );
  } else if (state.system === SYSTEM.expand) {
    container.append(
      makeSelect("ロックチップ", "lockChip", analysis ? CATALOG.analysisLockChips : CATALOG.lockChips, state),
      makeSelect("オーバーブレード", "overBlade", CATALOG.overBlades, state),
      makeSelect("メタルブレード", "metalBlade", CATALOG.metalBlades, state),
      makeSelect("アシストブレード", "assistBlade", CATALOG.assistBlades, state)
    );
  }

  container.append(
    makeSelect("ラチェット", "ratchet", CATALOG.ratchets, state, analysis ? "指定しない" : "未選択"),
    makeSelect("ビット", "bit", CATALOG.bits, state, analysis ? "指定しない" : "未選択")
  );
}

function clearHiddenComponents(state) {
  if (state.system === SYSTEM.standard) {
    Object.assign(state, {
      lockChip: "", mainBlade: "", overBlade: "", metalBlade: "", assistBlade: ""
    });
  } else if (state.system === SYSTEM.custom) {
    Object.assign(state, { blade: "", overBlade: "", metalBlade: "" });
  } else {
    Object.assign(state, { blade: "", mainBlade: "" });
  }
}

function normalizeFavorite(value) {
  return {
    id: String(value.id),
    name: String(value.name || "名称未設定"),
    bey: normalizeBey(value.bey),
    updatedAt: String(value.updatedAt || "")
  };
}

function renderFavoriteControls(selectedID = $("#favorite-select")?.value || "") {
  const select = $("#favorite-select");
  if (!select) return;
  const sortedFavorites = [...favorites].sort((a, b) => collator.compare(a.name, b.name));
  select.replaceChildren(new Option(sortedFavorites.length ? "選択してください" : "登録なし", ""));
  for (const favorite of sortedFavorites) {
    select.append(new Option(favorite.name, favorite.id));
  }
  select.value = favorites.some(favorite => favorite.id === selectedID) ? selectedID : "";
  const disabled = !select.value;
  $("#favorite-apply-my").disabled = disabled;
  $("#favorite-apply-opponent").disabled = disabled;
  $("#favorite-delete").disabled = disabled;
}

async function saveFavorite(source) {
  const state = states[source];
  const input = $("#favorite-name");
  const name = input.value.trim() || displayName(state);
  const existing = favorites.find(favorite => favorite.name === name);
  const favorite = {
    id: existing?.id || crypto.randomUUID(),
    name,
    bey: { ...emptyBey(), ...state },
    updatedAt: new Date().toISOString()
  };

  try {
    await BattleDatabase.putFavorite(favorite);
    favorites = existing
      ? favorites.map(item => item.id === favorite.id ? favorite : item)
      : [...favorites, favorite];
    input.value = name;
    renderFavoriteControls(favorite.id);
    showToast(existing ? "よく使うベイを更新しました" : "よく使うベイに登録しました");
  } catch (error) {
    console.error(error);
    showToast("よく使うベイを保存できませんでした");
  }
}

function applyFavorite(target) {
  const favorite = favorites.find(item => item.id === $("#favorite-select").value);
  if (!favorite) return;
  Object.assign(states[target], emptyBey(), favorite.bey);
  renderConfiguration(target === "my" ? "my-config" : "opponent-config", states[target]);
  showToast(`${favorite.name}を${target === "my" ? "自分" : "相手"}へ呼び出しました`);
}

async function deleteFavorite() {
  const id = $("#favorite-select").value;
  const favorite = favorites.find(item => item.id === id);
  if (!favorite) return;
  try {
    await BattleDatabase.removeFavorite(id);
    favorites = favorites.filter(item => item.id !== id);
    renderFavoriteControls();
    showToast(`${favorite.name}を削除しました`);
  } catch (error) {
    console.error(error);
    showToast("よく使うベイを削除できませんでした");
  }
}

function swapBattleSides() {
  const previousMyBey = { ...states.my };
  Object.assign(states.my, states.opponent);
  Object.assign(states.opponent, previousMyBey);

  renderConfiguration("my-config", states.my);
  renderConfiguration("opponent-config", states.opponent);

  const winner = $('input[name="winner"]:checked').value;
  const swappedWinner = winner === "自分の勝ち"
    ? "相手の勝ち"
    : winner === "相手の勝ち"
      ? "自分の勝ち"
      : winner;
  $(`input[name="winner"][value="${swappedWinner}"]`).checked = true;

  const myReverse = $("#my-reverse").value;
  $("#my-reverse").value = $("#opponent-reverse").value;
  $("#opponent-reverse").value = myReverse;

  const mySelfDestruct = $("#my-self-destruct").value;
  $("#my-self-destruct").value = $("#opponent-self-destruct").value;
  $("#opponent-self-destruct").value = mySelfDestruct;

  showToast("自分と相手を入れ替えました");
}

function setInitialDate() {
  const now = new Date();
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60_000);
  $("#played-at").value = local.toISOString().slice(0, 16);
}

function isoWithoutMilliseconds(date) {
  return date.toISOString().replace(/\.\d{3}Z$/, "Z");
}

async function saveBattle(event) {
  event.preventDefault();
  const date = new Date($("#played-at").value);
  if (Number.isNaN(date.getTime())) {
    showToast("対戦日時を確認してください");
    return;
  }

  const record = {
    id: crypto.randomUUID(),
    playedAt: isoWithoutMilliseconds(date),
    myBey: { ...states.my },
    opponentBey: { ...states.opponent },
    winner: $('input[name="winner"]:checked').value,
    finish: $("#finish").value,
    stadium: $("#stadium").value,
    myReverseOccurred: $("#my-reverse").value === "true",
    opponentReverseOccurred: $("#opponent-reverse").value === "true",
    mySelfDestructOccurred: $("#my-self-destruct").value === "true",
    opponentSelfDestructOccurred: $("#opponent-self-destruct").value === "true",
    note: $("#note").value.trim()
  };

  try {
    await BattleDatabase.put(record);
    records.unshift(record);
    $("#note").value = "";
    $("#my-reverse").value = "false";
    $("#opponent-reverse").value = "false";
    $("#my-self-destruct").value = "false";
    $("#opponent-self-destruct").value = "false";
    setInitialDate();
    renderAllDataViews();
    showToast("対戦結果を保存しました");
  } catch (error) {
    console.error(error);
    showToast("保存できませんでした");
  }
}

function displayName(bey) {
  const lower = [bey.ratchet, bey.bit].filter(Boolean).join("・");
  const blade = bladeDescription(bey);
  return lower ? `${blade}  ${lower}` : blade;
}

function bladeDescription(bey, normalize = false) {
  let parts;
  if (bey.system === SYSTEM.standard) {
    parts = [bey.blade];
  } else if (bey.system === SYSTEM.custom) {
    parts = [normalize ? analysisLockChip(bey.lockChip) : bey.lockChip, bey.mainBlade, bey.assistBlade];
  } else {
    parts = [
      normalize ? analysisLockChip(bey.lockChip) : bey.lockChip,
      bey.overBlade,
      bey.metalBlade,
      bey.assistBlade
    ];
  }
  return parts.filter(Boolean).join(" / ") || "ブレード未選択";
}

function formatDate(value) {
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? value
    : new Intl.DateTimeFormat("ja-JP", {
        year: "numeric", month: "numeric", day: "numeric", hour: "2-digit", minute: "2-digit"
      }).format(date);
}

function escapeHTML(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function renderHistory() {
  const wins = records.filter(record => record.winner === "自分の勝ち").length;
  const losses = records.filter(record => record.winner === "相手の勝ち").length;
  const draws = records.length - wins - losses;
  $("#history-summary").innerHTML = `
    <div class="summary-tile"><strong>${records.length}</strong><span>対戦</span></div>
    <div class="summary-tile win"><strong>${wins}</strong><span>自分の勝ち</span></div>
    <div class="summary-tile loss"><strong>${losses}</strong><span>自分の負け</span></div>
    <div class="summary-tile"><strong>${draws}</strong><span>引き分け</span></div>
  `;

  const list = $("#history-list");
  if (records.length === 0) {
    list.innerHTML = `<div class="empty-state"><strong>対戦記録がありません</strong>「記録する」から最初の対戦を保存しましょう。</div>`;
    return;
  }

  list.innerHTML = records.map(record => {
    const type = record.winner === "自分の勝ち" ? "win" : record.winner === "相手の勝ち" ? "loss" : "draw";
    const label = type === "win" ? "勝" : type === "loss" ? "負" : "分";
    const events = [
      record.myReverseOccurred ? "自分リバース" : "",
      record.opponentReverseOccurred ? "相手リバース" : "",
      record.mySelfDestructOccurred ? "自分自滅" : "",
      record.opponentSelfDestructOccurred ? "相手自滅" : ""
    ].filter(Boolean);
    const eventText = events.length ? `・${events.join("・")}` : "";
    return `
      <article class="history-item ${type}">
        <div class="result-orb">${label}</div>
        <div class="history-main">
          <strong>${escapeHTML(displayName(record.myBey))}</strong>
          <span>vs ${escapeHTML(displayName(record.opponentBey))}</span>
          <span class="history-meta">${escapeHTML(record.finish)}・${escapeHTML(record.stadium)}${escapeHTML(eventText)}・${escapeHTML(formatDate(record.playedAt))}</span>
        </div>
        <button class="delete-button" type="button" data-delete-id="${escapeHTML(record.id)}" aria-label="この対戦を削除">削除</button>
      </article>
    `;
  }).join("");
}

function hasBladeSelection(bey) {
  if (bey.system === SYSTEM.standard) return Boolean(bey.blade);
  if (bey.system === SYSTEM.custom) return Boolean(bey.lockChip || bey.mainBlade || bey.assistBlade);
  return Boolean(bey.lockChip || bey.overBlade || bey.metalBlade || bey.assistBlade);
}

function analysisLockChip(value = "") {
  if (!value) return "";
  if (value.includes("エンペラー")) return "エンペラー";
  if (value.includes("ワルキューレ")) return "ワルキューレ";
  return "プラチップ";
}

function sameBladeForAnalysis(recorded, selected) {
  if (recorded.system !== selected.system) return false;
  if (selected.system === SYSTEM.standard) return recorded.blade === selected.blade;
  if (selected.system === SYSTEM.custom) {
    return analysisLockChip(recorded.lockChip) === analysisLockChip(selected.lockChip)
      && recorded.mainBlade === selected.mainBlade
      && recorded.assistBlade === selected.assistBlade;
  }
  return analysisLockChip(recorded.lockChip) === analysisLockChip(selected.lockChip)
    && recorded.overBlade === selected.overBlade
    && recorded.metalBlade === selected.metalBlade
    && recorded.assistBlade === selected.assistBlade;
}

function matchesSelected(recorded, selected) {
  return sameBladeForAnalysis(recorded, selected)
    && (!selected.ratchet || recorded.ratchet === selected.ratchet)
    && (!selected.bit || recorded.bit === selected.bit);
}

function opponentKey(bey) {
  const normalized = {
    system: bey.system,
    blade: bey.blade || "",
    lockChip: bey.system === SYSTEM.standard ? "" : analysisLockChip(bey.lockChip),
    mainBlade: bey.mainBlade || "",
    overBlade: bey.overBlade || "",
    metalBlade: bey.metalBlade || "",
    assistBlade: bey.assistBlade || "",
    ratchet: bey.ratchet || "",
    bit: bey.bit || ""
  };
  return JSON.stringify(normalized);
}

function emptyOutcome(){return {wins:0,losses:0,draws:0,winPoints:0,lossPoints:0,winFinishes:{},lossFinishes:{}};}

function resultWithoutReverse(result, finish, own, opponent) {
  if (Boolean(own) === Boolean(opponent)) return { result, finish };
  return { result: own ? "loss" : "win", finish: "オーバーフィニッシュ" };
}

function addOutcome(target, result, finish) {
  if (result === "draw") { target.draws += 1; return; }
  const win = result === "win";
  const points = FINISH_POINTS[finish] ?? 0;
  const finishes = win ? target.winFinishes : target.lossFinishes;
  if (win) { target.wins += 1; target.winPoints += points; }
  else { target.losses += 1; target.lossPoints += points; }
  finishes[finish] = (finishes[finish] ?? 0) + 1;
}

function summaryMetrics(summary){
  const count=summary.wins+summary.losses+summary.draws;
  const decided=summary.wins+summary.losses;
  return {count,winRate:decided?summary.wins/decided:0,expectedPoints:count?(summary.winPoints-summary.lossPoints)/count:0};
}

function emptyAggregate(opposingBey) {
  return {
    opponentBlade: bladeDescription(opposingBey, true),
    opponentRatchet: opposingBey.ratchet || "",
    opponentBit: opposingBey.bit || "",
    opponentConfiguration: JSON.parse(opponentKey(opposingBey)),
    ...emptyOutcome(),
    reverseOccurrences: 0,
    opponentReverseOccurrences: 0,
    reverseBattles: 0,
    withoutReverse: emptyOutcome()
  };
}

function addAnalysisEntry(
  map,
  opposingBey,
  result,
  record,
  reverseOccurred,
  opposingReverseOccurred
) {
  const key = opponentKey(opposingBey);
  const aggregate = map.get(key) ?? emptyAggregate(opposingBey);
  if (reverseOccurred) aggregate.reverseOccurrences += 1;
  if (opposingReverseOccurred) aggregate.opponentReverseOccurrences += 1;

  if (reverseOccurred || opposingReverseOccurred) aggregate.reverseBattles += 1;
  addOutcome(aggregate, result, record.finish);
  const hypothetical = resultWithoutReverse(result, record.finish, reverseOccurred, opposingReverseOccurred);
  addOutcome(aggregate.withoutReverse, hypothetical.result, hypothetical.finish);
  map.set(key, aggregate);
}

function analyze(selected) {
  if (!hasBladeSelection(selected)) return [];
  const map = new Map();

  for (const record of records) {
    if (matchesSelected(record.myBey, selected)) {
      const result = record.winner === "引き分け" ? "draw" : record.winner === "自分の勝ち" ? "win" : "loss";
      addAnalysisEntry(
        map, record.opponentBey, result, record,
        record.myReverseOccurred, record.opponentReverseOccurred
      );
    }
    if (matchesSelected(record.opponentBey, selected)) {
      const result = record.winner === "引き分け" ? "draw" : record.winner === "相手の勝ち" ? "win" : "loss";
      addAnalysisEntry(
        map, record.myBey, result, record,
        record.opponentReverseOccurred, record.myReverseOccurred
      );
    }
  }

  return [...map.values()].sort((a, b) => {
    const countDifference = battleCount(b) - battleCount(a);
    return countDifference || collator.compare(
      `${a.opponentBlade} ${a.opponentRatchet} ${a.opponentBit}`,
      `${b.opponentBlade} ${b.opponentRatchet} ${b.opponentBit}`
    );
  });
}

const battleCount = summary => summary.wins + summary.losses + summary.draws;
const percentage = value => new Intl.NumberFormat("ja-JP", {
  style: "percent", minimumFractionDigits: 1, maximumFractionDigits: 1
}).format(value);

function finishDescription(finishes) {
  const parts = FINISHES
    .filter(finish => (finishes[finish] ?? 0) > 0)
    .map(finish => `${FINISH_SHORT[finish]} ${finishes[finish]}回`);
  return parts.length ? parts.join("・") : "なし";
}

function selectedBeyName(bey) {
  const blade = bladeDescription(bey, true);
  const lower = [bey.ratchet, bey.bit].filter(Boolean).join("・");
  return lower ? `${blade}・${lower}` : blade;
}

function selfDestructSummary(selected) {
  let appearanceCount = 0;
  let occurrenceCount = 0;

  for (const record of records) {
    if (matchesSelected(record.myBey, selected)) {
      appearanceCount += 1;
      if (record.mySelfDestructOccurred) occurrenceCount += 1;
    }
    if (matchesSelected(record.opponentBey, selected)) {
      appearanceCount += 1;
      if (record.opponentSelfDestructOccurred) occurrenceCount += 1;
    }
  }

  return { appearanceCount, occurrenceCount };
}

function renderSelfDestructSummary() {
  const container = $("#analysis-self-destruct");
  if (!hasBladeSelection(states.analysis) || !states.analysis.bit) {
    container.hidden = true;
    container.replaceChildren();
    return;
  }

  const summary = selfDestructSummary(states.analysis);
  const rate = summary.appearanceCount ? percentage(summary.occurrenceCount / summary.appearanceCount) : "—";
  const selectedName = selectedBeyName(states.analysis);
  container.hidden = false;
  container.innerHTML = `
    <div>
      <span class="self-destruct-label">選択カスタムの自滅傾向</span>
      <strong>${escapeHTML(selectedName)}</strong>
      <small>未指定のパーツはすべてまとめて集計</small>
    </div>
    <div class="self-destruct-metric">
      <strong>${rate}</strong>
      <span>自滅率</span>
      <small>${summary.occurrenceCount}回 / ${summary.appearanceCount}戦</small>
    </div>
  `;
}

function matchupJudgement(winRate, expectedPoints) {
  if (winRate > 0.5 && expectedPoints > 0) return { label: "有利", className: "favorable" };
  if (winRate < 0.5 && expectedPoints < 0) return { label: "不利", className: "unfavorable" };
  if (winRate === 0.5 && expectedPoints === 0) return { label: "互角", className: "even" };
  return { label: "傾向混在", className: "mixed" };
}

function signedPoints(value) {
  return (value > 0 ? "+" : "") + value.toFixed(2);
}

function outcomeText(summary) {
  return summary.wins + "勝 " + summary.losses + "敗" + (summary.draws ? " " + summary.draws + "分" : "");
}

function netPointsText(summary) {
  const net = summary.winPoints - summary.lossPoints;
  return (net > 0 ? "+" : "") + net;
}

function totalPointsHTML(summary) {
  return `<div class="advantage-total-points">
    <div class="total-win"><span>総得点</span><strong>${summary.winPoints}</strong></div>
    <div class="total-loss"><span>総失点</span><strong>${summary.lossPoints}</strong></div>
    <div class="total-net"><span>得失点差</span><strong>${netPointsText(summary)}</strong></div>
  </div>`;
}

function withoutReverseHTML(summary) {
  if (!summary.reverseBattles) return "";
  const reference = summary.withoutReverse;
  const { winRate, expectedPoints } = summaryMetrics(reference);
  const judgement = matchupJudgement(winRate, expectedPoints);
  return `
    <div class="advantage-reference">
      <div class="reference-heading"><strong>リバースなしの場合（参考値）</strong>
        <span class="judgement-badge ${judgement.className}">${judgement.label}</span>
      </div>
      <div class="reference-metrics">
        <div><span>結果</span><strong>${outcomeText(reference)}</strong></div>
        <div><span>勝率</span><strong>${percentage(winRate)}</strong></div>
        <div><span>期待値 / 戦</span><strong>${signedPoints(expectedPoints)}</strong></div>
      </div>
      ${totalPointsHTML(reference)}
      <small>勝ち方：${escapeHTML(finishDescription(reference.winFinishes))}</small>
      <small>負け方：${escapeHTML(finishDescription(reference.lossFinishes))}</small>
    </div>
  `;
}

const ADVANTAGE_MIN_BATTLES = 10;

function rankedAdvantage(selected, sortKey) {
  const eligible = analyze(selected)
    .map(summary => {
      const { count, winRate, expectedPoints } = summaryMetrics(summary);
      return { ...summary, count, winRate, expectedPoints, judgement: matchupJudgement(winRate, expectedPoints) };
    })
    .filter(summary => summary.count >= ADVANTAGE_MIN_BATTLES);

  eligible.sort((a, b) => {
    const pointsFirst = sortKey.startsWith("expectedPoints");
    const ascending = sortKey.endsWith("Low");
    const primary = pointsFirst
      ? a.expectedPoints - b.expectedPoints
      : a.winRate - b.winRate;
    const secondary = pointsFirst
      ? a.winRate - b.winRate
      : a.expectedPoints - b.expectedPoints;
    const direction = ascending ? 1 : -1;
    return direction * (primary || secondary) || collator.compare(
      `${a.opponentBlade} ${a.opponentRatchet} ${a.opponentBit}`,
      `${b.opponentBlade} ${b.opponentRatchet} ${b.opponentBit}`
    );
  });
  return eligible;
}

function exportOutcome(summary) {
  const { count, winRate, expectedPoints } = summaryMetrics(summary);
  return {
    count, wins: summary.wins, losses: summary.losses, draws: summary.draws,
    winPoints: summary.winPoints, lossPoints: summary.lossPoints,
    netPoints: summary.winPoints - summary.lossPoints,
    winRate, expectedPoints,
    judgement: matchupJudgement(winRate, expectedPoints).label,
    winFinishes: Object.fromEntries(FINISHES.map(finish => [finish, summary.winFinishes[finish] ?? 0])),
    lossFinishes: Object.fromEntries(FINISHES.map(finish => [finish, summary.lossFinishes[finish] ?? 0]))
  };
}

function makeAdvantageJSON(selected, sortKey) {
  const rankings = rankedAdvantage(selected, sortKey);
  const matchedRecords = exportRecords().filter(record =>
    matchesSelected(record.myBey, selected) || matchesSelected(record.opponentBey, selected)
  );
  return {
    schemaVersion: 1,
    type: "BeyLogX.matchupJudgement",
    exportedAt: new Date().toISOString(),
    selectedBey: { ...selected },
    selectedBeyName: selectedBeyName(selected),
    sortKey,
    minimumBattles: ADVANTAGE_MIN_BATTLES,
    perspective: "selectedBey",
    winRateFormula: "wins / (wins + losses); zero when no decided battles",
    expectedPointsFormula: "(winPoints - lossPoints) / count",
    finishPoints: { ...FINISH_POINTS },
    reverseCounting: "number of battles with reverse on each side",
    reverseReferenceRules: {
      selectedOnly: "over loss (-2)",
      opponentOnly: "over win (+2)",
      bothOrNeither: "unchanged"
    },
    rankingCount: rankings.length,
    rankings: rankings.map((summary, index) => ({
      rank: index + 1,
      opponentBlade: summary.opponentBlade,
      opponentRatchet: summary.opponentRatchet,
      opponentBit: summary.opponentBit,
      opponentConfiguration: summary.opponentConfiguration,
      actual: exportOutcome(summary),
      reverse: {
        selected: summary.reverseOccurrences,
        opponent: summary.opponentReverseOccurrences,
        either: summary.reverseBattles,
        both: summary.reverseOccurrences + summary.opponentReverseOccurrences - summary.reverseBattles
      },
      withoutReverse: summary.reverseBattles ? exportOutcome(summary.withoutReverse) : null
    })),
    matchedRecordsScope: "All records matching selectedBey, including matchups below minimumBattles. Each original record included once; ranking aggregates retain existing per-side counting.",
    matchedRecordCount: matchedRecords.length,
    matchedRecords
  };
}

function exportAdvantageJSON() {
  if (!hasBladeSelection(states.analysis) || !states.analysis.bit) return;
  try {
    const payload = makeAdvantageJSON(states.analysis, $("#advantage-sort").value);
    const name = selectedBeyName(states.analysis).replace(/[\\/:*?"<>|]/g, "_");
    download(JSON.stringify(payload, null, 2), "BeyLogX_有利不利_" + name + "_" + dateStamp() + ".json", "application/json;charset=utf-8");
    showToast("有利不利判定のJSONを書き出しました");
  } catch (error) {
    console.error(error);
    showToast("JSONを書き出せませんでした");
  }
}

function renderAdvantage() {
  const selection = $("#advantage-selection");
  const container = $("#advantage-results");
  const shotButton = $("#advantage-scrollshot");
  const jsonButton = $("#advantage-json");
  shotButton.disabled = true;
  jsonButton.disabled = true;
  if (!hasBladeSelection(states.analysis) || !states.analysis.bit) {
    selection.innerHTML = "";
    container.innerHTML = `<div class="empty-state"><strong>ブレードとビットを選択してください</strong>結果検索へ戻り、判定したいカスタムを選んでください。</div>`;
    return;
  }

  selection.innerHTML = `
    <span>判定するカスタム</span>
    <strong>${escapeHTML(selectedBeyName(states.analysis))}</strong>
  `;

  const eligible = rankedAdvantage(states.analysis, $("#advantage-sort").value);
  jsonButton.disabled = false;

  if (eligible.length === 0) {
    container.innerHTML = `<div class="empty-state"><strong>10戦以上の相手構成がありません</strong>同じブレード＋ビットの相手と10戦以上対戦すると判定されます。</div>`;
    return;
  }

  shotButton.disabled = false;
  container.innerHTML = eligible.map((summary, index) => `
    <article class="card advantage-row">
      <span class="ranking-number">${index + 1}</span>
      <div class="advantage-opponent">
        <span>対戦相手</span>
        <strong>${escapeHTML(summary.opponentBlade)}</strong>
        <small>${escapeHTML(summary.opponentRatchet || "ラチェット未選択")}・${escapeHTML(summary.opponentBit || "ビット未選択")}・${summary.wins}勝 ${summary.losses}敗${summary.draws ? ` ${summary.draws}分` : ""}（${summary.count}戦）</small>
      </div>
      <span class="judgement-badge ${summary.judgement.className}">${summary.judgement.label}</span>
      <div class="advantage-value win-rate">
        <strong>${percentage(summary.winRate)}</strong>
        <span>勝率</span>
      </div>
      <div class="advantage-value expected">
        <strong>${summary.expectedPoints > 0 ? "+" : ""}${summary.expectedPoints.toFixed(2)}</strong>
        <span>ポイント期待値 / 戦</span>
      </div>
      ${totalPointsHTML(summary)}
      <div class="advantage-finishes">
        <div class="advantage-win-finishes"><span>勝ち方</span><strong>${escapeHTML(finishDescription(summary.winFinishes))}</strong></div>
        <div class="advantage-loss-finishes"><span>負け方</span><strong>${escapeHTML(finishDescription(summary.lossFinishes))}</strong></div>
      </div>
      <div class="advantage-reverse">
        <span>リバース（発生試合数）</span>
        <strong>自分 ${summary.reverseOccurrences}回　相手 ${summary.opponentReverseOccurrences}回</strong>
      </div>
      ${withoutReverseHTML(summary)}
    </article>
  `).join("");
}

// Render every visible ranking card into a local PNG, including off-screen cards.
function makeAdvantageScrollshots() {
  const rows = $$("#advantage-results .advantage-row");
  if (!rows.length) return [];
  const width = 720, margin = 24, padding = 22, lineHeight = 31;
  const font = '"Hiragino Sans", "Yu Gothic", system-ui, sans-serif';
  const measure = document.createElement("canvas").getContext("2d");
  if (!measure) throw new Error("Canvas unavailable");
  const wrap = (value, size, bold, maxWidth) => {
    measure.font = (bold ? "700 " : "400 ") + size + "px " + font;
    const output = [];
    let line = "";
    for (const char of String(value)) {
      if (line && measure.measureText(line + char).width > maxWidth) {
        output.push(line); line = "";
      }
      line += char;
    }
    if (line) output.push(line);
    return output.map(text => ({ text, size, bold }));
  };
  const line = (value, size = 22, bold = false) => wrap(value, size, bold, width - 2 * (margin + padding));
  const txt = (row, selector) => row.querySelector(selector)?.textContent?.trim() || "";
  const cards = rows.map(row => {
    const ref = row.querySelector(".advantage-reference");
    const lines = [
      ...line(txt(row, ".ranking-number") + ". " + txt(row, ".advantage-opponent strong"), 26, true),
      ...line(txt(row, ".advantage-opponent small"), 21),
      ...line("実績：" + txt(row, ".judgement-badge") + "　勝率 " + txt(row, ".win-rate strong") + "　期待値 " + txt(row, ".expected strong"), 23, true),
      ...line("総得点 " + txt(row, ".total-win strong") + "　総失点 " + txt(row, ".total-loss strong") + "　得失点差 " + txt(row, ".total-net strong"), 22, true),
      ...line("勝ち方：" + txt(row, ".advantage-win-finishes strong"), 20),
      ...line("負け方：" + txt(row, ".advantage-loss-finishes strong"), 20),
      ...line("リバース：" + txt(row, ".advantage-reverse strong"), 22)
    ];
    if (ref) {
      lines.push(...line("リバースなしの場合（参考値） " + txt(ref, ".judgement-badge"), 22, true));
      const values = [...ref.querySelectorAll(".reference-metrics > div")].map(div => txt(div, "span") + " " + txt(div, "strong"));
      lines.push(...line(values.join("　"), 22));
      lines.push(...line("総得点 " + txt(ref, ".total-win strong") + "　総失点 " + txt(ref, ".total-loss strong") + "　得失点差 " + txt(ref, ".total-net strong"), 22));
      for (const detail of ref.querySelectorAll("small")) lines.push(...line(detail.textContent.trim(), 20));
    }
    return { lines, height: padding * 2 + lines.length * lineHeight };
  });
  const order = $("#advantage-sort").selectedOptions[0]?.textContent || "";
  const header = [
    ...line("ベイログX｜有利不利判定", 31, true),
    ...line("自分：" + txt(document, "#advantage-selection strong"), 25, true),
    ...line(order + "・10戦以上・" + rows.length + "構成", 21),
    ...line("参考値：自分のみ→オーバー負け、相手のみ→オーバー勝ち、両方→実績維持", 19),
    ...line("期待値＝（獲得ポイント−失点ポイント）÷対戦数", 19)
  ];
  // Stay below conservative mobile canvas limits. Split exceptionally long reports, never omit a row.
  const headerHeight = margin * 2 + (header.length + 1) * lineHeight;
  const pages = [];
  let page = [], height = headerHeight;
  for (const card of cards) {
    if (page.length && height + card.height + 12 > 7800) {
      pages.push({ cards: page, height }); page = []; height = headerHeight;
    }
    page.push(card); height += card.height + 12;
  }
  if (page.length) pages.push({ cards: page, height });
  return pages.map((item, index) => {
    const canvas = document.createElement("canvas");
    canvas.width = width; canvas.height = item.height;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Canvas unavailable");
    ctx.fillStyle = "#f2f5f9"; ctx.fillRect(0, 0, width, canvas.height);
    ctx.textBaseline = "middle";
    function paint(lines, x, y) {
      for (const entry of lines) {
        ctx.fillStyle = entry.bold ? "#172033" : "#475569";
        ctx.font = (entry.bold ? "700 " : "400 ") + entry.size + "px " + font;
        ctx.fillText(entry.text, x, y + lineHeight / 2);
        y += lineHeight;
      }
      return y;
    }
    let y = paint(header, margin + padding, margin);
    y = paint(line("ページ " + (index + 1) + " / " + pages.length, 19), margin + padding, y) + margin;
    for (const card of item.cards) {
      ctx.fillStyle = "#ffffff"; ctx.fillRect(margin, y, width - margin * 2, card.height);
      paint(card.lines, margin + padding, y + padding);
      y += card.height + 12;
    }
    const uri = canvas.toDataURL("image/png");
    canvas.width = canvas.height = 1;
    if (!uri.startsWith("data:image/png;base64,")) throw new Error("PNG generation failed");
    const bytes = Uint8Array.from(atob(uri.split(",")[1]), char => char.charCodeAt(0));
    const suffix = pages.length > 1 ? "_" + (index + 1) : "";
    return new File([bytes], "BeyLogX_有利不利_" + dateStamp() + suffix + ".png", { type: "image/png" });
  });
}

function showScrollshotDownloads(files) {
  if (files.length === 1) {
    download(files[0], files[0].name, "image/png");
    showToast("スクロールショットを書き出しました");
    return;
  }
  const dialog = document.createElement("dialog");
  dialog.className = "scrollshot-downloads";
  const heading = document.createElement("h3");
  heading.textContent = "スクロールショット（" + files.length + "枚）";
  dialog.append(heading);
  const urls = files.map(file => {
    const url = URL.createObjectURL(file);
    const link = document.createElement("a");
    link.href = url; link.download = file.name; link.textContent = file.name;
    dialog.append(link);
    return url;
  });
  const close = document.createElement("button");
  close.type = "button"; close.className = "secondary-button"; close.textContent = "閉じる";
  close.addEventListener("click", () => dialog.close());
  dialog.append(close);
  dialog.addEventListener("close", () => { urls.forEach(url => URL.revokeObjectURL(url)); dialog.remove(); }, { once: true });
  document.body.append(dialog); dialog.showModal();
}

async function exportAdvantageScrollshot() {
  try {
    const files = makeAdvantageScrollshots();
    if (!files.length) return;
    if (navigator.share && navigator.canShare?.({ files })) {
      try { await navigator.share({ files, title: "ベイログX 有利不利判定" }); return; }
      catch (error) { if (error.name === "AbortError") return; }
    }
    showScrollshotDownloads(files);
  } catch (error) {
    console.error(error);
    showToast("スクロールショットを作成できませんでした");
  }
}


function graphIdentity(bey) {
  if (!hasBladeSelection(bey) || !bey.bit) return null;
  const config = JSON.parse(opponentKey(bey));
  config.ratchet = "";
  if (config.system === SYSTEM.standard) {
    config.lockChip = config.mainBlade = config.overBlade = config.metalBlade = config.assistBlade = "";
  } else if (config.system === SYSTEM.custom) {
    config.blade = config.overBlade = config.metalBlade = "";
  } else {
    config.blade = config.mainBlade = "";
  }
  return {key:JSON.stringify(config),blade:bladeDescription(bey,true),bit:bey.bit.split("（")[0],label:bladeDescription(bey,true)+" "+bey.bit.split("（")[0]};
}

function buildMatchupGraph(source, stadium, minimum) {
  const nodes = new Map(), pairs = new Map(), seen = new Set();
  for (const record of source) {
    if (stadium !== "all" && (record.stadium || "エクストリームスタジアム") !== stadium) continue;
    if (record.id && seen.has(record.id)) continue;
    if (record.id) seen.add(record.id);
    const my = graphIdentity(record.myBey), other = graphIdentity(record.opponentBey);
    if (!my || !other || my.key === other.key) continue;
    if (!["自分の勝ち","相手の勝ち","引き分け"].includes(record.winner)) continue;
    const [a,b] = my.key < other.key ? [my,other] : [other,my];
    const key = JSON.stringify([a.key,b.key]);
    const pair = pairs.get(key) || {a:a.key,b:b.key,...emptyOutcome()};
    const result = record.winner === "引き分け" ? "draw" :
      ((record.winner === "自分の勝ち") === (my.key === a.key) ? "win" : "loss");
    addOutcome(pair,result,record.finish);
    pairs.set(key,pair); nodes.set(a.key,a); nodes.set(b.key,b);
  }
  const eligible = [...pairs.values()].map(p=>({...p,...summaryMetrics(p)})).filter(p=>p.count>=minimum);
  const totals = new Map();
  for(const p of eligible) for(const k of [p.a,p.b]) totals.set(k,(totals.get(k)||0)+p.count);
  return {nodes:[...nodes.values()].filter(n=>totals.has(n.key)).map(n=>({...n,count:totals.get(n.key)})).sort((a,b)=>b.count-a.count||collator.compare(a.label,b.label)),pairs:eligible};
}

function graphDirection(pair,mode,tolerance) {
  if(mode==="winRate" && pair.wins+pair.losses===0) return null;
  const value=mode==="winRate"?(pair.winRate-.5)*100:pair.expectedPoints;
  return Math.abs(value)<=tolerance+1e-9?"even":value>0?"a":"b";
}

const graphTolerances={winRate:2,expectedPoints:.1};

/* v21: local SVG camera; the page itself is not zoomed. */
let graphCamera = null;
function graphCameraFit(w,h,vw,vh) {
  const fit=Math.min(vw/w,vh/h);
  return {w,h,vw,vh,fit,scale:fit,cx:w/2,cy:h/2};
}
function constrainGraphCamera(c) {
  const halfW=c.vw/(2*c.scale),halfH=c.vh/(2*c.scale);
  c.cx=halfW*2>=c.w?c.w/2:Math.max(halfW,Math.min(c.w-halfW,c.cx));
  c.cy=halfH*2>=c.h?c.h/2:Math.max(halfH,Math.min(c.h-halfH,c.cy));
  return c;
}
function zoomGraphCamera(c,scale,from,to=from) {
  const next=Math.max(c.fit,Math.min(Math.max(c.fit*12,3),scale));
  const wx=c.cx+(from.x-c.vw/2)/c.scale,wy=c.cy+(from.y-c.vh/2)/c.scale;
  return constrainGraphCamera({...c,scale:next,cx:wx-(to.x-c.vw/2)/next,cy:wy-(to.y-c.vh/2)/next});
}
function paintGraphCamera() {
  const c=graphCamera,svg=$("#graph-canvas").querySelector("svg");
  if(!c||!svg)return;
  const w=c.vw/c.scale,h=c.vh/c.scale;
  svg.setAttribute("viewBox",[c.cx-w/2,c.cy-h/2,w,h].join(" "));
  $("#graph-zoom-level").textContent=Math.round(c.scale/c.fit*100)+"%";
  $("#graph-zoom-out").disabled=c.scale<=c.fit+1e-9;
  $("#graph-zoom-in").disabled=c.scale>=Math.max(c.fit*12,3)-1e-9;
}
function resetGraphCamera() {
  const box=$("#graph-canvas"),svg=box.querySelector("svg");
  if(!svg) {
    graphCamera=null;$("#graph-zoom-level").textContent="—";
    for(const id of ["graph-zoom-in","graph-zoom-out","graph-zoom-fit"]) $("#"+id).disabled=true;
    return;
  }
  const w=Number(svg.getAttribute("width")),h=Number(svg.getAttribute("height"));
  if(!box.clientWidth||!box.clientHeight||!w||!h)return;
  graphCamera=graphCameraFit(w,h,box.clientWidth,box.clientHeight);
  $("#graph-zoom-fit").disabled=false;
  paintGraphCamera();
}
function zoomGraphBy(factor) {
  if(!graphCamera)return;
  const c=graphCamera;
  graphCamera=zoomGraphCamera(c,c.scale*factor,{x:c.vw/2,y:c.vh/2});
  paintGraphCamera();
}
function bindGraphGestures() {
  const box=$("#graph-canvas"),pointers=new Map();
  let moved=false, startNode=null, first=null;
  const point=e=>{const rect=box.getBoundingClientRect();return {x:e.clientX-rect.left-box.clientLeft,y:e.clientY-rect.top-box.clientTop};};
  const middle=(a,b)=>({x:(a.x+b.x)/2,y:(a.y+b.y)/2});
  const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
  const focus=key=>{
    if(!key)return;
    $("#graph-focus").value=$("#graph-focus").value===key?"":key;
    renderMatchupGraph();
  };
  box.addEventListener("pointerdown",e=>{
    if(!graphCamera||(e.pointerType==="mouse"&&e.button!==0))return;
    const p=point(e);
    if(!pointers.size){moved=false;first=p;startNode=e.target.closest("[data-graph-key]")?.dataset.graphKey||null;}
    else moved=true;
    pointers.set(e.pointerId,p);
    box.setPointerCapture(e.pointerId);
  });
  box.addEventListener("pointermove",e=>{
    if(!graphCamera||!pointers.has(e.pointerId))return;
    const previous=[...pointers.values()],p=point(e);
    const old=pointers.get(e.pointerId);
    pointers.set(e.pointerId,p);
    const current=[...pointers.values()],c=graphCamera;
    if(current.length>=2) {
      moved=true;
      const d0=distance(previous[0],previous[1]),d1=distance(current[0],current[1]);
      if(d0>1&&d1>1)graphCamera=zoomGraphCamera(c,c.scale*d1/d0,middle(previous[0],previous[1]),middle(current[0],current[1]));
    } else {
      if(!moved&&distance(first,p)>6)moved=true;
      if(moved)graphCamera=constrainGraphCamera({...c,cx:c.cx-(p.x-old.x)/c.scale,cy:c.cy-(p.y-old.y)/c.scale});
    }
    if(moved){e.preventDefault();paintGraphCamera();}
  });
  const finish=(e,cancel)=>{
    if(!pointers.has(e.pointerId))return;
    if(cancel||distance(pointers.get(e.pointerId),point(e))>6)moved=true;
    pointers.delete(e.pointerId);
    if(!pointers.size){
      const key=!moved&&!cancel?startNode:null;
      startNode=null;first=null;
      if(key)focus(key);
    }
  };
  box.addEventListener("pointerup",e=>finish(e,false));
  box.addEventListener("pointercancel",e=>finish(e,true));
  box.addEventListener("lostpointercapture",e=>finish(e,true));
  box.addEventListener("keydown",e=>{
    const node=e.target.closest("[data-graph-key]");
    if(node&&(e.key==="Enter"||e.key===" ")){e.preventDefault();focus(node.dataset.graphKey);}
  });
  box.addEventListener("click",e=>{
    // Keyboard/assistive synthetic clicks only; pointer taps are handled above.
    if(e.detail===0&&!(e.pointerType))focus(e.target.closest("[data-graph-key]")?.dataset.graphKey);
  });
  box.addEventListener("wheel",e=>{
    if(!graphCamera||!e.ctrlKey)return;
    e.preventDefault();
    graphCamera=zoomGraphCamera(graphCamera,graphCamera.scale*Math.exp(-e.deltaY*.012),point(e));
    paintGraphCamera();
  },{passive:false});
  $("#graph-zoom-in").addEventListener("click",()=>zoomGraphBy(1.35));
  $("#graph-zoom-out").addEventListener("click",()=>zoomGraphBy(1/1.35));
  $("#graph-zoom-fit").addEventListener("click",resetGraphCamera);
  if(typeof ResizeObserver!=="undefined")new ResizeObserver(()=>{
    if(graphCamera&&box.clientWidth&&box.clientHeight&&(box.clientWidth!==graphCamera.vw||box.clientHeight!==graphCamera.vh))resetGraphCamera();
  }).observe(box);
}

function renderMatchupGraph() {
  const mode=$("#graph-mode").value,stadium=$("#graph-stadium").value;
  const minimum=Number($("#graph-minimum").value)||10;
  const field=$("#graph-tolerance"),raw=field.valueAsNumber;
  const tolerance=Number.isFinite(raw)?Math.max(0,Math.min(mode==="winRate"?50:3,raw)):graphTolerances[mode];
  field.value=String(tolerance); graphTolerances[mode]=tolerance;
  const limit=Number($("#graph-limit").value);
  const graph=buildMatchupGraph(records,stadium,minimum);
  const allEdges=graph.pairs.filter(p=>graphDirection(p,mode,tolerance)!==null);
  const available=new Set(allEdges.flatMap(p=>[p.a,p.b]));
  const focusField=$("#graph-focus"),previous=focusField.value;
  focusField.replaceChildren(new Option("全体（対戦数順）",""));
  for(const n of graph.nodes.filter(n=>available.has(n.key))) focusField.append(new Option(n.label,n.key));
  focusField.value=available.has(previous)?previous:"";
  const focus=focusField.value;
  const relevant=focus?allEdges.filter(p=>p.a===focus||p.b===focus):allEdges;
  const eligibleKeys=new Set(relevant.flatMap(p=>[p.a,p.b]));
  const eligibleNodes=graph.nodes.filter(n=>eligibleKeys.has(n.key));
  let chosen;
  if(focus) {
    const neighbors=relevant.slice().sort((a,b)=>b.count-a.count).map(p=>p.a===focus?p.b:p.a);
    const keys=new Set([focus,...neighbors.slice(0,limit-1)]);
    chosen=eligibleNodes.filter(n=>keys.has(n.key));
  } else chosen=eligibleNodes.slice(0,limit);
  const keys=new Set(chosen.map(n=>n.key));
  const edges=relevant.filter(p=>keys.has(p.a)&&keys.has(p.b));
  const connected=new Set(edges.flatMap(p=>[p.a,p.b]));
  chosen=chosen.filter(n=>connected.has(n.key));
  const names=new Map(graph.nodes.map(n=>[n.key,n.label]));
  $("#graph-status").textContent="表示 "+chosen.length+" / "+eligibleNodes.length+"構成、"+edges.length+" / "+relevant.length+"対面（"+minimum+"戦以上）";
  $("#graph-threshold-note").textContent=mode==="winRate"?"五分："+(50-tolerance).toFixed(1)+"〜"+(50+tolerance).toFixed(1)+"%（引き分けを除く）":"五分："+(-tolerance).toFixed(2)+"〜+"+tolerance.toFixed(2)+"点/戦";
  const box=$("#graph-canvas"),detail=$("#graph-details");
  if(!edges.length) {
    box.innerHTML='<div class="empty-state"><strong>表示できる対面がありません</strong>最低対戦数を下げるか表示構成数を増やしてください。</div>';
    detail.replaceChildren();resetGraphCamera();return;
  }
  const n=chosen.length,w=Math.max(660,n*100),h=Math.max(440,n*62);
  const nw=180,nh=70,rx=w/2-nw/2-28,ry=h/2-nh/2-28;
  const pos=new Map();
  chosen.forEach((node,i)=>{
    const angle=-Math.PI/2+2*Math.PI*i/n;
    pos.set(node.key,{x:w/2+rx*Math.cos(angle),y:h/2+ry*Math.sin(angle)});
  });
  const boundary=(a,b)=>{
    const dx=b.x-a.x,dy=b.y-a.y;
    const t=Math.min(dx?(nw/2+5)/Math.abs(dx):Infinity,dy?(nh/2+5)/Math.abs(dy):Infinity);
    return {x:a.x+dx*t,y:a.y+dy*t};
  };
  const edgeSVG=edges.map(p=>{
    const dir=graphDirection(p,mode,tolerance),from=dir==="b"?p.b:p.a,to=dir==="b"?p.a:p.b;
    const a=pos.get(from),b=pos.get(to),start=boundary(a,b),end=boundary(b,a);
    const title=names.get(from)+(dir==="even"?" ↔ ":" → ")+names.get(to)+"（"+p.count+"戦）";
    return '<line x1="'+start.x+'" y1="'+start.y+'" x2="'+end.x+'" y2="'+end.y+'" class="graph-edge '+(dir==="even"?"graph-even":"graph-adv")+'" marker-end="url(#'+(dir==="even"?"graph-arrow-even":"graph-arrow")+')" '+(dir==="even"?'marker-start="url(#graph-arrow-even)"':'')+'><title>'+escapeHTML(title)+'</title></line>';
  }).join("");
  const nodeSVG=chosen.map(node=>{
    const {x,y}=pos.get(node.key),chars=Array.from(node.blade);
    const parts=[chars.slice(0,13).join(""),chars.slice(13,26).join("")+(chars.length>26?"…":"")].filter(Boolean);
    return '<g class="graph-node" data-graph-key="'+escapeHTML(node.key)+'" role="button" tabindex="0" aria-label="'+escapeHTML(node.label+"に絞り込む")+'"><title>'+escapeHTML(node.label)+'</title><rect x="'+(x-nw/2)+'" y="'+(y-nh/2)+'" width="'+nw+'" height="'+nh+'" rx="11"/><text x="'+x+'" y="'+(y-14)+'">'+escapeHTML(parts[0])+'</text>'+(parts[1]?'<text x="'+x+'" y="'+(y+3)+'">'+escapeHTML(parts[1])+'</text>':'')+'<text class="graph-bit" x="'+x+'" y="'+(y+23)+'">'+escapeHTML(node.bit)+'</text></g>';
  }).join("");
  box.innerHTML='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+w+' '+h+'" width="'+w+'" height="'+h+'" role="group" aria-label="ベイ相性相関図"><defs><marker id="graph-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto-start-reverse"><path d="M0 0 L7 3.5 L0 7 Z" fill="#316ba4"/></marker><marker id="graph-arrow-even" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto-start-reverse"><path d="M0 0 L7 3.5 L0 7 Z" fill="#78828e"/></marker></defs>'+edgeSVG+nodeSVG+'</svg>';
  resetGraphCamera();
  detail.innerHTML=edges.slice().sort((a,b)=>b.count-a.count).map(p=>{
    const dir=graphDirection(p,mode,tolerance),flip=dir==="b";
    const wr=flip?1-p.winRate:p.winRate,ev=flip?-p.expectedPoints:p.expectedPoints,wp=flip?p.lossPoints:p.winPoints,lp=flip?p.winPoints:p.lossPoints;
    return '<article class="graph-pair"><strong>'+escapeHTML(names.get(flip?p.b:p.a))+' <span>'+(dir==="even"?"↔":"→")+'</span> '+escapeHTML(names.get(flip?p.a:p.b))+'</strong><small>'+p.count+'戦 ・ '+(p.wins+p.losses?percentage(wr):"—")+' / '+signedPoints(ev)+'点/戦 / '+wp+'−'+lp+'点</small></article>';
  }).join("");
}

function changeGraphMode() {
  const mode=$("#graph-mode").value,field=$("#graph-tolerance");
  field.max=mode==="winRate"?"50":"3";
  field.step=mode==="winRate"?"1":"0.05";
  field.value=String(graphTolerances[mode]);
  $("#graph-tolerance-label").textContent=mode==="winRate"?"五分の幅（50% ± ％ポイント）":"五分の幅（0 ± 点/戦）";
  renderMatchupGraph();
}

function renderAnalysis() {
  const heading = $("#analysis-heading");
  const container = $("#analysis-results");
  $("#open-advantage").disabled = !hasBladeSelection(states.analysis) || !states.analysis.bit;
  renderSelfDestructSummary();
  if (!hasBladeSelection(states.analysis)) {
    heading.innerHTML = "";
    container.innerHTML = `<div class="empty-state"><strong>ブレードを選択</strong>そのベイがどのベイに勝ったか・負けたかを表示します。</div>`;
    return;
  }

  const summaries = analyze(states.analysis);
  if (summaries.length === 0) {
    heading.innerHTML = "";
    container.innerHTML = `<div class="empty-state"><strong>該当する対戦がありません</strong>ブレードやビットの条件を変えてください。</div>`;
    return;
  }

  const total = summaries.reduce((sum, item) => sum + battleCount(item), 0);
  heading.innerHTML = `
    <h3>選択したベイの対戦成績</h3>
    <p>${total}件の対戦・${summaries.length}種類の相手構成</p>
  `;
  container.innerHTML = summaries.map(summary => {
    const count = battleCount(summary);
    const decided = summary.wins + summary.losses;
    const winRate = decided ? summary.wins / decided : 0;
    const reverseRate = count ? summary.reverseOccurrences / count : 0;
    const opponentReverseRate = count ? summary.opponentReverseOccurrences / count : 0;
    return `
      <article class="card matchup-card">
        <div class="matchup-opponent">
          <h3>${escapeHTML(summary.opponentBlade)}</h3>
          <span class="bit-chip">${escapeHTML(summary.opponentRatchet || "ラチェット未選択")}</span>
          <span class="bit-chip">${escapeHTML(summary.opponentBit || "ビット未選択")}</span>
        </div>
        <div class="metrics">
          <div class="metric"><strong>${summary.wins}勝 ${summary.losses}敗</strong><span>${summary.draws ? `引分 ${summary.draws}` : "勝敗数"}</span></div>
          <div class="metric rate"><strong>${percentage(winRate)}</strong><span>勝率</span></div>
          <div class="metric win"><strong>${summary.winPoints}</strong><span>勝ちポイント合計</span></div>
          <div class="metric loss"><strong>${summary.lossPoints}</strong><span>負けポイント合計</span></div>
        </div>
        <div class="breakdowns">
          <div class="breakdown"><span>勝ち方</span>${escapeHTML(finishDescription(summary.winFinishes))}</div>
          <div class="breakdown"><span>負け方</span>${escapeHTML(finishDescription(summary.lossFinishes))}</div>
        </div>
        <div class="reverse-stats">
          <span>検索したベイのリバース <strong>${summary.reverseOccurrences}回 / ${count}戦（${percentage(reverseRate)}）</strong></span>
          <span>対戦したベイのリバース <strong>${summary.opponentReverseOccurrences}回 / ${count}戦（${percentage(opponentReverseRate)}）</strong></span>
        </div>
      </article>
    `;
  }).join("");
}

function renderAllDataViews() {
  records.sort((a, b) => new Date(b.playedAt) - new Date(a.playedAt));
  renderHistory();
  renderAnalysis();
  $("#data-record-count").textContent = `${records.length}件`;
}

function showView(name) {
  $$(".view").forEach(view => view.classList.toggle("is-active", view.id === `${name}-view`));
  const navigationView = ["advantage","graph"].includes(name) ? "analysis" : name;
  $$(".bottom-nav button").forEach(button => button.classList.toggle("is-active", button.dataset.view === navigationView));
  if (name === "history") renderHistory();
  if (name === "analysis") renderAnalysis();
  if (name === "advantage") renderAdvantage();
  if (name === "graph") renderMatchupGraph();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2400);
}

function normalizedRecord(value) {
  if (!value || typeof value !== "object") throw new Error("対戦記録の形式が不正です");
  if (!value.id || !value.playedAt || !value.myBey || !value.opponentBey || !value.winner || !value.finish) {
    throw new Error("必要な項目がない対戦記録があります");
  }
  return {
    id: String(value.id),
    playedAt: String(value.playedAt),
    myBey: normalizeBey(value.myBey),
    opponentBey: normalizeBey(value.opponentBey),
    winner: String(value.winner),
    finish: String(value.finish),
    stadium: value.stadium || "エクストリームスタジアム",
    myReverseOccurred: Boolean(value.myReverseOccurred ?? value.myBey?.isReversed ?? false),
    opponentReverseOccurred: Boolean(value.opponentReverseOccurred ?? value.opponentBey?.isReversed ?? false),
    mySelfDestructOccurred: Boolean(value.mySelfDestructOccurred ?? false),
    opponentSelfDestructOccurred: Boolean(value.opponentSelfDestructOccurred ?? false),
    note: String(value.note ?? "")
  };
}

async function importJSONFile(file) {
  try {
    const parsed = JSON.parse(await file.text());
    if (!Array.isArray(parsed)) throw new Error("JSONの最上位が配列ではありません");
    const imported = parsed.map(normalizedRecord);
    const existingIDs = new Set(records.map(record => record.id));
    const additions = imported.filter(record => !existingIDs.has(record.id));
    for (const record of additions) await BattleDatabase.put(record);
    records.push(...additions);
    renderAllDataViews();
    showToast(additions.length ? `${additions.length}件を追加しました` : "新しい記録はありませんでした");
  } catch (error) {
    console.error(error);
    showToast(`読み込めませんでした：${error.message}`);
  } finally {
    $("#json-file-input").value = "";
  }
}

function exportRecords() {
  return records.map(record => ({
    ...record,
    playedAt: isoWithoutMilliseconds(new Date(record.playedAt)),
    myBey: { ...emptyBey(), ...record.myBey },
    opponentBey: { ...emptyBey(), ...record.opponentBey }
  }));
}

function download(content, filename, type) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function dateStamp() {
  return new Intl.DateTimeFormat("sv-SE", {
    year: "numeric", month: "2-digit", day: "2-digit"
  }).format(new Date()).replaceAll("-", "");
}

function exportJSON() {
  download(
    JSON.stringify(exportRecords(), null, 2),
    `BeyLogX_${dateStamp()}.json`,
    "application/json;charset=utf-8"
  );
  showToast("JSONバックアップを書き出しました");
}

function csvEscape(value) {
  const text = String(value ?? "");
  return /[",\r\n]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
}

function exportCSV() {
  const header = [
    "日時", "スタジアム", "勝敗", "決まり手",
    "自分_リバース発生", "相手_リバース発生",
    "自分_自滅発生", "相手_自滅発生",
    "自分_システム", "自分_ブレード", "自分_ロックチップ", "自分_メインブレード",
    "自分_オーバーブレード", "自分_メタルブレード", "自分_アシストブレード",
    "自分_ラチェット", "自分_ビット",
    "相手_システム", "相手_ブレード", "相手_ロックチップ", "相手_メインブレード",
    "相手_オーバーブレード", "相手_メタルブレード", "相手_アシストブレード",
    "相手_ラチェット", "相手_ビット", "メモ"
  ];
  const beyValues = bey => [
    bey.system, bey.blade, bey.lockChip, bey.mainBlade, bey.overBlade,
    bey.metalBlade, bey.assistBlade, bey.ratchet, bey.bit
  ];
  const rows = records.map(record => [
    record.playedAt, record.stadium, record.winner, record.finish,
    record.myReverseOccurred ? "有" : "無",
    record.opponentReverseOccurred ? "有" : "無",
    record.mySelfDestructOccurred ? "有" : "無",
    record.opponentSelfDestructOccurred ? "有" : "無",
    ...beyValues(record.myBey),
    ...beyValues(record.opponentBey),
    record.note
  ]);
  const csv = [header, ...rows].map(row => row.map(csvEscape).join(",")).join("\r\n");
  download(`\uFEFF${csv}`, `BeyLogX_${dateStamp()}.csv`, "text/csv;charset=utf-8");
  showToast("CSVを書き出しました");
}

async function deleteRecord(id) {
  try {
    await BattleDatabase.remove(id);
    records = records.filter(record => record.id !== id);
    renderAllDataViews();
    showToast("対戦記録を削除しました");
  } catch (error) {
    console.error(error);
    showToast("削除できませんでした");
  }
}

async function configurePersistentStorage() {
  const status = $("#storage-status");
  const detail = $("#persistence-detail");
  if (!navigator.storage?.persist) {
    status.textContent = "端末内へ自動保存";
    detail.textContent = "ブラウザ管理";
    return;
  }
  try {
    let persisted = await navigator.storage.persisted();
    if (!persisted) persisted = await navigator.storage.persist();
    status.textContent = persisted ? "永続ストレージで自動保存" : "端末内へ自動保存";
    detail.textContent = persisted ? "許可済み" : "ブラウザ管理（JSON保存推奨）";
  } catch {
    status.textContent = "端末内へ自動保存";
    detail.textContent = "ブラウザ管理（JSON保存推奨）";
  }
}

function bindEvents() {
  $("#battle-form").addEventListener("submit", saveBattle);
  $("#swap-sides").addEventListener("click", swapBattleSides);
  $("#favorite-select").addEventListener("change", event => {
    renderFavoriteControls(event.target.value);
    const favorite = favorites.find(item => item.id === event.target.value);
    if (favorite) $("#favorite-name").value = favorite.name;
  });
  $("#favorite-save-my").addEventListener("click", () => saveFavorite("my"));
  $("#favorite-save-opponent").addEventListener("click", () => saveFavorite("opponent"));
  $("#favorite-apply-my").addEventListener("click", () => applyFavorite("my"));
  $("#favorite-apply-opponent").addEventListener("click", () => applyFavorite("opponent"));
  $("#favorite-delete").addEventListener("click", deleteFavorite);
  $("#open-advantage").addEventListener("click", () => showView("advantage"));
  $("#advantage-back").addEventListener("click", () => showView("analysis"));
  $("#open-graph").addEventListener("click", () => showView("graph"));
  $("#advantage-graph").addEventListener("click", () => showView("graph"));
  $("#graph-back").addEventListener("click", () => showView("analysis"));
  $("#graph-mode").addEventListener("change", changeGraphMode);
  for (const id of ["graph-stadium","graph-minimum","graph-limit","graph-focus","graph-tolerance"]) {
    $("#"+id).addEventListener("change",renderMatchupGraph);
  }
  bindGraphGestures();
  $("#advantage-sort").addEventListener("change", renderAdvantage);
  $("#advantage-scrollshot").addEventListener("click", exportAdvantageScrollshot);
  $("#advantage-json").addEventListener("click", exportAdvantageJSON);
  $$(".bottom-nav button").forEach(button => button.addEventListener("click", () => showView(button.dataset.view)));

  $("#data-menu-button").addEventListener("click", event => {
    event.stopPropagation();
    const menu = $("#data-menu");
    const open = menu.hidden;
    menu.hidden = !open;
    $("#data-menu-button").setAttribute("aria-expanded", String(open));
  });
  document.addEventListener("click", () => {
    $("#data-menu").hidden = true;
    $("#data-menu-button").setAttribute("aria-expanded", "false");
  });
  $("#data-menu").addEventListener("click", event => event.stopPropagation());

  document.addEventListener("click", event => {
    const actionButton = event.target.closest("[data-action]");
    if (actionButton) {
      const action = actionButton.dataset.action;
      if (action === "export-json") exportJSON();
      if (action === "import-json") $("#json-file-input").click();
      if (action === "export-csv") exportCSV();
      $("#data-menu").hidden = true;
    }
    const deleteButton = event.target.closest("[data-delete-id]");
    if (deleteButton) {
      deleteCandidateID = deleteButton.dataset.deleteId;
      $("#confirm-dialog").showModal();
    }
  });
  $("#json-file-input").addEventListener("change", event => {
    const file = event.target.files?.[0];
    if (file) importJSONFile(file);
  });
  $("#confirm-dialog").addEventListener("close", () => {
    if ($("#confirm-dialog").returnValue === "confirm" && deleteCandidateID) {
      deleteRecord(deleteCandidateID);
    }
    deleteCandidateID = null;
  });
}

async function start() {
  renderConfiguration("my-config", states.my);
  renderConfiguration("opponent-config", states.opponent);
  renderConfiguration("analysis-config", states.analysis, { analysis: true });
  renderFavoriteControls();
  setInitialDate();
  bindEvents();

  try {
    db = await BattleDatabase.open();
    const [storedRecords, storedFavorites] = await Promise.all([
      BattleDatabase.all(),
      BattleDatabase.allFavorites()
    ]);
    records = storedRecords.map(normalizedRecord);
    favorites = storedFavorites.map(normalizeFavorite);
    renderFavoriteControls();
    renderAllDataViews();
    await configurePersistentStorage();
  } catch (error) {
    console.error(error);
    $("#storage-status").textContent = "保存領域エラー";
    $("#persistence-detail").textContent = "利用できません";
    showToast("ブラウザの保存領域を利用できません");
  }

  if ("serviceWorker" in navigator && location.protocol !== "file:") {
    let reloadingForUpdate = false;
    navigator.serviceWorker.addEventListener("controllerchange", () => {
      if (reloadingForUpdate) return;
      reloadingForUpdate = true;
      location.reload();
    });
    navigator.serviceWorker.register("./sw.js", { updateViaCache: "none" })
      .then(registration => registration.update())
      .catch(console.error);
  }
}

start();
