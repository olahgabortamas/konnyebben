const guideDialog = document.querySelector("#focus-reader");
const instruction = document.querySelector("#focus-text");
const previousStep = document.querySelector("#prev-step");
const nextStep = document.querySelector("#next-step");
const progress = document.querySelector("#progress");
let instructions = [];
let position = 0;
let guideNumber = 0;
const listen = document.querySelector("#listen");
const audioNote = document.querySelector("#audio-note");
const picture = document.querySelector("#step-picture");
let player;

function stopReading() {
  if (player) player.pause();
  player = null;
  listen.textContent = "▶ Felolvasás";
  audioNote.textContent = "";
}

guideDialog.addEventListener("close", () => {
  if (!guideDialog.open) stopReading();
});
listen.onclick = async () => {
  if (player) {
    stopReading();
    return;
  }
  const name = position === instructions.length ? "kesz" : (guideNumber + 1) + "-" + (position + 1);
  const clip = new Audio("../assets/hu-audio/" + name + ".wav");
  player = clip;
  audioNote.textContent = "";
  listen.textContent = "■ Leállítás";
  clip.onended = () => {
    if (player === clip) stopReading();
  };
  clip.onerror = () => {
    if (player !== clip) return;
    stopReading();
    audioNote.textContent = "A felolvasás nem indult el. Próbáld újra.";
  };
  try {
    await clip.play();
  } catch {
    clip.onerror();
  }
};

function presentStep() {
  const finished = position === instructions.length;
  stopReading();
  if (finished) drawCompletion();
  else drawStep(instructions[position][0]);
  progress.max = instructions.length;
  progress.value = position;
  document.querySelector("#focus-status").textContent = finished
    ? "Kész!" : (position + 1) + ". lépés / " + instructions.length;
  instruction.textContent = finished ? "Minden lépéssel elkészültél." : instructions[position][1];
  previousStep.disabled = position === 0;
  nextStep.textContent = finished ? "Vissza a feladatokhoz" :
    position === instructions.length - 1 ? "Befejezés" : "Következő";
  if (previousStep.disabled && document.activeElement === previousStep) instruction.focus();
}

const guideList = document.querySelector("#guides");
const query = document.querySelector("#search-guide");
const categories = document.querySelector("#categories");
const guideButtons = [];

function filterGuides() {
  const keyword = query.value.trim().toLocaleLowerCase("hu").normalize("NFD").replace(/\p{M}/gu, "");
  let matches = 0;
  for (const {choice, category, terms} of guideButtons) {
    choice.hidden = keyword ? !terms.includes(keyword) : category !== categories.value;
    if (!choice.hidden) matches++;
  }
  document.querySelector("#result-count").textContent = matches
    ? matches + " feladat" : "Nincs találat. Próbálj rövidebb szót.";
  categories.disabled = Boolean(keyword);
  document.querySelector("#reset-search").hidden = !query.value;
}

for (const category of [...new Set(routines.map(row => row[0]))].sort((a,b) => a.localeCompare(b,"hu"))) {
  categories.add(new Option(category, category));
}
categories.value = "Tisztálkodás";
categories.onchange = filterGuides;
query.oninput = filterGuides;
document.querySelector("#reset-search").onclick = () => {
  query.value = "";
  filterGuides();
  query.focus();
};

for (const [number, [category, title, ...steps]] of routines.entries()) {
  const isShopping = title === "Bevásárlás a boltban";
  const choice = document.createElement("button");
  choice.textContent = title;
  if (isShopping) choice.id = "bolt";
  choice.onclick = () => {
    guideNumber = number;
    instructions = steps;
    position = 0;
    document.querySelector("#guide-title").textContent = title;
    presentStep();
    guideDialog.showModal();
    instruction.focus();
    if (document.activeElement === instruction) guideDialog.scrollTop = 0;
  };
  guideList.append(choice);
  const terms = title.toLocaleLowerCase("hu").normalize("NFD").replace(/\p{M}/gu, "");
  guideButtons.push({choice, category, terms});
}

filterGuides();

previousStep.onclick = () => {
  position--;
  presentStep();
};
nextStep.onclick = () => {
  if (position === instructions.length) {
    guideDialog.close();
    return;
  }
  position++;
  presentStep();
};
guideDialog.onkeydown = event => {
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || event.repeat) return;
  if (event.key === "ArrowLeft") previousStep.click();
  if (event.key === "ArrowRight") nextStep.click();
};

if (location.hash === "#bolt") {
  categories.value = "Ügyintézés és tervezés";
  filterGuides();
  document.querySelector("#bolt").click();
}

