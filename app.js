const DEFAULT_GRAPH = {
  startId: "start",
  nodes: [
    { id: "start", type: "question", title: "準備（じゅんび）をはじめる？", description: "明日（あした）のことを ひとつずつ やろう", choices: [{ label: "はじめる", nextId: "notebook" }] },
    { id: "notebook", type: "action", title: "連絡帳（れんらくちょう）を 開（ひら）こう", description: "明日（あした）の 予定（よてい）を 確認（かくにん）しよう", buttonLabel: "できた！", nextId: "bottle" },
    { id: "bottle", type: "action", title: "水筒（すいとう）を 机（つくえ）の 上（うえ）に 置（お）こう", description: "", buttonLabel: "できた！", nextId: "after-school" },
    { id: "after-school", type: "question", title: "放課後（ほうかご）の 教室（きょうしつ）へ 行（い）く？", description: "おうちの ひとと 確認（かくにん）しよう", choices: [
      { label: "行（い）く", nextId: "form" },
      { label: "行（い）かない", nextId: "finish" },
      { label: "まだ 決（き）めていない", nextId: "ask-parent" }
    ] },
    { id: "form", type: "action", title: "申込書（もうしこみしょ）を 書（か）いてもらおう", description: "準備（じゅんび）できたら ボタンを おしてね", buttonLabel: "できた！", nextId: "finish" },
    { id: "ask-parent", type: "action", title: "おうちの ひとに 相談（そうだん）しよう", description: "決（き）まったら もういちど はじめよう", buttonLabel: "わかった", nextId: "finish" },
    { id: "finish", type: "action", title: "明日（あした）の 準備（じゅんび）が できたよ", description: "よく できました！", buttonLabel: "おしまい", nextId: "__end" }
  ]
};

