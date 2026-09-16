const DATA = window.PORTFOLIO_DATA;

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

let galleryState = { project: null, index: 0, mode: "grid" };
let drawerState = { project: null, piece: null, galleryIndex: 0, galleryMode: "carousel" };
let drawerReturnFocus = null;
let activeFilter = "all";
let showAllProjects = false;
let reelState = { active: 0, paused: false, manualPaused: false, hoverPaused: false, timer: null, resumeTimer: null, loopWidth: 0, loopReady: false };
let reelPointerStart = null;
let heroSliderTween = null;
let carouselPointerStart = null;
let carouselSwipeSuppressedUntil = 0;

if ("scrollRestoration" in window.history) {
  window.history.scrollRestoration = "manual";
}

const FILTERS = [
  { id: "all", label: "Todos" },
  { id: "edicion-generacion-ia", label: "Edición + IA" },
  { id: "generacion-imagen-video-ia", label: "Imagen y video IA" },
  { id: "producciones", label: "Producciones" },
];

const PROJECT_PRIORITY = [
  "Kit Merienda Chocolinas Rellenas",
  "Rocklets Pasta Maní",
  "Bon o Bon Supreme",
  "Cofler Extra",
  "BNA Mundial",
  "Alfajor GOAT",
  "Cofler Cups",
  "Coppel México",
  "Colecciones La Nación",
  "Topa",
  "Hogareñas",
  "Cofler Dulce de Leche",
  "Copas Racing",
  "T-Mobile / Bad Bunny",
  "Toddler Cambias",
  "Zurich Hogar Gamer",
  "Poxipol",
  "Arcor Pascuas",
  "Arcor Navidad",
  "Arcor Halloween",
  "Animatic Santa Fe",
  "Animatic Imperial",
  "Animatic Seguros",
  "Cofler Gold",
  "UNICEF",
  "Cofler Obleas Max",
];

const HOME_GRID_PROJECTS = PROJECT_PRIORITY;

const HOME_REEL_PROJECTS = [
  "Bon o Bon Supreme",
  "Cofler Extra",
  "BNA Mundial",
  "Cofler Cups",
  "Colecciones La Nación",
  "Coppel México",
  "Copas Racing",
  "Alfajor GOAT",
  "UNICEF",
  "Poxipol",
  "Cofler Gold",
  "Arcor Navidad",
];

const PROJECT_DETAILS = {
  "Kit Merienda Chocolinas Rellenas": {
    role: "Edición, generación de imágenes y video IA",
    brief: "Spot desarrollado para comunicar el lanzamiento del Kit Merienda de Chocolinas Rellenas en redes sociales, con foco en presentación de producto, ritmo publicitario e impacto visual.",
  },
  "Rocklets Pasta Maní": {
    role: "Edición, generación de imágenes y video IA",
    brief: "Spot desarrollado para comunicar el lanzamiento de Rocklets Pasta Maní en redes sociales, con foco en presentación de producto, ritmo publicitario e impacto visual.",
  },
  "Alfajor GOAT": {
    role: "Edición, generación de imágenes y video IA",
    brief: "Pieza audiovisual para comunicar el lanzamiento de Alfajor GOAT, nuevo producto de Arcor, con foco en presentación de producto, ritmo publicitario e impacto visual.",
  },
  "Animatic Santa Fe": {
    role: "Edición, generación de imágenes y video IA",
    brief: "Animatic desarrollado como parte de un proceso de preproducción. Funciona como una maqueta estructural y visual para presentar una idea de campaña, explorar tono, ritmo y narrativa antes de avanzar hacia una pieza final.",
  },
  "Arcor Halloween": {
    role: "Edición, generación de imágenes y video IA",
    brief: "Piezas desarrolladas para la campaña de Halloween de Arcor, con distintas comunicaciones asociadas a productos y submarcas de la compañía.",
  },
  "Arcor Navidad": {
    role: "Edición, generación de imágenes y video IA",
    brief: "Piezas desarrolladas para la campaña de Navidad de Arcor, con distintas comunicaciones asociadas a productos y submarcas de la compañía.",
  },
  "Arcor Pascuas": {
    role: "Edición, generación de imágenes y video IA",
    brief: "Piezas desarrolladas para la campaña de Pascuas de Arcor, con distintas comunicaciones asociadas a productos y submarcas de la compañía.",
  },
  "Cofler Cups": {
    role: "Edición, generación de imágenes y video IA",
    brief: "Proyecto de lanzamiento para Cofler Cups, enfocado en presentar el nuevo producto con una pieza dinámica, visualmente atractiva y alineada a la comunicación de marca.",
  },
  "Animatic Imperial": {
    role: "Edición, generación de imágenes y video IA",
    brief: "Animatic desarrollado como parte de un proceso de preproducción. Funciona como una maqueta estructural y visual para presentar una idea de campaña, explorar tono, ritmo y narrativa antes de avanzar hacia una pieza final.",
  },
  "Animatic Seguros": {
    role: "Edición, generación de imágenes y video IA",
    brief: "Animatic desarrollado como parte de un proceso de preproducción. Funciona como una maqueta estructural y visual para presentar una idea de campaña, explorar tono, ritmo y narrativa antes de avanzar hacia una pieza final.",
  },
  "Semana de la Dulzura": {
    role: "Edición",
    brief: "Comunicación desarrollada para Arcor en el marco de la Semana de la Dulzura. Fue una de las primeras piezas del equipo trabajadas con herramientas de IA dentro del proceso audiovisual.",
  },
  "Pizza Para Ocho": {
    role: "Producción integral grupal",
    brief: "Trabajo audiovisual realizado en el marco de la materia Iluminación y Cámara II. Fue una producción grupal desarrollada junto a tres compañeros, abordando el proceso completo de realización.",
  },
  "Copas Racing": {
    role: "Asistencia",
    brief: "Registro fotográfico realizado junto al plantel de primera de Racing Club y sus familias con la Copa Sudamericana y la Recopa Sudamericana obtenidas por el club.",
  },
  "Coppel México": {
    role: "Generación de imágenes IA",
    brief: "Serie de imágenes generadas para tiendas físicas de Coppel México, desarrolladas como piezas visuales de campaña y comunicación en punto de venta.",
  },
  "Storyboard Prosegur": {
    role: "Generación de imágenes IA y armado de storyboard",
    brief: "Storyboard desarrollado como parte de un proceso de preproducción. Funciona como una maqueta visual para ordenar la secuencia narrativa, los planos y el tono general antes de avanzar hacia una pieza final.",
  },
  "BNA Mundial": {
    role: "Generación de imágenes y video IA",
    brief: "Sistema de piezas publicitarias desarrollado para Banco Nación en el marco del Mundial 2026, con comunicaciones adaptadas para televisión y redes sociales.",
  },
  "Colecciones La Nación": {
    role: "Generación de imágenes y video IA",
    brief: "Sistema de piezas audiovisuales para Colecciones La Nación, con videos individuales desarrollados para distintas entregas de la sección.",
  },
  "Topa": {
    role: "Asistencia de dirección",
    brief: "Pieza realizada en estudio para Colecciones La Nación, edición Topa, con producción real y trabajo con personas en set.",
  },
  "Hamlet": {
    role: "Generación de imágenes y video IA",
    brief: "Pieza audiovisual desarrollada para Chocolates Hamlet, con foco en producto, presencia visual y comunicación de marca.",
  },
  "Cofler Obleas Max": {
    role: "Generación de imágenes y video IA",
    brief: "Spot para redes desarrollado para comunicar el lanzamiento de Cofler Obleas Max, nuevo producto de la línea Cofler.",
  },
  "Cofler Dulce de Leche": {
    role: "Generación de imágenes y video IA",
    brief: "Spot para redes desarrollado para comunicar el lanzamiento de Cofler Dulce de Leche, nuevo producto de la línea Cofler.",
  },
  "T-Mobile / Bad Bunny": {
    role: "Generación de imágenes y video IA",
    brief: "Spot desarrollado para T-Mobile Puerto Rico en el marco de una gira de Bad Bunny, con una propuesta visual orientada a comunicación digital de marca.",
  },
  "Hogareñas": {
    role: "Generación de imágenes y video IA",
    brief: "Spot publicitario realizado para Arcor Bulgaria, centrado en la presentación de las galletitas Hogareñas Cereal Mix.",
  },
  "Zurich Hogar Gamer": {
    role: "Generación de imágenes y video IA",
    brief: "Spot publicitario desarrollado para Zurich Seguros, con una propuesta visual centrada en el universo de hogar y gaming.",
  },
  "Toddler Cambias": {
    role: "Generación de imágenes y video IA",
    brief: "Pieza desarrollada para la campaña comercial de lanzamiento de Toddler, nueva marca de productos para bebé.",
  },
  "Cofler Gold": {
    role: "Generación de imágenes y video IA",
    brief: "Pieza desarrollada para el lanzamiento de Cofler Gold, con foco en presentación visual, producto y comunicación de marca.",
  },
  "Cofler Extra": {
    role: "Generación de imágenes y video IA",
    brief: "Spot desarrollado para comunicar el lanzamiento de Cofler Extra, nuevo producto de la marca, con versiones pensadas para televisión y redes sociales.",
  },
  "Bon o Bon Supreme": {
    role: "Generación de imágenes y video IA",
    brief: "Spot desarrollado para comunicar el lanzamiento de Bon o Bon Supreme, nuevo producto de la marca, con versiones pensadas para televisión y redes sociales.",
  },
  "Poxipol": {
    role: "Generación de imágenes y video IA",
    brief: "Piezas desarrolladas para Poxipol, con distintas versiones visuales adaptadas a situaciones y locaciones de campaña.",
  },
  "UNICEF": {
    role: "Asistencia y sonido directo",
    brief: "Producciones audiovisuales realizadas para UNICEF en distintos formatos y campañas, incluyendo piezas institucionales, entrevistas y contenidos digitales.",
  },
};

