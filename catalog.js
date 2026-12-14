const HIDDEN_PROJECTS = [
  "Hogareñas",
  "Toddler Cambias",
  "Zurich Hogar Gamer",
  "Arcor Halloween",
  "Animatic Imperial",
  "Animatic Seguros",
  "Semana de la Dulzura"
];

const PROJECT_PRIORITY = [
  "Açaí Bowl",
  "Bon o Bon Supreme",
  "Águila Extrafinos",
  "Cofler Extra",
  "Alfajor GOAT",
  "Rocklets Pasta Maní",
  "BNA Mundial",
  "Kit Merienda Chocolinas Rellenas",
  "Copas Racing",
  "Cofler Cups",
  "Coppel México",
  "Colecciones La Nación",
  "Topa",
  "Hogareñas",
  "Cofler Dulce de Leche",
  "T-Mobile / Bad Bunny",
  "Toddler Cambias",
  "Zurich Hogar Gamer",
  "Poxipol",
  "Cofler Gold",
  "Arcor Pascuas",
  "Arcor Navidad",
  "Arcor Halloween",
  "Animatic Santa Fe",
  "Animatic Imperial",
  "Animatic Seguros",
  "UNICEF",
  "Cofler Obleas Max",
  "Semana de la Dulzura",
  "Storyboard Prosegur",
  "Hamlet",
  "Pizza Para Ocho"
];

const HOME_GRID_PROJECTS = PROJECT_PRIORITY;

const HOME_REEL_PROJECTS = [
  "Bon o Bon Supreme",
  "Cofler Extra",
  "BNA Mundial",
  "Alfajor GOAT",
  "Rocklets Pasta Maní",
  "Kit Merienda Chocolinas Rellenas",
  "Cofler Cups",
  "Colecciones La Nación",
  "UNICEF",
  "Poxipol",
  "Cofler Gold",
  "Arcor Navidad"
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
    "Generación de imágenes y video IA": "AI image and video generation",
    "Edición, generación de imágenes y video IA": "Editing, AI image and video generation",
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

const clips={
  "Rocklets Pasta Maní": "rocklets",
  "Kit Merienda Chocolinas Rellenas": "chocolinas",
  "BNA Mundial": "bna",
  "Cofler Cups": "cups",
  "Colecciones La Nación": "la-nacion",
  "Alfajor GOAT": "goat",
  "UNICEF": "unicef",
  "Poxipol": "poxipol",
  "Cofler Gold": "gold",
  "Arcor Navidad": "navidad",
  "Bon o Bon Supreme": "bon-o-bon",
  "Cofler Extra": "extra"
};

PROJECT_TRANSLATIONS.en["Águila Extrafinos"]="A series of images and three films created for Grupo Arcor’s Águila Extrafinos campaign, highlighting the texture of the chocolate and the different varieties in the range.";

PROJECT_TRANSLATIONS.en["Açaí Bowl"]="Four spots created for the launch of Arcor’s Açaí Bowl, showing different ways to prepare and enjoy the product.";
