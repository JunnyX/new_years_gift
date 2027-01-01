const BASE_URL = "https://raw.githubusercontent.com/JunnyX/new_years_gift/main/";

const FLOWERS = [
  { id: 1,  month: "Enero",      x: 49.9, y: 9.5,  video: "https://youtu.be/AGQbBxnc2ak" },
  { id: 2,  month: "Febrero",    x: 43.8, y: 13.4, video: "https://youtube.com/shorts/INoUolDDDv4" },
  { id: 3,  month: "Marzo",      x: 54.2, y: 13.5, video: "https://youtube.com/shorts/4GhbhptaIrw" },
  { id: 4,  month: "Abril",      x: 40.9, y: 22.2, video: "https://vimeo.com/1259043344?fl=ip&fe=ec" },
  {
    id: 5,
    month: "Mayo",
    x: 45.3,
    y: 22.5,
    gallery: [
      `${BASE_URL}Mayo/1180c6a9-2e94-4af0-86a8-bbf8fad1e617.jpg`,
      `${BASE_URL}Mayo/24dc42a1-03c2-4a26-9e0f-2502ec4bc3c1.jpg`,
      `${BASE_URL}Mayo/311ef189-68b8-4e29-8b00-54da425bae37.jpg`,
      `${BASE_URL}Mayo/8d5e87b2-3633-4470-98fb-65c66b0c05e2.jpg`,
      `${BASE_URL}Mayo/B550F1F5-CB06-487D-9345-DC4F2D238435.jpg`,
      `${BASE_URL}Mayo/a6d855bc-4436-4a5d-96f8-4ae6a46587d8.jpg`
    ]
  },
  {
    id: 6,
    month: "Junio",
    x: 50.5,
    y: 19.9,
    gallery: [
      `${BASE_URL}Junio/0ACE4333-C927-4B38-949B-CD4ACE516A6C.jpg`,
      `${BASE_URL}Junio/266c84a2-3706-44d7-b76d-e5cd20b7a7b4.jpg`,
      `${BASE_URL}Junio/37fbe665-37ec-4254-990b-f6a13d1c14e1.jpg`,
      `${BASE_URL}Junio/706AAEAC-8A6F-4101-8017-7BB5DBD9869B-1-2.mov`,
      `${BASE_URL}Junio/DSC02254.jpg`,
      `${BASE_URL}Junio/DSC02266.jpg`,
      `${BASE_URL}Junio/DSC02273.jpg`,
      `${BASE_URL}Junio/DSC02297.jpg`,
      `${BASE_URL}Junio/DSC02315.jpg`,
      `${BASE_URL}Junio/DSC02317.jpg`,
      `${BASE_URL}Junio/DSC02337.jpg`,
      `${BASE_URL}Junio/DSC02354.jpg`,
      `${BASE_URL}Junio/DSC02365.jpg`,
      `${BASE_URL}Junio/DSC02369.jpg`,
      `${BASE_URL}Junio/DSC02419.jpg`,
      `${BASE_URL}Junio/IMG_0529.JPG`,
      `${BASE_URL}Junio/IMG_1854.MOV`,
      `${BASE_URL}Junio/IMG_3754.mp4`,
      `${BASE_URL}Junio/f808f1e6-e2cd-4866-8ef7-580e12dafa8c.jpg`
    ]
  },
  {
    id: 7,
    month: "Julio",
    x: 57.9,
    y: 20.7,
    gallery: [
      `${BASE_URL}Julio/50188FD4-4BA0-4F41-816D-E103C40B65C2.mov`,
      `${BASE_URL}Julio/7725e4e2-ab83-42ca-a6df-ca88577f4042.mp4`,
      `${BASE_URL}Julio/9e24f5ca-95f9-4074-ace4-e07ed029a4c6.jpg`,
      `${BASE_URL}Julio/IMG_6411.MOV`,
      `${BASE_URL}Julio/IMG_6543.MOV`,
      `${BASE_URL}Julio/IMG_7262.MOV`,
      `${BASE_URL}Julio/PHOTO-2026-06-09-22-57-33.jpg`
    ]
  },
  {
    id: 8,
    month: "Agosto",
    x: 44,
    y: 32,
    gallery: [
      `${BASE_URL}Agosto/1d4ff3b3-576d-48f6-a801-32902e701db3.jpg`,
      `${BASE_URL}Agosto/20da1b39-0b52-4f79-9580-a6751ee8bb75.jpg`,
      `${BASE_URL}Agosto/5555ddaa-379c-4923-9726-de764d04de73.jpg`,
      `${BASE_URL}Agosto/DSC03632.jpg`,
      `${BASE_URL}Agosto/DSC03798.jpg`,
      `${BASE_URL}Agosto/DSC03814.jpg`,
      `${BASE_URL}Agosto/DSC03820.jpg`,
      `${BASE_URL}Agosto/IMG_4026.jpg`,
      `${BASE_URL}Agosto/IMG_4038.jpg`,
      `${BASE_URL}Agosto/IMG_4044.jpg`,
      `${BASE_URL}Agosto/IMG_4049.MOV`,
      `${BASE_URL}Agosto/IMG_4283.MOV`,
      `${BASE_URL}Agosto/Por%20ti%203.mp4`
    ]
  },
  {
    id: 9,
    month: "Septiembre",
    x: 48.6,
    y: 27.7,
    gallery: [
      `${BASE_URL}Septiembre/Cumple%20Fer%202.mov`,
      `${BASE_URL}Septiembre/Cumple%20fer%201%20.mov`,
      `${BASE_URL}Septiembre/Fer%20Cumple%203.mov`,
      `${BASE_URL}Septiembre/IMG_4441.MOV`,
      `${BASE_URL}Septiembre/IMG_5149.HEIC`,
      `${BASE_URL}Septiembre/IMG_5160.HEIC`,
      `${BASE_URL}Septiembre/fb238e33-a24d-47f2-8c37-b935b35724fa.jpg`
    ]
  },
  {
    id: 10,
    month: "Octubre",
    x: 54.2,
    y: 25.7,
    gallery: [
      `${BASE_URL}Octubre/A001_10092122_C042.mov`,
      `${BASE_URL}Octubre/A001_10092129_C048.mov`,
      `${BASE_URL}Octubre/IMG_5695.HEIC`,
      `${BASE_URL}Octubre/IMG_6313.MOV`
    ]
  },
  {
    id: 11,
    month: "Noviembre",
    x: 49.3,
    y: 36.5,
    gallery: [
      `${BASE_URL}Noviembre/75c43df8-68a7-43c4-94ac-eaf80480df92.jpg`,
      `${BASE_URL}Noviembre/7725e4e2-ab83-42ca-a6df-ca88577f4042.mp4`,
      `${BASE_URL}Noviembre/A001_11091139_C051.mov`,
      `${BASE_URL}Noviembre/IMG_7262.MOV`,
      `${BASE_URL}Noviembre/IMG_7315.HEIC`,
      `${BASE_URL}Noviembre/IMG_9431.HEIC`,
      `${BASE_URL}Noviembre/IMG_9467.HEIC`,
      `${BASE_URL}Noviembre/IMG_9470.HEIC`,
      `${BASE_URL}Noviembre/IMG_9478.HEIC`,
      `${BASE_URL}Noviembre/IMG_9494.HEIC`,
      `${BASE_URL}Noviembre/IMG_9516.HEIC`,
      `${BASE_URL}Noviembre/IMG_9520.HEIC`,
      `${BASE_URL}Noviembre/IMG_9530.HEIC`,
      `${BASE_URL}Noviembre/IMG_9538.HEIC`,
      `${BASE_URL}Noviembre/IMG_9547.HEIC`,
      `${BASE_URL}Noviembre/f8bfc4c8-ce6e-4eaa-a4af-6adcdc6f5ff2.jpg`
    ]
  },
  {
    id: 12,
    month: "Diciembre",
    x: 54.7,
    y: 34.2,
    gallery: [
      `${BASE_URL}Diciembre/38c2a60b-69e0-42c1-9fec-0836971b0061.jpg`,
      `${BASE_URL}Diciembre/6ecb3a63-a7e3-43cb-aeb2-ecc0c1501a3b.jpg`,
      `${BASE_URL}Diciembre/7725e4e2-ab83-42ca-a6df-ca88577f4042.mp4`,
      `${BASE_URL}Diciembre/84a3634d-9759-40cc-96e9-634b870d46e5.jpg`,
      `${BASE_URL}Diciembre/965a5fe4-a853-4a4a-be78-eb15d9e5aa99.jpg`,
      `${BASE_URL}Diciembre/IMG_5149.HEIC`,
      `${BASE_URL}Diciembre/IMG_5169.HEIC`,
      `${BASE_URL}Diciembre/IMG_7448.jpg`,
      `${BASE_URL}Diciembre/IMG_7708.HEIC`,
      `${BASE_URL}Diciembre/IMG_7725.MOV`,
      `${BASE_URL}Diciembre/IMG_7730.jpg`,
      `${BASE_URL}Diciembre/IMG_7919.MOV`,
      `${BASE_URL}Diciembre/IMG_8061.HEIC`,
      `${BASE_URL}Diciembre/IMG_8081.jpg`,
      `${BASE_URL}Diciembre/IMG_8108.jpg`,
      `${BASE_URL}Diciembre/IMG_8232.MOV`,
      `${BASE_URL}Diciembre/IMG_8233.MOV`,
      `${BASE_URL}Diciembre/f088f765-4fc9-4e80-a15e-b91d8daead05.jpg`
    ]
  }
];

