const findElement = id => document.getElementById(id);
const library = findElement("guides");
const searchGuide = findElement("search-guide");
const categoryMenu = findElement("categories");
const editor = findElement("editor");
const editorForm = findElement("edit-form");
const titleField = findElement("routine-name");
const stepsList = findElement("draft-steps");
const errorText = findElement("edit-error");
const message = findElement("personal-note");
const ownTopic = guideStore.personal;
let draft;
let savingPhoto = false;

function searchTerm(value) {
  return value.trim().toLocaleLowerCase("hu").normalize("NFD").replace(/\p{M}/gu,"");
}

function makeButton(label,action) {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = label;
  button.onclick = action;
  return button;
}

function populate() {
  const category = categoryMenu.value;
  categoryMenu.replaceChildren(new Option(ownTopic,ownTopic));
  const topics = [...new Set(routines.map(row=>row[0]))].sort((a,b)=>a.localeCompare(b,"hu"));
  for (const name of topics) categoryMenu.add(new Option(name,name));
  const defaultTopic = routines.find(row=>row[1]==="Kézmosás")?.[0] || routines[0][0];
  categoryMenu.value = category || (guideStore.catalog()[0].category===ownTopic ? ownTopic : defaultTopic);
  library.replaceChildren();
  for (const guide of guideStore.catalog()) {
    const personal = guide.category===ownTopic;
    const card = document.createElement("article");
    card.dataset.topic = guide.category;
    card.dataset.terms = searchTerm(guide.title);
    const start = makeButton(guide.title,()=>stepReader.open(guide));
    start.className = "launch-guide";
    start.dataset.guide = guide.id;
    if (!personal && guide.title==="Bevásárlás a boltban") start.id = "bolt";
    const actions = document.createElement("div");
    actions.className = "guide-actions";
    const edit = makeButton(personal ? "Szerkesztés" : "Testreszabás",()=>editGuide(guide));
    edit.setAttribute("aria-label",edit.textContent+": "+guide.title);
    const link = document.createElement("a");
    link.href = "napirend.html#feladat="+encodeURIComponent(guide.id);
    link.textContent = "Napirendbe";
    link.setAttribute("aria-label","Napirendbe: "+guide.title);
    actions.append(edit,link);
    card.append(start,actions);
    library.append(card);
  }
  filterGuides();
}

function filterGuides() {
  const term = searchTerm(searchGuide.value);
  let count = 0;
  for (const card of library.children) {
    card.hidden = term ? !card.dataset.terms.includes(term) : card.dataset.topic!==categoryMenu.value;
    if (!card.hidden) count++;
  }
  findElement("result-count").textContent = count ? count+" feladat" : term ?
    "Nincs találat. Próbálj rövidebb szót." : "Még nincs saját feladatod. Készíts újat, vagy válassz egy témakört, és koppints a Testreszabás gombra.";
  categoryMenu.disabled = Boolean(term);
  findElement("reset-search").hidden = !searchGuide.value;
}

function editGuide(source) {
  const existing = source?.category===ownTopic;
  draft = {
    id:existing ? source.id : "own-"+crypto.randomUUID(),
    category:ownTopic,
    title:existing ? source.title : source ? source.title+" – saját" : "",
    steps:source ? source.steps.map(step=>({...step})) : [{text:""}]
  };
  if (!existing && source) {
    let n=2;
    while (guideStore.catalog().some(item=>item.title===draft.title)) draft.title=source.title+" – saját "+n++;
  }
  titleField.value = draft.title;
  findElement("edit-title").textContent = existing ? "Feladat szerkesztése" : "Saját feladat készítése";
  findElement("remove-guide").hidden = !existing;
  errorText.textContent = "";
  drawEditor();
  editor.showModal();
  editor.scrollTop = 0;
  titleField.focus();
  titleField.select();
}

async function smallPhoto(file) {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1,720/Math.max(bitmap.width,bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1,Math.round(bitmap.width*scale));
  canvas.height = Math.max(1,Math.round(bitmap.height*scale));
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "white";
  ctx.fillRect(0,0,canvas.width,canvas.height);
  ctx.drawImage(bitmap,0,0,canvas.width,canvas.height);
  bitmap.close();
  return canvas.toDataURL("image/jpeg",.76);
}

