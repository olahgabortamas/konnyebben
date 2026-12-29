const topics = {
  "Gyors válaszok": [
    [
      "igen",
      "✓",
      "Igen."
    ],
    [
      "nem",
      "✕",
      "Nem."
    ],
    [
      "varj",
      "✋",
      "Kérlek, várj egy kicsit."
    ],
    [
      "segits",
      "🆘",
      "Segítséget kérek."
    ],
    [
      "stop",
      "🛑",
      "Állj meg, kérlek!"
    ],
    [
      "kosz",
      "♡",
      "Köszönöm."
    ]
  ],
  "Beszélgetés": [
    [
      "lassan",
      "🐢",
      "Kérlek, beszélj lassabban."
    ],
    [
      "ujra",
      "↻",
      "Megismételnéd, kérlek?"
    ],
    [
      "ido",
      "⌛",
      "Több időre van szükségem."
    ],
    [
      "nemertem",
      "❓",
      "Nem értem."
    ],
    [
      "ird",
      "✍️",
      "Kérlek, írd le."
    ],
    [
      "mutasd",
      "👉",
      "Megmutatnád?"
    ],
    [
      "mas",
      "💬",
      "Másra gondoltam."
    ],
    [
      "kerdes",
      "☝️",
      "Kérdezni szeretnék."
    ],
    [
      "bizonytalan",
      "🤔",
      "Nem vagyok biztos benne."
    ],
    [
      "vege",
      "👋",
      "Most szeretném befejezni a beszélgetést."
    ]
  ],
  "Szükségletek": [
    [
      "viz",
      "💧",
      "Kérek egy pohár vizet."
    ],
    [
      "etel",
      "🍽️",
      "Éhes vagyok."
    ],
    [
      "mosdo",
      "🚻",
      "Szeretnék kimenni a mosdóba."
    ],
    [
      "pihenes",
      "🛏️",
      "Pihenni szeretnék."
    ],
    [
      "hideg",
      "🧣",
      "Fázom."
    ],
    [
      "meleg",
      "☀️",
      "Melegem van."
    ],
    [
      "csend",
      "🔇",
      "Csendre van szükségem."
    ],
    [
      "feny",
      "💡",
      "Túl erős a fény."
    ]
  ],
  "Érzések": [
    [
      "jo",
      "🙂",
      "Jól érzem magam."
    ],
    [
      "orom",
      "😊",
      "Örülök."
    ],
    [
      "szomoru",
      "😢",
      "Szomorú vagyok."
    ],
    [
      "felek",
      "😟",
      "Félek."
    ],
    [
      "faradt",
      "🥱",
      "Fáradt vagyok."
    ],
    [
      "duhos",
      "😠",
      "Dühös vagyok."
    ],
    [
      "egyedul",
      "🚪",
      "Egy kicsit egyedül szeretnék lenni."
    ],
    [
      "maradj",
      "🤝",
      "Kérlek, maradj velem."
    ]
  ],
  "Fájdalom": [
    [
      "faj",
      "⚡",
      "Fáj valamim."
    ],
    [
      "fej",
      "🤕",
      "Fáj a fejem."
    ],
    [
      "has",
      "⚡",
      "Fáj a hasam."
    ],
    [
      "fog",
      "🦷",
      "Fáj a fogam."
    ],
    [
      "kez",
      "✋",
      "Fáj a kezem."
    ],
    [
      "lab",
      "🦶",
      "Fáj a lábam."
    ],
    [
      "hat",
      "⚡",
      "Fáj a hátam."
    ],
    [
      "orvos",
      "🩺",
      "Orvost szeretnék hívni."
    ]
  ],
  "Útközben": [
    [
      "haza",
      "🏠",
      "Haza szeretnék menni."
    ],
    [
      "merre",
      "🗺️",
      "Merre kell mennem?"
    ],
    [
      "ules",
      "🪑",
      "Szeretnék leülni."
    ],
    [
      "telefon",
      "📞",
      "Szeretnék felhívni valakit."
    ],
    [
      "busz",
      "🚌",
      "Hol van a buszmegálló?"
    ],
    [
      "jegy",
      "🎫",
      "Jegyet szeretnék venni."
    ],
    [
      "ar",
      "🏷️",
      "Mennyibe kerül?"
    ],
    [
      "fizetes",
      "💳",
      "Kártyával szeretnék fizetni."
    ]
  ]
};

const byId = id => document.getElementById(id);
const cards = Object.values(topics).flat();
const quickTitle = Object.keys(topics)[0];
const favoritesTitle = "Kedvencek";
const customTitle = "Saját üzenet";
const storageName = "konnyebben.cards.v1";
let favorites = [];
let selected = null;
let playing = null;
let currentTopic = "";
try {
  const saved = JSON.parse(localStorage.getItem(storageName));
  if (Array.isArray(saved)) favorites = cards.filter(([id]) => saved.includes(id)).map(([id]) => id);
} catch {
  // The board also works with browser storage blocked.
}