// Tus coordenadas finales para los 3 pastelitos
const CUPCAKES = [
  { id: 1, left: "21.4%", top: "69.0%", scale: 2.5 },
  { id: 2, left: "50.7%", top: "68.6%", scale: 2.5 },
  { id: 3, left: "82.8%", top: "67.8%", scale: 2.5 }
];

// Tus coordenadas finales para los 18 palitos/banderines (6 por pastelito)
const ACHIEVEMENTS = [
  {
    text: "Te graduaste, oficialmente eres la entretenóloga más guapa que ha pisado este universo.",
    left: "17.9%",
    top: "71.1%",
    angle: "-27deg",
    stickH: "175px",
    z: 2
  },
  {
    text: "Tienes un trabajo que no imaginaste que tendrías pero que te ayudo a comprar regalos y cositas este año.",
    left: "24.0%",
    top: "75.6%",
    angle: "28deg",
    stickH: "165px",
    z: 1
  },
  {
    text: "Trabajaste en el resuena junto a tus mejores elementos.",
    left: "22.0%",
    top: "69.9%",
    angle: "-3deg",
    stickH: "145px",
    z: 3
  },
  {
    text: "Trabajaste en tu primera boda fuera del estado en un lugar precioso",
    left: "17.8%",
    top: "73.3%",
    angle: "-19deg",
    stickH: "40px",
    z: 5
  },
  {
    text: "Trabajaste en tu ultimo día A como estudiante",
    left: "21.3%",
    top: "71.6%",
    angle: "0deg",
    stickH: "100px",
    z: 4
  },
  {
    text: "Celebraste tu cumpleaños un mes entero",
    left: "24.8%",
    top: "74.6%",
    angle: "14deg",
    stickH: "55px",
    z: 6
  },
  {
    text: "Contra todo pronóstico hiciste un festival en Tía Licha y Omar Camacho no se rajo, eso fue gracias a ti.",
    left: "48.7%",
    top: "76.5%",
    angle: "-18deg",
    stickH: "245px",
    z: 2
  },
  {
    text: "Fuiste shadow por primera vez en el Comuna y para una banda en otro idioma, demostraste que puedes hacer muchas cosas más de las que te imaginas.",
    left: "52.4%",
    top: "74.3%",
    angle: "0deg",
    stickH: "290px",
    z: 1
  },
  {
    text: "Viajaste fines de semana seguidos de Cuerna a Puebla por trabajo para ayudar a Barbara",
    left: "53.5%",
    top: "69.3%",
    angle: "0deg",
    stickH: "145px",
    z: 3
  },
  {
    text: "Por fin tuviste tu Nespresso",
    left: "48.8%",
    top: "75.2%",
    angle: "-24deg",
    stickH: "60px",
    z: 5
  },
  {
    text: "Fuiste a una fiesta vaquera usando tus botas vaqueras y tu sombrero vaquero",
    left: "47.6%",
    top: "71.8%",
    angle: "0deg",
    stickH: "95px",
    z: 4
  },
  {
    text: "Aprendiste a hacer dumplings aunque los míos quedaran un poquitooo mejor que los tuyos",
    left: "53.1%",
    top: "73.6%",
    angle: "27deg",
    stickH: "55px",
    z: 6
  },
  {
    text: "Saliste en la pantalla gigante del estadio de los Diablos y nos besamos frente a miles de personas",
    left: "80.9%",
    top: "70.2%",
    angle: "-18deg",
    stickH: "240px",
    z: 2
  },
  {
    text: "Te permitiste descansar y ser consentida en tu cumpleaños",
    left: "85.9%",
    top: "73.2%",
    angle: "28deg",
    stickH: "140px",
    z: 1
  },
  {
    text: "Pasaste un día entero haciendo una fila para verificar un coche mientras veíamos la nueva temporada de Bridgerton.",
    left: "85.7%",
    top: "68.8%",
    angle: "5deg",
    stickH: "220px",
    z: 3
  },
  {
    text: "Fuiste hasta Xochitepec por amor a ver un partido de fútbol de niños de 17 años",
    left: "82.8%",
    top: "66.4%",
    angle: "0deg",
    stickH: "135px",
    z: 5
  },
  {
    text: "Comimos 23435346 nuestra comida favorita, en nuestro lugar favorito juntxs",
    left: "80.8%",
    top: "70.5%",
    angle: "-29deg",
    stickH: "110px",
    z: 4
  },
  {
    text: "y por si fuera poco te fuiste 19 días a Tulum para salvar el decimo aniversario de Zamna y si bien no haces milagros se que harás todo lo que puedas para que todo salga bien.",
    left: "82.9%",
    top: "73.9%",
    angle: "0deg",
    stickH: "20px",
    z: 7,
    wide: true
  }
];

