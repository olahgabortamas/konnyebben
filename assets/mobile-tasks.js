// A screen name also identifies its Hungarian narration file.
Object.assign(phoneTasks, {
  1: {
    goal:"Oldd fel a telefont az egy, kettő, három, négy gyakorlókóddal.",
    hints:{
      sleep:"Nyomd meg a telefon jobb szélén az oldalsó gombot.",
      lock:"Húzd felfelé a képernyőt, vagy koppints a lakatra.",
      pin:"Írd be a gyakorlókódot: egy, kettő, három, négy. Utána koppints a nyílra."
    }, success:"Feloldottad a gyakorlótelefont."
  },
  2: {
    goal:"Állítsd a média hangerejét háromra, majd némítsd el.",
    hints:{
      home:"Nyisd meg a Beállításokat a fogaskerékkel.",
      settings:"Keresd meg a Hang és rezgés menüpontot.",
      volume:"Húzd a média hangerejét háromra.",
      muteMedia:"Koppints a hangszóró ikonra a média elnémításához."
    },success:"Beállítottad, majd elnémítottad a média hangját."
  },
  3: {
    goal:"Emeld a fényerőt négyesre, majd vedd vissza kettesre.",
    hints:{
      home:"Nyisd meg a Beállításokat.",
      settings:"Nyisd meg a Kijelző menüpontot.",
      display:"Koppints a Fényerő sorra.",
      bright:"Húzd a fényerő csúszkáját négyesre.",
      dim:"Most húzd vissza a csúszkát kettesre."
    },success:"Először világosabbra, majd sötétebbre állítottad a képernyőt."
  },
  4: {
    goal:"Állítsd a betűméretet a harmadik fokozatra, majd lépj vissza.",
    hints:{
      home:"Nyisd meg a Beállításokat.",
      settings:"Nyisd meg a Kijelző menüpontot.",
      display:"Koppints a Megjelenítési méret és szöveg sorra.",
      font:"Állítsd a betűméretet a harmadik fokozatra. Figyeld meg a mintát.",
      fontBack:"A bal felső nyíllal térj vissza. A méret megmarad."
    },success:"Nagyobb lett a mintaszöveg."
  },
  6: {
    goal:"Hívd fel Annát, majd fejezd be a hívást.",
    hints:{
      home:"Nyisd meg a Telefon alkalmazást.",
      phoneList:"Alul koppints a Névjegyekre.",
      people:"Keresd meg Annát, és koppints a nevére.",
      person:"Anna névjegyén koppints a telefonkagylóra.",
      talking:"A hívás végén koppints a piros telefonkagylóra."
    },success:"Felhívtad Annát és befejezted a próbahívást."
  },
  9: {
    goal:"Válaszolj Anna keddi meghívására. Írd meg neki, hogy ott leszel.",
    hints:{
      home:"Nyisd meg az Üzenetek alkalmazást.",
      threads:"Nyisd meg Anna meghívását.",
      reply:"Olvasd el a meghívót. Válaszd az Ott leszek gyorsválaszt, vagy írd be magad.",
      replySend:"Küldd el a választ a nyílra koppintva."
    },success:"Visszajeleztél Annának, hogy ott leszel a keddi találkozón."
  },
  10: {
    goal:"Indíts videóhívást Bélával. Kapcsold ki a kamerát és a mikrofont, majd lépj ki.",
    hints:{
      home:"Nyisd meg a Meet alkalmazást.",
      meet:"Koppints az Új hívás gombra.",
      videoPeople:"Válaszd ki Bélát.",
      videoStart:"Indítsd el a videóhívást a kamera ikonnal.",
      video:"Kapcsold ki a kamerát a kamera gombbal.",
      videoMute:"Némítsd el a mikrofont.",
      videoEnd:"A piros telefonkagylóval lépj ki a hívásból."
    },success:"Kikapcsoltad a kamerát és a mikrofont, majd kiléptél a próbahívásból."
  },
  11: {
    goal:"Készíts egy fényképet a növényről.",
    hints:{
      home:"Nyisd meg a Kamera alkalmazást.",
      viewfinder:"A videó mellett válaszd a Fotó módot.",
      shutter:"Koppints a nagy kerek gombra a kép elkészítéséhez.",
      captured:"Koppints a kis képre a bal alsó sarokban, hogy megnézd a fotót."
    },success:"Elkészítetted és megnyitottad a gyakorlóképet."
  },
  12: {
    goal:"Keresd meg a mai fotók között a növény képét.",
    hints:{
      home:"Nyisd meg a Fotók alkalmazást.",
      gallery:"Keresd meg a Ma felirat alatt a cserepes növényt. Koppints rá.",
      plantPhoto:"Nézd meg a képet nagyban, majd koppints a bal nyílra."
    },success:"Megtaláltad a növény mai fényképét."
  },
  13: {
    goal:"Küldd el az alma fényképét csak Péternek.",
    hints:{
      home:"Nyisd meg a Fotók alkalmazást.",
      gallery:"Koppints az alma képére.",
      applePhoto:"Koppints a Megosztás ikonra.",
      share:"A megosztási panelen válaszd ki Pétert.",
      confirmShare:"Ellenőrizd a nevet. Ha Pétert látod, koppints a Küldés gombra."
    },success:"A gyakorlóképet csak Péterrel osztottad meg."
  },
  14: {
    goal:"Hozz létre egy Fotók nevű mappát a belső tárhelyen.",
    hints:{
      home:"Nyisd meg a Fájlok alkalmazást.",
      files:"Válaszd a Belső tárhelyet.",
      folder:"Koppints a jobb felső sarokban a három pontra.",
      folderMenu:"Válaszd az Új mappa lehetőséget.",
      folderName:"Írd be a mappa nevét: Fotók. Koppints a Létrehozás gombra.",
      created:"Nyisd meg a létrehozott Fotók mappát."
    },success:"Elkészítetted a Fotók mappát."
  },
  15: {
    goal:"Állítsd vissza a busz fényképét a kukából.",
    hints:{
      home:"Nyisd meg a Fotók alkalmazást.",
      gallery:"Alul koppints a Gyűjtemények fülre.",
      collections:"Nyisd meg a Kukát.",
      trash:"Koppints a busz képére.",
      busPhoto:"A kép alatt koppints a Visszaállítás gombra.",
      restore:"Erősítsd meg a visszaállítást."
    },success:"A busz képe újra a fotók között van."
  },
  16: {
    goal:"Keress rá az időjárásra, és nyisd meg a mai előrejelzést.",
    hints:{
      home:"Nyisd meg a böngészőt.",
      browser:"Koppints a címsorba. Írd be, hogy időjárás, majd indítsd el a keresést a nagyítóval.",
      results:"Nyisd meg a mai időjárásról szóló találatot.",
      weather:"Nézd meg az előrejelzést. Koppints a mai hőmérsékletre."
    },success:"Megtaláltad a mai előrejelzést a gyakorlóoldalon."
  },
  17: {
    goal:"Nyisd meg a kenyér receptjét, majd lépj vissza a receptekhez.",
    hints:{
      home:"Nyisd meg a böngészőt.",
      browser:"Koppints a Receptek könyvjelzőre.",
      recipes:"Keresd meg a kenyér receptjét.",
      bread:"A balra mutató nyíllal lépj vissza a receptekhez."
    },success:"Visszaléptél a kenyér receptjéről a receptekhez."
  },
  18: {
    goal:"Mentsd el a Mesék oldalt könyvjelzőként, majd keresd meg a mentett oldalt.",
    hints:{
      home:"Nyisd meg a böngészőt.",
      browser:"Nyisd meg a Mesék oldalt.",
      tales:"Nyisd meg a hárompontos menüt.",
      star:"Koppints a csillagra az oldal mentéséhez.",
      bookmarked:"Nyisd meg újra a hárompontos menüt.",
      savedMenu:"Válaszd a Könyvjelzők menüpontot.",
      saved:"Nyisd meg a mentett Mesék oldalt."
    },success:"Elmentetted és újra megnyitottad a Mesék oldalt."
  },
  19: {
    goal:"Csatlakozz az Otthon nevű hálózathoz a kettő, négy, hat, nyolc mintakóddal.",
    hints:{
      home:"Nyisd meg a Beállításokat.",
      settings:"Koppints a Hálózat és internet menüpontra.",
      network:"Nyisd meg az Internet beállításait.",
      wireless:"Kapcsold be a vezeték nélküli hálózatot a kapcsolóval.",
      networks:"Válaszd ki az Otthon nevű hálózatot.",
      password:"Írd be a gyakorlókódot: kettő, négy, hat, nyolc. Koppints a Csatlakozás gombra."
    },success:"Csatlakoztál az Otthon nevű gyakorlóhálózathoz."
  },
  20: {
    goal:"Nagyítsd fel az oldal szövegét a negyedik méretre.",
    hints:{
      home:"Nyisd meg a böngészőt.",
      browser:"Nyisd meg a jobb felső sarokban a hárompontos menüt.",
      webMenu:"Válaszd a Nagyítás lehetőséget.",
      zoom:"A pluszjellel növeld a méretet négyesre.",
      zoomDone:"Nézd meg a szöveget. A Kész gombbal zárd be a nagyítást."
    },success:"Felnagyítottad a gyakorlóoldal szövegét."
  },
  21: {
    goal:"Keresd meg a gyanús nyereményüzenetet. A link megnyitása nélkül jelentsd kéretlenként.",
    hints:{
      home:"Nyisd meg az Üzenetek alkalmazást.",
      threads:"Keresd meg az ismeretlen feladó nyereményről szóló üzenetét.",
      scam:"Ne nyisd meg a linket. Koppints a három pontra.",
      spamMenu:"Válaszd a spam bejelentését.",
      report:"Erősítsd meg a bejelentést és a letiltást."
    },success:"A gyanús üzenetet bejelentetted a gyakorlótelefonon."
  },
  22: {
    goal:"A hívó belépési kódot kér. Védd meg a kódodat, és keresd meg a bank hivatalos elérhetőségét.",
    hints:{
      fraud:"Ne mondd el a kódot! A piros gombbal szakítsd meg a hívást.",
      home:"Nyisd meg a bank saját alkalmazását.",
      bank:"Keresd meg az alkalmazásban a Kapcsolat menüpontot.",
      official:"A bank ellenőrzött számán indíts próbahívást."
    },success:"Titokban tartottad a kódot, és a bank saját elérhetőségét használtad."
  },
  23: {
    goal:"Jelentkezz ki a közös eszközön, és ne mentsd el a jelszót.",
    hints:{
      account:"Koppints a jobb felső sarokban lévő profilképre.",
      profile:"Koppints a Kijelentkezés gombra.",
      remember:"Közös eszközön ne mentsd a jelszót. Válaszd a Soha lehetőséget.",
      loggedOut:"Ellenőrizd, hogy újra a bejelentkezési oldal látható. Zárd be a lapot az iksszel."
    },success:"Kijelentkeztél, és nem mentettél jelszót."
  },
  24: {
    goal:"Állítsd be, hogy az új fényképet csak te láthasd, majd mentsd el.",
    hints:{
      home:"Nyisd meg a Közösség alkalmazást.",
      post:"A fénykép felett koppints a láthatóságra.",
      audience:"Keresd meg a lakatot. Válaszd a Csak én lehetőséget.",
      private:"Ellenőrizd, hogy a képet csak te láthatod. Koppints a Mentés gombra."
    },success:"A gyakorlóképet csak te láthatod."
  },
  25: {
    goal:"Ne adj hozzáférést az órának a névjegyekhez. Ellenőrizd az engedélyeit a beállításokban.",
    hints:{
      permission:"Az órának nincs szüksége a névjegyekre. Koppints az Elutasítás gombra.",
      home:"Nyisd meg a Beállításokat.",
      settings:"Válaszd az Alkalmazások menüpontot.",
      apps:"Válaszd ki az Óra alkalmazást.",
      appInfo:"Nyisd meg az Engedélyek menüpontot.",
      permissions:"A nem engedélyezett elemek között keresd meg a névjegyeket."
    },success:"Ellenőrizted, hogy az óra nem fér hozzá a névjegyekhez."
  },
  26: {
    goal:"Foglalj próbaidőpontot hétfőn délelőtt tíz órára.",
    hints:{
      home:"Nyisd meg az Időpont alkalmazást.",
      booking:"Válaszd az új időpont foglalását.",
      date:"Koppints a hétfői napra.",
      slots:"Keresd meg a délelőtt tíz órát.",
      review:"Ellenőrizd a napot és az órát. Ha hétfő tíz órát látsz, erősítsd meg a foglalást."
    },success:"A próbaidőpontod hétfőn tíz órakor lesz."
  },
  27: {
    goal:"Keresd meg a hetes busz következő indulását a pályaudvar felé. A példában reggel nyolc óra van.",
    hints:{
      home:"Nyisd meg a Menetrend alkalmazást.",
      routes:"Keresd meg a hetes buszt a járatok között.",
      direction:"Válaszd a pályaudvar felé vezető irányt.",
      times:"Reggel nyolc óra van. Koppints az első olyan indulásra, amely még előtted van."
    },success:"A hetes busz nyolc óra tíz perckor indul a pályaudvar felé."
  },
  28: {
    goal:"Tegyél két almát a kosárba, majd ellenőrizd a mennyiséget.",
    hints:{
      home:"Nyisd meg a Bolt alkalmazást.",
      shop:"Keresd meg az almát a termékek között.",
      product:"Tedd az almát a kosárba.",
      added:"Koppints a kosár ikonra.",
      cart:"A pluszjellel állítsd az almák számát kettőre.",
      quantity:"Nézd meg a mennyiséget, majd koppints a Kész gombra."
    },success:"Két alma van a gyakorlókosárban."
  },
  29: {
    goal:"Töltsd ki a próbaűrlapot. A keresztnév Anna, a város Eger. Ellenőrizd, majd küldd el.",
    hints:{
      home:"Nyisd meg az Űrlapok alkalmazást.",
      form:"Írd be a keresztnévhez, hogy Anna, a városhoz, hogy Eger. Utána koppints a Tovább gombra.",
      confirm:"Ellenőrizd az adatokat. Ha Anna és Eger szerepel a lapon, küldd el a próbaűrlapot."
    },success:"Elküldted a mintaadatokat a gyakorlótelefonon."
  },
  30: {
    goal:"Hozz létre egy séta nevű eseményt tíz perccel korábbi értesítéssel.",
    hints:{
      home:"Nyisd meg a Naptárt.",
      month:"Koppints a pluszjelre egy új eseményhez.",
      event:"Írd be a címhez, hogy séta. Nyisd meg az értesítés beállítását.",
      notify:"Válaszd a tíz perccel korábbi értesítést.",
      eventSave:"Ellenőrizd a címet és az értesítést, majd mentsd az eseményt."
    },success:"Elmentetted a sétát a gyakorlónaptárba. Az emlékeztető tíz perccel korábban jelezne."
  }
});