const LANGUAGE_STORAGE_KEY = "portfolio-language";
let currentLanguage = localStorage.getItem(LANGUAGE_STORAGE_KEY) === "en" ? "en" : "es";

const UI_TRANSLATIONS = {
  es: {
    documentTitle: "Ivan Churba | Portfolio Audiovisual",
    metaDescription: "Portfolio audiovisual de Ivan Churba: edición, generación audiovisual, producción, postproducción, sonido y contenido para marcas.",
    brandSubtitle: "Portfolio audiovisual",
    skipWork: "Saltar a proyectos",
    previousImage: "Imagen anterior",
    nextImage: "Imagen siguiente",
    navProjects: "Proyectos",
    navContact: "Contacto",
    heroEyebrow: "Portfolio audiovisual",
    heroLead: "Edición, generación audiovisual, producción, postproducción y sonido para piezas de marca, campañas y contenidos digitales.",
    viewProjects: "Ver proyectos",
    contact: "Contacto",
    interactiveReel: "Reel interactivo",
    choosePiece: "Elegí una pieza",
    previousProject: "Proyecto anterior",
    nextProject: "Proyecto siguiente",
    selectedProjects: "Proyectos seleccionados",
    workIntro: "Una selección de trabajos de edición, generación, imagen, postproducción y piezas audiovisuales para marcas.",
    contactEyebrow: "Contacto",
    contactTitle: "Hablemos de tu próximo proyecto.",
    contactText: "Consultas por piezas audiovisuales, edición, generación audiovisual, producción o sonido directo.",
    writeEmail: "Escribir mail",
    close: "Cerrar",
    roleLabel: "Participación",
    viewDetails: "Ver detalle",
    viewAllProjects: "Ver todos los proyectos",
    showLess: "Ver menos",
    pause: "Pausar",
    resume: "Reanudar",
    fullscreen: "Pantalla completa",
    exitFullscreen: "Salir de pantalla completa",
    openGallery: "Abrir galeria",
    viewGrid: "Ver grilla",
    mainPiece: "Pieza principal",
    singlePiece: "Pieza única",
    youtubePending: "YouTube pendiente",
    pendingYoutubeLink: "Video pendiente de link de YouTube",
    openYoutube: "Abrir en YouTube",
    hidePieces: "Ocultar piezas",
    gallery: "Galería",
    storyboard: "Storyboard",
    video: "Video",
    image: "Imagen",
    pieces: "piezas",
    projects: "proyectos",
    videos: "videos",
    images: "imágenes",
  },
  en: {
    documentTitle: "Ivan Churba | Audiovisual Portfolio",
    metaDescription: "Audiovisual portfolio by Ivan Churba: editing, audiovisual generation, production, post-production, sound, and content for brands.",
    brandSubtitle: "Audiovisual portfolio",
    skipWork: "Skip to projects",
    previousImage: "Previous image",
    nextImage: "Next image",
    navProjects: "Projects",
    navContact: "Contact",
    heroEyebrow: "Audiovisual portfolio",
    heroLead: "Editing, audiovisual generation, production, post-production, and sound for brand pieces, campaigns, and digital content.",
    viewProjects: "View projects",
    contact: "Contact",
    interactiveReel: "Interactive reel",
    choosePiece: "Choose a piece",
    previousProject: "Previous project",
    nextProject: "Next project",
    selectedProjects: "Selected projects",
    workIntro: "A selection of editing, generation, image, post-production, and audiovisual work for brands.",
    contactEyebrow: "Contact",
    contactTitle: "Let's talk about your next project.",
    contactText: "Available for audiovisual pieces, editing, audiovisual generation, production, and location sound.",
    writeEmail: "Write email",
    close: "Close",
    roleLabel: "Role",
    viewDetails: "View details",
    viewAllProjects: "View all projects",
    showLess: "Show less",
    pause: "Pause",
    resume: "Resume",
    fullscreen: "Fullscreen",
    exitFullscreen: "Exit fullscreen",
    openGallery: "Open gallery",
    viewGrid: "View grid",
    mainPiece: "Main piece",
    singlePiece: "Single piece",
    youtubePending: "YouTube pending",
    pendingYoutubeLink: "YouTube link pending",
    openYoutube: "Open on YouTube",
    hidePieces: "Hide pieces",
    gallery: "Gallery",
    storyboard: "Storyboard",
    video: "Video",
    image: "Image",
    pieces: "pieces",
    projects: "projects",
    videos: "videos",
    images: "images",
  },
};

const FILTER_TRANSLATIONS = {
  en: {
    all: "All",
    "edicion-generacion-ia": "Editing + AI",
    "generacion-imagen-video-ia": "AI image & video",
    producciones: "Productions",
  },
};

const SECTION_TRANSLATIONS = {
  en: {
    "Edición + Generación": "Editing + Generation",
    "Generación Imagen y Video IA": "AI Image & Video Generation",
    Producciones: "Productions",
  },
};

const PROJECT_TRANSLATIONS = {
  en: {
    "Kit Merienda Chocolinas Rellenas": "Social media spot developed to launch the Chocolinas Rellenas Snack Kit, with a focus on product presentation, advertising rhythm, and visual impact.",
    "Rocklets Pasta Maní": "Social media spot developed to launch the new Rocklets Peanut Butter product, with a focus on product presentation, advertising rhythm, and visual impact.",
    "Bon o Bon Supreme": "Launch commercial for the new Bon o Bon Supreme, with adaptations produced for both broadcast television and social media platforms.",
    "Cofler Extra": "Launch spot for the new Cofler Extra, featuring dynamic versions tailored for broadcast and social media.",
    "BNA Mundial": "Comprehensive advertising campaign developed for Banco Nación ahead of the 2026 World Cup, optimized for TV and digital channels.",
    "Alfajor GOAT": "High-impact launch video for Arcor's new Alfajor GOAT. The edit focuses on dynamic product presentation, fast-paced rhythm, and strong visual appeal.",
    "Cofler Cups": "Launch campaign tailored to showcase the new Cofler Cups through a highly engaging, visually driven edit that aligns with the brand's core identity.",
    "Coppel México": "Series of AI-generated visuals developed specifically for Coppel México's physical stores, utilized across campaign assets and point-of-sale displays.",
    "Colecciones La Nación": "Audiovisual piece system for Colecciones La Nación, with individual videos developed for different releases within the section.",
    "Topa": "Studio-produced piece for Colecciones La Nación, Topa edition, developed as a live production with people on set.",
    "Hogareñas": "Advertising spot created for Arcor Bulgaria, focused on presenting Hogareñas Cereal Mix cookies.",
    "Cofler Dulce de Leche": "Social media spot created to communicate the launch of Cofler Dulce de Leche, a new product from the Cofler line.",
    "Copas Racing": "Photographic coverage produced with Racing Club's first team and their families, featuring the Copa Sudamericana and Recopa Sudamericana won by the club.",
    "T-Mobile / Bad Bunny": "Spot developed for T-Mobile Puerto Rico around a Bad Bunny tour, with a visual approach designed for digital brand communication.",
    "Toddler Cambias": "Piece developed for the commercial launch campaign of Toddler, a new baby products brand.",
    "Zurich Hogar Gamer": "Advertising spot developed for Zurich Seguros, with a visual concept centered on home and gaming.",
    Poxipol: "Pieces developed for Poxipol, with different visual versions adapted to campaign situations and locations.",
    "Arcor Pascuas": "Pieces developed for Arcor's Easter campaign, with different communications connected to the company's products and sub-brands.",
    "Arcor Navidad": "Pieces developed for Arcor's Christmas campaign, with different communications connected to the company's products and sub-brands.",
    "Arcor Halloween": "Pieces developed for Arcor's Halloween campaign, with different communications connected to the company's products and sub-brands.",
    "Animatic Santa Fe": "Animatic developed as part of a pre-production process. It works as a structural and visual mockup to present a campaign idea, explore tone, rhythm, and narrative before moving toward a final piece.",
    "Animatic Imperial": "Animatic developed as part of a pre-production process. It works as a structural and visual mockup to present a campaign idea, explore tone, rhythm, and narrative before moving toward a final piece.",
    "Animatic Seguros": "Animatic developed as part of a pre-production process. It works as a structural and visual mockup to present a campaign idea, explore tone, rhythm, and narrative before moving toward a final piece.",
    "Cofler Gold": "Piece developed for the launch of Cofler Gold, with a focus on visual presentation, product, and brand communication.",
    UNICEF: "Audiovisual productions created for UNICEF across different formats and campaigns, including institutional pieces, interviews, and digital content.",
    "Cofler Obleas Max": "Social media spot created to communicate the launch of Cofler Obleas Max, a new product from the Cofler line.",
    "Semana de la Dulzura": "Communication piece developed for Arcor around Semana de la Dulzura. It was one of the team's first pieces involving AI tools within the audiovisual process.",
    "Pizza Para Ocho": "Audiovisual project created for the Iluminación y Cámara II course. It was a group production developed with three classmates, covering the full production process.",
    "Storyboard Prosegur": "Storyboard developed as part of a pre-production process. It works as a visual mockup to organize narrative sequence, shots, and general tone before moving toward a final piece.",
    Hamlet: "Audiovisual piece developed for Chocolates Hamlet, with a focus on product, visual presence, and brand communication.",
  },
};

