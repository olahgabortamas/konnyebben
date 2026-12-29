const pictures = {
  sun: '<circle r="23" fill="#ffca42"/><path d="M0-38v6M0 32v6M-38 0h6M32 0h6M-27-27l5 5M22 22l5 5M27-27l-5 5M-22 22l-5 5"/>',
  cloud: '<path fill="white" d="M-25 16a13 13 0 0 1 0-26 20 20 0 0 1 39-2A15 15 0 1 1 23 16Z"/>',
  pants: '<path fill="#92bbef" d="M-24-31H24L30 32H7L0-6-7 32H-30Z"/><path d="M-23-21H23"/>',
  briefs: '<path fill="#eadbff" d="M-33-18H33Q32 0 11 18H-11Q-32 0-33-18Z"/><path d="M-31-9H31"/>',
  sock: '<path fill="#ffb797" d="M-6-34H21V8Q21 17 10 21L-15 32Q-35 33-29 14L-6 2Z"/><path d="M-6-23H21"/>',
  check: '<circle r="32" fill="#aff0cc"/><path d="M-17 0l12 12 23-26" stroke-width="7"/>',
  tap: '<path fill="#b9d1e8" d="M-33 10V-18H8Q30-18 30 4H12V-2H-15V10Z"/><path d="M-22-31H2M-10-30V-18"/><path fill="#68c7ff" d="M22 11Q5 34 22 34T22 11"/>',
  hands: '<path fill="#ffc496" d="M-33 18L-29-8Q-21-19-20-4V3L-9-24Q0-32-2-19L-5 7L12-13Q24-16 15-3L-5 29Z"/><circle cx="23" cy="-23" r="8" fill="white"/><circle cx="31" cy="-6" r="5" fill="white"/>',
  plate: '<ellipse rx="39" ry="25" fill="white"/><ellipse rx="28" ry="15" fill="#d7efff"/>',
  bread: '<path fill="#f3b35d" d="M-26 27V-7C-52-45 52-45 26-7V27Z"/><path fill="#fff1bc" stroke="none" d="M-19 20V-10C-40-34 40-34 19-10V20Z"/>',
  cheese: '<path fill="#ffd44c" d="M-31-23H31V23H-31Z"/><circle r="5" cx="-15" cy="-8"/><circle r="7" cx="11" cy="7"/>',
  fridge: '<rect x="-21" y="-35" width="42" height="70" rx="5" fill="white"/><path d="M-21-9H21M-12 0V13M-12-25V-19"/>',
  jug: '<path fill="#a2e3ff" d="M-27-29H19L29-17H17V28H-27Z"/><path d="M-27-17Q-50 0-27 12M-24 0H15"/>',
  glass: '<path fill="white" d="M-23-29H23L17 29H-17Z"/><path fill="#8adcf9" d="M-20-2H20L17 29H-17Z"/>',
  map: '<path fill="#c6efce" d="M-35-23L-12-31 12-23 35-31V23L12 31-12 23-35 31Z"/><path fill="#ff8873" d="M0 19Q-32-22 0-22T0 19Z"/><circle cy="-7" r="5" fill="white"/>',
  clock: '<circle r="32" fill="white"/><path d="M0-21V0L17 8" stroke-width="5"/>',
  bag: '<rect x="-29" y="-17" width="58" height="50" rx="6" fill="#ffbe72"/><path d="M-14-17V-21A14 14 0 0 1 14-21V-17M-17 0H17V19H-17Z"/>',
  wallet: '<rect x="-34" y="-23" width="68" height="46" rx="7" fill="#d88f60"/><path fill="#ffd777" d="M34-8H10V9H34Z"/><circle cx="19" r="2"/>',
  phone: '<rect x="-20" y="-35" width="40" height="70" rx="7" fill="#b4e1fe"/><path d="M-19 21H19M-4 28H4M-6-28H6"/>',
  key: '<circle cx="-16" cy="-14" r="17" fill="#ffce58"/><circle cx="-19" cy="-17" r="5" fill="white"/><path d="M-4-2L26 28M13 15L22 6M22 24L31 15" stroke-width="7"/>',
  shoe: '<path fill="#ff997b" d="M-34 18V-20Q-17-1-8-19L9-4Q36 0 36 18Z"/><path d="M-33 10H35M-4-13L-11-6M3-6L-4 1"/>',
  door: '<path fill="#e1ae79" d="M-24 33V-33H24V33Z"/><circle cx="13" r="4" fill="#ffdc67"/>',
  list: '<rect x="-25" y="-33" width="50" height="66" rx="4" fill="white"/><path d="M-16-16l3 4 6-7M0-15H16M-16 0l3 4 6-7M0 1H16M-16 16H-9M0 16H16"/>',
  basket: '<path fill="#aed4fe" d="M-36-7H36L28 27H-28Z"/><path d="M-24-7L-6-28M24-7L6-28M-14 3V17M0 3V17M14 3V17"/>',
  apple: '<path fill="#ff9079" d="M0-17C-51-37-29 41 0 27C29 41 51-37 0-17Z"/><path d="M0-17L-4-33"/><path fill="#84d49a" d="M0-18Q0-37 22-32Q19-17 0-18Z"/>',
  register: '<path fill="#b1d0f7" d="M-34 28V12L-21-11H21L34 12V28Z"/><path fill="white" d="M-20-12V-32H20V-12Z"/><path d="M-33 12H33M-6 20H6M-11 0H11"/>',
  belt: '<rect x="-39" y="0" width="78" height="22" rx="11" fill="#cfcce9"/><circle cx="-27" cy="11" r="6"/><circle cx="27" cy="11" r="6"/><path d="M-17-4V-26H13V-4Z" fill="#ffcf63"/>',
  laundry: '<path fill="#c2e6ef" d="M-35-17H35L28 28H-28Z"/><path d="M-21-6L-18 17M-7-6V17M7-6V17M21-6L18 17"/><path fill="#ffb999" d="M-31-17Q-21-41-6-24Q13-43 30-17Z"/>',
  pocket: '<path fill="#95bceb" d="M-27-24H27V13L0 30-27 13Z"/><path d="M-26-12H26"/>',
  coins: '<circle cx="-11" cy="8" r="18" fill="#ffd263"/><circle cx="14" cy="-10" r="18" fill="#ffd263"/>',
  calendar: '<rect x="-31" y="-26" width="62" height="56" rx="6" fill="white"/><path d="M-30-10H30M-16-34V-20M16-34V-20"/><path d="M-13 9L-4 18 14 0" stroke="#226747" stroke-width="6"/>',
  pen: '<path fill="#ffcf64" d="M-30 30L-25 10 17-32 32-17-10 25Z"/><path d="M-25 10L-10 25M9-24L24-9"/>',
  bell: '<path fill="#ffcc58" d="M-28 18Q-20 11-20-6A20 20 0 0 1 20-6Q20 11 28 18Z"/><path d="M-7 26Q0 37 7 26M0-26V-32"/>'
};
function garment(color) {
  return '<path fill="'+color+'" d="M-13-29Q0-11 13-29L36-14 26 3 19-2V30H-19V-2L-26 3-36-14Z"/>';
}
pictures.shirt = garment("#91daca");
pictures.white = garment("white");
pictures.dark = garment("#555985");
pictures.pink = garment("#ff96bd");
pictures.coat = garment("#ffb367") + '<path d="M0-20V30M-12-27L0-8 12-27"/>';
pictures.sandwich = pictures.bread + '<rect x="-21" y="-16" width="42" height="37" fill="#ffd345"/>';