const introScreen = document.getElementById("introScreen");
const mapWrapper = document.getElementById("mapWrapper");
const cuernavacaPin = document.getElementById("cuernavacaPin");
const tulumPin = document.getElementById("tulumPin");
const connectionLine = document.getElementById("connectionLine");
const allPins = [cuernavacaPin, tulumPin];

const karlaDate = cuernavacaPin.querySelector(".live-date");
const karlaTime = cuernavacaPin.querySelector(".live-time");
const ferDate = tulumPin.querySelector(".live-date");
const ferTime = tulumPin.querySelector(".live-time");

const distRoute = document.getElementById("distRoute");
const distMain = document.getElementById("distMain");
const distDrive = document.getElementById("distDrive");
const distWalk = document.getElementById("distWalk");
const msgLine1 = document.getElementById("msgLine1");
const msgLine2 = document.getElementById("msgLine2");
const nextArrowBtn = document.getElementById("nextArrowBtn");
const backArrowBtn = document.getElementById("backArrowBtn");

const wrapper = document.getElementById("bouquetWrapper");
const litImg = document.getElementById("bouquetLit");
const cursorGlow = document.getElementById("cursorGlow");
const hotspotsLayer = document.getElementById("hotspotsLayer");

const videoModal = document.getElementById("videoModal");
const modalBackdrop = document.getElementById("modalBackdrop");
const closeModalBtn = document.getElementById("closeModal");
const modalTitle = document.getElementById("modalTitle");
const videoBox = document.getElementById("videoBox");