const ROLE_TRANSLATIONS = {
  en: {
    "Edición de video": "Video editing",
    "Generación de imagen IA": "AI image generation",
    "Generación de video IA": "AI video generation",
    Edición: "Editing",
    Asistencia: "Assistance",
    "Asistencia de dirección": "Direction assistance",
    "Sonido directo": "Location sound",
    "Producción integral": "Full production",
    "Producción integral grupal": "Group production",
    "Armado de storyboard": "Storyboard assembly",
    "Contenido audiovisual, edición y postproducción": "Audiovisual content, editing, and post-production",
  },
};

const PIECE_TRANSLATIONS = {
  en: {
    "Pieza principal": "Main piece",
    "Pieza única": "Single piece",
    "Versión 1": "Version 1",
    "Versión 2": "Version 2",
    "PNT Combustible": "Sponsored Segment - Fuel",
    "Promo general": "General promo",
    "Promo Hogar": "Home promo",
    "Promo Supermercado": "Supermarket promo",
    Cerveza: "Beer",
    Dinosaurios: "Dinosaurs",
    Esqueleto: "Skeleton",
    "Moda joven dupla - Fondo claro": "Youth fashion (Couples) - Light background",
    "Moda joven dupla - Fondo amarillo": "Youth fashion (Couples) - Yellow background",
    "Moda joven - Fondo claro": "Youth fashion - Light background",
    "Moda joven - Fondo amarillo": "Youth fashion - Yellow background",
    "Discapacidad - Fondo gris": "Inclusive fashion - Gray background",
    "Discapacidad - Fondo amarillo": "Inclusive fashion - Yellow background",
    "Lencería - Fondo claro": "Lingerie - Light background",
    "Lencería - Fondo amarillo": "Lingerie - Yellow background",
    "Deportivo dupla - Fondo gris": "Sportswear (Couples) - Gray background",
    "Deportivo dupla - Fondo claro": "Sportswear (Couples) - Light background",
    "Mascota - Fondo claro": "Pet - Light background",
    "Mascota - Fondo amarillo": "Pet - Yellow background",
    "Niños - Fondo gris": "Kids - Gray background",
    "Niños - Fondo amarillo": "Kids - Yellow background",
    "Embarazada - Fondo gris": "Pregnancy - Gray background",
    "Embarazada - Fondo amarillo": "Pregnancy - Yellow background",
    "BoB Pascuas": "BoB Easter",
    "Cofler Huevos": "Cofler Eggs",
    "Rocklets Cohete": "Rocklets Rocket",
    Pistachos: "Pistachios",
    Sillon: "Couch",
    "Los Álamos Institucional": "Los Álamos Institutional",
    "Armado Los Álamos": "Los Álamos Setup",
    "Entrevista Sebastián Waisgrais": "Sebastián Waisgrais Interview",
    "00 - Detalle inicial": "00 - Opening detail",
    "01 - Llegada": "01 - Arrival",
    "02 - Interior auto": "02 - Inside the car",
    "03 - Baja del auto": "03 - Getting out of the car",
    "04 - Accion de llegada": "04 - Arrival action",
    "05 - Salida del auto": "05 - Exiting the car",
    "06 - Camara de entrada": "06 - Entrance camera",
    "07 - Plano de transicion": "07 - Transition shot",
    "08 - Ingreso": "08 - Entry",
    "09 - Puerta": "09 - Door",
    "10 - Entra a casa": "10 - Entering the house",
    "11 - Detalle alarma": "11 - Alarm detail",
    "12 - Sentada en living": "12 - Seated in the living room",
    "13 - Living alternativa": "13 - Living room alternate",
    "14 - Interior bolso": "14 - Inside the bag",
    "15 - Interior bolso detalle": "15 - Bag detail",
    "16 - Camara living": "16 - Living room camera",
    "17 - Guarda raqueta": "17 - Putting away the racket",
    "18 - Plano intermedio": "18 - Intermediate shot",
    "19 - Detalle camara": "19 - Camera detail",
    "20 - Salida de casa": "20 - Leaving the house",
    "21 - Auto se va": "21 - Car drives away",
  },
};

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[char]);
}

function uiText(key) {
  return UI_TRANSLATIONS[currentLanguage]?.[key] || UI_TRANSLATIONS.es[key] || key;
}

function translatedFrom(map, key) {
  return currentLanguage === "es" ? key : map[currentLanguage]?.[key] || key;
}

function translateProjectBrief(project) {
  return currentLanguage === "en"
    ? PROJECT_TRANSLATIONS.en[project.title] || projectBrief(project)
    : projectBrief(project);
}

function translateRole(role) {
  return translatedFrom(ROLE_TRANSLATIONS, role);
}

function translatePieceTitle(title) {
  return translatedFrom(PIECE_TRANSLATIONS, title);
}

function translateFilterLabel(filter) {
  return currentLanguage === "en" ? FILTER_TRANSLATIONS.en[filter.id] || filter.label : filter.label;
}

function translateSectionLabel(label) {
  return translatedFrom(SECTION_TRANSLATIONS, label);
}

function setDocumentLanguage() {
  document.documentElement.lang = currentLanguage;
  document.title = uiText("documentTitle");
  const description = document.querySelector("meta[name='description']");
  if (description) description.setAttribute("content", uiText("metaDescription"));
}

