// Shared pictograms are arranged left to right in the order of the action.
const scenes = [
  ["sun cloud", "sun shirt", "pants shirt sock", "briefs", "shirt", "pants", "sock", "shirt check"],
  ["tap hands", "plate", "bread plate", "bread cheese", "sandwich", "cheese fridge", "jug glass"],
  ["map", "clock", "bag", "wallet bag", "phone bag", "key bag", "shoe", "coat", "door key"],
  ["list", "basket", "list apple", "apple basket", "list check", "register", "apple belt", "wallet register", "apple bag", "wallet phone"],
  ["laundry", "white dark", "pocket coins", "white", "dark", "shirt pink"],
  ["calendar", "calendar pen", "map pen", "map clock", "clock pen", "phone bell", "list bag"]
];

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

function drawStep(guide, step) {
  const keys = scenes[guide][step].split(" ");
  const scene = keys.map((key, i) => {
    const x = 150 + (i - (keys.length - 1) / 2) * 100;
    return '<g transform="translate('+x+' 60)">'+pictures[key]+'</g>';
  });
  if (["wallet bag", "phone bag", "key bag", "apple basket", "apple bag", "cheese fridge", "jug glass", "bread plate"].includes(scenes[guide][step])) scene.push('<path d="M138 60H162M154 52L162 60 154 68"/>');
  document.querySelector("#step-picture").innerHTML = scene.join("");
}