const watchedFlowers = new Set();
const lockCount = document.getElementById("lockCount");

const letterHotspot = document.getElementById("letterHotspot");
const letterModal = document.getElementById("letterModal");
const letterBackdrop = document.getElementById("letterBackdrop");
const closeLetterBtn = document.getElementById("closeLetter");
const letterNextArrowBtn = document.getElementById("letterNextArrowBtn");

const cupcakeHotspot = document.getElementById("cupcakeHotspot");
const cupcakeIntroScreen = document.getElementById("cupcakeIntroScreen");
const cupcakeIntroBackBtn = document.getElementById("cupcakeIntroBackBtn");
const cupcakeTypewriter = document.getElementById("cupcakeTypewriter");
const cupcakeNextArrowBtn = document.getElementById("cupcakeNextArrowBtn");
const cupcakeSoloScreen = document.getElementById("cupcakeSoloScreen");
const cupcakeSoloBackBtn = document.getElementById("cupcakeSoloBackBtn");
const cupcakeSoloCaption = document.getElementById("cupcakeSoloCaption");
const cupcakeFinalArrowBtn = document.getElementById("cupcakeFinalArrowBtn");
const cupcakesLayer = document.getElementById("cupcakesLayer");
const toppersLayer = document.getElementById("toppersLayer");
const cupcakeHint = document.getElementById("cupcakeHint");

const finalScreen = document.getElementById("finalScreen");
const finalBackBtn = document.getElementById("finalBackBtn");
const fwCanvas = document.getElementById("fireworksCanvas");
const fwCtx = fwCanvas.getContext("2d");

let experienceActive = false;
let allWatched = false; // Mantiene el modo spotlight encendido
let cupcakeTyping = false;
let currentAudio = null;

function stopCurrentAudio() {
  if (currentAudio) {
    currentAudio.pause();
    currentAudio.currentTime = 0;
    currentAudio = null;
  }
}

const cupcakeRevealed = [0, 0, 0];
let totalRevealed = 0;