function applyStaticTranslations() {
  setDocumentLanguage();
  $$("[data-i18n]").forEach((node) => {
    node.textContent = uiText(node.dataset.i18n);
  });
  $$("[data-i18n-aria-label]").forEach((node) => {
    node.setAttribute("aria-label", uiText(node.dataset.i18nAriaLabel));
  });
  $$("[data-language-option]").forEach((button) => {
    const isActive = button.dataset.languageOption === currentLanguage;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
  const toggle = $('[data-reel-action="toggle"]');
  if (toggle) toggle.textContent = isReelPaused() ? uiText("resume") : uiText("pause");
}

function allProjects() {
  return DATA.sections.flatMap((section) => section.projects.map((project) => ({ ...project, section })));
}

function findProject(title) {
  return allProjects().find((project) => project.title === title);
}

function findProjectById(id) {
  return allProjects().find((project) => projectId(project) === id);
}

function findPiece(id) {
  for (const project of allProjects()) {
    const piece = project.pieces.find((item) => item.id === id);
    if (piece) return { piece, project };
  }
  return null;
}

function projectsByTitle(titles) {
  const projects = allProjects();
  return titles
    .map((title) => projects.find((project) => project.title === title))
    .filter(Boolean);
}

function homeOrderedProjects(projects) {
  const featured = PROJECT_PRIORITY
    .map((title) => projects.find((project) => project.title === title))
    .filter(Boolean);
  const featuredTitles = new Set(featured.map((project) => project.title));
  return [
    ...featured,
    ...projects.filter((project) => !featuredTitles.has(project.title)),
  ];
}

function slug(value) {
  return String(value)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function trackEvent(path, title) {
  if (!window.umami || typeof window.umami.track !== "function") return;
  const eventGroup = path.split("/")[0];
  const eventNames = {
    "project-open": "Project open",
    filter: "Filter click",
    language: "Language change",
    contact: "Contact click",
    "video-play": "Video play",
    "piece-select": "Piece select",
    "gallery-image": "Gallery image",
    "gallery-nav": "Gallery navigation",
    "gallery-fullscreen": "Gallery fullscreen",
    reel: "Reel interaction",
    work: "Work grid interaction",
  };
  window.umami.track(eventNames[eventGroup] || "Portfolio interaction", {
    action: path,
    label: title,
    language: currentLanguage,
  });
  if (eventGroup === "project-open") {
    const projectSlug = path.replace("project-open/", "");
    const projectTitle = title.replace(/^Project open:\s*/, "").replace(/\s+\([^)]+\)$/, "");
    window.umami.track((props) => ({
      ...props,
      url: `/projects/${projectSlug}`,
      title: projectTitle,
    }));
  }
}

function normalizeText(value) {
  return String(value)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

function projectId(project) {
  return slug(`${project.section.slug}-${project.title}`);
}

function imageMarkup(item, className = "media", loading = "lazy") {
  if (item?.preview) {
    return `<img class="${className}" src="${escapeHtml(item.preview)}" alt="${escapeHtml(item.title)}" loading="${escapeHtml(loading)}" decoding="async">`;
  }
  return `<div class="${className} media-placeholder"><span>${escapeHtml(item?.extension || "Media")}</span></div>`;
}

function brandLogoMarkup(project, className = "brand-logo-overlay") {
  if (!project?.brandLogo) return "";
  const variant = ` is-${slug(project.brandLogoAnimation || "spotlight")}`;
  const treatment = project.brandLogoTreatment ? ` treatment-${slug(project.brandLogoTreatment)}` : "";
  const scale = project.brandLogoScale ? ` scale-${slug(project.brandLogoScale)}` : "";
  const align = project.brandLogoAlign ? ` align-${slug(project.brandLogoAlign)}` : "";
  const sliderAlign = project.brandLogoSliderAlign ? ` slider-align-${slug(project.brandLogoSliderAlign)}` : "";
  return `
    <span class="${className}${variant}${treatment}${scale}${align}${sliderAlign}" aria-hidden="true">
      <img src="${escapeHtml(project.brandLogo)}" alt="" loading="lazy" decoding="async">
    </span>
  `;
}

function imageFullMarkup(item, className = "media") {
  const source = item?.full || item?.original || item?.preview;
  if (source) {
    return `<img class="${className}" src="${escapeHtml(source)}" alt="${escapeHtml(item.title)}" loading="lazy">`;
  }
  return imageMarkup(item, className);
}

function videoPosterMarkup(item, className = "video-poster") {
  const isPending = item.provider === "pending-youtube";
  return `
    <button class="${className}${isPending ? " is-pending" : ""}" ${isPending ? "disabled aria-disabled=\"true\"" : `data-load-video="${escapeHtml(item.id)}"`}>
      ${imageMarkup(item, "video-poster-image")}
      <span class="inline-play">${isPending ? uiText("youtubePending") : "Play"}</span>
    </button>
  `;
}

function youtubeEmbedSrc(piece) {
  const params = new URLSearchParams({
    autoplay: "1",
    rel: "0",
    modestbranding: "1",
    playsinline: "1",
  });
  return `${piece.embedUrl}?${params.toString()}`;
}

function youtubeEmbedMarkup(piece) {
  const wrapper = document.createElement("div");
  wrapper.className = "youtube-embed";

  const iframe = document.createElement("iframe");
  iframe.className = "youtube-frame";
  iframe.title = piece.title;
  iframe.loading = "eager";
  iframe.referrerPolicy = "origin";
  iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
  iframe.allowFullscreen = true;
  iframe.src = youtubeEmbedSrc(piece);

  const fallback = document.createElement("a");
  fallback.className = "youtube-fallback";
  fallback.href = piece.youtubeUrl;
  fallback.target = "_blank";
  fallback.rel = "noopener";
  fallback.textContent = uiText("openYoutube");

  wrapper.append(iframe, fallback);
  return wrapper;
}

function mediaMarkup(item, className = "media") {
  return item.type === "video" ? videoPosterMarkup(item, className) : imageMarkup(item, className);
}

function projectType(project) {
  if (project.kind === "gallery") return project.title.toLowerCase().includes("storyboard") ? uiText("storyboard") : uiText("gallery");
  if (project.pieces.length > 1) return `${project.pieces.length} ${uiText("videos")}`;
  return project.main.type === "video" ? uiText("video") : uiText("image");
}

function projectFilterIds(project) {
  return [project.section.slug];
}

function projectSectionLabel(section) {
  if (section.slug === "edicion-generacion-ia") return translateSectionLabel("Edición + Generación");
  if (section.slug === "generacion-imagen-video-ia") return translateSectionLabel("Generación Imagen y Video IA");
  return translateSectionLabel(section.kicker);
}

function projectRole(project) {
  return PROJECT_DETAILS[project.title]?.role || "Contenido audiovisual, edición y postproducción";
}

function roleItems(project) {
  const role = normalizeText(projectRole(project));
  const items = [];

  if (role.includes("edicion")) items.push("Edición de video");
  if (role.includes("generacion de imagen") || role.includes("generacion visual")) items.push("Generación de imagen IA");
  if (role.includes("video ia") || role.includes("generacion de video")) items.push("Generación de video IA");
  if (role.includes("asistencia de direccion")) items.push("Asistencia de dirección");
  else if (role.includes("asistencia")) items.push("Asistencia");
  if (role.includes("sonido directo")) items.push("Sonido directo");
  if (role.includes("produccion integral")) items.push("Producción integral");
  if (role.includes("storyboard")) items.push("Armado de storyboard");
  if (!items.length) items.push(projectRole(project));

  return [...new Set(items)];
}

function roleIcon(role) {
  const normalized = normalizeText(role);
  if (normalized.includes("edicion")) return "✂";
  if (normalized.includes("imagen")) return "◐";
  if (normalized.includes("video")) return "▶";
  if (normalized.includes("sonido")) return "♪";
  if (normalized.includes("asistencia")) return "+";
  if (normalized.includes("produccion")) return "●";
  if (normalized.includes("storyboard")) return "▦";
  return "•";
}

function projectRoleMarkup(project) {
  return `
    <div class="drawer-role">
      <span class="drawer-role-label">${escapeHtml(uiText("roleLabel"))}</span>
      <div class="drawer-role-list">
        ${roleItems(project).map((role) => `
          <span class="drawer-role-chip">
            <span class="drawer-role-icon" aria-hidden="true">${escapeHtml(roleIcon(role))}</span>
            <span>${escapeHtml(translateRole(role))}</span>
          </span>
        `).join("")}
      </div>
    </div>
  `;
}

function projectBrief(project) {
  return PROJECT_DETAILS[project.title]?.brief || project.description;
}

function pieceCountLabel(project) {
  if (project.kind === "gallery") return `${project.pieces.length} ${uiText("images")}`;
  return project.pieces.length > 1 ? `${project.pieces.length} ${uiText("pieces")}` : uiText("singlePiece");
}

function pieceStatusLabel(piece) {
  if (piece.provider === "youtube") return "YouTube";
  if (piece.provider === "pending-youtube") return uiText("youtubePending");
  return `${escapeHtml(piece.extension)} · ${piece.sizeMb} MB`;
}

function viewPiecesLabel(count) {
  return currentLanguage === "en" ? `View ${count} pieces` : `Ver ${count} piezas`;
}

function filteredProjects() {
  const projects = allProjects().filter((project) => activeFilter === "all" || projectFilterIds(project).includes(activeFilter));
  return homeOrderedProjects(projects);
}

function renderHome() {
  renderHeroMontage();
  renderWorkFilters();
  renderWorkGrid();
  renderLegacyHomeSections();
  if ($("#heroMontage")) startReelAutoplay();
}

function renderHeroMontage() {
  const montage = $("#heroMontage");
  if (!montage) return;
  montage.closest(".hero-montage")?.classList.add("is-marquee");
  reelState.loopReady = false;
  reelState.loopWidth = 0;
  const featured = projectsByTitle(HOME_REEL_PROJECTS).filter((project) => project?.main?.preview);
  const fallbackProjects = allProjects().filter((project) => project?.main?.preview && !featured.some((item) => item.title === project.title));
  const projects = [...featured, ...fallbackProjects].slice(0, 12);
  if (!projects.length) return;
  const cards = projects.map((project, index) => `
    <button class="montage-item${project.brandLogo ? " has-brand-logo" : ""}" data-open-project="${escapeHtml(projectId(project))}" style="--card-index:${index}" aria-label="${escapeHtml(project.title)}">
      ${imageMarkup(project.main, "montage-image", "eager")}
      ${brandLogoMarkup(project)}
      <strong>${escapeHtml(project.title)}</strong>
    </button>
  `).join("");
  montage.innerHTML = `
    <div class="montage-viewport" aria-label="${escapeHtml(uiText("selectedProjects"))}">
      <div class="montage-strip">
        <div class="montage-set">${cards}</div>
        <div class="montage-set" aria-hidden="true">${cards}</div>
      </div>
    </div>
  `;
  const toggle = $('[data-reel-action="toggle"]');
  if (toggle) toggle.textContent = isReelPaused() ? uiText("resume") : uiText("pause");
}

function moveReel(direction) {
  const viewport = $(".montage-viewport");
  const card = $(".montage-item", viewport);
  const set = $(".montage-set", viewport);
  if (!viewport || !card || !set) return;
  pauseHeroSlider("temporary");
  const gap = parseFloat(getComputedStyle(set).gap || "0");
  const distance = card.getBoundingClientRect().width + gap;
  if (direction < 0 && reelState.loopWidth && viewport.scrollLeft <= reelState.loopWidth + distance) {
    viewport.scrollLeft += reelState.loopWidth;
  }
  viewport.scrollBy({ left: direction * distance, behavior: "smooth" });
  window.setTimeout(normalizeHeroSliderScroll, 460);
  scheduleReelResume();
}

function startReelAutoplay() {
  setupInfiniteReel();
  if (reelState.timer || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  let lastTime = 0;
  let fractionalScroll = 0;
  const step = (time) => {
    if (!lastTime) lastTime = time;
    const delta = Math.min(time - lastTime, 40);
    lastTime = time;
    const viewport = $(".montage-viewport");
    if (viewport && !isReelPaused() && !document.hidden) {
      // Preserve subpixel movement even when a browser rounds scrollLeft.
      const target = viewport.scrollLeft + fractionalScroll + delta * 0.056;
      viewport.scrollLeft = target;
      fractionalScroll = target - viewport.scrollLeft;
      normalizeHeroSliderScroll();
    } else {
      fractionalScroll = 0;
    }
    reelState.timer = window.requestAnimationFrame(step);
  };
  reelState.timer = window.requestAnimationFrame(step);
}

function initHeroSlider() {
  startReelAutoplay();
}

function pauseHeroSlider(reason = "temporary") {
  if (reason === "manual") reelState.manualPaused = true;
  else if (reason === "hover") reelState.hoverPaused = true;
  else reelState.paused = true;
  $(".hero-montage")?.classList.add("is-paused");
  if (heroSliderTween) heroSliderTween.pause();
}

function resumeHeroSlider(reason = "temporary") {
  if (reason === "manual") reelState.manualPaused = false;
  else if (reason === "hover") reelState.hoverPaused = false;
  reelState.paused = false;
  if (!isReelPaused()) $(".hero-montage")?.classList.remove("is-paused");
  if (heroSliderTween) heroSliderTween.resume();
}

function isReelPaused() {
  return reelState.paused || reelState.manualPaused || reelState.hoverPaused
    || isReelKeyboardFocused()
    || $("#projectDrawer")?.classList.contains("is-open");
}

function isReelKeyboardFocused() {
  return $(".montage-viewport")?.contains(document.activeElement)
    && document.activeElement.matches(":focus-visible");
}

function normalizeHeroSliderScroll() {
  const viewport = $(".montage-viewport");
  if (!viewport || !reelState.loopWidth || isReelKeyboardFocused()) return;
  const loopWidth = reelState.loopWidth;
  if (viewport.scrollLeft >= loopWidth * 2) {
    viewport.scrollLeft -= loopWidth;
  } else if (viewport.scrollLeft < loopWidth) {
    viewport.scrollLeft += loopWidth;
  }
}

function scheduleReelResume() {
  window.clearTimeout(reelState.resumeTimer);
  reelState.resumeTimer = window.setTimeout(() => {
    if (!document.hidden && !reelState.manualPaused && !reelState.hoverPaused) resumeHeroSlider();
  }, 2600);
}

function setupInfiniteReel() {
  const viewport = $(".montage-viewport");
  const strip = $(".montage-strip", viewport);
  const sets = $$(".montage-set", strip);
  if (!viewport || !strip || !sets.length) return;

  while ($$(".montage-set", strip).length < 3) {
    const clone = sets[0].cloneNode(true);
    clone.setAttribute("aria-hidden", "true");
    strip.append(clone);
  }

  const currentSets = $$(".montage-set", strip);
  currentSets.slice(1).forEach(set => $$("button", set).forEach(button => { button.tabIndex = -1; }));
  const firstSet = currentSets[0];
  const secondSet = currentSets[1];
  reelState.loopWidth = firstSet && secondSet
    ? secondSet.getBoundingClientRect().left - firstSet.getBoundingClientRect().left
    : firstSet?.scrollWidth || 0;
  if (!reelState.loopWidth) return;

  if (!reelState.loopReady) {
    viewport.scrollLeft = reelState.loopWidth;
    reelState.loopReady = true;
  }
  if (!viewport.dataset.reelScrollBound) {
    viewport.dataset.reelScrollBound = "true";
    let ticking = false;
    viewport.addEventListener("scroll", () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        normalizeHeroSliderScroll();
        ticking = false;
      });
    }, { passive: true });
  }
}

function initGsapMotion() {
  if (!window.gsap || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  window.gsap.from(".hero-copy > *", {
    y: 18,
    opacity: 0,
    duration: 0.75,
    ease: "power3.out",
    stagger: 0.08,
  });
  window.gsap.from(".hero-montage", {
    y: 18,
    opacity: 0,
    scale: 0.985,
    duration: 0.85,
    ease: "power3.out",
    delay: 0.12,
  });
}

function renderWorkFilters() {
  const root = $("#workFilters");
  if (!root) return;
  root.innerHTML = FILTERS.filter((filter) => !filter.hidden).map((filter) => `
    <button class="filter-chip${filter.id === activeFilter ? " is-active" : ""}" data-filter="${filter.id}" aria-pressed="${filter.id === activeFilter}" aria-controls="workGrid">
      ${escapeHtml(translateFilterLabel(filter))}
    </button>
  `).join("");
}

function renderWorkGrid() {
  const grid = $("#workGrid");
  if (!grid) return;
  const projects = filteredProjects();
  const visibleProjects = showAllProjects ? projects : projects.slice(0, 6);
  grid.innerHTML = visibleProjects.map((project, index) => `
    <button class="work-card reveal is-visible${project.brandLogo ? " has-brand-logo" : ""}" data-open-project="${escapeHtml(projectId(project))}" style="--delay:${index * 24}ms">
      <span class="work-thumb">
        ${imageMarkup({ ...project.main, title: project.title }, "work-image")}
        ${brandLogoMarkup(project)}
        <span class="work-hover-label">${escapeHtml(uiText("viewDetails"))}</span>
      </span>
      <span class="work-card-copy">
        <strong>${escapeHtml(project.title)}</strong>
        <span class="work-meta">${escapeHtml(projectSectionLabel(project.section))} · ${escapeHtml(projectType(project))}</span>
        <span>${escapeHtml(pieceCountLabel(project))}</span>
      </span>
    </button>
  `).join("");
  const status = $("#workStatus");
  if (status) status.textContent = currentLanguage === "en"
    ? `${visibleProjects.length} of ${projects.length} projects`
    : `${visibleProjects.length} de ${projects.length} proyectos`;
  $("#workToggle")?.remove();
  if (projects.length > 6) {
    grid.insertAdjacentHTML("afterend", `
      <div class="work-toggle" id="workToggle">
        <button class="button secondary" data-toggle-work aria-expanded="${showAllProjects}" aria-controls="workGrid">
          ${showAllProjects ? uiText("showLess") : `${uiText("viewAllProjects")} (${projects.length})`}
        </button>
      </div>
    `);
  }
}

function transitionWorkGrid(renderFn) {
  const grid = $("#workGrid");
  if (!grid || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    renderFn();
    return;
  }
  grid.classList.add("is-filtering");
  window.setTimeout(() => {
    renderFn();
    window.requestAnimationFrame(() => {
      grid.classList.remove("is-filtering");
    });
  }, 150);
}

function renderLegacyHomeSections() {
  const sectionsNode = $("#homeSections");
  if (!sectionsNode) return;
  sectionsNode.innerHTML = DATA.sections.map((section) => {
    const visualProject = section.projects.find((project) => project.main.preview) || section.projects[0];
    return `
      <a class="section-card reveal" href="${escapeHtml(section.href)}" style="--accent:${section.accent}">
        <div class="section-thumb">${imageMarkup(visualProject.main, "section-media")}</div>
        <div class="section-card-copy">
          <p class="eyebrow">${escapeHtml(projectSectionLabel(section))}</p>
          <h3>${escapeHtml(projectSectionLabel(section))}</h3>
          <span>${section.projects.length} ${escapeHtml(uiText("projects"))}</span>
        </div>
      </a>
    `;
  }).join("");
}

function galleryProjectCard(project, section) {
  return `
    <article class="project-card gallery-project reveal" style="--accent:${section.accent}">
      <a class="project-cover" href="${escapeHtml(project.galleryHref)}">
        ${imageMarkup(project.main, "project-media")}
        <span class="play-badge">${escapeHtml(uiText("openGallery"))}</span>
      </a>
      <div class="project-content">
        <p class="eyebrow">${escapeHtml(projectType(project))}</p>
        <h2>${escapeHtml(project.title)}</h2>
        <p>${escapeHtml(translateProjectBrief(project))}</p>
        <div class="project-actions">
          <a class="text-button" href="${escapeHtml(project.galleryHref)}">${escapeHtml(uiText("viewGrid"))}</a>
          <span class="micro-meta">${project.pieces.length} ${escapeHtml(uiText("images"))}</span>
        </div>
      </div>
    </article>
  `;
}

function videoProjectCard(project, section) {
  const hasMany = project.pieces.length > 1;
  const pieces = project.pieces.map((piece) => `
    <li class="piece-row video-piece">
      <div class="piece-video-wrap">${videoPosterMarkup(piece, "piece-video-poster")}</div>
      <div class="piece-copy">
        <strong>${escapeHtml(translatePieceTitle(piece.title))}</strong>
        <span>${pieceStatusLabel(piece)}</span>
      </div>
    </li>
  `).join("");

  return `
    <article class="project-card reveal" style="--accent:${section.accent}">
      <div class="project-cover video-cover">${videoPosterMarkup(project.main, "project-video-poster")}</div>
      <div class="project-content">
        <p class="eyebrow">${escapeHtml(projectType(project))}</p>
        <h2>${escapeHtml(project.title)}</h2>
        <p>${escapeHtml(translateProjectBrief(project))}</p>
        <div class="project-actions">
          ${hasMany ? `<button class="text-button muted" data-toggle-project>${escapeHtml(viewPiecesLabel(project.pieces.length))}</button>` : `<span class="micro-meta">${escapeHtml(uiText("mainPiece"))}</span>`}
        </div>
      </div>
      ${hasMany ? `<div class="pieces-panel" hidden><ul>${pieces}</ul></div>` : ""}
    </article>
  `;
}

function projectCard(project, section) {
  return project.kind === "gallery" ? galleryProjectCard(project, section) : videoProjectCard(project, section);
}

function renderSectionPage() {
  const slugValue = document.body.dataset.section;
  const section = DATA.sections.find((item) => item.slug === slugValue);
  if (!section) return;

  document.documentElement.style.setProperty("--page-accent", section.accent);
  $("#sectionHero").innerHTML = `
    <div>
      <p class="eyebrow">${escapeHtml(section.kicker)}</p>
      <h1>${escapeHtml(projectSectionLabel(section))}</h1>
    </div>
    <p>${escapeHtml(section.description)}</p>
  `;
  $("#projectCount").textContent = `${section.projects.length} ${uiText("projects")}`;
  $("#projectsGrid").innerHTML = section.projects.map((project) => projectCard(project, section)).join("");
}

function renderGalleryPage() {
  const projectTitle = document.body.dataset.project;
  const project = findProject(projectTitle);
  if (!project) return;

  galleryState = { project, index: 0, mode: "grid" };
  $("#galleryHero").innerHTML = `
    <div>
      <p class="eyebrow">Galería</p>
      <h1>${escapeHtml(project.title)}</h1>
    </div>
    <p>${escapeHtml(translateProjectBrief(project))} ${project.pieces.length} ${uiText("images")}.</p>
  `;
  renderGallery();
}

function renderGallery() {
  const root = $("#galleryRoot");
  const { project, index, mode } = galleryState;
  if (!root || !project) return;

  $("[data-gallery-mode='grid']")?.classList.toggle("muted", mode !== "grid");
  $("[data-gallery-mode='carousel']")?.classList.toggle("muted", mode !== "carousel");

  if (mode === "carousel") {
    const piece = project.pieces[index];
    root.innerHTML = carouselMarkup(project, piece, index, "");
    return;
  }

  root.innerHTML = galleryGridMarkup(project, "data-gallery-index");
}

function galleryGridMarkup(project, indexAttribute) {
  return `
    <div class="gallery-grid">
      ${project.pieces.map((piece, pieceIndex) => `
        <button class="gallery-tile reveal is-visible" ${indexAttribute}="${pieceIndex}">
          ${imageMarkup(piece, "gallery-image")}
          <span>${escapeHtml(translatePieceTitle(piece.title))}</span>
        </button>
      `).join("")}
    </div>
  `;
}

function carouselMarkup(project, piece, index, prefix = "") {
  return `
    <div class="carousel-view" data-carousel-scope="${prefix ? "drawer" : "page"}">
      <button class="carousel-nav carousel-nav-prev" data-${prefix}carousel-prev aria-label="${escapeHtml(uiText("previousProject"))}">‹</button>
      <figure class="carousel-frame">
        ${imageFullMarkup(piece, "carousel-image")}
        <figcaption>
          <span>${escapeHtml(translatePieceTitle(piece.title))}</span>
          <span>${index + 1} / ${project.pieces.length}</span>
        </figcaption>
      </figure>
      <button class="carousel-nav carousel-nav-next" data-${prefix}carousel-next aria-label="${escapeHtml(uiText("nextProject"))}">›</button>
      <button class="carousel-fullscreen" data-carousel-fullscreen>${escapeHtml(uiText("fullscreen"))}</button>
    </div>
  `;
}

function closeCarouselFullscreen() {
  $(".carousel-view.is-fallback-fullscreen")?.classList.remove("is-fallback-fullscreen");
  $("#projectDrawer")?.classList.remove("is-gallery-fullscreen");
  const drawerFullscreen = $("#projectDrawer [data-carousel-fullscreen]");
  if (drawerFullscreen) drawerFullscreen.textContent = uiText("fullscreen");
  if (document.fullscreenElement && document.exitFullscreen) {
    document.exitFullscreen().catch(() => {});
  } else if (document.webkitFullscreenElement && document.webkitExitFullscreen) {
    document.webkitExitFullscreen();
  }
}

function openProject(project) {
  drawerReturnFocus = document.activeElement;
  drawerState = {
    project,
    piece: project.main,
    galleryIndex: 0,
    galleryMode: project.kind === "gallery" ? "carousel" : "video",
  };
  renderProjectDrawer();
  $("#projectDrawer")?.classList.add("is-open");
  $("#projectDrawer")?.setAttribute("aria-hidden", "false");
  document.body.classList.add("drawer-open");
  $("#projectDrawer").inert = false;
  $$("body > header, body > main, body > .skip-link").forEach(node => { node.inert = true; });
  $("#projectDrawer .drawer-close")?.focus({ preventScroll: true });
  scrollDrawerToTop();
}

function closeProjectDrawer() {
  const drawer = $("#projectDrawer");
  if (!drawer) return;
  drawer.classList.remove("is-open");
  drawer.classList.remove("is-gallery-fullscreen");
  document.body.classList.remove("drawer-open");
  drawer.inert = true;
  $$("body > header, body > main, body > .skip-link").forEach(node => { node.inert = false; });
  drawerReturnFocus?.focus({ preventScroll: true });
  drawer.setAttribute("aria-hidden", "true");
  drawerState.project = null;
  const body = $("#drawerBody");
  if (body) body.innerHTML = "";
}

function renderProjectDrawer() {
  const body = $("#drawerBody");
  const { project } = drawerState;
  if (!body || !project) return;
  const isGallery = project.kind === "gallery";
  body.className = `drawer-body${isGallery ? " is-gallery-drawer" : ""}${project.pieces.length > 1 ? " has-related" : " is-single"}`;
  body.innerHTML = `
    <div class="drawer-feature">
      <div class="drawer-heading">
        <p class="eyebrow">${escapeHtml(projectSectionLabel(project.section))} · ${escapeHtml(projectType(project))}</p>
        <div class="drawer-title-row">
          <h2 id="drawerTitle">${escapeHtml(project.title)}</h2>
        </div>
      </div>
      <div class="drawer-context">
        ${projectRoleMarkup(project)}
      </div>
      <div class="drawer-stage">
        <div class="drawer-media" id="drawerMedia">
          ${isGallery ? drawerGalleryFeaturedMarkup() : drawerVideoMarkup(project, drawerState.piece)}
        </div>
        <p class="drawer-brief drawer-brief-below">${escapeHtml(translateProjectBrief(project))}</p>
        <div class="drawer-related">
          ${isGallery ? drawerGalleryMarkup() : project.pieces.length > 1 ? drawerPieceListMarkup(project) : ""}
        </div>
      </div>
    </div>
  `;
  bindDrawerMediaLoad();
  syncDrawerRelatedHeight();
}

function scrollDrawerToTop() {
  window.requestAnimationFrame(() => {
    const panel = $("#projectDrawer .drawer-panel");
    const body = $("#drawerBody");
    panel?.scrollTo({ top: 0, behavior: "auto" });
    body?.scrollTo?.({ top: 0, behavior: "auto" });
  });
}

function syncDrawerRelatedHeight() {
  window.requestAnimationFrame(() => {
    const body = $("#drawerBody");
    const galleryImage = $("#drawerMedia .carousel-image");
    const media = $("#drawerMedia .drawer-video-frame") || galleryImage || $("#drawerMedia .carousel-frame");
    if (!body || !media) return;
    const stage = $(".drawer-stage");
    const brief = $(".drawer-brief-below");
    const stageTop = stage?.getBoundingClientRect().top || media.getBoundingClientRect().top;
    const briefHeight = body.classList.contains("is-gallery-drawer") ? (brief?.getBoundingClientRect().height || 0) : 0;
    const galleryViewportHeight = Math.max(320, Math.min(window.innerHeight - stageTop - briefHeight - 28, window.innerHeight * 0.72));
    if (body.classList.contains("is-gallery-drawer")) {
      body.style.setProperty("--drawer-gallery-viewer-height", `${galleryViewportHeight}px`);
    }
    const height = body.classList.contains("is-gallery-drawer") ? galleryViewportHeight : media.getBoundingClientRect().height;
    if (height > 0) body.style.setProperty("--drawer-media-height", `${height}px`);
    if (body.classList.contains("is-gallery-drawer") && galleryImage) {
      const ratio = galleryImage.naturalWidth && galleryImage.naturalHeight
        ? galleryImage.naturalWidth / galleryImage.naturalHeight
        : 16 / 9;
      const usableHeight = Math.max(height, 320);
      const viewportCap = Math.max(520, window.innerWidth * 0.62);
      const minWidth = ratio < 1.15 ? 420 : 560;
      const galleryWidth = Math.min(Math.max(usableHeight * ratio, minWidth), viewportCap);
      body.style.setProperty("--drawer-gallery-width", `${galleryWidth}px`);
      body.style.setProperty("--drawer-gallery-stage-width", `${galleryWidth + 92}px`);
    }
  });
}

function bindDrawerMediaLoad() {
  const image = $("#drawerMedia .carousel-image");
  if (image) image.onload = syncDrawerRelatedHeight;
}

function renderProjectDrawerAtTop() {
  renderProjectDrawer();
  scrollDrawerToTop();
}

function drawerVideoMarkup(project, piece) {
  return `
    <div class="drawer-video-frame">
      ${videoPosterMarkup(piece, "drawer-video-poster")}
    </div>
    <div class="drawer-piece-meta">
      <strong>${escapeHtml(translatePieceTitle(piece.title))}</strong>
      <span>${piece.provider === "pending-youtube" ? escapeHtml(uiText("pendingYoutubeLink")) : escapeHtml(pieceCountLabel(project))}</span>
    </div>
  `;
}

function drawerPieceListMarkup(project) {
  return `
    <div class="drawer-pieces" aria-label="${escapeHtml(uiText("pieces"))}">
      ${project.pieces.map((piece) => `
        <button class="drawer-piece${piece.id === drawerState.piece.id ? " is-active" : ""}" data-select-piece="${escapeHtml(piece.id)}">
          ${imageMarkup(piece, "drawer-piece-image")}
          <span>${escapeHtml(translatePieceTitle(piece.title))}</span>
        </button>
      `).join("")}
    </div>
  `;
}

function drawerGalleryFeaturedMarkup() {
  const { project, galleryIndex } = drawerState;
  const piece = project.pieces[galleryIndex] || project.main;
  return `
    <div class="drawer-carousel" data-carousel-scope="drawer">
      <button class="carousel-nav carousel-nav-prev" data-drawer-carousel-prev aria-label="${escapeHtml(uiText("previousImage"))}">‹</button>
      <figure class="carousel-frame">
        ${imageFullMarkup(piece, "carousel-image")}
        <figcaption>
          <span>${escapeHtml(translatePieceTitle(piece.title))}</span>
          <span>${galleryIndex + 1} / ${project.pieces.length}</span>
        </figcaption>
      </figure>
      <button class="carousel-nav carousel-nav-next" data-drawer-carousel-next aria-label="${escapeHtml(uiText("nextImage"))}">›</button>
      <button class="gallery-fullscreen-close" data-gallery-fullscreen-close aria-label="${escapeHtml(uiText("exitFullscreen"))}">×</button>
      <button class="carousel-fullscreen" data-carousel-fullscreen>${escapeHtml(uiText("fullscreen"))}</button>
    </div>
  `;
}

function drawerGalleryMarkup() {
  const { project, galleryIndex } = drawerState;
  return `
    <div class="drawer-thumb-strip" aria-label="Miniaturas de la galeria">
      ${project.pieces.map((piece, pieceIndex) => `
        <button class="drawer-thumb${pieceIndex === galleryIndex ? " is-active" : ""}" data-drawer-gallery-index="${pieceIndex}" aria-label="${escapeHtml(uiText("viewDetails"))}: ${escapeHtml(translatePieceTitle(piece.title))}">
          ${imageMarkup(piece, "drawer-thumb-image")}
          <span>${escapeHtml(translatePieceTitle(piece.title))}</span>
        </button>
      `).join("")}
    </div>
  `;
}

function setDrawerGalleryIndex(index) {
  const project = drawerState.project;
  if (!project?.pieces?.length) return;
  drawerState.galleryIndex = (index + project.pieces.length) % project.pieces.length;
  const piece = project.pieces[drawerState.galleryIndex];
  const image = $("#drawerMedia .carousel-image");
  const title = $("#drawerMedia .carousel-frame figcaption span:first-child");
  const count = $("#drawerMedia .carousel-frame figcaption span:last-child");
  const fullscreen = $("#drawerMedia [data-carousel-fullscreen]");
  if (!image || !title || !count) {
    renderProjectDrawer();
    return;
  }
  image.src = piece.full || piece.original || piece.preview || "";
  image.alt = piece.title;
  image.onload = syncDrawerRelatedHeight;
  title.textContent = translatePieceTitle(piece.title);
  count.textContent = `${drawerState.galleryIndex + 1} / ${project.pieces.length}`;
  if (fullscreen && $("#projectDrawer")?.classList.contains("is-gallery-fullscreen")) {
    fullscreen.textContent = uiText("exitFullscreen");
  }
  $$(".drawer-thumb").forEach((thumb) => {
    thumb.classList.toggle("is-active", Number(thumb.dataset.drawerGalleryIndex) === drawerState.galleryIndex);
  });
  $(`.drawer-thumb[data-drawer-gallery-index="${drawerState.galleryIndex}"]`)?.scrollIntoView({
    behavior: "smooth",
    inline: "center",
    block: "nearest",
  });
  syncDrawerRelatedHeight();
}

function setPageGalleryIndex(index) {
  const project = galleryState.project;
  if (!project?.pieces?.length) return;
  galleryState.index = (index + project.pieces.length) % project.pieces.length;
  renderGallery();
}

function setLanguage(language) {
  if (!["es", "en"].includes(language) || currentLanguage === language) return;
  currentLanguage = language;
  localStorage.setItem(LANGUAGE_STORAGE_KEY, currentLanguage);
  applyStaticTranslations();
  renderHome();
  renderSectionPage();
  renderGalleryPage();
  if ($("#projectDrawer")?.classList.contains("is-open")) renderProjectDrawer();
  applyStaticTranslations();
  setupInfiniteReel();
  syncDrawerRelatedHeight();
}

function bindInteractions() {
  const heroMontage = $("#heroMontage")?.closest(".hero-montage");
  if (heroMontage) {
    heroMontage.addEventListener("mouseenter", () => pauseHeroSlider("hover"));
    heroMontage.addEventListener("mouseleave", () => {
      resumeHeroSlider("hover");
    });
    heroMontage.addEventListener("pointerdown", (event) => {
      reelPointerStart = { x: event.clientX, y: event.clientY };
      pauseHeroSlider("temporary");
    });
    heroMontage.addEventListener("pointerup", (event) => {
      if (!reelPointerStart) return;
      const deltaX = event.clientX - reelPointerStart.x;
      const deltaY = event.clientY - reelPointerStart.y;
      reelPointerStart = null;
      if (Math.abs(deltaX) < 42 || Math.abs(deltaX) < Math.abs(deltaY)) {
        scheduleReelResume();
        return;
      }
      moveReel(deltaX < 0 ? 1 : -1);
    });
    heroMontage.addEventListener("pointercancel", () => {
      reelPointerStart = null;
      scheduleReelResume();
    });
  }

  let resizeTimer = null;
  window.addEventListener("resize", () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      reelState.loopReady = false;
      setupInfiniteReel();
      initHeroSlider();
    }, 180);
  });

  document.addEventListener("click", (event) => {
    const reelAction = event.target.closest("[data-reel-action]");
    if (reelAction) {
      const action = reelAction.dataset.reelAction;
      trackEvent(`reel/${action}`, `Reel: ${action}`);
      if (action === "prev") {
        reelState.paused = true;
        moveReel(-1);
      }
      if (action === "next") {
        reelState.paused = true;
        moveReel(1);
      }
      if (action === "toggle") {
        window.clearTimeout(reelState.resumeTimer);
        if (reelState.manualPaused) resumeHeroSlider("manual");
        else pauseHeroSlider("manual");
        const toggle = $('[data-reel-action="toggle"]');
        if (toggle) toggle.textContent = reelState.manualPaused ? uiText("resume") : uiText("pause");
      }
      return;
    }

    const languageButton = event.target.closest("[data-language-option]");
    if (languageButton) {
      const language = languageButton.dataset.languageOption;
      if (language !== currentLanguage) trackEvent(`language/${language}`, `Language: ${language.toUpperCase()}`);
      setLanguage(language);
      return;
    }

    const mailLink = event.target.closest("a[href^='mailto:']");
    if (mailLink) {
      trackEvent("contact/email", "Contact: email click");
      return;
    }

    const openButton = event.target.closest("[data-open-project]");
    if (openButton) {
      const project = findProjectById(openButton.dataset.openProject);
      if (project) {
        const source = openButton.closest(".montage-item") ? "reel" : openButton.closest(".work-card") ? "work-grid" : "other";
        trackEvent(`project-open/${slug(project.title)}`, `Project open: ${project.title} (${source})`);
        openProject(project);
      }
      return;
    }

    const closeButton = event.target.closest("[data-close-project]");
    if (closeButton) {
      closeProjectDrawer();
      return;
    }

    const filterButton = event.target.closest("[data-filter]");
    if (filterButton) {
      activeFilter = filterButton.dataset.filter;
      const filter = FILTERS.find((item) => item.id === activeFilter);
      trackEvent(`filter/${activeFilter}`, `Filter: ${filter ? translateFilterLabel(filter) : activeFilter}`);
      showAllProjects = false;
      renderWorkFilters();
      $(`[data-filter="${activeFilter}"]`)?.focus({ preventScroll: true });
      transitionWorkGrid(renderWorkGrid);
      window.requestAnimationFrame(() => {
        $("#work")?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
      return;
    }

    const workToggle = event.target.closest("[data-toggle-work]");
    if (workToggle) {
      showAllProjects = !showAllProjects;
      trackEvent(`work/${showAllProjects ? "view-all" : "show-less"}`, showAllProjects ? "View all projects" : "Show less projects");
      transitionWorkGrid(() => {
        renderWorkGrid();
        if (showAllProjects) $("#workGrid .work-card:nth-child(7)")?.focus({ preventScroll: true });
        else $("[data-toggle-work]")?.focus({ preventScroll: true });
      });
      if (!showAllProjects) $("#work")?.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }

    const selectPiece = event.target.closest("[data-select-piece]");
    if (selectPiece) {
      const found = findPiece(selectPiece.dataset.selectPiece);
      if (!found || !drawerState.project) return;
      drawerState.piece = found.piece;
      trackEvent(`piece-select/${slug(drawerState.project.title)}/${slug(found.piece.title)}`, `Piece select: ${drawerState.project.title} / ${found.piece.title}`);
      const media = $("#drawerMedia");
      if (media && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        media.classList.add("is-switching");
        window.setTimeout(renderProjectDrawerAtTop, 130);
      } else {
        renderProjectDrawerAtTop();
      }
      return;
    }

    const drawerGalleryMode = event.target.closest("[data-drawer-gallery-mode]");
    if (drawerGalleryMode) {
      drawerState.galleryMode = "carousel";
      return;
    }

    const drawerTile = event.target.closest("[data-drawer-gallery-index]");
    if (drawerTile) {
      setDrawerGalleryIndex(Number(drawerTile.dataset.drawerGalleryIndex));
      if (drawerState.project) {
        const piece = drawerState.project.pieces[drawerState.galleryIndex];
        if (piece) trackEvent(`gallery-image/${slug(drawerState.project.title)}/${slug(piece.title)}`, `Gallery image: ${drawerState.project.title} / ${piece.title}`);
      }
      return;
    }

    if (event.target.closest("[data-drawer-carousel-prev]")) {
      setDrawerGalleryIndex(drawerState.galleryIndex - 1);
      if (drawerState.project) trackEvent(`gallery-nav/${slug(drawerState.project.title)}/prev`, `Gallery nav: ${drawerState.project.title} / prev`);
      return;
    }

    if (event.target.closest("[data-drawer-carousel-next]")) {
      setDrawerGalleryIndex(drawerState.galleryIndex + 1);
      if (drawerState.project) trackEvent(`gallery-nav/${slug(drawerState.project.title)}/next`, `Gallery nav: ${drawerState.project.title} / next`);
      return;
    }

    if (event.target.closest("[data-gallery-fullscreen-close]")) {
      if (drawerState.project?.kind === "gallery") {
        trackEvent(`gallery-fullscreen/${slug(drawerState.project.title)}/close`, `Gallery fullscreen: ${drawerState.project.title} / close`);
      }
      closeCarouselFullscreen();
      return;
    }

    const videoButton = event.target.closest("[data-load-video]");
    if (videoButton) {
      const found = findPiece(videoButton.dataset.loadVideo);
      if (!found) return;
      const { piece } = found;
      if (piece.provider === "pending-youtube") return;
      trackEvent(`video-play/${slug(found.project.title)}/${slug(piece.title)}`, `Video play: ${found.project.title} / ${piece.title}`);
      if (piece.provider === "youtube") {
        videoButton.replaceWith(youtubeEmbedMarkup(piece));
      } else {
        const video = document.createElement("video");
        video.className = "loaded-video";
        video.controls = true;
        video.playsInline = true;
        video.preload = "metadata";
        video.poster = piece.preview || "";
        video.src = piece.original;
        videoButton.replaceWith(video);
        video.play().catch(() => {});
      }
      return;
    }

    const toggle = event.target.closest("[data-toggle-project]");
    if (toggle) {
      const card = toggle.closest(".project-card");
      const panel = $(".pieces-panel", card);
      const isHidden = panel.hasAttribute("hidden");
      panel.toggleAttribute("hidden", !isHidden);
      card.classList.toggle("is-open", isHidden);
      toggle.textContent = isHidden ? uiText("hidePieces") : viewPiecesLabel($$(".piece-row", panel).length);
      return;
    }

    const modeButton = event.target.closest("[data-gallery-mode]");
    if (modeButton) {
      galleryState.mode = modeButton.dataset.galleryMode;
      renderGallery();
      return;
    }

    const tile = event.target.closest("[data-gallery-index]");
    if (tile) {
      galleryState.index = Number(tile.dataset.galleryIndex);
      galleryState.mode = "carousel";
      if (galleryState.project) {
        const piece = galleryState.project.pieces[galleryState.index];
        if (piece) trackEvent(`gallery-image/${slug(galleryState.project.title)}/${slug(piece.title)}`, `Gallery image: ${galleryState.project.title} / ${piece.title}`);
      }
      renderGallery();
      return;
    }

    if (event.target.closest("[data-carousel-prev]")) {
      setPageGalleryIndex(galleryState.index - 1);
      if (galleryState.project) trackEvent(`gallery-nav/${slug(galleryState.project.title)}/prev`, `Gallery nav: ${galleryState.project.title} / prev`);
      return;
    }

    if (event.target.closest("[data-carousel-next]")) {
      setPageGalleryIndex(galleryState.index + 1);
      if (galleryState.project) trackEvent(`gallery-nav/${slug(galleryState.project.title)}/next`, `Gallery nav: ${galleryState.project.title} / next`);
      return;
    }

    const drawerGalleryFrame = event.target.closest("#projectDrawer .drawer-carousel .carousel-frame");
    if (drawerGalleryFrame && drawerState.project?.kind === "gallery" && Date.now() > carouselSwipeSuppressedUntil) {
      $("#projectDrawer")?.classList.add("is-gallery-fullscreen");
      const fullscreen = $("#projectDrawer [data-carousel-fullscreen]");
      if (fullscreen) fullscreen.textContent = uiText("exitFullscreen");
      trackEvent(`gallery-fullscreen/${slug(drawerState.project.title)}/open`, `Gallery fullscreen: ${drawerState.project.title} / open`);
      return;
    }

    if (event.target.closest("[data-carousel-fullscreen]")) {
      const drawer = $("#projectDrawer");
      if (drawer?.classList.contains("is-open") && drawerState.project?.kind === "gallery") {
        const isFullscreen = drawer.classList.toggle("is-gallery-fullscreen");
        event.target.textContent = isFullscreen ? uiText("exitFullscreen") : uiText("fullscreen");
        trackEvent(`gallery-fullscreen/${slug(drawerState.project.title)}/${isFullscreen ? "open" : "close"}`, `Gallery fullscreen: ${drawerState.project.title} / ${isFullscreen ? "open" : "close"}`);
        return;
      }
      const view = event.target.closest(".carousel-view") || $(".carousel-view");
      if (document.fullscreenElement || document.webkitFullscreenElement || view?.classList.contains("is-fallback-fullscreen")) {
        if (galleryState.project) trackEvent(`gallery-fullscreen/${slug(galleryState.project.title)}/close`, `Gallery fullscreen: ${galleryState.project.title} / close`);
        closeCarouselFullscreen();
        return;
      }
      if (document.fullscreenEnabled === true && view?.requestFullscreen) {
        view.requestFullscreen().catch(() => view?.classList.add("is-fallback-fullscreen"));
      } else if (document.webkitFullscreenEnabled === true && view?.webkitRequestFullscreen) {
        view.webkitRequestFullscreen();
      } else {
        view?.classList.add("is-fallback-fullscreen");
      }
      if (galleryState.project) trackEvent(`gallery-fullscreen/${slug(galleryState.project.title)}/open`, `Gallery fullscreen: ${galleryState.project.title} / open`);
    }
  });

  document.addEventListener("pointerdown", (event) => {
    const view = event.target.closest(".carousel-view, .drawer-carousel");
    if (!view) return;
    carouselPointerStart = { x: event.clientX, y: event.clientY, scope: view.dataset.carouselScope };
  });

  document.addEventListener("pointerup", (event) => {
    if (!carouselPointerStart) return;
    const deltaX = event.clientX - carouselPointerStart.x;
    const deltaY = event.clientY - carouselPointerStart.y;
    const scope = carouselPointerStart.scope;
    carouselPointerStart = null;
    if (Math.abs(deltaX) < 42 || Math.abs(deltaX) < Math.abs(deltaY)) return;
    carouselSwipeSuppressedUntil = Date.now() + 350;
    if (scope === "drawer" && drawerState.project?.kind === "gallery") {
      setDrawerGalleryIndex(drawerState.galleryIndex + (deltaX < 0 ? 1 : -1));
      return;
    }
    if (galleryState.project && galleryState.mode === "carousel") {
      setPageGalleryIndex(galleryState.index + (deltaX < 0 ? 1 : -1));
    }
  });

  document.addEventListener("pointercancel", () => {
    carouselPointerStart = null;
  });

  document.addEventListener("keydown", (event) => {
    const dialog = $("#projectDrawer.is-open .drawer-panel");
    if (dialog && event.key === "Tab") {
      const focusable = $$("button:not([disabled]), a[href], iframe, [tabindex='0']", dialog)
        .filter(node => node.getClientRects().length);
      const first = focusable[0], last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault(); last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault(); first?.focus();
      }
    }
    if (event.target.closest(".hero-montage") && !$("#projectDrawer")?.classList.contains("is-open")) {
      if (event.key === "ArrowLeft") {
        reelState.paused = true;
        moveReel(-1);
        return;
      }
      if (event.key === "ArrowRight") {
        reelState.paused = true;
        moveReel(1);
        return;
      }
    }
    if (event.key === "Escape" && $("#projectDrawer")?.classList.contains("is-open")) {
      if ($("#projectDrawer")?.classList.contains("is-gallery-fullscreen")) {
        closeCarouselFullscreen();
        return;
      }
      closeProjectDrawer();
      return;
    }
    if (drawerState.project?.kind === "gallery") {
      if (event.key === "ArrowLeft") {
        setDrawerGalleryIndex(drawerState.galleryIndex - 1);
      }
      if (event.key === "ArrowRight") {
        setDrawerGalleryIndex(drawerState.galleryIndex + 1);
      }
      return;
    }
    if (!galleryState.project || galleryState.mode !== "carousel") return;
    if (event.key === "ArrowLeft") {
      setPageGalleryIndex(galleryState.index - 1);
    }
    if (event.key === "ArrowRight") {
      setPageGalleryIndex(galleryState.index + 1);
    }
    if (event.key === "Escape") {
      if (document.fullscreenElement || document.webkitFullscreenElement || $(".carousel-view.is-fallback-fullscreen")) {
        closeCarouselFullscreen();
      } else {
        galleryState.mode = "grid";
        renderGallery();
      }
    }
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("is-visible");
    });
  }, { threshold: 0.16 });
  $$(".reveal").forEach((node) => observer.observe(node));
}

function init() {
  if (!DATA) return;
  if ($("#projectDrawer")) $("#projectDrawer").inert = true;
  applyStaticTranslations();
  if (document.body.dataset.page === "home" && !window.location.hash) {
    window.scrollTo(0, 0);
  }
  renderHome();
  renderSectionPage();
  renderGalleryPage();
  applyStaticTranslations();
  bindInteractions();
  initGsapMotion();
  window.addEventListener("load", () => {
    if (document.body.dataset.page === "home" && !window.location.hash) {
      window.scrollTo(0, 0);
    }
    initHeroSlider();
    initGsapMotion();
  }, { once: true });
  window.addEventListener("resize", syncDrawerRelatedHeight);
}

init();
