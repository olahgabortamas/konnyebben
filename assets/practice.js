const get = id => document.getElementById(id);
const practice = get("focus-reader");
const topicPicker = get("topic");

const attempted = new Set();
// Earlier releases used the numeric ID for a text quiz. Keep those results
// separate from completing the phone simulation.
const completionKey = id => phoneTasks[id] ? "phone-v1-" + id : id;
const storageKey = "konnyebben.practice.hu.v1";
let current;
let audioClip;
let returnButton;
let saving = true;
try {
  const saved = JSON.parse(localStorage.getItem(storageKey) || "[]");
  if (Array.isArray(saved)) {
    for (const [id] of lessons) if (saved.includes(completionKey(id))) attempted.add(id);
  }
} catch {
  saving = false;
}

function stopAudio() {
  audioClip?.pause();
  audioClip = null;
  get("phone-read").textContent = "▶ Felolvasás";
}
function read(name) {
  stopAudio();
  const clip = new Audio("../assets/lesson-audio/" + name + ".wav");
  audioClip = clip;
  get("audio-note").textContent = "";
  get("phone-read").textContent = "■ Leállítás";
  clip.onended = () => {
    if (clip === audioClip) stopAudio();
  };
  clip.onerror = () => {
    if (clip !== audioClip) return;
    stopAudio();
    get("audio-note").textContent = "A felolvasás nem indult el. Próbáld újra.";
  };
  return clip.play().catch(clip.onerror);
}
practice.addEventListener("close", () => { if (!practice.open) stopAudio(); });
window.addEventListener("pagehide", stopAudio);

function recordCompletion() {
  attempted.add(current.id);
  try {
    localStorage.setItem(storageKey, JSON.stringify([...attempted].map(completionKey)));
  } catch {
    saving = false;
  }
  returnButton.textContent = "✓ " + current.title;
  updateSummary();
}


function updateSummary() {
  const count = lessons.filter(([id,topic]) => topic === topicPicker.value && attempted.has(id)).length;
  get("summary").textContent = "Elvégzett leckék ebben a témában: " + count + " / " + get("guides").childElementCount +
    (saving ? "" : ". A haladás mentése nem érhető el.");
}

function listLessons() {
  get("guides").replaceChildren();
  for (const [id, topic, title] of lessons) {
    if (topic !== topicPicker.value) continue;
    const option = document.createElement("button");
    option.textContent = (attempted.has(id) ? "✓ " : "") + title;
    option.dataset.phone = id;
    option.onclick = () => {
      returnButton = option;
      current = {id, title};
      get("guide-title").textContent = title;
      get("phone-panel").hidden = false;
      practice.showModal();
      window.phoneTrainer.start(id, get("solo-mode").checked);
    };
    get("guides").append(option);
  }
  updateSummary();
}

for (const topic of new Set(lessons.map(row => row[1]))) topicPicker.add(new Option(topic, topic));
topicPicker.onchange = listLessons;
listLessons();