const topperElements = ACHIEVEMENTS.map((item) => {
  const el = document.createElement("div");
  el.className = item.wide ? "topper-item is-wide" : "topper-item";
  el.style.left = item.left;
  el.style.top = item.top;
  el.style.setProperty("--angle", item.angle);
  el.style.setProperty("--stick-h", item.stickH);
  el.style.setProperty("--z", item.z);
  el.innerHTML = `
    <div class="topper-flag">${item.text}</div>
    <div class="topper-stick"></div>
  `;
  toppersLayer.appendChild(el);
  return el;
});

function revealToppersForCupcake(cupcakeIdx, el) {
  el.classList.add("is-lit");

  const start = cupcakeIdx * 6;
  const count = cupcakeRevealed[cupcakeIdx];

  if (count >= 6) return;

  const target = topperElements[start + count];
  target.classList.add("is-shown");
  cupcakeRevealed[cupcakeIdx] += 1;
  totalRevealed += 1;

  if (totalRevealed < topperElements.length) {
    cupcakeHint.textContent = `toca cada pastelito · ${totalRevealed} / ${topperElements.length}`;
  } else {
    cupcakeHint.textContent = `¡y todo lo que te falta por lograr! · ${totalRevealed} / ${topperElements.length}`;
    if (cupcakeFinalArrowBtn) cupcakeFinalArrowBtn.classList.add("is-visible");
  }
}

if (cupcakeFinalArrowBtn) {
  cupcakeFinalArrowBtn.addEventListener("click", () => {
    cupcakeSoloScreen.classList.remove("is-visible");
    cupcakeSoloScreen.setAttribute("aria-hidden", "true");
    finalScreen.classList.add("is-visible");
    finalScreen.setAttribute("aria-hidden", "false");
    startFireworks();
  });
}

CUPCAKES.forEach((item, idx) => {
  const el = document.createElement("div");
  el.className = "cupcake-draggable";
  el.style.left = item.left;
  el.style.top = item.top;
  el.style.setProperty("--scale", item.scale);
  el.innerHTML = `
    <span class="cupcake-halo" aria-hidden="true"></span>
    <img src="${BASE_URL}Pastelillo.jpg" alt="Pastelillo ${item.id}" />
  `;
  el.addEventListener("click", () => revealToppersForCupcake(idx, el));
  cupcakesLayer.appendChild(el);
});

function isTulumViewer() {
  const userTimeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const offsetMinutes = new Date().getTimezoneOffset();
  return userTimeZone === "America/Cancun" || offsetMinutes === 300;
}

function updateClock() {
  const now = new Date();
  const dateOpts = { weekday: "long", day: "numeric", month: "long", year: "numeric" };
  const timeOpts = { hour: "2-digit", minute: "2-digit", hour12: true };

  karlaDate.textContent = now.toLocaleDateString("es-MX", { ...dateOpts, timeZone: "America/Mexico_City" });
  karlaTime.textContent = now.toLocaleTimeString("es-MX", { ...timeOpts, timeZone: "America/Mexico_City" });

  ferDate.textContent = now.toLocaleDateString("es-MX", { ...dateOpts, timeZone: "America/Cancun" });
  ferTime.textContent = now.toLocaleTimeString("es-MX", { ...timeOpts, timeZone: "America/Cancun" });
}

updateClock();
setInterval(updateClock, 1000);

const firstPin = isTulumViewer() ? tulumPin : cuernavacaPin;
const secondPin = isTulumViewer() ? cuernavacaPin : tulumPin;

setTimeout(() => mapWrapper.classList.add("is-visible"), 200);
setTimeout(() => firstPin.classList.add("is-visible"), 1400);

function typeText(element, text, speed = 42) {
  return new Promise((resolve) => {
    let i = 0;
    const timer = setInterval(() => {
      element.textContent += text.charAt(i);
      i += 1;
      if (i >= text.length) {
        clearInterval(timer);
        resolve();
      }
    }, speed);
  });
}

let storyStarted = false;
async function startStorySequence() {
  if (storyStarted) return;
  storyStarted = true;

  await typeText(distRoute, "CUE-QR", 55);
  await typeText(distMain, "1,575 km de distancia", 45);
  await typeText(distDrive, "20 horas y 25 minutos de manejo", 38);
  await typeText(distWalk, "15 días y 6 horas de caminata", 38);

  await new Promise((r) => setTimeout(r, 350));
  cuernavacaPin.classList.add("is-open");
  tulumPin.classList.add("is-open");

  await new Promise((r) => setTimeout(r, 650));

  await typeText(msgLine1, "No importa cuantos kilómetros nos separen", 42);
  await typeText(msgLine2, "siempre tendrás una rosa para ti...", 48);

  await new Promise((r) => setTimeout(r, 450));
  nextArrowBtn.classList.add("is-visible");
}

