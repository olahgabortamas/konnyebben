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
  const sizes = [1, 1.25, 1.5, 2];
  const smaller = document.querySelector("#smaller");
  const larger = document.querySelector("#larger");
  let size = 0;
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

for (const card of document.querySelectorAll("[data-message]")) {
  card.onclick = () => {
    document.querySelector("#message").textContent = card.textContent;
  };
}

document.querySelectorAll("[data-interactive]").forEach(element => { element.hidden = false; });