function silence() {
  const last = playing;
  playing = null;
  if (last instanceof Audio) last.pause();
  else if (last) window.speechSynthesis.cancel();
  byId("stop").hidden = true;
  byId("speak").hidden = false;
}

function refreshFavorite() {
  const starred = favorites.includes(selected?.[0]);
  byId("favorite").hidden = !selected?.[0];
  byId("favorite").setAttribute("aria-pressed", String(starred));
  byId("favorite").textContent = starred ? "★ Kivétel a kedvencekből" : "☆ Kedvencekhez";
}

function choose(card) {
  silence();
  selected = card;
  byId("actions").hidden = !card;
  byId("clear").disabled = !card;
  byId("focus-start").disabled = !card;
  byId("message").textContent = card ? card[2] : "Válassz egy kártyát!";
  byId("speech-info").textContent = "";
  refreshFavorite();
  for (const button of document.querySelectorAll("[data-message]")) {
    button.setAttribute("aria-pressed", String(button.dataset.message === card?.[0]));
  }
}

function fill(container, entries) {
  container.replaceChildren();
  for (const card of entries) {
    const [id, symbol, label] = card;
    const button = document.createElement("button");
    button.dataset.message = id;
    const icon = document.createElement("span");
    icon.setAttribute("aria-hidden", "true");
    icon.textContent = symbol;
    button.append(icon, document.createTextNode(label));
    button.setAttribute("aria-pressed", String(selected?.[0] === id));
    button.onclick = () => choose(card);
    container.append(button);
  }
}

function selectTopic(title) {
  currentTopic = title;
  for (const button of byId("topics").children) {
    button.setAttribute("aria-pressed", String(button.textContent === title));
  }
  byId("write").hidden = title !== customTitle;
  byId("phrases").hidden = title === customTitle;
  const entries = title === favoritesTitle
    ? cards.filter(([id]) => favorites.includes(id)) : topics[title];
  fill(byId("phrases"), entries || []);
  if (title === favoritesTitle && !entries.length) {
    byId("phrases").textContent = "Válassz egy kártyát, majd nyomd meg a „☆ Kedvencekhez” gombot.";
  }
}

byId("favorite").onclick = () => {
  const id = selected[0];
  favorites = favorites.includes(id) ? favorites.filter(key => key !== id) : [...favorites, id];
  refreshFavorite();
  if (currentTopic === favoritesTitle) selectTopic(currentTopic);
  try {
    localStorage.setItem(storageName, JSON.stringify(favorites));
  } catch {
    byId("speech-info").textContent = "A kedvencek csak az oldal bezárásáig érhetők el.";
  }
};

byId("write").onsubmit = event => {
  event.preventDefault();
  const field = byId("phrase");
  if (!field.value.trim()) {
    field.value = "";
    field.reportValidity();
    return;
  }
  choose([null, "", field.value.trim()]);
  field.value = "";
  byId("speak").focus();
};
byId("clear").onclick = () => {
  byId("phrase").value = "";
  choose(null);
  if (!byId("focus-reader").open) byId("quick").firstElementChild.focus();
};
byId("stop").onclick = () => {
  const restore = document.activeElement === byId("stop");
  silence();
  if (restore) byId("speak").focus();
};
byId("speak").onclick = async () => {
  const [id, , text] = selected;
  const info = byId("speech-info");
  info.textContent = "";
  const voice = window.speechSynthesis?.getVoices().find(v => /^hu(-|_|$)/i.test(v.lang));
  if (!id && (!window.speechSynthesis || (!voice && window.speechSynthesis.getVoices().length))) {
    info.textContent = "A saját üzenethez magyar beszédhang szükséges. A kész kártyákat így is meghallgathatod.";
    return;
  }
  const clip = id ? new Audio("../assets/cards-hu/" + id + ".wav") : new SpeechSynthesisUtterance(text);
  playing = clip;
  byId("speak").hidden = true;
  byId("stop").hidden = false;
  byId("stop").focus({preventScroll:true});
  clip.onend = clip.onended = clip.onerror = event => {
    if (playing !== clip) return;
    byId("stop").click();
    if (event.type === "error") info.textContent = "A felolvasás nem sikerült. Próbáld újra.";
  };
  if (id) {
    try { await clip.play(); } catch { clip.onerror({type:"error"}); }
  } else {
    if (voice) clip.voice = voice;
    clip.lang = "hu-HU";
    window.speechSynthesis.speak(clip);
  }
};
window.addEventListener("pagehide", silence);
fill(byId("quick"), topics[quickTitle]);
for (const title of [...Object.keys(topics).slice(1), favoritesTitle, customTitle]) {
  const button = document.createElement("button");
  button.textContent = title;
  button.onclick = () => selectTopic(title);
  byId("topics").append(button);
}
selectTopic("Beszélgetés");