nextArrowBtn.addEventListener("click", () => {
  introScreen.classList.add("is-hidden");
  document.body.classList.add("experience-active");
  experienceActive = true;
});

backArrowBtn.addEventListener("click", () => {
  introScreen.classList.remove("is-hidden");
  document.body.classList.remove("experience-active");
  experienceActive = false;
  cursorGlow.style.opacity = "0";
  litImg.style.opacity = "0";
  litImg.classList.remove("is-zoomed");
});

let firstHovered = false;
let secondHovered = false;
let lineShown = false;

function checkConnection() {
  if (firstHovered && secondHovered && !lineShown) {
    lineShown = true;
    connectionLine.classList.add("is-visible");
    setTimeout(startStorySequence, 3900);
  }
}

function handleFirstInteraction() {
  if (!firstHovered) {
    firstHovered = true;
    secondPin.classList.add("is-visible");
  }
  checkConnection();
}

function handleSecondInteraction() {
  if (firstHovered && !secondHovered) secondHovered = true;
  checkConnection();
}

firstPin.addEventListener("mouseenter", handleFirstInteraction);
firstPin.addEventListener("click", handleFirstInteraction);
secondPin.addEventListener("mouseenter", handleSecondInteraction);
secondPin.addEventListener("click", handleSecondInteraction);

allPins.forEach((pin) => {
  pin.addEventListener("click", (e) => {
    e.stopPropagation();
    const isAlreadyOpen = pin.classList.contains("is-open");
    allPins.forEach((p) => p.classList.remove("is-open"));
    if (!isAlreadyOpen) pin.classList.add("is-open");
  });
});

document.addEventListener("click", () => {
  allPins.forEach((p) => p.classList.remove("is-open"));
});

FLOWERS.forEach((flower) => {
  const btn = document.createElement("button");
  btn.className = "flower-spot";
  btn.dataset.id = flower.id;
  btn.style.left = `${flower.x}%`;
  btn.style.top = `${flower.y}%`;
  btn.innerHTML = `<span class="flower-label">${flower.month}</span>`;

  btn.addEventListener("mouseenter", () => {
    if (!allWatched) {
      litImg.style.setProperty("--zx", `${flower.x}%`);
      litImg.style.setProperty("--zy", `${flower.y}%`);
      litImg.classList.add("is-zoomed");
    }
  });

  btn.addEventListener("mouseleave", () => litImg.classList.remove("is-zoomed"));
  btn.addEventListener("click", () => openModal(flower, btn));
  hotspotsLayer.appendChild(btn);
});

function updateLight(clientX, clientY) {
  cursorGlow.style.opacity = "1";
  cursorGlow.style.left = `${clientX}px`;
  cursorGlow.style.top = `${clientY}px`;

  const rect = wrapper.getBoundingClientRect();
  litImg.style.opacity = "1";
  litImg.style.setProperty("--mx", `${clientX - rect.left}px`);
  litImg.style.setProperty("--my", `${clientY - rect.top}px`);
}

function anyOverlayOpen() {
  return (
    videoModal.classList.contains("open") ||
    letterModal.classList.contains("open") ||
    cupcakeIntroScreen.classList.contains("is-visible") ||
    cupcakeSoloScreen.classList.contains("is-visible")
  );
}

window.addEventListener("mousemove", (e) => {
  if (experienceActive && !allWatched && !anyOverlayOpen()) updateLight(e.clientX, e.clientY);
});

window.addEventListener("touchmove", (e) => {
  if (experienceActive && !allWatched && e.touches.length > 0 && !anyOverlayOpen()) {
    updateLight(e.touches[0].clientX, e.touches[0].clientY);
  }
}, { passive: true });

window.addEventListener("mouseleave", () => {
  cursorGlow.style.opacity = "0";
  litImg.style.opacity = "0";
  litImg.classList.remove("is-zoomed");
});

function toEmbedUrl(url) {
  if (!url) return "";

  const ytMatch = url.match(/(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([\w-]+)/);
  if (ytMatch) {
    return `https://www.youtube.com/embed/${ytMatch[1]}?autoplay=1&rel=0`;
  }

  const vimeoMatch = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vimeoMatch) {
    return `https://player.vimeo.com/video/${vimeoMatch[1]}?autoplay=1`;
  }

  return url;
}

