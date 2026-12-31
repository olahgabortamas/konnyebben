const stepReader = (() => {
  const by = id => document.getElementById(id);
  const dialog = by("focus-reader");
  const title = by("guide-title");
  const previous = by("prev-step");
  const next = by("next-step");
  const text = by("focus-text");
  const status = by("focus-status");
  const progress = by("progress");
  const picture = by("step-picture");
  const photo = by("step-photo");
  const listen = by("listen");
  const note = by("audio-note");
  let steps, index, audio, speech, onFinish;

  function stop() {
    audio?.pause();
    audio = null;
    if (speech) {
      speech = null;
      window.speechSynthesis.cancel();
    }
    listen.textContent = "▶ Felolvasás";
    note.textContent = "";
  }

  listen.onclick = () => {
    if (audio || speech) return stop();
    const clip = index === steps.length ? "kesz" : steps[index].audio;
    note.textContent = "";
    listen.textContent = "■ Leállítás";
    if (clip) {
      const sound = new Audio("../assets/hu-audio/"+clip+".wav");
      audio = sound;
      sound.onended = () => { if (audio === sound) stop(); };
      sound.onerror = () => {
        if (audio !== sound) return;
        stop();
        note.textContent = "A felolvasás nem indult el. Próbáld újra.";
      };
      return sound.play().catch(sound.onerror);
    }
    const engine = window.speechSynthesis;
    const voice = engine?.getVoices().find(v=>/^hu(-|$)/i.test(v.lang));
    const unavailable = () => {
      stop();
      note.textContent = "A saját szöveg felolvasásához magyar beszédhang szükséges ezen az eszközön.";
    };
    if (!engine || (!voice && engine.getVoices().length)) return unavailable();
    const line = new SpeechSynthesisUtterance(text.textContent);
    line.lang = "hu-HU";
    if (voice) line.voice = voice;
    speech = line;
    line.onend = () => { if (speech === line) stop(); };
    line.onerror = () => { if (speech === line) unavailable(); };
    engine.speak(line);
  };

  function show() {
    stop();
    const step = steps[index];
    progress.max = steps.length;
    progress.value = index;
    status.textContent = step ? (index+1)+". lépés / "+steps.length : "Kész!";
    text.textContent = step ? step.text : "Minden lépéssel elkészültél.";
    photo.hidden = !step?.photo;
    photo.removeAttribute("src");
    picture.toggleAttribute("hidden", Boolean(step && (!step.scene || step.photo)));
    if (!step) drawCompletion();
    else if (step.photo) photo.src = step.photo;
    else if (step.scene) drawStep(step.scene);
    previous.disabled = index === 0;
    next.textContent = !step ? (onFinish ? "Tovább a napirendhez" : "Vissza a feladatokhoz") :
      index === steps.length-1 ? "Befejezés" : "Következő";
    dialog.scrollTop = 0;
    if (previous.disabled && document.activeElement===previous) text.focus();
  }
  function reset() {
    stop();
    steps = null;
    onFinish = null;
    photo.removeAttribute("src");
    photo.hidden = true;
    for (const element of dialog.querySelectorAll("[data-guide]")) element.setAttribute("hidden","");
    const daily = by("daily-controls");
    if (daily) daily.hidden = false;
  }
  function open(guide,complete) {
    steps = guide.steps.filter(step=>!step.hidden);
    index = 0;
    onFinish = complete;
    title.textContent = guide.title;
    for (const element of dialog.querySelectorAll("[data-guide]")) element.removeAttribute("hidden");
    const daily = by("daily-controls");
    if (daily) daily.hidden = true;
    show();
    if (!dialog.open) dialog.showModal();
    text.focus({preventScroll:true});
    dialog.scrollTop = 0;
  }
  previous.onclick = () => {
    if (index>0) index--;
    show();
  };
  next.onclick = () => {
    if (index===steps.length) {
      const finish = onFinish;
      reset();
      if (finish) finish();
      else dialog.close();
      return;
    }
    index++;
    show();
  };
  dialog.addEventListener("keydown",event=>{
    if (!steps || event.altKey || event.ctrlKey || event.shiftKey || event.metaKey || event.repeat) return;
    if (event.key==="ArrowLeft") previous.click();
    if (event.key==="ArrowRight") next.click();
  });
  dialog.addEventListener("close",()=>{ if (!dialog.open) reset(); });
  window.addEventListener("pagehide",stop);
  return {open};
})();
