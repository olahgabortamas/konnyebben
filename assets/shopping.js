const storageKey = "konnyebben.shopping.v1";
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
  printButton.disabled = items.length === 0;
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
  row.append(label, remove);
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
  items.push(item);
  appendRow(item);
  saveList();
  nameField.value = "";
  nameField.focus();
};

printButton.onclick = () => window.print();
items.forEach(appendRow);
updateSummary();