function openModal(flower, btn) {
  watchedFlowers.add(flower.id);
  if (btn) btn.classList.add("is-watched");
  if (lockCount) lockCount.textContent = `${watchedFlowers.size} / ${FLOWERS.length}`;

  modalTitle.textContent = flower.month;
  videoBox.innerHTML = "";
  videoBox.classList.remove("is-gallery");
  stopCurrentAudio();

  if (flower.gallery && flower.gallery.length > 0) {
    videoBox.classList.add("is-gallery");

    const grid = document.createElement("div");
    grid.className = "gallery-grid";

    flower.gallery.forEach((url) => {
      const isVideo = /\.(mov|mp4|webm)$/i.test(url);
      if (isVideo) {
        const vid = document.createElement("video");
        vid.src = url;
        vid.className = "gallery-item";
        vid.muted = true;
        vid.defaultMuted = true;
        vid.loop = true;
        vid.autoplay = true;
        vid.playsInline = true;
        grid.appendChild(vid);
      } else {
        const img = document.createElement("img");
        img.src = url;
        img.className = "gallery-item";
        img.alt = flower.month;
        img.loading = "lazy";
        grid.appendChild(img);
      }
    });

    videoBox.appendChild(grid);

    if (flower.audio) {
      currentAudio = new Audio(flower.audio);
      currentAudio.loop = true;
      currentAudio.play().catch((err) => {
        console.warn("No se pudo reproducir el audio automáticamente:", err);
      });
    }
  } else {
    const src = toEmbedUrl(flower.video);
    if (!src) {
      videoBox.innerHTML = `<div style="display:flex;align-items:center;justify-content:center;height:100%;color:#71717a;font-size:0.9rem;text-align:center;padding:1rem;">Agrega el enlace del video para ${flower.month}</div>`;
    } else if (src.includes("youtube.com/embed") || src.includes("player.vimeo.com/video")) {
      const iframe = document.createElement("iframe");
      iframe.src = src;
      iframe.allow = "autoplay; fullscreen; picture-in-picture";
      iframe.allowFullscreen = true;
      videoBox.appendChild(iframe);
    } else {
      const video = document.createElement("video");
      video.src = src;
      video.controls = true;
      video.autoplay = true;
      video.playsInline = true;
      videoBox.appendChild(video);
    }
  }

  videoModal.classList.add("open");
  videoModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  litImg.classList.remove("is-zoomed");
}

function closeModal() {
  stopCurrentAudio();
  videoModal.classList.remove("open");
  videoModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
  videoBox.innerHTML = "";
  videoBox.classList.remove("is-gallery");

  if (watchedFlowers.size >= FLOWERS.length && !allWatched) {
    allWatched = true;
    setTimeout(() => {
      document.body.classList.add("all-watched");
      cursorGlow.style.opacity = "0";
      litImg.style.opacity = "0";
    }, 500);
  }
}

closeModalBtn.addEventListener("click", closeModal);
modalBackdrop.addEventListener("click", closeModal);

cupcakeHotspot.addEventListener("click", async () => {
  document.body.classList.add("cupcake-view");
  cursorGlow.style.opacity = "0";
  litImg.style.opacity = "0";
  litImg.classList.remove("is-zoomed");

  cupcakeTypewriter.textContent = "";
  cupcakeSoloCaption.textContent = "";
  cupcakeNextArrowBtn.classList.remove("is-visible");

  cupcakeIntroScreen.classList.add("is-visible");
  cupcakeIntroScreen.setAttribute("aria-hidden", "false");

  if (cupcakeTyping) return;
  cupcakeTyping = true;
  await new Promise((r) => setTimeout(r, 500));
  await typeText(
    cupcakeTypewriter,
    "Este 2026 estuvo lleno de momentos complicados…",
    50
  );
  await new Promise((r) => setTimeout(r, 400));
  cupcakeNextArrowBtn.classList.add("is-visible");
  cupcakeTyping = false;
});

cupcakeNextArrowBtn.addEventListener("click", async () => {
  cupcakeIntroScreen.classList.remove("is-visible");
  cupcakeIntroScreen.setAttribute("aria-hidden", "true");
  cupcakeSoloScreen.classList.add("is-visible");
  cupcakeSoloScreen.setAttribute("aria-hidden", "false");

  cupcakeSoloCaption.textContent = "";
  await new Promise((r) => setTimeout(r, 450));
  await typeText(
    cupcakeSoloCaption,
    "…aun así hiciste cosas que jamás pensaste hacer.",
    46
  );
});

