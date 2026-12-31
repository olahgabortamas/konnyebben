const restartDay = document.querySelector("#restart-day");
const storageKey = restartDay ? "konnyebben.routine.v1" : "konnyebben.shopping.v1";
const shoppingItems = document.querySelector("#shopping-items");
const nameField = document.querySelector("#item-name");
const listStatus = document.querySelector("#list-status");
const printButton = document.querySelector("#print-list");
const storageNote = document.querySelector("#storage-note");

function readList() {
  const saved = JSON.parse(localStorage.getItem(storageKey) || "[]");
  if (!Array.isArray(saved)) return [];
  return saved.filter(item => item && typeof item.name === "string" && typeof item.done === "boolean");
}

let items = [];
try {
  items = readList();
} catch {
  storageNote.textContent = "A mentett lista ezen az eszközön nem érhető el.";
}

function updateSummary() {
  const checked = items.filter(item => item.done).length;
  listStatus.textContent = items.length ? "Megvan: " + checked + " / " + items.length : "A listád még üres.";
  if (restartDay) {
    const next = items.find(item => !item.done);
    document.querySelector("#next-task").textContent = next
      ? "Következő teendő: " + next.name
      : items.length ? "Minden teendővel elkészültél!" : "";
    restartDay.disabled = checked === 0;
  }
  printButton.disabled = items.length === 0;
  document.querySelector("#focus-start").disabled = items.length === 0;
}

function saveList() {
  updateSummary();
  try {
    localStorage.setItem(storageKey, JSON.stringify(items));
  } catch {
    storageNote.textContent = "A lista mentése nem sikerült. Bezárás előtt kinyomtathatod.";
  }
}

function appendRow(item) {
  const row = document.createElement("li");
  const label = document.createElement("label");
  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = item.done;
  checkbox.onchange = () => {
    item.done = checkbox.checked;
    saveList();
  };
  const title = document.createElement("span");
  title.textContent = item.name;
  label.append(checkbox, title);
  const remove = document.createElement("button");
  remove.type = "button";
  remove.textContent = "Törlés";
  remove.setAttribute("aria-label", item.name + " törlése");
  remove.onclick = () => {
    const nextFocus = row.nextElementSibling || row.previousElementSibling;
    items.splice(items.indexOf(item), 1);
    row.remove();
    saveList();
    (nextFocus?.querySelector("input") || nameField).focus();
  };
  row.append(label);
  if (restartDay) {
    const guide = guideStore.find(item.guideId);
    if (guide) {
      checkbox.dataset.guide = guide.id;
      const run = document.createElement("button");
      run.type = "button";
      run.className = "run-linked";
      run.textContent = "Lépések";
      run.setAttribute("aria-label", item.name + " indítása lépésenként");
      run.onclick = () => stepReader.open(guide, () => {
        if (!checkbox.checked) checkbox.click();
        document.getElementById("focus-reader").close();
        checkbox.focus();
      });
      row.append(run);
    }
    const link = document.createElement("button");
    link.type = "button";
    link.textContent = guide ? "Módosítás" : "Lépések hozzáadása";
    link.setAttribute("aria-label",link.textContent+": "+item.name);
    link.onclick = () => editLink(item);
    row.append(link);
  }
  row.append(remove);
  shoppingItems.append(row);
}

document.querySelector("#add-item").onsubmit = event => {
  event.preventDefault();
  const name = nameField.value.trim();
  if (!name) {
    nameField.value = "";
    nameField.reportValidity();
    return;
  }
  const item = { name, done: false };
  if (restartDay && guidePicker.value) {
    item.guideId = guidePicker.value;
    item.autoTitle = name === autoTitle;
  }
  items.push(item);
  appendRow(item);
  saveList();
  nameField.value = "";
  if (restartDay) {
    guidePicker.value = "";
    autoTitle = "";
  }
  nameField.focus();
};

printButton.onclick = () => window.print();
const guidePicker = document.getElementById("routine-select");
let autoTitle = "";
function fillPicker(select) {
  select.length = 1;
  const groups = new Map();
  for (const guide of guideStore.catalog()) {
    if (!groups.has(guide.category)) {
      const group = document.createElement("optgroup");
      group.label = guide.category;
      groups.set(guide.category,group);
      select.append(group);
    }
    groups.get(guide.category).append(new Option(guide.title,guide.id));
  }
}
function editLink(item) {
  const dialog = document.getElementById("link-dialog");
  const picker = document.getElementById("link-choice");
  document.getElementById("link-title").textContent=item.name;
  fillPicker(picker);
  picker.value=guideStore.find(item.guideId)?.id || "";
  document.getElementById("link-form").onsubmit=event=>{
    event.preventDefault();
    if (picker.value) {
      item.guideId=picker.value;
      if (item.autoTitle) item.name=guideStore.find(picker.value).title;
    } else {
      delete item.guideId;
      delete item.autoTitle;
    }
    dialog.close();
    saveList();
    renderList();
    shoppingItems.children[items.indexOf(item)].querySelector("input").focus();
  };
  dialog.showModal();
}
function renderList() {
  shoppingItems.replaceChildren();
  items.forEach(item=>{
    const guide = restartDay && guideStore.find(item.guideId);
    if (guide && item.autoTitle) item.name = guide.title;
    appendRow(item);
  });
}
if(restartDay){
  fillPicker(guidePicker);
  guidePicker.onchange=()=>{
    if(!nameField.value.trim() || nameField.value===autoTitle){
      autoTitle=guideStore.find(guidePicker.value)?.title || "";
      nameField.value=autoTitle;
    }
  };
  document.getElementById("link-cancel").onclick=()=>document.getElementById("link-dialog").close();
  window.addEventListener("pageshow",event=>{
    if (event.persisted) location.reload();
  });
  const linkedId = new URLSearchParams(location.hash.slice(1)).get("feladat");
  if (guideStore.find(linkedId)) {
    guidePicker.value=linkedId;
    guidePicker.onchange();
    nameField.focus();
    history.replaceState(null,"",location.pathname+location.search);
  }
}
renderList();
updateSummary();


if (restartDay) {
  restartDay.onclick = () => {
    if (!window.confirm("Eltávolítod az összes pipát? A feladatok megmaradnak.")) return;
    items.forEach(item => { item.done = false; });
    shoppingItems.querySelectorAll("input").forEach(box => { box.checked = false; });
    saveList();
    shoppingItems.querySelector("input").focus();
  };
}
