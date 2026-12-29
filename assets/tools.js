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

document.querySelectorAll("[data-interactive]").forEach(element => { element.hidden = false; });