const app = document.getElementById("app");
let graph = JSON.parse(localStorage.getItem("schoolWizardGraph") || "null") || structuredClone(DEFAULT_GRAPH);
let state = { screen: "home", currentId: null, history: [] };
const clone = value => structuredClone(value);
const nodeById = id => graph.nodes.find(node => node.id === id);
const save = () => localStorage.setItem("schoolWizardGraph", JSON.stringify(graph));
const esc = text => String(text || "").replace(/[&<>'"]/g, char => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", "'":"&#39;", '"':"&quot;" })[char]);
const reading = text => esc(text).replace(/([々一-龯ァ-ヶ]+)[（(]([ぁ-んァ-ヶー]+)[）)]/g, "<ruby>$1<rt>$2</rt></ruby>");
const rich = text => String(text || "").includes("<ruby>") ? text : reading(text);
const fixed = (word, kana) => `<ruby>${word}<rt>${kana}</rt></ruby>`;

function render() {
  if (state.screen === "home") return renderHome();
  if (state.screen === "editor") return renderEditor();
  renderWizard();
}
function renderHome() {
  const start = nodeById(graph.startId);
  app.innerHTML = `<div class="hero"><div class="emoji">🎒</div><h1>${fixed("明日","あした")}の ${fixed("準備","じゅんび")}を しよう</h1><p>つぎに やることだけ <br>ひとつずつ でてくるよ</p><div class="count">${graph.nodes.length} ステップを ${fixed("用意","ようい")}</div><button class="button" id="start">${start ? "はじめる" : fixed("設定","せってい")}する</button></div>`;
  document.getElementById("start").onclick = () => { if (!start) { state.screen = "editor"; } else { state.screen = "wizard"; state.currentId = graph.startId; state.history = []; } render(); };
}
function renderWizard() {
  const node = nodeById(state.currentId);
  if (!node) return renderDone();
  const count = Math.max(1, graph.nodes.length);
  const progress = Math.min(92, Math.round(state.history.length / count * 100));
  const back = state.history.length ? `<button class="back" id="back">ひとつ もどる</button>` : "";
  let controls = "";
  if (node.type === "question") {
    controls = `<div class="choice-list">${node.choices.map((choice, index) => `<button class="button ${index ? "secondary" : ""}" data-choice="${index}">${rich(choice.label)}</button>`).join("")}</div>`;
  } else {
    controls = `<button class="button success" id="next">${rich(node.buttonLabel || "できた！")}</button>`;
  }
  app.innerHTML = `<div class="wizard"><div class="progress"><div style="width:${progress}%"></div></div><p class="progress-label">${node.type === "question" ? "しつもん" : "つぎに すること"}</p><div class="step-card"><div class="emoji">${node.type === "question" ? "🤔" : "🎒"}</div><h1>${rich(node.title)}</h1>${node.description ? `<p>${rich(node.description)}</p>` : ""}</div>${controls}${back}</div>`;
  if (node.type === "question") app.querySelectorAll("[data-choice]").forEach(button => button.onclick = () => move(node.choices[+button.dataset.choice].nextId));
  else document.getElementById("next").onclick = () => move(node.nextId);
  const backButton = document.getElementById("back"); if (backButton) backButton.onclick = () => { state.currentId = state.history.pop(); render(); };
}
function move(nextId) { state.history.push(state.currentId); if (nextId === "__end" || !nextId) return renderDone(); state.currentId = nextId; render(); }
function renderDone() { app.innerHTML = `<div class="complete"><div class="emoji">🎉</div><h1>${fixed("準備","じゅんび")}${fixed("完了","かんりょう")}！</h1><p>${fixed("明日","あした")}の ${fixed("準備","じゅんび")}が できたよ<br>よく できました！</p><button class="button" id="finish">おしまい</button></div>`; document.getElementById("finish").onclick = () => { state.screen="home"; render(); }; }

function nodeOptions(selected) { return `<option value="__end" ${selected === "__end" ? "selected" : ""}>${fixed("準備","じゅんび")}${fixed("完了","かんりょう")}</option>${graph.nodes.map(node => `<option value="${node.id}" ${selected === node.id ? "selected" : ""}>${esc(stripTags(node.title) || "なまえなし")}</option>`).join("")}`; }
function stripTags(text) { return String(text || "").replace(/<[^>]*>/g, "").replace(/<rt>.*?<\/rt>/g, ""); }
function safeId() { return `node-${Date.now()}-${Math.random().toString(16).slice(2)}`; }
function field(label, key, value, placeholder) { return `<label class="field-label">${label}<input class="editor-input" data-field="${key}" value="${esc(value)}" placeholder="${placeholder || ""}"></label>`; }
function renderEditor() {
  const cards = graph.nodes.map((node, index) => editorCard(node, index)).join("");
  app.innerHTML = `<h1 class="section-title">おうちの ひとの ${fixed("設定","せってい")}</h1><p class="section-note">ことばは 「${fixed("漢字","かんじ")}（かんじ）」と かくと、こどもの がめんで ふりがなが つきます。</p><div class="setting-card start-card"><h2>${fixed("開始","かいし")}する ステップ</h2><select id="startSelect" class="editor-select">${graph.nodes.map(node => `<option value="${node.id}" ${node.id === graph.startId ? "selected" : ""}>${esc(stripTags(node.title) || "なまえなし")}</option>`).join("")}</select></div><div class="editor-actions"><button class="small-button" id="addQuestion">＋ しつもんを ${fixed("追加","ついか")}</button><button class="small-button" id="addAction">＋ やることを ${fixed("追加","ついか")}</button></div><p class="section-note">↑ ↓で ${fixed("順番","じゅんばん")}を かえられます。${fixed("分岐","ぶんき")}は それぞれの えらびかたで ${fixed("設定","せってい")}します。</p><div class="node-list">${cards}</div><button class="button secondary" id="reset">はじめの ${fixed("設定","せってい")}に もどす</button>`;
  bindEditor();
}
function editorCard(node, index) {
  const typeName = node.type === "question" ? "しつもん" : "やること";
  const body = node.type === "question" ? `<div class="choices-editor"><h3>えらびかた</h3>${node.choices.map((choice, choiceIndex) => `<div class="choice-editor"><input data-choice-label="${choiceIndex}" value="${esc(choice.label)}" placeholder="えらびかた"><select data-choice-next="${choiceIndex}">${nodeOptions(choice.nextId)}</select><button class="remove-button" data-remove-choice="${choiceIndex}" aria-label="えらびかたを けす">×</button></div>`).join("")}<button class="small-button ghost" data-add-choice>＋ えらびかたを ${fixed("追加","ついか")}</button></div>` : `${field("ボタンの なまえ", "buttonLabel", node.buttonLabel, "できた！")}<label class="field-label">つぎに いく ステップ<select class="editor-select" data-field="nextId">${nodeOptions(node.nextId)}</select></label>`;
  return `<article class="node-card" data-node="${node.id}"><div class="node-head"><span class="node-kind">${typeName}</span><div><button class="move-button" data-move="up" ${index === 0 ? "disabled" : ""}>↑</button><button class="move-button" data-move="down" ${index === graph.nodes.length - 1 ? "disabled" : ""}>↓</button><button class="remove-button" data-delete-node>けす</button></div></div>${field("がめんに だす ことば", "title", node.title, "例：かばんを げんかんに おこう")}${field("せつめい（なくても OK）", "description", node.description, "例：できたら ボタンを おしてね")}${body}</article>`;
}
function bindEditor() {
  document.getElementById("startSelect").onchange = event => { graph.startId = event.target.value; save(); };
  document.getElementById("addQuestion").onclick = () => addNode("question");
  document.getElementById("addAction").onclick = () => addNode("action");
  document.getElementById("reset").onclick = () => { if(confirm("はじめの せっていに もどしますか？")){ graph=clone(DEFAULT_GRAPH); save(); renderEditor(); } };
  app.querySelectorAll(".node-card").forEach(card => {
    const node = nodeById(card.dataset.node);
    card.querySelectorAll("[data-field]").forEach(input => input.onchange = event => { node[event.target.dataset.field] = event.target.value; save(); });
    card.querySelectorAll("[data-choice-label]").forEach(input => input.onchange = event => { node.choices[+event.target.dataset.choiceLabel].label = event.target.value; save(); });
    card.querySelectorAll("[data-choice-next]").forEach(select => select.onchange = event => { node.choices[+event.target.dataset.choiceNext].nextId = event.target.value; save(); });
    const addChoice = card.querySelector("[data-add-choice]"); if (addChoice) addChoice.onclick = () => { node.choices.push({label:"あたらしい えらびかた", nextId:"__end"}); save(); renderEditor(); };
    card.querySelectorAll("[data-remove-choice]").forEach(button => button.onclick = () => { if(node.choices.length > 1) { node.choices.splice(+button.dataset.removeChoice,1); save(); renderEditor(); } });
    card.querySelector("[data-delete-node]").onclick = () => deleteNode(node.id);
    card.querySelectorAll("[data-move]").forEach(button => button.onclick = () => moveNode(node.id, button.dataset.move));
  });
}
function addNode(type) { const id=safeId(); graph.nodes.push(type === "question" ? {id,type,title:"あたらしい しつもん",description:"",choices:[{label:"はい",nextId:"__end"}]} : {id,type,title:"あたらしい やること",description:"",buttonLabel:"できた！",nextId:"__end"}); save(); renderEditor(); }
function deleteNode(id) { if(graph.nodes.length === 1) return; if(!confirm("この ステップを けしますか？")) return; graph.nodes = graph.nodes.filter(node => node.id !== id); graph.nodes.forEach(node => { if(node.type === "question") node.choices.forEach(choice => { if(choice.nextId === id) choice.nextId = "__end"; }); else if(node.nextId === id) node.nextId = "__end"; }); if(graph.startId === id) graph.startId = graph.nodes[0].id; save(); renderEditor(); }
function moveNode(id, direction) { const index=graph.nodes.findIndex(node => node.id === id), target=direction === "up" ? index-1 : index+1; if(target < 0 || target >= graph.nodes.length) return; [graph.nodes[index], graph.nodes[target]]=[graph.nodes[target], graph.nodes[index]]; save(); renderEditor(); }

document.getElementById("homeButton").onclick = () => { state.screen="home"; render(); };
document.getElementById("parentButton").onclick = () => { state.screen="editor"; render(); };
render();