function drawStep(sceneName) {
  const keys = sceneName.split(" ");
  const scene = keys.map((key, i) => {
    const x = 150 + (i - (keys.length - 1) / 2) * 100;
    return '<g transform="translate('+x+' 60)">'+pictures[key]+'</g>';
  });
  if (["wallet bag", "phone bag", "key bag", "apple basket", "apple bag", "cheese fridge", "jug glass", "bread plate"].includes(sceneName)) scene.push('<path d="M138 60H162M154 52L162 60 154 68"/>');
  document.querySelector("#step-picture").innerHTML = scene.join("");
}

pictures.fork = '<path fill="#d2dfef" d="M-12-34V-9L-4-1V32H4V-1L12-9V-34M0-34V-12M-12-12H12"/>';
pictures.spoon = '<ellipse cy="-16" rx="14" ry="19" fill="#d2dfef"/><path stroke-width="8" d="M0 4V32"/>';
pictures.napkin = '<path fill="#ffb797" d="M-27 28L0-32 27 28Z"/><path d="M0-31L10 28"/>';
pictures.cable = '<path d="M-21-19V8C-21 39 21 39 21 8V-19" stroke-width="6"/><path fill="white" d="M-30-10V-27H-12V-10ZM13-10V-26H29V-10Z"/><path d="M-25-28V-35M-17-28V-35M18-27V-33H24V-27"/>';
pictures.plug = '<rect x="-24" y="-17" width="48" height="46" rx="8" fill="white"/><path d="M-11-18V-33M11-18V-33M-9 5H9V12H-9Z"/>';
pictures.charging = pictures.phone + '<path fill="#ffdc51" d="M4-21L-12 0H-2L-5 15 13-7H4Z"/>';
pictures.foldLeft = garment("#91daca") + '<path d="M-37 8H-4L-12 0M-4 8L-12 16" stroke-width="5"/>';
pictures.foldRight = '<g transform="scale(-1 1)">'+pictures.foldLeft+'</g>';
pictures.folded = '<rect x="-23" y="-17" width="46" height="34" rx="5" fill="#91daca"/><path d="M-10-17Q0-3 10-17"/>';
pictures.foldUp = pictures.folded + '<path d="M0 33V-4L-9 5M0-4L9 5" stroke-width="5"/>';
pictures.wardrobe = '<rect x="-28" y="-35" width="56" height="70" rx="3" fill="#efb57e"/><path d="M0-35V35M-9-3V6M9-3V6"/>';
pictures.pillow = '<path fill="white" d="M-34-21Q0-15 34-21Q28 0 34 21Q0 15-34 21Q-28 0-34-21Z"/>';
pictures.bed = '<rect x="-26" y="-35" width="52" height="70" rx="6" fill="white"/>';
pictures.blanket = pictures.bed + '<path fill="#a2c6fa" d="M-26-12H26V33H-26Z"/><path d="M-26-3H26"/>';
pictures.madeBed = pictures.blanket + '<rect x="-17" y="-30" width="34" height="14" rx="4" fill="#ffe195"/>';

