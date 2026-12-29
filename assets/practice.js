const get = id => document.getElementById(id);
const practice = get("focus-reader");
const topicPicker = get("topic");
const exercise = get("exercise");
const feedback = get("feedback");
const listenButton = get("listen");
const attempted = new Set();
// Earlier releases used the numeric ID for a text quiz. Keep those results
// separate from completing the phone simulation.
const completionKey = id => phoneTasks[id] ? "phone-v1-" + id : id;
const storageKey = "konnyebben.practice.hu.v1";
let current;
let index = 0;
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
  listenButton.textContent = "▶ Felolvasás";
  get("phone-read").textContent = "▶ Felolvasás";
}
function read(name) {
  stopAudio();
  const clip = new Audio("../assets/lesson-audio/" + name + ".wav");
  audioClip = clip;
  get("audio-note").textContent = "";
  listenButton.textContent = "■ Leállítás";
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
listenButton.onclick = () => {
  if (audioClip) stopAudio();
  else return read(index === current.steps.length ? "done" : current.id + "-" + (index + 1));
};
practice.addEventListener("close", () => {
  if (!practice.open) stopAudio();
});
window.addEventListener("pagehide", stopAudio);

function answer(correct, hint) {
  stopAudio();
  if (!correct) {
    feedback.textContent = "Próbáld újra. " + hint;
    return;
  }
  index++;
  renderExercise();
}

function button(label, action) {
  const element = document.createElement("button");
  element.type = "button";
  element.textContent = label;
  element.onclick = action;
  return element;
}

function inputTask(task) {
  const form = document.createElement("form");
  const label = document.createElement("label");
  label.textContent = task.label;
  const input = document.createElement("input");
  input.type = {check:"checkbox",number:"text"}[task.type] || task.type;
  input.autocomplete = "off";
  if (task.type === "number") input.inputMode = "numeric";
  if (task.type === "range") {
    input.min = 1;
    input.max = 5;
    input.value = task.start;
    const value = document.createElement("output");
    const sample = document.createElement("div");
    sample.className = "demo-sample";
    input.oninput = () => {
      value.textContent = input.value + " / 5";
      if (task.label === "Fényerő") sample.style.backgroundColor = "hsl(47 95% " + (55 + input.value * 8) + "%)";
      if (task.label.includes("méret")) sample.style.fontSize = (1 + input.value * .3) + "rem";
      sample.textContent = task.label === "Alma darabszáma" ? "● ".repeat(Number(input.value)) : task.label === "Hangerő" ? "▮ ".repeat(Number(input.value)) : "Minta";
    };
    input.oninput();
    form.append(value, sample);
  }
  label.append(input);
  form.prepend(label);
  const submit = document.createElement("button");
  submit.textContent = "Ellenőrzés";
  form.append(submit);
  form.onsubmit = event => {
    event.preventDefault();
    if (task.type === "check") {
      answer(input.checked, "Jelöld be a négyzetet.");
    } else {
      const normal = value => String(value).trim().toLocaleLowerCase("hu").normalize("NFC").replace(/[.!]$/, "");
      answer(normal(input.value) === normal(task.value), "A minta: " + task.value);
    }
  };
  exercise.append(form);
}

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

function renderExercise() {
  stopAudio();
  exercise.replaceChildren();
  feedback.textContent = "";
  get("audio-note").textContent = "";
  const done = index === current.steps.length;
  get("progress").max = current.steps.length;
  get("progress").value = index;
  get("focus-status").textContent = done ? "Kész!" : (index + 1) + ". feladat / " + current.steps.length;
  get("previous").disabled = index === 0;
  if (done) {
    drawCompletion();
    get("focus-text").textContent = "Sikerült! Elvégezted a gyakorlást.";
    recordCompletion();
    exercise.append(button("Vissza a leckékhez", () => practice.close()));
  } else {
    const [scene, prompt, target, ...other] = current.steps[index];
    drawStep(scene);
    get("focus-text").textContent = prompt;
    if (typeof target === "string") {
      const options = [...other];
      options.splice((current.id + index) % (other.length + 1), 0, target);
      for (const option of options) {
        exercise.append(button(option, () => answer(option === target, "Válaszd ezt: " + target)));
      }
    } else if (target.type === "image") {
      target.options.forEach((key, i) => {
        const option = button(target.labels[i], () => answer(key === target.value, "Keresd ezt a képet: " + target.labels[target.options.indexOf(target.value)]));
        const svg = document.createElementNS("http://www.w3.org/2000/svg","svg");
        svg.setAttribute("viewBox","-45 -45 90 90");
        svg.setAttribute("aria-hidden","true");
        svg.innerHTML = pictures[key];
        option.prepend(svg);
        exercise.append(option);
      });
    } else inputTask(target);
  }
  get("focus-text").focus({preventScroll:true});
  practice.scrollTop = 0;
}

function matchesTopic(id, topic) {
  return topicPicker.value === "phone" ? Boolean(phoneTasks[id]) : topic === topicPicker.value;
}

function updateSummary() {
  const completed = lessons.filter(([id,topic]) => matchesTopic(id, topic) && attempted.has(id));
  get("summary").textContent = "Elvégzett leckék ebben a témában: " + completed.length + " / " + get("guides").childElementCount +
    (saving ? "" : ". A haladás mentése nem érhető el.");
}

function listLessons() {
  get("guides").replaceChildren();
  for (const [id, topic, title, ...steps] of lessons) {
    if (!matchesTopic(id, topic)) continue;
    const option = button((attempted.has(id) ? "✓ " : "") + title, () => {
      returnButton = option;
      current = {id, title, steps};
      index = 0;
      get("guide-title").textContent = title;
      practice.classList.toggle("simulating", Boolean(phoneTasks[id]));
      get("phone-panel").hidden = !phoneTasks[id];
      practice.showModal();
      if (phoneTasks[id]) window.phoneTrainer.start(id);
      else renderExercise();
    });
    if (phoneTasks[id]) option.dataset.phone = id;
    get("guides").append(option);
  }
  updateSummary();
}
get("previous").onclick = () => {
  if (index > 0) index--;
  renderExercise();
};
get("again").onclick = () => {
  index = 0;
  renderExercise();
};
for (const topic of new Set(lessons.map(row => row[1]))) topicPicker.add(new Option(topic, topic));
topicPicker.add(new Option("Gyakorlótelefon", "phone"));
topicPicker.value = "phone";
topicPicker.onchange = listLessons;
listLessons();
