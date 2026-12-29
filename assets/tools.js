const stepStatus = document.querySelector("#step-status");
if (stepStatus) {
  const steps = [...document.querySelectorAll("#steps li")];
  const previous = document.querySelector("#previous");
  const next = document.querySelector("#next");
  let current = 0;
  function showStep() {
    stepStatus.textContent = current === steps.length
      ? "Elkészült a bevásárlólistád!"
      : `${current + 1}. lépés / ${steps.length} – ${steps[current].textContent}`;
    previous.disabled = current === 0;
    next.textContent = current === steps.length ? "Újrakezdés" :
      current === steps.length - 1 ? "Befejezés" : "Következő lépés";
  }
  previous.onclick = () => { current--; showStep(); };
  next.onclick = () => { current = (current + 1) % (steps.length + 1); showStep(); };
  document.querySelector("#steps").hidden = true;
  showStep();
}

const sample = document.querySelector("#sample");
if (sample) {
  const sizes = [1, 1.25, 1.5, 2, 2.5, 3];
  const smaller = document.querySelector("#smaller");
  const larger = document.querySelector("#larger");
  let size = 2;
  function resize(change) {
    size += change;
    sample.style.fontSize = sizes[size] + "rem";
    document.querySelector("#size").textContent = "Betűméret: " + sizes[size] * 100 + "%";
    smaller.disabled = size === 0;
    larger.disabled = size === sizes.length - 1;
  }
  smaller.onclick = () => resize(-1);
  larger.onclick = () => resize(1);
  resize(0);
}

const message = document.querySelector("#message");
if (message) {
  const speech = window.speechSynthesis;
  const speak = document.querySelector("#speak");
  const stop = document.querySelector("#stop");
  const clear = document.querySelector("#clear");
  const info = document.querySelector("#speech-info");
  const phrase = document.querySelector("#phrase");
  const initial = message.textContent;
  let active;
  function cancelSpeech() {
    active = null;
    speech?.cancel();
    stop.disabled = true;
    speak.disabled = clear.disabled || !speech;
  }
  function display(text) {
    clear.disabled = !text;
    cancelSpeech();
    message.textContent = text || initial;
    info.textContent = speech ? "" : "Ebben a böngészőben a felolvasás nem érhető el.";
  }
  for (const card of document.querySelectorAll("[data-message]")) {
    card.onclick = () => display(card.textContent);
  }
  document.querySelector("#custom").onsubmit = event => {
    event.preventDefault();
    if (!phrase.value.trim()) {
      phrase.value = "";
      phrase.reportValidity();
      return;
    }
    display(phrase.value.trim());
    phrase.value = "";
    message.scrollIntoView({block: "center"});
  };
  clear.onclick = () => {
    phrase.value = "";
    display("");
  };
  stop.onclick = cancelSpeech;
  speak.onclick = () => {
    const utterance = new SpeechSynthesisUtterance(message.textContent);
    utterance.lang = "hu-HU";
    active = utterance;
    speak.disabled = true;
    stop.disabled = false;
    info.textContent = "";
    utterance.onend = utterance.onerror = event => {
      if (active !== utterance) return;
      if (event.type === "error") info.textContent = "A felolvasás nem sikerült. Ellenőrizd a magyar beszédhang beállításait.";
      active = null;
      speak.disabled = false;
      stop.disabled = true;
    };
    speech.speak(utterance);
  };
  window.addEventListener("pagehide", cancelSpeech);
  display("");
}
document.querySelectorAll("[data-interactive]").forEach(element => { element.hidden = false; });