function drawEditor(focusIndex,selector="textarea") {
  stepsList.replaceChildren();
  draft.steps.forEach((step,i)=>{
    const row = document.createElement("li");
    const number = (i+1)+". lépés";
    const field = document.createElement("textarea");
    field.rows = 2;
    field.maxLength = 400;
    field.value = step.text;
    field.oninput = () => {step.text=field.value;field.setCustomValidity("")};
    const label = document.createElement("label");
    label.append(number,field);
    const tools = document.createElement("div");
    tools.className = "step-actions";
    function move(delta) {
      const other = i+delta;
      [draft.steps[i],draft.steps[other]] = [draft.steps[other],step];
      drawEditor(other);
    }
    const up = makeButton("↑ Fel",()=>move(-1));
    const down = makeButton("↓ Le",()=>move(1));
    up.disabled = i===0;
    down.disabled = i===draft.steps.length-1;
    const hide = makeButton(step.hidden?"Mutatás":"Elrejtés",()=>{
      step.hidden=!step.hidden;
      drawEditor(i,".hide-step");
    });
    hide.className="hide-step";
    const remove = makeButton("Törlés",()=>{
      draft.steps.splice(i,1);
      if (!draft.steps.length) draft.steps.push({text:""});
      drawEditor(Math.min(i,draft.steps.length-1));
    });
    tools.append(up,down,hide,remove);
    const upload = document.createElement("input");
    upload.type="file";
    upload.accept="image/*";
    upload.hidden=true;
    const attach = makeButton(step.photo?"Kép cseréje":"Saját kép",()=>upload.click());
    upload.onchange=async()=>{
      const file=upload.files[0];
      if (!file) return;
      savingPhoto=true;
      editorForm.inert=true;
      try {
        step.photo=await smallPhoto(file);
        errorText.textContent="";
      } catch {
        errorText.textContent="A képet nem sikerült megnyitni. Próbálj másik képet.";
      } finally {
        savingPhoto=false;
        editorForm.inert=false;
        if(editor.open) drawEditor(i);
      }
    };
    row.append(label);
    if(step.hidden){
      field.disabled=true;
      row.className="omitted";
      label.prepend("Kihagyva · ");
    } else {
      tools.append(attach);
      if(step.photo){
        const thumb=document.createElement("img");
        thumb.src=step.photo;
        thumb.alt="Saját kép";
        row.append(thumb);
        tools.append(makeButton("Kép levétele",()=>{ delete step.photo; drawEditor(i); }));
      }
    }
    for (const button of tools.children) button.setAttribute("aria-label",button.textContent+" – "+number);
    row.append(tools,upload);
    stepsList.append(row);
  });
  const control = stepsList.children[focusIndex]?.querySelector(selector);
  if (control) {
    (control.disabled ? stepsList.children[focusIndex].querySelector(".hide-step") : control).focus();
  }
}

function showPersonal(id,notice) {
  editor.close();
  searchGuide.value="";
  categoryMenu.value=ownTopic;
  populate();
  message.textContent=notice;
  const target=[...library.querySelectorAll(".launch-guide")].find(b=>b.dataset.guide===id);
  (target || findElement("new-guide")).focus();
}
findElement("new-guide").onclick=()=>editGuide(null);
findElement("add-step").onclick=()=>{
  draft.steps.push({text:""});
  drawEditor(draft.steps.length-1);
};
findElement("cancel-edit").onclick=()=>editor.close();
editor.oncancel=event=>{if(savingPhoto)event.preventDefault()};
editor.onclose=()=>{if(!editor.open){draft=null;stepsList.replaceChildren()}};
titleField.oninput=()=>titleField.setCustomValidity("");
editorForm.onsubmit=event=>{
  event.preventDefault();
  const title=titleField.value.trim();
  if(!title || guideStore.catalog().some(row=>row.id!==draft.id && searchTerm(row.title)===searchTerm(title))){
    titleField.setCustomValidity(title?"Ez a név már foglalt. Adj másik nevet.":"Adj nevet a feladatnak.");
    titleField.reportValidity();
    return;
  }
  if(!draft.steps.some(step=>!step.hidden)){
    errorText.textContent="Legalább egy lépés legyen látható.";
    stepsList.querySelector(".hide-step").focus();
    return;
  }
  const steps=draft.steps.map((step,i)=>{
    const text=step.text.trim();
    const result={...step,text};
    if(step.audio){
      const [guide,number]=step.audio.split("-").map(Number);
      if(routines[guide-1][number+1][1]!==text)delete result.audio;
    }
    return result;
  });
  const empty=steps.findIndex(step=>!step.hidden&&!step.text);
  if(empty>=0){
    const field=stepsList.children[empty].querySelector("textarea");
    field.setCustomValidity("Írd be a lépést, vagy töröld az üres sort.");
    field.reportValidity();
    return;
  }
  try {
    guideStore.save({...draft,title,steps});
  } catch {
    errorText.textContent="A mentés nem sikerült. Ellenőrizd a böngésző tárhelyét, vagy vegyél le egy képet.";
    errorText.scrollIntoView({block:"nearest"});
    return;
  }
  showPersonal(draft.id,"Mentve. A Napirendbe gombbal hozzáadhatod a napodhoz.");
};
findElement("remove-guide").onclick=()=>{
  if(!confirm("Törlöd ezt a saját feladatot és a képeit? A napirendben a teendő neve megmarad."))return;
  try { guideStore.remove(draft.id); }
  catch { errorText.textContent="A törlés nem sikerült.";return; }
  showPersonal(null,"A saját feladatot törölted.");
};
categoryMenu.onchange=filterGuides;
searchGuide.oninput=filterGuides;
findElement("reset-search").onclick=()=>{
  searchGuide.value="";
  filterGuides();
  searchGuide.focus();
};
window.addEventListener("pageshow",event=>{
  if (event.persisted && !editor.open) {
    try { guideStore.load(); populate(); } catch { message.textContent="A mentett feladatok frissítése nem sikerült."; }
  }
});
populate();
if(location.hash==="#sajat") {
  categoryMenu.value=ownTopic;
  filterGuides();
}
if(location.hash==="#bolt"){
  const shoppingButton=findElement("bolt");
  categoryMenu.value=shoppingButton.parentElement.dataset.topic;
  filterGuides();
  shoppingButton.click();
}