cupcakeIntroBackBtn.addEventListener("click", () => {
  cupcakeIntroScreen.classList.remove("is-visible");
  cupcakeIntroScreen.setAttribute("aria-hidden", "true");
  document.body.classList.remove("cupcake-view");
});

cupcakeSoloBackBtn.addEventListener("click", () => {
  cupcakeSoloScreen.classList.remove("is-visible");
  cupcakeSoloScreen.setAttribute("aria-hidden", "true");
  cupcakeIntroScreen.classList.add("is-visible");
  cupcakeIntroScreen.setAttribute("aria-hidden", "false");
});

let fwRunning = false;
let fwParticles = [];
let fwRockets = [];
let fwFrameId = null;
let fwSpawnTimer = null;

const FW_COLORS = ["#ffffff", "#ffe5b4", "#ffd166", "#ff7aa2", "#e63946"];

function resizeFwCanvas() {
  fwCanvas.width = window.innerWidth;
  fwCanvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeFwCanvas);
resizeFwCanvas();

function launchRocket() {
  const x = fwCanvas.width * (0.15 + Math.random() * 0.7);
  const targetY = fwCanvas.height * (0.15 + Math.random() * 0.38);
  const color = FW_COLORS[Math.floor(Math.random() * FW_COLORS.length)];
  fwRockets.push({ x, y: fwCanvas.height, vy: -(7 + Math.random() * 3.5), targetY, color });
}

function createBurst(x, y, color) {
  const count = 42 + Math.floor(Math.random() * 24);
  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.2;
    const speed = 1.4 + Math.random() * 3.8;
    fwParticles.push({
      x, y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      alpha: 1,
      decay: 0.012 + Math.random() * 0.012,
      size: 1.5 + Math.random() * 1.8,
      color
    });
  }
}

function animateFireworks() {
  if (!fwRunning) return;
  fwCtx.fillStyle = "rgba(0, 0, 0, 0.18)";
  fwCtx.fillRect(0, 0, fwCanvas.width, fwCanvas.height);

  for (let i = fwRockets.length - 1; i >= 0; i--) {
    const r = fwRockets[i];
    r.y += r.vy;
    fwCtx.beginPath();
    fwCtx.arc(r.x, r.y, 2, 0, Math.PI * 2);
    fwCtx.fillStyle = r.color;
    fwCtx.fill();
    if (r.y <= r.targetY) {
      createBurst(r.x, r.y, r.color);
      fwRockets.splice(i, 1);
    }
  }

  for (let i = fwParticles.length - 1; i >= 0; i--) {
    const p = fwParticles[i];
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.035;
    p.vx *= 0.985;
    p.alpha -= p.decay;
    if (p.alpha <= 0) {
      fwParticles.splice(i, 1);
      continue;
    }
    fwCtx.globalAlpha = p.alpha;
    fwCtx.beginPath();
    fwCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    fwCtx.fillStyle = p.color;
    fwCtx.fill();
  }
  fwCtx.globalAlpha = 1;
  fwFrameId = requestAnimationFrame(animateFireworks);
}

function startFireworks() {
  if (fwRunning) return;
  fwRunning = true;
  resizeFwCanvas();
  fwCtx.clearRect(0, 0, fwCanvas.width, fwCanvas.height);
  launchRocket();
  setTimeout(launchRocket, 450);
  fwSpawnTimer = setInterval(launchRocket, 1100);
  animateFireworks();
}

function stopFireworks() {
  fwRunning = false;
  clearInterval(fwSpawnTimer);
  cancelAnimationFrame(fwFrameId);
  fwParticles = [];
  fwRockets = [];
  fwCtx.clearRect(0, 0, fwCanvas.width, fwCanvas.height);
}

letterHotspot.addEventListener("click", () => {
  letterModal.classList.add("open");
  letterModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
});

function closeLetterModal() {
  letterModal.classList.remove("open");
  letterModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}

if (letterNextArrowBtn) {
  letterNextArrowBtn.addEventListener("click", () => {
    closeLetterModal();
    finalScreen.classList.add("is-visible");
    finalScreen.setAttribute("aria-hidden", "false");
    startFireworks();
  });
}

closeLetterBtn.addEventListener("click", closeLetterModal);
letterBackdrop.addEventListener("click", closeLetterModal);

finalBackBtn.addEventListener("click", () => {
  finalScreen.classList.remove("is-visible");
  finalScreen.setAttribute("aria-hidden", "true");
  stopFireworks();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeModal();
    closeLetterModal();
  }
});
