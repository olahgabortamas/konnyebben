const sourceField = document.querySelector("#source");
const preview = document.querySelector("#sample");
const example = preview.textContent;
const modeButton = document.querySelector("#mode");
const backButton = document.querySelector("#back");
const forwardButton = document.querySelector("#forward");
let fullText = example;
let lines = [];
let lineIndex = 0;
let singleLine = false;

function renderReading() {
  preview.textContent = singleLine ? lines[lineIndex] : fullText;
  document.querySelector("#position").textContent = singleLine
    ? (lineIndex + 1) + ". sor / " + lines.length
    : "";
  document.querySelector("#lines").hidden = !singleLine;
  modeButton.setAttribute("aria-pressed", String(singleLine));
  backButton.disabled = lineIndex === 0;
  forwardButton.disabled = lineIndex >= lines.length - 1;
}

function loadReading(text) {
  fullText = text;
  lines = text.split(/\r?\n/).map(line => line.trim()).filter(Boolean);
  lineIndex = 0;
  renderReading();
}

document.querySelector("#reader").onsubmit = event => {
  event.preventDefault();
  if (!sourceField.value.trim()) {
    sourceField.value = "";
    sourceField.reportValidity();
    return;
  }
  loadReading(sourceField.value.trim());
  document.querySelector("#reading").focus();
};
document.querySelector("#erase").onclick = () => {
  sourceField.value = "";
  singleLine = false;
  loadReading(example);
  sourceField.focus();
};
modeButton.onclick = () => {
  singleLine = !singleLine;
  renderReading();
};
backButton.onclick = () => {
  lineIndex--;
  renderReading();
  if (backButton.disabled) forwardButton.focus();
};
forwardButton.onclick = () => {
  lineIndex++;
  renderReading();
  if (forwardButton.disabled) backButton.focus();
};
loadReading(example);
