// This simulator only renders local screens. No external intents or device APIs.
function createMobileSimulator({screen, go, icon, control, note, back}) {
  const icons = {
    list:"M4 5H5M4 12H5M4 19H5M9 5H21M9 12H21M9 19H21",
    book:"M3 4Q8 2 12 5Q16 2 21 4V20Q16 18 12 21Q8 18 3 20ZM12 5V21",
    exit:"M11 3H3V21H11M9 12H22M16 6L22 12 16 18",
    settings:"M12 2V5M12 19V22M2 12H5M19 12H22M5 5L7 7M17 17L19 19M19 5L17 7M7 17L5 19M12 5A7 7 0 1 1 11.99 5M12 10A2 2 0 1 1 11.99 10",
    internet:"M12 2A10 10 0 1 1 11.99 2M2 12H22M12 2Q3 12 12 22Q21 12 12 2",
    photos:"M3 4H21V20H3ZM3 17L9 10 14 15 17 12 21 17M16 8H16.1",
    folder:"M2 5H10L12 8H22V20H2Z",
    meet:"M2 5H15V19H2ZM15 10L22 6V18L15 14",
    person:"M12 3A4 4 0 1 1 11.99 3M4 21Q4 14 12 14T20 21",
    bank:"M2 9L12 3 22 9ZM5 12V18M12 12V18M19 12V18M2 21H22",
    calendar:"M3 5H21V21H3ZM3 10H21M8 3V7M16 3V7M8 15H12",
    bus:"M5 4Q12 1 19 4V19H5ZM5 13H19M8 16H8.1M16 16H16.1M7 19V22M17 19V22",
    store:"M2 3H5L8 16H19L22 7H6M9 20H9.2M18 20H18.2",
    form:"M5 2H19V22H5ZM9 8H15M9 12H15M9 16H13",
    more:"M12 5h.2M12 12h.2M12 19h.2",
    star:"M12 2L15 9H22L17 14 19 21 12 17 5 21 7 14 2 9H9Z",
    share:"M7 11L17 6M7 13L17 18M5 10A2 2 0 1 1 4.99 10M19 3A2 2 0 1 1 18.99 3M19 17A2 2 0 1 1 18.99 17",
    search:"M10 3A7 7 0 1 1 9.99 3M15 15L22 22",
    lock:"M5 10H19V21H5ZM8 10V7A4 4 0 0 1 16 7V10M12 14V17",
    trash:"M4 6H20M9 6V3H15V6M6 6L7 21H17L18 6M10 10V17M14 10V17",
    minus:"M4 12H20",
    location:"M12 22Q-3 3 12 2Q27 3 12 22ZM12 8A2 2 0 1 1 11.99 8",
    sun:"M12 7A5 5 0 1 1 11.99 7M12 2V4M12 20V22M2 12H4M20 12H22M5 5L6 6M18 18L19 19M19 5L18 6M5 19L6 18",
    shield:"M12 2L21 6Q21 18 12 22Q3 18 3 6ZM8 12L11 15 16 9",
    close:"M6 6L18 18M18 6L6 18",
    arrow:"M3 12H21M14 5L21 12 14 19"
  };
  const labels = {
    settings:"Beállítások",phone:"Telefon",chat:"Üzenetek",meet:"Meet",camera:"Kamera",
    photos:"Fotók",folder:"Fájlok",internet:"Böngésző",bank:"Mintabank",person:"Közösség",
    calendar:"Naptár",bus:"Menetrend",store:"Bolt",form:"Űrlapok",booking:"Időpont"
  };
  const apps = {
    2:"settings",3:"settings",4:"settings",6:"phone",9:"chat",10:"meet",11:"camera",
    12:"photos",13:"photos",14:"folder",15:"photos",16:"internet",17:"internet",
    18:"internet",19:"settings",20:"internet",21:"chat",22:"bank",24:"person",
    25:"settings",26:"booking",27:"bus",28:"store",29:"form",30:"calendar"
  };
  const starts = {settings:"settings",phone:"phoneList",chat:"threads",meet:"meet",camera:"viewfinder",
    photos:"gallery",folder:"files",internet:"browser",bank:"bank",person:"post",booking:"booking",
    bus:"routes",store:"shop",form:"form",calendar:"month"};
  const objects = {plant:"Növény",apple:"Alma",bus:"Busz",bread:"Kenyér",milk:"Tej",sun:"Nap",book:"Könyv"};
  const names = ["Anna","Béla","Éva","Péter"];
  const initial = {1:"sleep",22:"fraud",23:"account",25:"permission"};
  let id, state, page;
  const btn = (key,label,cls="flat",img="") => control(key,label,(img ? glyph(img) : "")+label,cls);
  const ib = (key,label,img) => control(key,label,glyph(img),"icon-btn");
  const glyph = name => icons[name] ? '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+
    (name==="more"?4:2)+'" stroke-linecap="round" stroke-linejoin="round"><path d="'+icons[name]+'"/></svg>' : icon(name);
  const row = (key,label,img,detail="") => control(key,label,(img?glyph(img):"")+'<span>'+label+
    (detail?'<small>'+detail+'</small>':'')+'</span>',"sim-row");
  const heading = (title,action="") => '<div class="sim-heading">'+back+'<strong>'+title+'</strong>'+action+'</div>';
  const sheet = (title,body) => '<section class="sim-sheet"><strong>'+title+'</strong>'+body+'</section>';
  const toggle = (action,label,on) => '<button data-action="'+action+'" role="switch" aria-label="'+
    label+'" aria-checked="'+on+'"><span></span></button>';
  const art = key => '<svg class="object" aria-hidden="true" viewBox="-45 -45 90 90" fill="none" stroke="#222450" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">'+pictures[key]+'</svg>';
  const photo = key => control(key,objects[key],art(key),"snapshot "+key);
  const large = key => '<div class="big-photo '+key+'">'+art(key)+'</div>';
  const people = action => names.map(name=>control(action,name,'<span class="avatar">'+name[0]+'</span><span>'+name+'<small>Mobil</small></span>',"person")).join("");
  const input = (key,label,extra="") => '<label class="sim-field">'+label+'<input autocomplete="off" name="'+key+'" '+
    (extra.includes("maxlength")?"":'maxlength="48" ')+extra+'></label>';
  const form = (fields,label,img="") => '<form class="sim-form" autocomplete="off">'+fields+
    '<button type="submit" class="primary" aria-label="'+label+'">'+(img?glyph(img):"")+label+'</button></form>';
  const menu = (...items) => '<div class="sim-popup">'+items.join("")+'</div>';
  const stepper = (value,label) => '<div class="stepper">'+ib("minus","Csökkentés","minus")+
    '<output aria-label="'+label+'">'+value+'</output>'+ib("plus","Növelés","plus")+'</div>';
  const fail = message => {
    note.textContent = message;
    if (practice.clientWidth < 740) note.scrollIntoView({block:"nearest"});
  };
  const done = () => go("success");
  const normalized = value => value.trim().normalize("NFC").toLocaleLowerCase("hu");
  const sample = "Ez egy rövid mintaszöveg.";
  function start(number) {
    id = number;
    state = {pin:"",volume:1,brightness:3,font:1,zoom:1,qty:0,wifi:false,video:true,mic:true,
      star:false,day:"",time:"",title:"",name:"",city:"",message:"",query:"",folder:"",pinCode:"",alert:false,private:false};
    return initial[id] || "home";
  }
  function launcher() {
    const group = [apps[id], "settings","photos","phone","chat","camera","calendar","internet","folder"];
    const list = [...new Set(group)].slice(0,8);
    list.sort((a,b)=>Object.keys(labels).indexOf(a)-Object.keys(labels).indexOf(b));
    return '<div class="launcher"><div class="wall-time">09:41</div>Hétfő, május 12.<div class="apps">' +
      list.map(key=>control("open-"+key, labels[key],'<span>'+glyph(key==="booking"?"calendar":key)+'</span>'+labels[key],"app")).join("")+'</div></div>';
  }
  function render(stage) {
    page = stage;
    if (page === "home") return launcher();
    if (id <= 4 || id===19 || id===25) return settings();
    if (id <= 10 || id===21 || id===22) return communication();
    if (id <= 15 || id===24) return media();
    if (id <= 20 || id===23) return web();
    return daily();
  }
  function slider(label,value,iconName) {
    return '<label class="slider-label">'+label+'<output>'+value+' / 5</output>'+
      '<input type="range" min="1" max="5" step="1" value="'+value+'" aria-label="'+label+'"></label>'+
      '<div class="sim-scale">'+glyph(iconName)+'<span>1</span><span>2</span><span>3</span><span>4</span><span>5</span></div>';
  }
  function settings() {
    switch(page){
      case "sleep":return '<div class="power-off">'+control("wake","Oldalsó bekapcsológomb","", "side-key")+'</div>';
      case "lock":return '<div class="lock-face"><strong>09:41</strong>Hétfő, május 12.'+ib("unlock","Feloldás","lock")+'</div>';
      case "pin":return '<div class="pin-area">Gyakorlókód: 1234<output aria-label="Beírt számok">'+(state.pin||"—")+'</output><div class="pin-grid">'+
        [..."123456789"].map(n=>btn("digit"+n,n)).join("")+ib("remove","Törlés","delete")+btn("digit0","0")+ib("enter","Feloldás","arrow")+'</div></div>';
      case "settings":return '<h3>Beállítások</h3>'+row("network","Hálózat és internet","wifi","Internet, SIM-kártyák")+
        row("apps","Alkalmazások","pad")+row("volume","Hang és rezgés","speaker")+row("display","Kijelző","sun")+row("other","Háttérkép","photos");
      case "volume":case "muteMedia":return heading("Hang és rezgés")+'<div class="sim-tile">'+
        ib("silence","Média némítása","speaker")+slider("Média hangereje",state.volume,"speaker")+'</div>'+row("other","Csengőhang","phone","Alapértelmezett")+row("other","Értesítési hang","alarm");
      case "display":return heading("Kijelző")+row("bright","Fényerő","sun",state.brightness+" / 5")+
        row("font","Megjelenítési méret és szöveg","edit")+row("other","Képernyő időkorlátja","clock","1 perc");
      case "bright":case "dim":return heading("Fényerő")+slider("Fényerő",state.brightness,"sun")+'<div class="brightness-demo">'+art("sun")+'<strong>09:41</strong></div>';
      case "font":case "fontBack":return heading("Megjelenítési méret és szöveg")+'<div class="sim-tile font-sample">'+sample+'</div>'+slider("Betűméret",state.font,"edit");
      case "network":return heading("Hálózat és internet")+row("wireless","Internet","wifi")+row("other","SIM-kártyák","phone")+row("other","Adatforgalom","list");
      case "wireless":case "networks":return heading("Internet")+'<div class="toggle-line">Wi-Fi'+toggle("wireless-switch","Wi-Fi",state.wifi)+'</div>'+
        (state.wifi?row("otthon","Otthon","wifi","Jelszóval védett")+row("other","Vendég","wifi")+row("other","Kávézó","wifi"):"");
      case "password":return heading("Internet")+sheet("Otthon",form(input("pinCode","Mintakód: 2468",'inputmode="numeric" maxlength="4"'),"Csatlakozás")+btn("back","Mégse"));
      case "permission":return '<h3>Óra</h3>'+sheet("Hozzáférhet az Óra a névjegyeidhez?",btn("allow","Engedélyezés")+btn("deny","Elutasítás"));
      case "apps":return heading("Alkalmazások")+row("appInfo","Óra","clock")+row("other","Telefon","phone")+row("other","Kamera","camera");
      case "appInfo":return heading("Alkalmazásinformáció")+'<div class="profile-icon">'+glyph("clock")+'Óra</div>'+row("other","Értesítések","alarm")+row("permissions","Engedélyek","lock")+row("other","Tárhely","folder");
      case "permissions":return heading("Alkalmazásengedélyek")+'<h4>Engedélyezve</h4> Nincs engedély.<h4>Nem engedélyezett</h4>'+row("inspect","Névjegyek","person","Nincs hozzáférés");
    }
  }
  function communication() {
    const message = '<div class="bubble">Kedden délután háromkor találkozunk a parkban. Eljössz?</div>';
    const videoControls = control("video-toggle","Kamera",glyph("meet")+(state.video?"Kamera be":"Kamera ki"),"camera-toggle")+
      control("mic-toggle","Mikrofon",glyph("mic")+(state.mic?"Mikrofon be":"Mikrofon ki"),"mic-toggle")+ib("end-call","Hívás vége","hang");
    switch(page){
      case "phoneList":return '<h3>Telefon</h3><small>Legutóbbiak</small>'+row("other","Béla","phone","Tegnap")+
        '<div class="sim-tabs">'+btn("other","Kedvencek","","star")+btn("people","Névjegyek","","person")+btn("other","Tárcsázó","","pad")+'</div>';
      case "people":case "videoPeople":return heading("Névjegyek")+'<input class="sim-search" aria-label="Névjegyek keresése" placeholder="Keresés">'+people("name");
      case "person":return heading("Névjegy")+'<div class="caller"><div class="avatar">A</div><strong>Anna</strong>Mobil</div>'+btn("call","Hívás","primary","phone")+btn("other","Üzenet","","chat");
      case "talking":case "fraud":return '<div class="caller"><div class="avatar">'+(page==="fraud"?"?":"A")+'</div><strong>'+(page==="fraud"?"Ismeretlen szám":"Anna")+'</strong><span>00:05</span></div>'+
        (page==="fraud"?'<div class="bubble">„A banktól hívom. Azonnal diktálja be a belépési kódját!”</div>':"")+
        '<div class="call-options">'+btn("other","Hangszóró","","speaker")+btn("other","Némítás","","mic")+'</div>'+control("end-call","Hívás vége",glyph("hang"),"hang");
      case "threads":return '<h3>Üzenetek</h3>'+row("reply","Anna","chat","Meghívó · Kedden délután háromkor…")+row("other","Béla","chat","Köszönöm.")+
        row("scam","Ismeretlen","chat","Nyertél! Kattints a pénzért…");
      case "reply":case "replySend":return heading("Anna")+message+'<div class="quick-reply">'+btn("yes","Ott leszek.")+
        btn("no","Nem érek rá.")+'</div><div class="composer"><input aria-label="Válasz" name="message" maxlength="50" placeholder="Üzenet" autocomplete="off">'+ib("reply-send","Küldés","send")+'</div>';
      case "meet":return '<h3>Meet</h3>'+row("other","Korábbi hívások","clock")+btn("videoPeople","Új hívás","fab","plus");
      case "videoStart":return heading("Béla")+'<div class="caller"><div class="avatar">B</div>Béla</div>'+btn("video","Videóhívás","primary","meet")+btn("other","Hanghívás","","phone");
      case "video":case "videoMute":case "videoEnd":return '<div class="video-pane">Béla'+art("face")+'<div class="self-view">'+(state.video?art("face"):"Kamera ki")+'</div></div><div class="call-options">'+videoControls+'</div>';
      case "scam":return heading("Ismeretlen",ib("spamMenu","További lehetőségek","more"))+'<div class="bubble">Nyertél! Azonnal add meg a banki adataidat!<br>'+btn("unsafe","nyeremeny.invalid","fake-link")+'</div>';
      case "spamMenu":return heading("Ismeretlen")+menu(row("other","Részletek","list"),row("report","Letiltás és spam bejelentése","shield"));
      case "report":return sheet("Letiltod a feladót?",'<label class="report-option"><input type="checkbox" checked> Spam bejelentése</label>'+btn("block","Letiltás","primary")+btn("back","Mégse"));
      case "bank":return heading("Mintabank")+row("other","Egyenleg","bank")+row("official","Kapcsolat","phone");
      case "official":return heading("Kapcsolat")+'<h3>Ügyfélszolgálat</h3>Hivatalos banki elérhetőség'+btn("support","Próbahívás","primary","phone");
    }
  }
  function media() {
    const grid = (...keys) => '<div class="photo-grid">'+keys.map(photo).join("")+'</div>';
    const cart = ib("more","További lehetőségek","more");
    switch(page){
      case "viewfinder":case "shutter":case "captured":
        return '<div class="viewfinder"><div class="camera-top">1× · 4 : 3</div>'+large("plant")+
          '<div class="modes">'+btn("video-mode","Videó")+btn("photo-mode","Fotó")+'</div><div class="camera-buttons">'+
          (page==="captured"?photo("plant"):ib("other","Utolsó kép","photos"))+
          control("shoot","Exponálás","<span></span>","shutter")+ib("other","Kameraváltás","camera")+'</div></div>';
      case "gallery":return '<h3>Fotók</h3><h4>Ma</h4>'+grid("apple","plant","milk")+'<h4>Tegnap</h4>'+grid("sun","bread","book")+
        '<div class="sim-tabs">'+btn("other","Fotók","","photos")+btn("collections","Gyűjtemények","","folder")+'</div>';
      case "plantPhoto":case "applePhoto":case "busPhoto":
        return heading(page==="busPhoto"?"Kuka":"Ma, 09:41")+large(page==="plantPhoto"?"plant":page==="busPhoto"?"bus":"apple")+
          (page==="busPhoto"?btn("restore","Visszaállítás","primary"):btn("share","Megosztás","","share")+btn("other","Szerkesztés","","edit"));
      case "share":return sheet("Megosztás",photo("apple")+people("recipient")+btn("back","Mégse"));
      case "confirmShare":return heading("Kép küldése")+large("apple")+row("back","Péter","person","Címzett módosítása")+btn("send-photo","Küldés","primary","send");
      case "files":return '<h3>Fájlok</h3>'+row("other","Letöltések","folder")+row("other","Képek","photos")+'<h4>Tárhelyek</h4>'+row("folder","Belső tárhely","phone","32 GB / 64 GB");
      case "folder":case "folderMenu":case "folderName":case "created":
        return heading("Belső tárhely",cart)+row("other","DCIM","folder")+row("other","Dokumentumok","folder")+
          (page==="folderMenu"?menu(row("folderName","Új mappa","plus"),row("other","Rendezés","list")):"")+
          (page==="folderName"?sheet("Új mappa",form(input("folder","Mappanév"),"Létrehozás")+btn("back","Mégse")):"")+
          (page==="created"?row("open-folder","Fotók","folder","0 elem"):"");
      case "collections":return heading("Gyűjtemények")+row("other","Kedvencek","star")+row("trash","Kuka","trash");
      case "trash":return heading("Kuka")+grid("bread","bus","sun");
      case "restore":return sheet("Visszaállítod ezt a képet?",photo("bus")+btn("recover","Visszaállítás","primary")+btn("back","Mégse"));
      case "post":case "private":return heading("Új bejegyzés",btn("save-post","Mentés"))+
        row("audience",state.private?"Csak én":"Nyilvános",state.private?"lock":"internet","Láthatóság")+large("plant");
      case "audience":return heading("Ki láthatja a képet?")+row("public","Nyilvános","internet")+row("friends","Ismerősök","person")+row("private","Csak én","lock");
    }
  }

  function web() {
    const toolbar = '<div class="web-bar">'+back+form(input("query","Címsor",'placeholder="Keresés vagy webcím"'),"Keresés","search")+ib("browser-menu","Menü","more")+'</div>';
    const article = (title,body) => toolbar+'<article class="web-page"><strong>'+title+'</strong>'+body+'</article>';
    const locked = '<div class="fake-url">'+glyph("lock")+' fiok.example</div>';
    switch(page){
      case "browser":return toolbar+'<h3>Új lap</h3><div class="shortcuts">'+btn("recipes","Receptek","","book")+btn("tales","Mesék","","star")+btn("other","Hírek","","internet")+'</div><div class="web-page">Mai olvasnivaló<br>Színek a kertben</div>';
      case "results":return toolbar+'<h3>Találatok</h3>'+row("weather","Mai időjárás","sun","Mai előrejelzés · mintaváros")+row("other","Múlt heti adatok","calendar")+row("other","Időjárási fotók","photos");
      case "weather":return article("Mai időjárás",art("sun")+btn("temperature","22 °C","temperature")+'<small>Holnap: 18 °C · Mintaadat</small>');
      case "recipes":return article("Receptek",row("other","Almás pite","photos")+row("bread","Kenyér","book")+row("other","Leves","book"));
      case "bread":return article("Kenyér",large("bread")+"Hozzávalók: liszt, víz, só és élesztő.");
      case "tales":case "bookmarked":return article("Mesék",art("book")+"Egyszer volt, hol nem volt, élt egy kis nyúl az erdő szélén."+(state.star?"<small>Mentve a könyvjelzők közé</small>":""));
      case "star":case "savedMenu":case "webMenu":return toolbar+menu(ib("bookmark","Könyvjelző hozzáadása","star"),row("other","Új lap","plus"),row("saved","Könyvjelzők","book"),row("zoom","Nagyítás","search"));
      case "saved":return heading("Könyvjelzők")+row("reopen","Mesék","star","mesek.example")+row("other","Receptek","book");
      case "zoom":case "zoomDone":return article("Mai olvasnivaló",'<span class="zoom-text">'+sample+'</span>')+
        sheet("Nagyítás",stepper(state.zoom,"Nagyítás")+btn("zoom-finish","Kész","primary"));
      case "account":return locked+'<div class="sim-heading">Levelezés'+btn("profile","Profil","avatar")+'</div>'+row("other","Beérkezett levelek","chat","Anna · Meghívó");
      case "profile":return locked+sheet("Anna · Mintafiók",row("other","Fiókbeállítások","settings")+row("remember","Kijelentkezés","exit"));
      case "remember":return locked+sheet("Mented a jelszót ezen az eszközön?",btn("unsafe","Mentés")+btn("loggedOut","Soha"));
      case "loggedOut":return '<div class="sim-heading">Bejelentkezés'+ib("close-tab","Lap bezárása","close")+'</div>'+locked+'<h3>Bejelentkezés</h3>'+btn("other","Fiók kiválasztása","primary");
    }
  }

  function daily() {
    const cartButton = control("cart","Kosár",glyph("store")+(state.qty?String(state.qty):""),"cart-button");
    const header = heading("Bolt",cartButton);
    const eventForm = heading("Új esemény",btn("save-event","Mentés"))+input("title","Cím")+
      row("other","Hétfő · 15:00 – 16:00","calendar")+row("notify",state.alert?"10 perccel korábban":"Értesítés hozzáadása","alarm");
    switch(page){
      case "booking":return '<h3>Időpontjaim</h3><div class="sim-tile">Nincs aktív foglalás.</div>'+btn("date","Új időpont foglalása","primary","calendar");
      case "date":return heading("Válassz napot")+'<h4>Május</h4><div class="day-strip">'+["Hétfő","Kedd","Szerda","Csütörtök","Péntek"].map((day,i)=>control("day",day,day.slice(0,2)+"<br>"+(12+i))).join("")+'</div>';
      case "slots":return heading("Hétfő, május 12.")+'<h4>Szabad időpontok</h4><div class="slot-grid">'+["09:00","09:30","10:00","11:30","13:00","15:00"].map(t=>btn("slot",t)).join("")+'</div>';
      case "review":return heading("Foglalás áttekintése")+row("date","Hétfő, május 12.","calendar")+row("slots",state.time,"clock")+btn("reserve","Foglalás megerősítése","primary");
      case "routes":return '<h3>Menetrend</h3><small>Buszjáratok</small>'+["5","7","17","70"].map(n=>row("route",n,"bus","Autóbusz")).join("");
      case "direction":return heading("7-es busz")+row("reverse","Főtér","location")+row("times","Pályaudvar","location");
      case "times":return heading("7 · Pályaudvar")+'<div class="sim-tile">Főtér · Most 08:00</div>'+["07:50","08:10","08:30","08:50"].map(t=>row("departure",t,"clock",t==="07:50"?"Elindult":"Indulás")).join("");
      case "shop":return '<div class="sim-heading">Bolt'+cartButton+'</div><div class="products">'+["bread","apple","milk"].map(k=>control(k,objects[k],art(k)+objects[k],"snapshot "+k)).join("")+'</div>';
      case "product":case "added":return header+large("apple")+'<h3>Alma</h3>120 Ft / db'+(state.qty?'<p role="status">Az alma a kosárban van.</p>':btn("add-apple","Kosárba","primary","store"));
      case "cart":case "quantity":return heading("Kosár")+photo("apple")+'Alma'+stepper(state.qty,"Darab")+'<strong>Összesen: '+(state.qty*120)+' Ft</strong>'+btn("cart-done","Kész","primary");
      case "form":return '<h3>Próbaűrlap</h3>'+form(input("name","Keresztnév")+input("city","Város"),"Tovább","arrow");
      case "confirm":return heading("Ellenőrzés")+row("form","Anna","person","Keresztnév")+row("form","Eger","location","Város")+btn("send-form","Próbaűrlap küldése","primary","send");
      case "month":return '<h3>Május</h3><div class="month-grid">'+[..."HKSCPSV",...Array.from({length:31},(_,i)=>i+1)].map(n=>'<span>'+n+'</span>').join("")+'</div>'+ib("event","Új esemény","plus");
      case "event":case "eventSave":return eventForm;
      case "notify":return sheet("Értesítés",row("other","Az esemény idején","alarm")+row("ten","10 perccel korábban","alarm")+row("other","30 perccel korábban","alarm")+btn("back","Mégse"));
    }
  }

  // Only lesson-defined destinations can advance. Unrelated controls leave the
  // current screen intact; Back and the home gesture allow a fresh attempt.
  const parents = {
    volume:"settings",muteMedia:"settings",display:"settings",bright:"display",dim:"display",
    font:"display",fontBack:"display",network:"settings",wireless:"network",networks:"network",
    password:"networks",apps:"settings",appInfo:"apps",permissions:"appInfo",person:"people",
    people:"phoneList",videoPeople:"meet",videoStart:"videoPeople",reply:"threads",replySend:"threads",
    scam:"threads",spamMenu:"scam",report:"spamMenu",official:"bank",folder:"files",
    folderMenu:"folder",folderName:"folder",created:"files",collections:"gallery",trash:"collections",
    busPhoto:"trash",restore:"busPhoto",applePhoto:"gallery",share:"applePhoto",confirmShare:"share",
    audience:"post",private:"post",recipes:"browser",tales:"browser",star:"tales",bookmarked:"browser",
    savedMenu:"bookmarked",saved:"bookmarked",results:"browser",weather:"results",webMenu:"browser",
    zoom:"browser",zoomDone:"browser",profile:"account",remember:"profile",date:"booking",
    slots:"date",review:"slots",direction:"routes",times:"direction",product:"shop",added:"shop",
    cart:"added",quantity:"added",confirm:"form",event:"month",notify:"event",eventSave:"month"
  };
  function allowed(next) {
    return Object.hasOwn(phoneTasks[id].hints,next);
  }
  function change(next) {
    if (allowed(next)) go(next);
    else fail("Ez egy másik funkció. Itt nyugodtan próbálkozhatsz tovább.");
  }
  function previous() {
    if (page==="bread" || page==="plantPhoto") return done();
    if (page==="fontBack" && state.font===3) return done();
    if (page==="eventSave") state.alert = false;
    if (page==="bookmarked") state.star = false;
    if (page==="private") state.private = false;
    change(parents[page] || "home");
  }
  function submit() {
    if (page==="password") return state.pinCode==="2468"?done():fail("A mintakód 2468. Csak ezt a kódot használd.");
    if (page==="folderName") return normalized(state.folder)==="fotók"?go("created"):fail("A gyakorlómappa neve Fotók.");
    if (page==="browser" && id===16) return normalized(state.query)==="időjárás"?go("results"):fail("Írd be ezt a szót: időjárás.");
    if (page==="form") return normalized(state.name)==="anna" && normalized(state.city)==="eger"
      ?go("confirm"):fail("Ellenőrizd a mintaadatokat: Anna, Eger.");
    fail("Ebben a gyakorlatban nincs szükség keresésre.");
  }
  function handle(action,target) {
    const label = target.getAttribute("aria-label");
    if (action==="back") return previous();
    if (action==="home") {
      if (allowed("home") && !["fraud","permission"].includes(page)) go("home");
      else fail("Előbb fejezd be a képernyőn látható műveletet.");
      return;
    }
    if (page==="home" && action.startsWith("open-")) {
      const app = action.slice(5);
      if (app===apps[id]) go(starts[app]);
      else fail("Egy másik alkalmazást választottál. Próbáld újra.");
      return;
    }
    if (action==="submit") return submit();
    if (action==="unsafe" || action==="allow") return fail("Ez nem biztonságos. A gyakorlótelefon nem mentett és nem küldött el adatot.");
    if (action==="other") return fail("Ez most egy másik funkció. Próbáld újra.");
    if (id===1) {
      if (action.startsWith("digit") && state.pin.length<4) state.pin+=action.slice(-1);
      if (action==="remove") state.pin=state.pin.slice(0,-1);
      if (action==="enter") {
        if (state.pin==="1234") return done();
        state.pin="";
        fail("Próbáld újra a mintakóddal: 1234.");
      }
      if (page==="pin") {
        screen.querySelector("output").textContent=state.pin||"—";
        return;
      }
    }
    if (action==="silence") return page==="muteMedia" && state.volume===3 ? done() : fail("Először állítsd a média hangerejét háromra.");
    if (action==="wireless-switch") {
      state.wifi=!state.wifi;
      return go(state.wifi?"networks":"wireless");
    }
    if (action==="name") {
      const required=id===6?"Anna":"Béla";
      return label===required ? go(id===6?"person":"videoStart") : fail("Ellenőrizd a nevet. A keresett személy: "+required+".");
    }
    if (action==="end-call") {
      if (page==="fraud") return go("home");
      if (page==="talking" || page==="videoEnd") return done();
      return go("videoStart","A hívás véget ért. Próbáld meg újra.");
    }
    if (action==="mic-toggle"||action==="video-toggle") {
      if (action==="mic-toggle") state.mic=!state.mic;
      else state.video=!state.video;
      return go(state.video?"video":state.mic?"videoMute":"videoEnd");
    }
    if (action==="yes"||action==="no") {
      state.message=target.textContent;
      return go("replySend");
    }
    if (action==="reply-send") {
      if (/^ott leszek[.!]?$/u.test(normalized(state.message))) return done();
      return fail("Anna azt kérdezte, ott leszel-e. Írd be: Ott leszek.");
    }
    if (action==="block") return screen.querySelector('input[type=checkbox]').checked ? done() : fail("Jelöld be a spam bejelentését is.");
    if (action==="photo-mode") return go("shutter");
    if (action==="video-mode") return go("viewfinder");
    if (action==="shoot" && page==="shutter") return go("captured");
    if (action==="plant" && page==="captured") return done();
    if (action==="recipient") return label==="Péter"?go("confirmShare"):fail("Nézd meg a nevet. Csak Péternek szeretnéd elküldeni.");
    if (action==="more" && page==="folder") return go("folderMenu");
    if (action==="private") state.private=true;
    if (action==="save-post") return state.private ? done() : fail("Még mások is láthatják a képet.");
    if (action==="browser-menu") return change(state.star?"savedMenu":id===18?"star":"webMenu");
    if (action==="bookmark" && page==="star") {
      state.star=true;
      return go("bookmarked");
    }
    if (action==="plus"||action==="minus") {
      const delta=action==="plus"?1:-1;
      if (id===20) {
        state.zoom=Math.max(1,Math.min(5,state.zoom+delta));
        return go(state.zoom===4?"zoomDone":"zoom");
      }
      state.qty=Math.max(1,Math.min(9,state.qty+delta));
      return go(state.qty===2?"quantity":"cart");
    }
    if (action==="zoom-finish") return state.zoom===4?done():fail("A negyedik méretet keresd.");
    if (action==="day") return label==="Hétfő"?go("slots"):fail("Ez most másik nap. Hétfőre szeretnél időpontot.");
    if (action==="slot") {
      state.time=label;
      return go("review");
    }
    if (action==="reserve") return state.time==="10:00"?done():go("slots","Másik időpontot választottál. Keress délelőtt tíz órát.");
    if (action==="route") return label==="7"?go("direction"):fail("Nézd meg a járatszámot. A hetest keresed.");
    if (action==="departure") return label==="08:10"?done():fail("Most 08:00 van. Keresd a legközelebbi későbbi indulást.");
    if (action==="add-apple") {
      state.qty=1;
      return go("added");
    }
    if (action==="cart") return state.qty ? go(state.qty===2?"quantity":"cart") : fail("A kosár még üres.");
    if (action==="cart-done") return state.qty===2?done():fail("A kosárba két almát szeretnél tenni.");
    if (action==="notify" && normalized(state.title)!=="séta") return fail("A címhez írd be: séta.");
    if (action==="ten") {
      state.alert=true;
      return go("eventSave");
    }
    if (action==="save-event") return state.alert && normalized(state.title)==="séta"?done():fail("Ellenőrizd a címet és a tízperces értesítést.");
    const ends = {inspect:"permissions",support:"official","send-photo":"confirmShare","open-folder":"created",
      recover:"restore",temperature:"weather",reopen:"saved","close-tab":"loggedOut","send-form":"confirm"};
    if (ends[action]===page) return done();
    const routes = {
      wake:"lock",unlock:"pin",deny:"home",otthon:"password",call:"talking",plant:"plantPhoto",
      apple:id===28?"product":"applePhoto",bus:"busPhoto",compose:"contacts"
    };
    change(routes[action] || action);
  }

  function afterRender() {
    const area = screen.querySelector(".sim-body");
    area.classList.add("mobile-sim");
    if (page==="sleep") screen.querySelector(".sim-status").style.visibility="hidden";

    if (["viewfinder","shutter","captured"].includes(page)) {
      area.querySelector('[data-action="photo-mode"]').setAttribute("aria-pressed", String(page!=="viewfinder"));
      area.querySelector('[data-action="video-mode"]').setAttribute("aria-pressed", String(page==="viewfinder"));
    }
    if (page==="lock") {
      const lock = area.querySelector(".lock-face");
      let y;
      lock.onpointerdown = e => { y=e.clientY; lock.setPointerCapture(e.pointerId); };
      lock.onpointercancel = () => { y=undefined; };
      lock.onpointerup = e => { if (y!==undefined && y-e.clientY>35) go("pin"); };
    }
    for (const field of area.querySelectorAll("input[name]")) {
      field.value=state[field.name]||"";
      field.oninput=()=>{
        state[field.name]=field.value;
        note.textContent="";
        if(field.name==="message") {
          const next=field.value.trim()?"replySend":"reply";
          if(next!==page) {
            const pos=field.selectionStart;
            go(next);
            const replacement=screen.querySelector("input[name=message]");
            replacement.focus();
            replacement.setSelectionRange(pos,pos);
          }
        }
      };
    }
    const formElement=area.querySelector("form");
    if (formElement) formElement.onsubmit=e=>{e.preventDefault();submit()};
    const search=area.querySelector(".sim-search");
    if(search) search.oninput=()=>{
      for(const person of area.querySelectorAll(".person")) person.hidden=!normalized(person.getAttribute("aria-label")).includes(normalized(search.value));
    };
    const slider=area.querySelector('input[type="range"]');
    if(slider) {
      const key=id===2?"volume":id===3?"brightness":"font";
      function preview() {
        const value=Number(slider.value);
        slider.previousElementSibling.textContent=value+" / 5";
        if(id===3) area.querySelector(".brightness-demo").style.filter="brightness("+(0.45+value*.13)+")";
        if(id===4) area.querySelector(".font-sample").style.fontSize=(1+value*.22)+"rem";
      }
      preview();
      slider.oninput=preview;
      slider.onchange=()=>{
        state[key]=Number(slider.value);
        const wanted=id===3 ? (page==="bright"?4:2):3;
        if(state[key]!==wanted){
          fail("Jelenlegi érték: "+state[key]+". A cél: "+wanted+".");
          return;
        }
        note.textContent="";
        if(page==="dim")return done();
        go(id===2?"muteMedia":id===3?"dim":"fontBack");
        screen.querySelector('input[type="range"]').focus({preventScroll:true});
      };
    }
    if(page==="zoom"||page==="zoomDone")area.querySelector(".zoom-text").style.fontSize=(1+state.zoom*.23)+"rem";
    if(page==="video"||page==="videoMute"||page==="videoEnd"){
      area.querySelector('[data-action="video-toggle"]').setAttribute("aria-pressed",String(state.video));
      area.querySelector('[data-action="mic-toggle"]').setAttribute("aria-pressed",String(state.mic));
    }
  }
  function clear(){ state = null; }
  return {start,render,handle,afterRender,clear};
}