function drawCompletion() {
  // Keep the same silhouette and check mark across every routine.
  document.querySelector("#step-picture").innerHTML = `
    <g transform="translate(150 60)">
      <path fill="#ffca59" d="M-31 22L-43 54-22 49-11 57 0 30 12 57 23 49 43 54 30 22Z"/>
      <circle r="43" cy="-8" fill="#196447"/>
      <circle r="36" cy="-8" stroke="#a8e8c1" stroke-width="2"/>
      <path d="M-21-8L-6 7 22-22" stroke="white" stroke-width="10"/>
      <g fill="#ffca59" stroke-width="2.5">
        <path d="M-70-33L-65-21-53-16-65-11-70 1-75-11-87-16-75-21Z"/>
        <path d="M70-33L75-21 87-16 75-11 70 1 65-11 53-16 65-21Z"/>
      </g>
    </g>`;
}

// Reusable objects for the expanded daily routines.
Object.assign(pictures, {
  soap: '<rect x="-30" y="-8" width="60" height="33" rx="14" fill="#ffb5c8"/><circle cx="-18" cy="-19" r="8" fill="white"/><circle cx="7" cy="-26" r="6" fill="white"/>',
  towel: '<rect x="-24" y="-34" width="48" height="68" rx="4" fill="#a2c6fa"/><path d="M-23 16H23M-23 23H23"/>',
  brush: '<path d="M-27 31L20-17" stroke-width="9" stroke="#286454"/><path d="M8-7L-3-18 17-37 28-26Z" fill="white"/><path d="M4-24L14-14M11-31L21-21"/>',
  paste: '<path d="M-17-33H17L11 21H-11Z" fill="white"/><path d="M-14-19L14-8 13 5-15-6Z" fill="#87dbc4"/><path d="M-8 21H8V33H-8Z" fill="#90beff"/>',
  tooth: '<path fill="white" d="M0-24C-41-47-33-2-26 7Q-17 52-8 23Q0-8 8 23Q17 52 26 7C33-2 41-47 0-24Z"/>',
  face: '<circle r="31" fill="#ffcf99"/><path d="M-12-5V-2M12-5V-2M-12 10Q0 23 12 10M-29-12Q-10-10 0-23Q13-13 30-12"/>',
  comb: '<path fill="#ffc365" d="M-34-13H34V-2H-34Z"/><path d="M-31-2V15M-23-2V15M-15-2V15M-7-2V15M1-2V15M9-2V15M17-2V15M25-2V15M33-2V15"/>',
  mirror: '<ellipse cy="-9" rx="23" ry="27" fill="#c6e9ff"/><path d="M0 19V34" stroke-width="9"/><path stroke="white" d="M-13-8L0-21M-8 0L6-14"/>',
  hook: '<path d="M-8-22Q-8-38 4-33Q16-26 0-17V-9L-35 16H35L0-9" stroke-width="5"/>',
  bin: '<path fill="#a0d4c2" d="M-24-19H24L19 32H-19Z"/><path d="M-30-20H30M-10-20V-30H10V-20M-9-9V21M9-9V21"/>',
  glasses: '<circle cx="-19" cy="3" r="15" fill="#cdf0ff"/><circle cx="19" cy="3" r="15" fill="#cdf0ff"/><path d="M-4 0H4M-34 0L-28-19M34 0L28-19"/>',
  cloth: '<path fill="#94dbbf" d="M-32 19L-14-23 31-19 18 26Z"/><path d="M-22 12L-11-14 21-11"/>',
  chair: '<rect x="-29" y="-33" width="14" height="52" rx="4" fill="#a1cef8"/><rect x="-29" y="6" width="57" height="14" rx="3" fill="#ffd667"/><path d="M-23 20V35M21 20V35"/>',
  bowl: '<path fill="#a9dbff" d="M-35-8H35Q32 26 0 26T-35-8Z"/>',
  cereal: '<path fill="#ffca68" d="M-22-32H22V32H-22Z"/><circle r="12" fill="white"/><path d="M-22-18H22"/>',
  milk: '<path fill="white" d="M-19-20L-12-33H13L19-20V32H-19Z"/><path fill="#a6ddff" d="M-19-9H19V18H-19Z"/><path d="M-19-20H19"/>',
  yogurt: '<path fill="#fcbecf" d="M-22-14H22L15 25H-15Z"/><path d="M-29-15H29M-22-15L10-33" stroke-width="5"/><circle cy="4" r="8" fill="white"/>',
  box: '<rect x="-34" y="-19" width="68" height="45" rx="4" fill="#ffd796"/><path d="M-34-5H34M-9-5V6H9V-5"/>',
  bottle: '<path fill="#a6ddff" d="M-9-25H9V-16L18-6V29Q18 34 12 34H-12Q-18 34-18 29V-6L-9-16Z"/><path d="M-10-33H10V-25H-10Z" fill="#80dcb8"/><path d="M-17 3H17M-17 20H17"/>',
  table: '<rect x="-35" y="-12" width="70" height="13" fill="#f5ba88"/><path d="M-27 1V30M27 1V30" stroke-width="6"/>',
  broom: '<path d="M-6 7L20-34" stroke-width="6"/><path fill="#ffd674" d="M-12-5L4 5 0 35-36 14Z"/><path d="M-21 22L-12 11M-11 27L-5 15"/>',
  pan: '<path fill="#9ad6f8" d="M-34 22L-21-9H21L34 22Z"/><path d="M0-9V-31M-29 15H29" stroke-width="5"/>',
  dust: '<g fill="#c38c54"><circle cx="-13" cy="8" r="7"/><circle cx="3" cy="3" r="9"/><circle cx="18" cy="8" r="5"/><circle cx="-18" cy="-15" r="3"/></g>',
  sponge: '<rect x="-32" y="-18" width="64" height="36" rx="7" fill="#ffd465"/><path d="M-31 6H31M-17-8H-16M3-3H4M17-10H18"/>',
  rack: '<path d="M-36-16H36M-29-16L24 30M29-16L-24 30M-18-15V-24M0-15V-24M18-15V-24"/><path fill="#ffd888" d="M-21-15H6V10H-21Z"/>',
  book: '<path fill="#fffefa" d="M0-18Q-16-30-36-23V24Q-16 17 0 28Q16 17 36 24V-23Q16-30 0-18Z"/><path d="M0-18V28"/>',
  shelf: '<path fill="#ffd494" d="M-32-32H32V32H-32Z"/><path d="M-32 0H32M-21-21V0M-10-21V0M1-21L9 0M-6 12H23V31H-6Z"/>',
  paper: '<path fill="white" d="M-23-32H9L23-18V32H-23Z"/><path d="M9-32V-18H23"/>',
  send: '<path fill="#a8dafa" d="M-35-2L34-30 12 33-4 9Z"/><path d="M-4 9L34-30"/>',
  camera: '<rect x="-34" y="-19" width="68" height="47" rx="6" fill="#b9c9ed"/><circle r="15" cy="4" fill="#fff"/><path d="M-15-20L-8-29H8L15-20M21-10H25"/>',
  photo: '<rect x="-33" y="-26" width="66" height="52" rx="4" fill="#c7ecff"/><circle cx="16" cy="-13" r="6" fill="#ffdb64"/><path fill="#95dfab" d="M-32 15L-12-7 6 11 17 1 32 15V24H-32Z"/>',
  sound: '<path fill="#a8dafa" d="M-33-9H-19L0-26V26L-19 9H-33Z"/><path d="M10-12Q23 0 10 12M20-22Q43 0 20 22"/>',
  envelope: '<rect x="-34" y="-23" width="68" height="46" rx="4" fill="#ffdf92"/><path d="M-32-21L0 4 32-21"/>',
  receipt: '<path fill="white" d="M-21-33H21V32L11 25 0 32-11 25-21 32Z"/><path d="M-12-20H12M-12-8H12M-12 6H12M0 15H12"/>',
  bus: '<rect x="-29" y="-32" width="58" height="59" rx="10" fill="#ffd66b"/><rect x="-22" y="-23" width="44" height="27" rx="3" fill="#b6e6ff"/><path d="M-19 27V33M19 27V33M-19 15H-13M13 15H19" stroke-width="6"/>',
  ticket: '<path fill="#ffcd73" d="M-34-20H34V-7Q20 0 34 7V20H-34V7Q-20 0-34-7Z"/><path d="M11-19V19M-17-6H0M-17 6H0"/>',
  plant: '<path fill="#ffaf81" d="M-21 6H21L16 32H-16Z"/><path fill="#99dfb2" d="M0 6Q-39-5-26-27Q-1-26 0 6Q-5-28 29-31Q34-5 0 6Z"/>',
  card: '<rect x="-34" y="-21" width="68" height="42" rx="6" fill="#ffcf63"/><path d="M-34-8H34M-22 8H-6" stroke-width="6"/>'
});
