(() => {
  const panel = get("phone-panel");
  const screen = get("phone-display");
  const prompt = get("phone-prompt");
  const note = get("phone-note");
  const hint = get("phone-hint");
  const paths = {
    phone:"M6 3H3Q2 3 2 5Q4 20 19 22Q21 22 21 20V17L16 14L13 16Q9 14 8 11L10 8Z",
    hang:"M2 14Q12 4 22 14L19 18 15 16V13Q12 12 9 13V16L5 18Z",
    speaker:"M3 9H7L12 5V19L7 15H3ZM16 9Q19 12 16 15M19 6Q25 12 19 18",
    mic:"M9 5A3 3 0 0 1 15 5V12A3 3 0 0 1 9 12ZM5 11Q5 18 12 18T19 11M12 18V22",
    pad:"M5 4h.1M12 4h.1M19 4h.1M5 11h.1M12 11h.1M19 11h.1M5 18h.1M12 18h.1M19 18h.1",
    chat:"M3 4H21V17H9L3 22ZM7 9H17M7 13H14",
    clock:"M12 2A10 10 0 1 1 11.99 2M12 6V12L16 14",
    alarm:"M12 5A8 8 0 1 1 11.99 5M12 8V13L15 15M3 5L6 2M18 2L21 5M7 20L5 22M17 20L19 22",
    plus:"M12 4V20M4 12H20",
    send:"M2 3L22 12 2 21 5 12ZM5 12H21",
    back:"M20 12H4M11 5L4 12 11 19",
    home:"M3 11L12 3 21 11V21H15V14H9V21H3Z",
    edit:"M3 21L5 15 17 3 21 7 9 19ZM14 6L18 10",
    camera:"M2 7H7L9 4H15L17 7H22V20H2ZM16 13A4 4 0 1 1 8 13A4 4 0 1 1 16 13",
    delete:"M2 12L8 5H22V19H8ZM11 9L17 15M17 9L11 15",
    wifi:"M2 8Q12 0 22 8M6 12Q12 7 18 12M10 16Q12 14 14 16M12 20H12.1",
    battery:"M4 6H20V19H4ZM20 10H22V15H20M8 10H16V15H8Z"
  };
  function icon(key) {
    return '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' +
      (key === "pad" ? 4 : 2) + '" stroke-linecap="round" stroke-linejoin="round"><path d="' + paths[key] + '"/></svg>';
  }
  function control(action, label, content, cls = "") {
    return '<button type="button" class="' + cls + '" data-action="' + action + '" aria-label="' + label + '">' + content + '</button>';
  }
  const back = control("back", "Vissza", icon("back"));
  const mobile = createMobileSimulator({screen,go,icon,control,note,back});
  const expanded = () => ![5,7,8].includes(id);
  const home = control("home", "Kezdőképernyő", '<span class="gesture"></span>');
  const contacts = ["Anna", "Béla", "Éva", "Gábor"];
  const pad = n => String(n).padStart(2, "0");
  let task, id, stage, independent, assisted, draft, recipient, filter, speaker, muted, seconds, timer;
  let hour, minute, enabled, shifted, punctuation, dragging;
  const time = () => pad(hour) + ":" + pad(minute);

  function narrate() {
    return "phone-" + id + "-" + (stage === "success" ? "success" :
      independent && !assisted ? "goal" : stage);
  }
  function guide() {
    stopAudio();
    get("audio-note").textContent = "";
    prompt.textContent = stage === "success" ? task.success :
      independent && !assisted ? task.goal : task.hints[stage];
    hint.hidden = !independent || assisted || stage === "success";
    get("phone-mode").textContent = independent ? "Önálló gyakorlás" : "Lépésről lépésre";
  }
  function start(number, solo = false) {
    id = number;
    task = phoneTasks[id];
    independent = solo;
    draft = filter = "";
    recipient = "";
    speaker = muted = enabled = punctuation = false;
    shifted = true;
    seconds = 0;
    hour = 6;
    minute = 30;
    practice.classList.add("simulating");
    panel.hidden = false;
    go(expanded() ? mobile.start(id) : id === 7 ? "ring" : "home");
  }
  function go(to, notice = "") {
    clearInterval(timer);
    dragging = null;
    stage = to;
    screen.dataset.lesson = id;
    if (stage === "ring") {
      muted = speaker = false;
      seconds = 0;
    }
    assisted = false;
    note.textContent = notice;
    guide();
    screen.dataset.stage = stage;
    const body = stage === "success" ? success() :
      expanded() ? mobile.render(stage) : stage === "home" ? launcher() : id === 7 ? callScreen() : id === 8 ? messages() : alarm();
    screen.innerHTML = '<div class="sim-status">09:41 <span></span>' + icon("wifi") + icon("battery") + '</div>' +
      '<div class="sim-body">' + body + '</div>' + (id !== 7 && stage !== "success" ? home : '<div class="gesture"></div>');
    if (expanded() && stage !== "success") mobile.afterRender();
    if (stage === "ring") bindSwipe();
    if (id === 7 && (stage === "speaker" || stage === "end")) {
      timer = setInterval(() => { get("elapsed").textContent = elapsed(++seconds); }, 1000);
    }
    if (!expanded() && stage === "contacts") {
      get("contact-search").value = filter;
      get("contact-search").oninput = event => {
        filter = event.target.value;
        filterContacts();
      };
      filterContacts();
    }
    if (!expanded() && (stage === "type" || stage === "send")) {
      bindInput();
      get("sms-text").focus({preventScroll:true});
    }
    if (stage === "hour" || stage === "minute" || stage === "save") bindDial();
    if (stage === "speaker" || stage === "end") {
      screen.querySelector('[data-action="speaker"]').setAttribute("aria-pressed", String(speaker));
      screen.querySelector('[data-action="mute"]').setAttribute("aria-pressed", String(muted));
    }
    if (to !== "type" && to !== "send") prompt.focus({preventScroll:true});
    practice.scrollTop = 0;
    if (stage === "type" || stage === "send") get("sms-text").scrollIntoView({block:"nearest"});
  }
  function success() {
    recordCompletion();
    return '<div class="sim-success"><div class="sim-check">✓</div><strong>' +
      (expanded() ? current.title : id === 5 ? "07:00 · Bekapcsolva" : id === 7 ? "Hívás vége" : "Éva") +
      '</strong>' + (id === 8 ? '<div class="outgoing">Szia!</div>Elküldve' : "") +
      control("solo","Önálló gyakorlás","Önálló gyakorlás") +
      control("exit","Vissza a leckékhez","Vissza a leckékhez","plain") + '</div>';
  }
  function launcher() {
    const apps = [["clock","Óra"],["camera","Kamera"],["phone","Telefon"],["chat","Üzenetek"]];
    return '<div class="launcher"><div class="wall-time">09:41</div>Hétfő, május 12.<div class="apps">' +
      apps.map(([app,title])=>control(app,title,'<span>'+icon(app)+'</span>'+title,"app")).join("")+'</div></div>';
  }
  const elapsed = n => pad(Math.floor(n/60)) + ":" + pad(n%60);
  function callScreen() {
    const ringing = stage === "ring";
    const caller = '<div class="caller"><div class="avatar">B</div><strong>Béla</strong><span>' +
      (ringing ? "Bejövő hívás · Mobil" : '<span id="elapsed">'+elapsed(seconds)+'</span>') + '</span></div>';
    if (ringing) return caller + '<div class="track"><span>‹ ‹</span>' +
      control("accept","Hívás fogadása",icon("phone"),"knob") + '<span>› ›</span></div><div class="call-options">' +
      control("reject","Elutasítás",icon("hang")+"Elutasítás","decline") +
      control("accept","Fogadás",icon("phone")+"Fogadás","accept") + '</div>';
    return caller + '<div class="call-options">' +
      control("speaker","Hangszóró",icon("speaker")+"Hangszóró","round") +
      control("mute","Némítás",icon("mic")+"Némítás","round") +
      control("pad","Billentyűzet",icon("pad")+"Billentyűzet","round") + '</div>' +
      control("hang","Hívás vége",icon("hang"),"hang");
  }
  function bindSwipe() {
    const knob = screen.querySelector(".knob");
    const track = knob.parentElement;
    track.onpointerdown = event => {
      if (!knob.contains(event.target)) return;
      dragging = event.clientX;
      track.setPointerCapture(event.pointerId);
    };
    track.onpointermove = event => {
      if (dragging !== null) knob.style.transform = "translateX(" + Math.max(-65,Math.min(65,event.clientX-dragging)) + "px)";
    };
    track.onpointercancel = () => { dragging = null; knob.style.transform = ""; };
    track.onpointerup = event => {
      if (dragging === null) return;
      const distance = event.clientX - dragging;
      track.onpointercancel();
      if (distance > 35) go("speaker");
      else if (distance < -35) reject();
    };
  }
  function reject() {
    go("ring","A hívást elutasítottad. Béla újra hív.");
  }
  function contact(name, detail) {
    return control("contact",name,'<span class="avatar">'+name[0]+'</span><span>'+name+'<small>'+detail+'</small></span>',"person");
  }
  function messages() {
    if (stage === "inbox") return '<div class="app-heading">'+back+'Üzenetek</div>' +
      contact("Anna","Találkozunk holnap?") + contact("Béla","Köszönöm!") +
      control("compose","Csevegés indítása",icon("chat")+"Csevegés indítása","fab");
    if (stage === "contacts") return '<div class="app-heading">'+back+'Új beszélgetés</div>' +
      '<label class="to">Címzett: <input id="contact-search" placeholder="Név vagy szám" autocomplete="off"></label>' +
      '<strong>Névjegyek</strong>' + contacts.map(name=>contact(name,"Mobil")).join("") +
      '<p id="no-match" hidden>Nincs találat.</p>';
    return '<div class="app-heading">'+back+'<span class="avatar">'+recipient[0]+'</span>'+recipient+'</div>' +
      '<div class="conversation">Ma, 09:41</div><div class="composer"><input id="sms-text" aria-label="Üzenet" placeholder="Üzenet" autocomplete="off" maxlength="60">' +
      control("send","Küldés",icon("send"))+'</div><div id="keys"></div>';
  }
  function filterContacts() {
    const normalize = s => s.normalize("NFD").replace(/\p{M}/gu,"").toLowerCase().trim();
    for (const row of screen.querySelectorAll(".person")) row.hidden = !normalize(row.ariaLabel).includes(normalize(filter));
    get("no-match").hidden = !!screen.querySelector(".person:not([hidden])");
  }
  function keyboard() {
    const rows = punctuation ? ["1234567890","!?.,:;-"] : ["qwertzuiop","asdfghjkl","yxcvbnm"];
    get("keys").innerHTML = rows.map((row,i)=>{
      const letters = [...row].map(c=>control("key",c,shifted ? c.toUpperCase() : c)).join("");
      const last = i === rows.length-1;
      return '<div>'+(last ? control("shift","Nagybetű","⇧") : "")+letters+(last ? control("erase","Törlés",icon("delete")) : "")+'</div>';
    }).join("") + '<div>'+control("symbols","Billentyűzetváltás",punctuation?"ABC":"?123")+control("space","Szóköz","Magyar")+control("bang","Felkiáltójel","!")+'</div>';
  }
  function bindInput() {
    const field = get("sms-text");
    field.value = draft;
    field.setSelectionRange(draft.length, draft.length);
    field.oninput = () => {
      draft = field.value;
      const next = draft.trim().toLowerCase() === "szia!" ? "send" : "type";
      if (stage !== next) {
        stage = next;
        screen.dataset.stage = stage;
        guide();
      }
      if (recipient === "Éva") note.textContent = "";
      screen.querySelector('[data-action="send"]').disabled = !draft.trim();
    };
    field.oninput();
    field.onkeydown = event => {
      if (event.key === "Enter" && !event.isComposing) handle("send");
    };
    keyboard();
  }
  function typeKey(action, key) {
    const field = get("sms-text");
    if (action === "shift") shifted = !shifted;
    else if (action === "symbols") punctuation = !punctuation;
    else {
      const erase = action === "erase";
      const text = erase ? "" : action === "space" ? " " : key.textContent;
      const start = field.selectionStart;
      const end = field.selectionEnd;
      if (draft.length - (end-start) + text.length <= field.maxLength) {
        field.setRangeText(text, erase && start===end ? Math.max(0,start-1) : start, end, "end");
        field.oninput();
      }
      shifted = !field.value;
    }
    keyboard();
    field.focus({preventScroll:true});
  }
  function alarm() {
    const tabs = '<div class="sim-tabs">' + control("alarms","Ébresztő",icon("alarm")+"Ébresztő") +
      control("clock","Óra",icon("clock")+"Óra") + control("timer","Időzítő",icon("clock")+"Időzítő") + '</div>';
    if (stage === "clock") return '<div class="clock-now">09:41<small>Hétfő, május 12.</small></div>'+tabs;
    if (stage === "alarms" || stage === "set") {
      const row = (value, on, action, day) => '<div class="alarm-row"><div>' +
        value+'<small>'+day+'</small></div><button role="switch" aria-checked="'+on+'" aria-label="'+value+
        ' ébresztés" data-action="'+action+'"><span></span></button></div>';
      return '<h3>Ébresztő</h3>' + (stage === "set" ? row("07:00",enabled,"toggle","Holnap") : "") +
        row("08:30",false,"existing","Szombat, vasárnap") +
        (stage === "set" ? control("finish","Ellenőrzés","Ellenőrzés","verify") :
          control("add","Új ébresztés",icon("plus"),"new-alarm")) + tabs;
    }
    const hours = stage === "hour";
    const dial = Array.from({length:hours ? 24 : 12},(_,i)=>{
      const inner = i >= 12;
      const number = hours ? (i===0?12:i===12?0:i) : i*5;
      const angle = i*Math.PI/6;
      const r = inner ? 27 : 42;
      const selected = number === (hours ? hour : minute);
      return '<button class="dial-num" data-action="pick" data-value="'+number+'" aria-label="'+number+
        (hours?' óra':' perc')+'" aria-pressed="'+selected+'" style="left:'+(50+Math.sin(angle)*r)+
        '%;top:'+(50-Math.cos(angle)*r)+'%">'+(hours && number ? number : pad(number))+'</button>';
    }).join("");
    const hand = (hours ? hour*30 : minute*6);
    return '<div class="time-sheet"><div class="chosen-time">'+control("hour","Óra módosítása",pad(hour))+
      ':'+control("minute","Perc módosítása",pad(minute))+'</div><div class="dial"><i style="height:'+
      (hours && (hour===0 || hour>12) ? 27 : 42)+'%;transform:rotate('+hand+'deg)"></i>'+dial+
      '</div><div class="sheet-actions">'+control("alarms","Mégse","Mégse")+control("save","OK","OK")+'</div></div>';
  }
  function bindDial() {
    const dial = screen.querySelector(".dial");
    let startPoint;
    dial.onpointerdown = e => {
      startPoint = [e.clientX,e.clientY];
    };
    dial.onpointerup = e => {
      if (!startPoint || Math.hypot(e.clientX-startPoint[0], e.clientY-startPoint[1]) < 8) return;
      startPoint = null;
      const rect = dial.getBoundingClientRect();
      const dx = e.clientX-rect.left-rect.width/2;
      const dy = e.clientY-rect.top-rect.height/2;
      const unit = Math.round(Math.atan2(dx,-dy)*6/Math.PI+12)%12;
      if (stage !== "hour") pick(unit*5);
      else pick(Math.hypot(dx,dy)<rect.width*.345 ? (unit ? unit+12 : 0) : unit||12);
    };
  }
  function pick(value) {
    if (stage === "hour") {
      hour = value;
      go("minute");
    } else {
      minute = value;
      go("save");
    }
  }
  function handle(action, target) {
    note.textContent = "";
    if (["key","shift","erase","space","symbols","bang"].includes(action)) {
      typeKey(action,target);
      return;
    }
    if (expanded() && stage !== "success") return mobile.handle(action,target);
    if (["home","back"].includes(action)) {
      if (action === "back" && stage === "contacts") go("inbox");
      else if (action === "back" && ["type","send"].includes(stage)) go("contacts");
      else go("home");
      return;
    }
    if (action === "exit") return practice.close();
    if (action === "solo") return start(id,true);
    if (id === 7) {
      if (action === "accept") return go("speaker");
      if (action === "reject") return reject();
      if (action === "mute") muted = !muted;
      else if (action === "speaker") {
        speaker = !speaker;
        go(speaker ? "end" : "speaker");
      } else if (action === "hang") {
        if (speaker) return go("success");
        return go("ring","A hívás véget ért. Most próbáld meg kihangosítani is.");
      } else {
        note.textContent = "Most nincs szükség a billentyűzetre.";
        return;
      }
      if (action === "mute") target.setAttribute("aria-pressed", String(muted));
      return;
    }
    if (id === 8) {
      if (action === "chat") return go("inbox");
      if (action === "compose") {
        filter = "";
        return go("contacts");
      }
      if (action === "contact") {
        if (recipient && recipient !== target.getAttribute("aria-label")) draft = "";
        recipient = target.getAttribute("aria-label");
        return go("type",recipient === "Éva" ? "" : "Most "+recipient+" nevét választottad. A bal nyíllal léphetsz vissza.");
      }
      if (action === "send") {
        if (recipient !== "Éva") note.textContent = "A címzett Éva legyen. Lépj vissza a névjegyekhez.";
        else if (draft.trim().toLowerCase() !== "szia!") note.textContent = "Ellenőrizd a szöveget: Szia!";
        else go("success");
        return;
      }
    }
    if (id === 5) {
      if (action === "clock" || action === "alarms") return go(action);
      if (action === "add") {
        hour = 6;
        minute = 30;
        return go("hour");
      }
      if (action === "pick") return pick(Number(target.dataset.value));
      if (action === "minute" || action === "hour") return go(action);
      if (action === "save") {
        if (hour !== 7) return go("hour","Most "+time()+" látható. Reggel hét órát keresünk.");
        if (minute !== 0) return go("minute","Az egész órához nulla perc kell.");
        enabled = true;
        return go("set");
      }
      if (action === "toggle") {
        enabled = !enabled;
        target.setAttribute("aria-checked",String(enabled));
        return;
      }
      if (action === "finish") {
        if (enabled) go("success");
        else note.textContent = "A hétórai ébresztés ki van kapcsolva.";
        return;
      }
    }
    note.textContent = "Ez most egy másik funkció. Próbáld újra.";
  }

  screen.onclick = event => {
    const target = event.target.closest("button[data-action]");
    if (target) handle(target.dataset.action,target);
  };
  hint.onclick = () => {
    assisted = true;
    guide();
    prompt.focus();
  };
  get("phone-reset").onclick = () => start(id, independent);
  get("phone-read").onclick = () => {
    if (audioClip) stopAudio();
    else return read(narrate());
  };
  practice.addEventListener("close", () => {
    if (practice.open) return;
    clearInterval(timer);
    screen.replaceChildren();
    draft = filter = "";
    mobile.clear();
    panel.hidden = true;
  });
  window.phoneTrainer = {start};
})();
