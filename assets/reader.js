const readerDialog = document.querySelector("#focus-reader");
const sourceField = document.querySelector("#source");
const preview = document.querySelector("#sample");
const example = preview.textContent;
const modeButton = document.querySelector("#mode");
const backButton = document.querySelector("#back");
const forwardButton = document.querySelector("#forward");
const fullscreen = document.querySelector("#fullscreen");
let fullText = "";
let parts = [];
let index = 0;
let showAll = false;

function renderReading() {
  preview.textContent = showAll ? fullText : parts[index];
  preview.scrollTop = 0;
  document.querySelector("#position").textContent = showAll
    ? "" : (index + 1) + ". rész / " + parts.length;
  document.querySelector("#lines").hidden = showAll || parts.length < 2;
  modeButton.hidden = parts.length < 2;
  modeButton.textContent = showAll ? "Részletekben" : "Teljes szöveg";
  backButton.disabled = index === 0;
  forwardButton.disabled = index === parts.length - 1;
}

function startReading(text) {
  fullText = text;
  parts = [];
  const splitter = typeof Intl.Segmenter === "function"
    ? new Intl.Segmenter("hu", {granularity: "sentence"}) : null;
  for (const paragraph of text.split(/\r?\n/)) {
    const sentences = splitter ? Array.from(splitter.segment(paragraph), s => s.segment) : [paragraph];
    for (const sentence of sentences) {
      let chunk = "";
      for (const word of sentence.trim().split(/\s+/)) {
        if (chunk && chunk.length + word.length > 100) {
          parts.push(chunk);
          chunk = "";
        }
        chunk = chunk ? chunk + " " + word : word;
      }
      if (chunk) parts.push(chunk);
    }
  }
  index = 0;
  showAll = false;
  renderReading();
  readerDialog.showModal();
  preview.focus();
}

document.querySelector("#reader").onsubmit = event => {
  event.preventDefault();
  if (!sourceField.value.trim()) {
    sourceField.value = "";
    sourceField.reportValidity();
    return;
  }
  startReading(sourceField.value.trim());
};
document.querySelector("#demo").onclick = () => startReading(example);
document.querySelector("#erase").onclick = () => {
  sourceField.value = "";
  preview.textContent = "";
  fullText = "";
  parts = [];
  sourceField.focus();
};
modeButton.onclick = () => {
  showAll = !showAll;
  renderReading();
};

function movePart(delta) {
  if (showAll || index + delta < 0 || index + delta >= parts.length) return;
  index += delta;
  renderReading();
  if (document.activeElement.disabled) preview.focus();
}
backButton.onclick = () => movePart(-1);
forwardButton.onclick = () => movePart(1);
readerDialog.onkeydown = event => {
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  if (event.key === "ArrowRight") movePart(1);
  if (event.key === "ArrowLeft") movePart(-1);
};
fullscreen.hidden = !document.fullscreenEnabled;
fullscreen.onclick = async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  } catch {
    fullscreen.hidden = true;
  }
};
document.addEventListener("fullscreenchange", () => {
  fullscreen.textContent = document.fullscreenElement ? "Kisebb ablak" : "Teljes képernyő";
});
document.querySelector("#leave").onclick = () => readerDialog.close();
readerDialog.onclose = () => {
  if (document.fullscreenElement) document.exitFullscreen();
};
