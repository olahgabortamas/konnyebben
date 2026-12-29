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
    "Készítsd össze, amit magaddal szeretnél vinni."]
];

const guideDialog = document.querySelector("#focus-reader");
const instruction = document.querySelector("#focus-text");
const previousStep = document.querySelector("#prev-step");
const nextStep = document.querySelector("#next-step");
const progress = document.querySelector("#progress");
let instructions = [];
let position = 0;

function presentStep() {
  const finished = position === instructions.length;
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

for (const [title, ...steps] of guides) {
  const isShopping = title === "Bevásárlás a boltban";
  const choice = document.createElement("button");
  choice.textContent = title;
  if (isShopping) choice.id = "bolt";
  choice.onclick = () => {
    instructions = steps;
    position = 0;
    document.querySelector("#guide-title").textContent = title;
    presentStep();
    guideDialog.showModal();
    instruction.focus();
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
