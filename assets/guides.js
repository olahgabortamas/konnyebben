const guides = [
  ["Reggeli öltözködés",
    "Nézd meg, milyen idő van odakint.",
    "Válassz az időjáráshoz illő ruhát.",
    "Tedd a ruhákat egymás mellé abban a sorrendben, ahogy felveszed őket.",
    "Vedd fel az alsóneműdet.",
    "Vedd fel a felsődet.",
    "Vedd fel a nadrágodat vagy a szoknyádat.",
    "Ha szeretnél, húzz zoknit.",
    "Igazítsd meg a ruhádat, hogy kényelmes legyen."],
  ["Reggeli készítése",
    "Moss kezet.",
    "Tegyél egy tányért az asztalra.",
    "Tegyél rá egy szelet kenyeret.",
    "Válaszd ki, mit szeretnél a kenyérre. Például egy szelet sajtot.",
    "Tedd a feltétet a kenyérre.",
    "Tedd vissza a helyére, amit elővettél.",
    "Tölts magadnak egy pohár vizet."],
  ["Indulás otthonról",
    "Nézd meg, hová mész ma.",
    "Ellenőrizd, mikorra kell odaérned.",
    "Készítsd elő a táskádat.",
    "Tedd bele a pénztárcádat.",
    "Tedd el a telefonodat.",
    "Tedd el a lakáskulcsodat.",
    "Vedd fel a cipődet.",
    "Ha szükséged van kabátra, vedd fel.",
    "Induláskor zárd be az ajtót."],
  ["Bevásárlás a boltban",
    "Vedd elő a bevásárlólistádat.",
    "Vegyél egy kosarat vagy egy bevásárlókocsit.",
    "Keresd meg a lista első tételét.",
    "Tedd a kosárba, amit megtaláltál.",
    "Pipáld ki a listán. Ha van még rajta valami, keresd meg azt is.",
    "Menj a pénztárhoz.",
    "Tedd az árukat a szalagra.",
    "Fizesd ki a vásárlást.",
    "Pakolj be a táskádba.",
    "Nézd meg, hogy nálad van-e a pénztárcád és a telefonod."],
  ["Szennyes szétválogatása",
    "Tedd magad elé a szennyeskosarat.",
    "Készíts helyet a világos és a sötét ruháknak.",
    "Ürítsd ki a ruhák zsebeit.",
    "Tedd külön a fehér ruhákat.",
    "Tedd külön a sötét ruhákat.",
    "A többi színes ruhát tedd egy harmadik kupacba."],
  ["Felkészülés egy találkozóra",
    "Keresd meg a találkozó időpontját.",
    "Írd fel a napot és az órát.",
    "Írd mellé a pontos címet.",
    "Nézd meg, mennyi ideig tart az út.",
    "Írd fel, mikor kell elindulnod.",
    "Állíts be emlékeztetőt a telefonodon.",
    "Készítsd össze, amit magaddal szeretnél vinni."],
  ["Az asztal megterítése",
    "Tegyél egy tányért mindenki elé.",
    "Tegyél egy villát a tányér bal oldalára.",
    "Tegyél egy kanalat a tányér jobb oldalára.",
    "Tegyél egy poharat minden tányér fölé.",
    "Tegyél egy szalvétát minden villa mellé."],
  ["A telefon feltöltése",
    "Nézd meg a telefon töltöttségét.",
    "Keresd meg a telefonodhoz tartozó töltőkábelt.",
    "Csatlakoztasd a kábelt a töltőhöz.",
    "Csatlakoztasd a kábel másik végét a telefonhoz.",
    "Nézd meg, megjelent-e a töltés jele a képernyőn."],
  ["Ruhák összehajtása",
    "Tegyél egy tiszta pólót az asztalra.",
    "Simítsd ki a pólót.",
    "Hajtsd be a bal oldalát középre.",
    "Hajtsd be a jobb oldalát középre.",
    "Hajtsd fel a póló alját a nyakához.",
    "Tedd a pólót a szekrénybe."],
  ["Az ágy bevetése",
    "Tedd félre a párnát.",
    "Simítsd ki a lepedőt.",
    "Terítsd szét a takarót az ágyon.",
    "Igazítsd meg a takaró széleit.",
    "Tedd vissza a párnát az ágy fejéhez."],
  ["Táska összekészítése másnapra",
    "Nézd meg, milyen programod lesz holnap.",
    "Írj listát arról, mit szeretnél magaddal vinni.",
    "Nyisd ki a táskádat.",
    "Tedd bele a listán szereplő dolgokat.",
    "Ellenőrizd a lista alapján, hogy minden megvan-e.",
    "Zárd be a táskát.",
    "Tedd a táskát az ajtó mellé."]
];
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
  else drawStep(guideNumber, position);
  progress.max = instructions.length;
  progress.value = position;
  document.querySelector("#focus-status").textContent = finished
    ? "Kész!" : (position + 1) + ". lépés / " + instructions.length;
  instruction.textContent = finished ? "Minden lépéssel elkészültél." : instructions[position];
  previousStep.disabled = position === 0;
  nextStep.textContent = finished ? "Vissza a feladatokhoz" :
    position === instructions.length - 1 ? "Befejezés" : "Következő";
  if (previousStep.disabled && document.activeElement === previousStep) instruction.focus();
}

for (const [number, [title, ...steps]] of guides.entries()) {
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
  document.querySelector("#guides").append(choice);
}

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
  document.querySelector("#bolt").click();
}

