// Built-in numbers also identify the original Hungarian recordings.
const guideStore = (() => {
  const personal = "Saját feladatok";
  const prefix = "konnyebben.personal.v1.";
  const originals = routines.map(([category,title,...steps],number) => ({
    id:"base-"+number, category, title,
    steps:steps.map(([scene,text],i)=>({scene,text,audio:(number+1)+"-"+(i+1)}))
  }));
  const custom = new Map();
  const catalog = () => [...custom.values(), ...originals];
  const find = id => custom.get(id) || originals.find(row=>row.id === id);
  function load() {
    const saved = new Map();
    for(let i=0;i<localStorage.length;i++) {
      const key = localStorage.key(i);
      if (!key?.startsWith(prefix)) continue;
      const item = JSON.parse(localStorage.getItem(key));
      if (item?.id && key === prefix+item.id && typeof item.title === "string" &&
          Array.isArray(item.steps) && item.steps.some(s=>!s.hidden && s.text)) {
        saved.set(item.id, item);
      }
    }
    custom.clear();
    for(const [id,item] of saved) custom.set(id,item);
  }
  function save(item) {
    localStorage.setItem(prefix+item.id,JSON.stringify(item));
    custom.set(item.id,item);
  }
  function remove(id) {
    localStorage.removeItem(prefix+id);
    custom.delete(id);
  }
  try {
    load();
  } catch {
    document.getElementById("personal-note").textContent = "A saját feladatok betöltése nem sikerült. Az eredeti útmutatók elérhetők.";
  }
  return {personal, prefix, catalog, find, load, save, remove};
})();
