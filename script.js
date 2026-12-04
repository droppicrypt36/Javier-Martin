const menu = {
  entrantes: [
    { name: { es: "Tomate de temporada", en: "Seasonal tomato", fr: "Tomate de saison" }, description: { es: "Tomates antiguos, agua de albahaca y aceite de arbequina.", en: "Heritage tomatoes, basil water and Arbequina olive oil.", fr: "Tomates anciens, eau de basilic et huile d'olive Arbequina." }, price: "18 €" },
    { name: { es: "Gamba roja a la brasa", en: "Charcoal-grilled red prawn", fr: "Gambas rouges grillées" }, description: { es: "Gamba de lonja, pilpil de sus cabezas y cítricos.", en: "Market-fresh prawn, head-and-olive-oil emulsion and citrus.", fr: "Gambas du jour, pilpil de leurs têtes et agrumes." }, price: "29 €" },
    { name: { es: "Espárrago blanco", en: "White asparagus", fr: "Asperge blanche" }, description: { es: "Espárrago de Navarra, avellana tostada y beurre blanc.", en: "Navarre asparagus, toasted hazelnut and beurre blanc.", fr: "Asperge de Navarre, noisette torréfiée et beurre blanc." }, price: "22 €" },
    { name: { es: "Croqueta de la casa", en: "House croquette", fr: "Croquette de la maison" }, description: { es: "Jamón ibérico de bellota, leche fresca y panko fino.", en: "Acorn-fed Ibérico ham, fresh milk and delicate panko.", fr: "Jambon ibérique de bellota, lait frais et panko délicat." }, price: "16 €" }
  ],
  principales: [
    { name: { es: "Lubina salvaje", en: "Wild sea bass", fr: "Bar sauvage" }, description: { es: "Lubina del día, hinojo tierno y jugo de sus espinas.", en: "Daily catch, young fennel and a broth from its bones.", fr: "Pêche du jour, fenouil tendre et jus de ses arêtes." }, price: "38 €" },
    { name: { es: "Cordero lechal", en: "Milk-fed lamb", fr: "Agneau de lait" }, description: { es: "Cocción lenta, berenjena ahumada y hierbas del jardín.", en: "Slow-cooked lamb, smoked aubergine and garden herbs.", fr: "Cuisson lente, aubergine fumée et herbes du jardin." }, price: "36 €" },
    { name: { es: "Arroz meloso de temporada", en: "Seasonal creamy rice", fr: "Riz crémeux de saison" }, description: { es: "Setas de estación, caldo vegetal y tomillo limón.", en: "Seasonal mushrooms, vegetable stock and lemon thyme.", fr: "Champignons de saison, bouillon végétal et thym citron." }, price: "30 €" },
    { name: { es: "Solomillo de vaca madurada", en: "Aged beef fillet", fr: "Filet de bœuf maturé" }, description: { es: "Patata fondant, chalota confitada y jugo al vino tinto.", en: "Fondant potato, confit shallot and red-wine jus.", fr: "Pomme fondante, échalote confite et jus au vin rouge." }, price: "42 €" }
  ],
  postres: [
    { name: { es: "Tarta fina de manzana", en: "Thin apple tart", fr: "Tarte fine aux pommes" }, description: { es: "Manzana asada, hojaldre de mantequilla y helado de vainilla.", en: "Roasted apple, butter pastry and vanilla ice cream.", fr: "Pomme rôtie, pâte feuilletée au beurre et glace vanille." }, price: "14 €" },
    { name: { es: "Chocolate y aceite", en: "Chocolate and olive oil", fr: "Chocolat et huile d'olive" }, description: { es: "Chocolate negro, AOVE de primera cosecha y sal marina.", en: "Dark chocolate, first-harvest olive oil and sea salt.", fr: "Chocolat noir, huile d'olive nouvelle et sel marin." }, price: "15 €" },
    { name: { es: "Cítricos de invierno", en: "Winter citrus", fr: "Agrumes d'hiver" }, description: { es: "Mandarina, crema ligera de yogur y romero.", en: "Mandarin, light yoghurt cream and rosemary.", fr: "Mandarine, crème légère au yaourt et romarin." }, price: "13 €" },
    { name: { es: "Selección de quesos", en: "Cheese selection", fr: "Sélection de fromages" }, description: { es: "Pequeños productores, fruta de temporada y pan de masa madre.", en: "Artisan producers, seasonal fruit and sourdough bread.", fr: "Artisans fromagers, fruits de saison et pain au levain." }, price: "19 €" }
  ],
  bebidas: [
    { name: { es: "Maridaje de temporada", en: "Seasonal pairing", fr: "Accord de saison" }, description: { es: "Selección de nuestra bodega, copa a copa.", en: "A glass-by-glass selection from our cellar.", fr: "Une sélection au verre de notre cave." }, price: "48 €" },
    { name: { es: "Champagne de pequeño productor", en: "Grower Champagne", fr: "Champagne de vigneron" }, description: { es: "Consulta las referencias disponibles en sala.", en: "Ask our team about the current selection.", fr: "Notre équipe vous présentera la sélection du moment." }, price: "Desde 19 €" },
    { name: { es: "Vinos por copa", en: "Wines by the glass", fr: "Vins au verre" }, description: { es: "Una selección cambiante de viticultores y terroirs.", en: "A changing selection of growers and terroirs.", fr: "Une sélection évolutive de vignerons et de terroirs." }, price: "Desde 12 €" },
    { name: { es: "Sin alcohol, con intención", en: "Thoughtful alcohol-free", fr: "Sans alcool, avec intention" }, description: { es: "Infusiones, fermentos y fruta de temporada.", en: "Infusions, ferments and seasonal fruit.", fr: "Infusions, fermentations et fruits de saison." }, price: "Desde 9 €" }
  ]
};

const narration = {
  es: {
    javier: "En la cocina, el primer gesto es escuchar. Seguimos el ritmo de la temporada y trabajamos con productores que conocen el origen de cada ingrediente. El plato conserva esa memoria y la comparte en la mesa.",
    esther: "Para acompañar este menú busco vinos que dejen hablar al producto. Una copa puede abrir otra lectura del plato: textura, frescura y un final que invita a seguir conversando."
  },
  en: {
    javier: "In the kitchen, the first gesture is to listen. We follow the seasons and work with growers who know the origin of every ingredient. Each dish keeps that memory and shares it at the table.",
    esther: "For this menu, I look for wines that let the ingredients speak. A glass can reveal another side of a dish: texture, freshness and a finish that invites conversation."
  },
  fr: {
    javier: "En cuisine, le premier geste est l'écoute. Nous suivons les saisons et travaillons avec des producteurs qui connaissent l'origine de chaque ingrédient. Chaque assiette garde cette mémoire et la partage à table.",
    esther: "Pour accompagner ce menu, je cherche des vins qui laissent parler le produit. Un verre révèle une autre lecture du plat : texture, fraîcheur et une finale qui invite à la conversation."
  }
};

const dishPairings = {
  es: {
    entrantes: "un blanco fresco y mineral",
    principales: "un vino equilibrado que acompañe el producto",
    postres: "un vino dulce con frescura",
    bebidas: "una copa que dialogue con sus aromas"
  },
  en: {
    entrantes: "a fresh, mineral white wine",
    principales: "a balanced wine that complements the ingredients",
    postres: "a sweet wine with bright freshness",
    bebidas: "a glass that echoes its aromas"
  },
  fr: {
    entrantes: "un blanc frais et minéral",
    principales: "un vin équilibré qui accompagne le produit",
    postres: "un vin doux tout en fraîcheur",
    bebidas: "un verre en harmonie avec ses arômes"
  }
};

function getDishNarration(category, index, speaker) {
  const dish = menu[category]?.[index];
  if (!dish) return narration[locale][speaker];
  const name = dish.name[locale];
  const description = dish.description[locale];
  if (speaker === "javier") {
    const introductions = {
      es: `Soy Javier. La historia de ${name}: ${description}`,
      en: `I'm Javier. The story of ${name}: ${description}`,
      fr: `Je suis Javier. L'histoire de ${name} : ${description}`
    };
    return introductions[locale];
  }
  const pairing = dishPairings[locale][category];
  const introductions = {
    es: `Soy Esther. Como maridaje de muestra para ${name}, elegiría ${pairing}. ${description}`,
    en: `I'm Esther. As a sample pairing for ${name}, I would choose ${pairing}. ${description}`,
    fr: `Je suis Esther. Pour accompagner ${name}, je proposerais ${pairing}. ${description}`
  };
  return introductions[locale];
}

const interfaceCopy = {
  es: {
    topbar: "Javier Martín · Alta cocina contemporánea",
    nav: ["La casa", "Menú", "Embajadores", "Experiencia", "Contacto"],
    reserve: "Reservar mesa",
    heroLabel: "Cocina de origen",
    heroNote: "Cocina de temporada",
    heroTitle: "El sabor de<br>lo <em>extraordinario.</em>",
    heroCopy: "Una mirada contemporánea a la tradición, guiada por el producto, la temporada y el placer de compartir.",
    heroAction: "Reserva tu experiencia",
    menuAction: "Descubre nuestra carta",
    introLabel: "Nuestra filosofía",
    introTitle: "La belleza está<br>en lo esencial.",
    introCopy: "Creemos en una cocina que escucha a la tierra. Cada plato nace de ingredientes escogidos en su mejor momento y de una búsqueda constante de equilibrio entre memoria y creatividad.",
    signature: "Con afecto, Javier",
    menuLabel: "La carta · Temporada actual",
    menuTitle: "Un menú con raíces.",
    menuCopy: "Producto excepcional, tratado con sensibilidad. Explora nuestra carta y encuentra tu próximo plato favorito.",
    tabs: ["Entrantes", "Principales", "Postres", "Bebidas"],
    menuFootnote: "Carta de ejemplo · Confirma platos, precios y alérgenos con el restaurante antes de publicar.",
    storyLabel: "Una mesa, muchas historias",
    storyTitle: "Escucha el origen.",
    storyCopy: "Javier comparte la historia del producto; Esther propone el maridaje. Elige idioma y escucha la narración.",
    storyNames: ["La historia · Javier", "El maridaje · Esther"],
    storyTitles: ["El paisaje en el plato", "El vino también cuenta"],
    storyButtons: ["Escuchar a Javier", "Escuchar a Esther"],
    dishAudioLabels: ["Historia · Javier", "Maridaje · Esther"],
    dishAudioAria: ["Escuchar la historia de Javier para", "Escuchar la propuesta de maridaje de Esther para"],
    audioUnavailable: "La narración de audio no está disponible en este navegador.",
    audioError: "No se pudo reproducir la narración. Comprueba las voces disponibles en tu dispositivo.",
    storyFootnote: "Voces sintetizadas por el dispositivo; historias y maridajes de muestra, no son grabaciones ni recomendaciones reales de Javier o Esther.",
    experienceTitle: "El tiempo<br>se sirve en la mesa.",
    experienceLabel: "Un lugar para quedarse",
    experienceCopy: "Una sala íntima, una bodega viva y un equipo que cuida cada detalle. En Javier Martín, la hospitalidad es parte de cada receta.",
    experienceButton: "Ven a conocernos",
    experienceAlt: "Interior cálido y elegante del restaurante Javier Martín",
    reservationTitle: "Hagamos<br>un plan.",
    reservationLabel: "Tu mesa te espera",
    reservationCopy: "Cuéntanos cuándo te gustaría venir. Nuestro equipo confirmará tu solicitud lo antes posible.",
    contactLabels: ["Encuéntranos", "Escríbenos o llámanos"],
    contactValues: ["Añadir dirección real antes del lanzamiento", "Añadir teléfono de reservas"],
    bookingLabels: ["Nombre", "Correo electrónico", "Fecha", "Hora", "Comensales", "Teléfono", "Código de embajador (opcional)", "Notas para nuestro equipo (opcional)"],
    bookingPlaceholders: ["Tu nombre", "nombre@correo.com", "Selecciona una hora", "Número de personas", "+34 600 000 000", "Alergias, ocasión especial u otros detalles"],
    guestOptions: ["1 persona", "2 personas", "3 personas", "4 personas", "5 personas", "6 personas"],
    bookingConsent: "Acepto que el restaurante utilice estos datos para gestionar mi solicitud de reserva.",
    bookingNote: "La solicitud no queda confirmada hasta que nuestro equipo se ponga en contacto contigo.",
    reservationButton: "Solicitar reserva",
    giftTitle: "Regala Javier Martín.",
    giftLabel: "Un detalle para recordar",
    giftCopy: "Compra segura mediante Stripe. El QR se activa únicamente después de verificar el pago.",
    giftFormTitle: "Comprar tarjeta regalo",
    giftRecipientLabel: "Nombre de quien recibe (opcional)",
    giftRecipientPlaceholder: "¿Para quién es?",
    giftEmailLabel: "Correo para el recibo",
    giftAmountLabel: "Importe · EUR",
    giftDemoNote: "Entorno Stripe de pruebas. No se realizará un cargo real.",
    giftPurchase: "Continuar al pago seguro",
    ambassadorLabel: "El círculo Javier Martín",
    ambassadorTitle: "La hospitalidad<br>se comparte.",
    ambassadorCopy: "Recomienda la experiencia a alguien cercano. El equipo valida las visitas y menciones desde el panel de sala; los puntos se asignan una sola vez.",
    ambassadorButton: "Ven con tu embajador",
    footerTagline: "Alta cocina contemporánea",
    footerLinks: ["La casa", "La carta", "Tarjetas regalo", "Reservas", "Instagram", "Panel de sala"]
  },
  en: {
    topbar: "Javier Martín · Contemporary fine dining",
    nav: ["Our house", "Menu", "Ambassadors", "Experience", "Contact"],
    reserve: "Book a table",
    heroLabel: "Rooted in place",
    heroNote: "Seasonal cuisine",
    heroTitle: "A taste of<br>the <em>extraordinary.</em>",
    heroCopy: "A contemporary view of tradition, guided by exceptional produce, the seasons and the pleasure of sharing.",
    heroAction: "Reserve your experience",
    menuAction: "Explore the menu",
    introLabel: "Our philosophy",
    introTitle: "Beauty lives<br>in the essential.",
    introCopy: "We believe in a cuisine that listens to the land. Every dish begins with ingredients at their best, in a constant search for balance between memory and imagination.",
    signature: "With care, Javier",
    menuLabel: "The menu · This season",
    menuTitle: "A menu with roots.",
    menuCopy: "Exceptional ingredients, handled with care. Explore the menu and find your next favourite dish.",
    tabs: ["Starters", "Mains", "Desserts", "Drinks"],
    menuFootnote: "Sample menu · Confirm dishes, prices and allergens with the restaurant before publishing.",
    storyLabel: "One table, many stories",
    storyTitle: "Listen to the origin.",
    storyCopy: "Javier shares the story behind the produce; Esther suggests the pairing. Choose a language and listen.",
    storyNames: ["The story · Javier", "The pairing · Esther"],
    storyTitles: ["The landscape on the plate", "Wine tells a story too"],
    storyButtons: ["Listen to Javier", "Listen to Esther"],
    dishAudioLabels: ["Story · Javier", "Pairing · Esther"],
    dishAudioAria: ["Listen to Javier's story for", "Listen to Esther's sample pairing for"],
    audioUnavailable: "Audio narration is not available in this browser.",
    audioError: "The narration could not be played. Check the voices available on your device.",
    storyFootnote: "Device-synthesised voices; sample stories and pairings, not recordings or real recommendations by Javier or Esther.",
    experienceTitle: "Time<br>is served at the table.",
    experienceLabel: "A place to linger",
    experienceCopy: "An intimate dining room, a living cellar and a team that cares for every detail. At Javier Martín, hospitality is part of every recipe.",
    experienceButton: "Come and meet us",
    experienceAlt: "Warm, elegant interior of the Javier Martín restaurant",
    reservationTitle: "Let's<br>make a plan.",
    reservationLabel: "Your table is waiting",
    reservationCopy: "Tell us when you would like to visit. Our team will confirm your request as soon as possible.",
    contactLabels: ["Find us", "Write or call"],
    contactValues: ["Add the verified restaurant address before launch", "Add the reservations phone number"],
    bookingLabels: ["Name", "Email address", "Date", "Time", "Guests", "Phone", "Ambassador code (optional)", "Notes for our team (optional)"],
    bookingPlaceholders: ["Your name", "name@example.com", "Choose a time", "Number of guests", "+34 600 000 000", "Allergies, special occasion or other details"],
    guestOptions: ["1 guest", "2 guests", "3 guests", "4 guests", "5 guests", "6 guests"],
    bookingConsent: "I agree to the restaurant using these details to manage my reservation request.",
    bookingNote: "Your request is not confirmed until our team contacts you.",
    reservationButton: "Request a reservation",
    giftTitle: "Gift an evening at Javier Martín.",
    giftLabel: "A thoughtful gesture",
    giftCopy: "Secure checkout with Stripe. The QR code is activated only after payment is verified.",
    giftFormTitle: "Purchase a gift card",
    giftRecipientLabel: "Recipient's name (optional)",
    giftRecipientPlaceholder: "Who is it for?",
    giftEmailLabel: "Email for receipt",
    giftAmountLabel: "Amount · EUR",
    giftDemoNote: "Stripe test environment. No real charge will be made.",
    giftPurchase: "Continue to secure checkout",
    ambassadorLabel: "The Javier Martín circle",
    ambassadorTitle: "Hospitality<br>is meant to be shared.",
    ambassadorCopy: "Recommend the experience to someone close. Our team verifies visits and mentions in the room panel; points are only awarded once.",
    ambassadorButton: "Join an ambassador",
    footerTagline: "Contemporary fine dining",
    footerLinks: ["Our house", "The menu", "Gift cards", "Reservations", "Instagram", "Room panel"]
  },
  fr: {
    topbar: "Javier Martín · Haute cuisine contemporaine",
    nav: ["La maison", "Menu", "Ambassadeurs", "Expérience", "Contact"],
    reserve: "Réserver une table",
    heroLabel: "Cuisine de terroir",
    heroNote: "Cuisine de saison",
    heroTitle: "Le goût de<br>l'<em>extraordinaire.</em>",
    heroCopy: "Un regard contemporain sur la tradition, guidé par le produit, les saisons et le plaisir du partage.",
    heroAction: "Réserver votre expérience",
    menuAction: "Découvrir la carte",
    introLabel: "Notre philosophie",
    introTitle: "La beauté est<br>dans l'essentiel.",
    introCopy: "Nous croyons en une cuisine à l'écoute de la terre. Chaque plat naît d'ingrédients à leur meilleur, dans une quête d'équilibre entre mémoire et créativité.",
    signature: "Avec affection, Javier",
    menuLabel: "La carte · Cette saison",
    menuTitle: "Un menu avec des racines.",
    menuCopy: "Des produits d'exception, travaillés avec délicatesse. Découvrez la carte et votre prochain plat préféré.",
    tabs: ["Entrées", "Plats", "Desserts", "Boissons"],
    menuFootnote: "Carte de démonstration · Confirmez les plats, prix et allergènes avant publication.",
    storyLabel: "Une table, mille histoires",
    storyTitle: "Écoutez l'origine.",
    storyCopy: "Javier raconte l'histoire du produit ; Esther imagine l'accord. Choisissez une langue et écoutez.",
    storyNames: ["L'histoire · Javier", "L'accord · Esther"],
    storyTitles: ["Le paysage dans l'assiette", "Le vin raconte aussi"],
    storyButtons: ["Écouter Javier", "Écouter Esther"],
    dishAudioLabels: ["Histoire · Javier", "Accord · Esther"],
    dishAudioAria: ["Écouter l'histoire de Javier pour", "Écouter la proposition d'accord d'Esther pour"],
    audioUnavailable: "La narration audio n'est pas disponible dans ce navigateur.",
    audioError: "La narration n'a pas pu être lue. Vérifiez les voix disponibles sur votre appareil.",
    storyFootnote: "Voix synthétisées par l'appareil ; histoires et accords de démonstration, sans enregistrement ni recommandation réelle de Javier ou Esther.",
    experienceTitle: "Le temps<br>se savoure à table.",
    experienceLabel: "Un lieu où s'attarder",
    experienceCopy: "Une salle intime, une cave vivante et une équipe attentive à chaque détail. Chez Javier Martín, l'hospitalité fait partie de chaque recette.",
    experienceButton: "Venez nous découvrir",
    experienceAlt: "Intérieur chaleureux et élégant du restaurant Javier Martín",
    reservationTitle: "Faisons<br>un beau projet.",
    reservationLabel: "Votre table vous attend",
    reservationCopy: "Dites-nous quand vous souhaitez venir. Notre équipe confirmera votre demande au plus vite.",
    contactLabels: ["Nous trouver", "Écrire ou appeler"],
    contactValues: ["Ajouter l'adresse réelle du restaurant avant lancement", "Ajouter le téléphone des réservations"],
    bookingLabels: ["Nom", "Adresse e-mail", "Date", "Heure", "Convives", "Téléphone", "Code ambassadeur (facultatif)", "Notes pour notre équipe (facultatif)"],
    bookingPlaceholders: ["Votre nom", "nom@exemple.fr", "Choisir une heure", "Nombre de personnes", "+34 600 000 000", "Allergies, occasion spéciale ou autres détails"],
    guestOptions: ["1 personne", "2 personnes", "3 personnes", "4 personnes", "5 personnes", "6 personnes"],
    bookingConsent: "J'accepte l'utilisation de ces données par le restaurant pour gérer ma demande de réservation.",
    bookingNote: "Votre demande ne sera confirmée qu'après la prise de contact de notre équipe.",
    reservationButton: "Demander une réservation",
    giftTitle: "Offrez Javier Martín.",
    giftLabel: "Une attention qui a du sens",
    giftCopy: "Paiement sécurisé par Stripe. Le QR n'est activé qu'après vérification du paiement.",
    giftFormTitle: "Acheter une carte cadeau",
    giftRecipientLabel: "Nom du bénéficiaire (facultatif)",
    giftRecipientPlaceholder: "Pour qui ?",
    giftEmailLabel: "E-mail pour le reçu",
    giftAmountLabel: "Montant · EUR",
    giftDemoNote: "Environnement de test Stripe. Aucun paiement réel ne sera effectué.",
    giftPurchase: "Continuer vers le paiement sécurisé",
    ambassadorLabel: "Le cercle Javier Martín",
    ambassadorTitle: "L'hospitalité<br>se partage.",
    ambassadorCopy: "Recommandez l'expérience à un proche. Notre équipe vérifie les visites et les mentions depuis le panel de salle ; les points ne sont attribués qu'une seule fois.",
    ambassadorButton: "Rejoindre un ambassadeur",
    footerTagline: "Haute cuisine contemporaine",
    footerLinks: ["La maison", "La carte", "Cartes cadeaux", "Réservations", "Instagram", "Panel de salle"]
  }
};

const localeCodes = { es: "es-ES", en: "en-GB", fr: "fr-FR" };
let locale = "es";
let currentNarrationButton = null;
let staffAccessToken = null;
let staffCameraStream = null;
let staffCameraFrame = null;
let activeGiftCode = null;
let reservationQrToken = null;
let activeStaffReservationToken = null;

const menuItems = document.querySelector("#menu-items");
const menuTabs = [...document.querySelectorAll(".menu-tab")];
const languageSelect = document.querySelector("#language-select");

function renderMenu(category) {
  const activeTab = menuTabs.find((tab) => tab.dataset.category === category);
  if (!activeTab) return;

  if (currentNarrationButton && menuItems.contains(currentNarrationButton)) stopCurrentNarration();
  const copy = interfaceCopy[locale];
  menuItems.innerHTML = menu[category].map((dish, index) => `
    <article class="dish">
      <h3>${dish.name[locale]}</h3>
      <span class="dish-price">${dish.price}</span>
      <p>${dish.description[locale]}</p>
      <div class="dish-audio-controls">
        <button class="audio-button dish-audio-button" type="button" data-narrator="javier" data-dish-category="${category}" data-dish-index="${index}" aria-label="${copy.dishAudioAria[0]} ${dish.name[locale]}" aria-pressed="false">${copy.dishAudioLabels[0]}</button>
        <button class="audio-button dish-audio-button" type="button" data-narrator="esther" data-dish-category="${category}" data-dish-index="${index}" aria-label="${copy.dishAudioAria[1]} ${dish.name[locale]}" aria-pressed="false">${copy.dishAudioLabels[1]}</button>
      </div>
    </article>
  `).join("");
  menuTabs.forEach((tab) => {
    const selected = tab === activeTab;
    tab.setAttribute("aria-selected", String(selected));
    tab.tabIndex = selected ? 0 : -1;
  });
  menuItems.setAttribute("aria-labelledby", activeTab.id);
}

function setLocale(nextLocale) {
  if (!(nextLocale in localeCodes)) return;
  stopCurrentNarration();
  locale = nextLocale;
  document.documentElement.lang = locale;
  languageSelect.value = locale;
  const copy = interfaceCopy[locale];
  document.querySelector(".topbar").textContent = copy.topbar;
  document.querySelectorAll(".nav-links a").forEach((link, index) => { link.textContent = copy.nav[index]; });
  document.querySelector(".nav-cta").textContent = copy.reserve;
  document.querySelector(".hero .eyebrow").textContent = copy.heroLabel;
  document.querySelector(".hero-note").textContent = copy.heroNote;
  document.querySelector("#hero-title").innerHTML = copy.heroTitle;
  document.querySelector(".hero-copy").textContent = copy.heroCopy;
  document.querySelector(".hero-actions .button").textContent = copy.heroAction;
  document.querySelector(".hero-actions .text-link").textContent = copy.menuAction;
  document.querySelector("#historia .eyebrow").textContent = copy.introLabel;
  document.querySelector("#intro-title").innerHTML = copy.introTitle;
  document.querySelector(".intro-text > p").textContent = copy.introCopy;
  document.querySelector(".signature").firstChild.textContent = copy.signature;
  document.querySelector("#menu .eyebrow").textContent = copy.menuLabel;
  document.querySelector("#menu-title").textContent = copy.menuTitle;
  document.querySelector("#menu .section-heading > p:last-child").textContent = copy.menuCopy;
  document.querySelector(".menu-tabs").setAttribute("aria-label", locale === "fr" ? "Catégories de la carte" : locale === "en" ? "Menu categories" : "Categorías de la carta");
  menuTabs.forEach((tab, index) => { tab.textContent = copy.tabs[index]; });
  document.querySelector(".menu-footnote").textContent = copy.menuFootnote;
  document.querySelector("#narrativa .eyebrow").textContent = copy.storyLabel;
  document.querySelector("#narrative-title").textContent = copy.storyTitle;
  document.querySelector("#narrativa .section-heading > p:last-child").textContent = copy.storyCopy;
  document.querySelectorAll(".narrative-card .eyebrow").forEach((label, index) => { label.textContent = copy.storyNames[index]; });
  document.querySelectorAll(".narrative-card h3").forEach((title, index) => { title.textContent = copy.storyTitles[index]; });
  document.querySelectorAll(".narrative-card .audio-button span").forEach((label, index) => { label.textContent = copy.storyButtons[index]; });
  document.querySelector(".audio-disclaimer").textContent = copy.storyFootnote;
  document.querySelector("#experience-title").innerHTML = copy.experienceTitle;
  document.querySelector("#experiencia .eyebrow").textContent = copy.experienceLabel;
  document.querySelector(".experience-copy > p:not(.eyebrow)").textContent = copy.experienceCopy;
  document.querySelector(".experience-copy .button").textContent = copy.experienceButton;
  document.querySelector(".experience-image").setAttribute("aria-label", copy.experienceAlt);
  document.querySelector("#reservation-title").innerHTML = copy.reservationTitle;
  document.querySelector(".reservation-copy .eyebrow").textContent = copy.reservationLabel;
  document.querySelector(".reservation-copy > p:not(.eyebrow)").textContent = copy.reservationCopy;
  document.querySelectorAll(".contact-detail strong").forEach((label, index) => { label.textContent = copy.contactLabels[index]; });
  document.querySelectorAll(".contact-value").forEach((value, index) => { value.textContent = copy.contactValues[index]; });
  document.querySelectorAll("#booking-form .field label").forEach((label, index) => { label.textContent = copy.bookingLabels[index]; });
  document.querySelector("#guest-name").placeholder = copy.bookingPlaceholders[0];
  document.querySelector("#guest-email").placeholder = copy.bookingPlaceholders[1];
  document.querySelector("#guest-phone").placeholder = copy.bookingPlaceholders[4];
  document.querySelector("#booking-notes").placeholder = copy.bookingPlaceholders[5];
  document.querySelector("#booking-time option[value='']").textContent = copy.bookingPlaceholders[2];
  document.querySelector("#guest-count option[value='']").textContent = copy.bookingPlaceholders[3];
  document.querySelectorAll("#guest-count option:not([value=''])").forEach((option, index) => {
    option.textContent = copy.guestOptions[index];
  });
  document.querySelector(".consent-row").lastChild.textContent = ` ${copy.bookingConsent}`;
  document.querySelector("#booking-form .form-note").textContent = copy.bookingNote;
  document.querySelector("#booking-form button[type=submit]").textContent = copy.reservationButton;
  document.querySelector("#gift-title").textContent = copy.giftTitle;
  document.querySelector(".gift-heading .eyebrow").textContent = copy.giftLabel;
  document.querySelector(".gift-heading > p:last-child").textContent = copy.giftCopy;
  document.querySelector("#gift-card-form h3").textContent = copy.giftFormTitle;
  document.querySelector("label[for=gift-recipient]").textContent = copy.giftRecipientLabel;
  document.querySelector("#gift-recipient").placeholder = copy.giftRecipientPlaceholder;
  document.querySelector("label[for=gift-email]").textContent = copy.giftEmailLabel;
  document.querySelector("label[for=gift-amount]").textContent = copy.giftAmountLabel;
  document.querySelector(".gift-demo-note").textContent = copy.giftDemoNote;
  document.querySelector("#gift-card-form button[type=submit]").textContent = copy.giftPurchase;
  document.querySelector("#embajadores .eyebrow").textContent = copy.ambassadorLabel;
  document.querySelector("#ambassador-title").innerHTML = copy.ambassadorTitle;
  document.querySelector("#embajadores .ambassador-grid > div > p:last-child").textContent = copy.ambassadorCopy;
  document.querySelector("#embajadores .button").textContent = copy.ambassadorButton;
  document.querySelector(".footer-brand > p").textContent = copy.footerTagline;
  document.querySelectorAll(".footer-links a").forEach((link, index) => { link.textContent = copy.footerLinks[index]; });
  const selectedCategory = menuTabs.find((tab) => tab.getAttribute("aria-selected") === "true")?.dataset.category || "entrantes";
  renderMenu(selectedCategory);
  document.querySelector('[data-narrative-copy="javier"]').textContent = narration[locale].javier;
  document.querySelector('[data-narrative-copy="esther"]').textContent = narration[locale].esther;
}

languageSelect.addEventListener("change", () => setLocale(languageSelect.value));
menuTabs.forEach((tab, index) => {
  tab.addEventListener("click", () => renderMenu(tab.dataset.category));
  tab.addEventListener("keydown", (event) => {
    const offsets = { ArrowRight: 1, ArrowLeft: -1, Home: -index, End: menuTabs.length - index - 1 };
    if (!(event.key in offsets)) return;
    event.preventDefault();
    const nextTab = menuTabs[(index + offsets[event.key] + menuTabs.length) % menuTabs.length];
    nextTab.focus();
    renderMenu(nextTab.dataset.category);
  });
});

function stopCurrentNarration() {
  if ("speechSynthesis" in window) speechSynthesis.cancel();
  if (currentNarrationButton) currentNarrationButton.setAttribute("aria-pressed", "false");
  currentNarrationButton = null;
}

document.addEventListener("click", (event) => {
  const button = event.target.closest(".audio-button");
  if (!button) return;
  if (!("speechSynthesis" in window)) {
    document.querySelector(".audio-disclaimer").textContent = interfaceCopy[locale].audioUnavailable;
    return;
  }
  if (currentNarrationButton === button && speechSynthesis.speaking) {
    stopCurrentNarration();
    return;
  }
  stopCurrentNarration();
  const speaker = button.dataset.narrator;
  const category = button.dataset.dishCategory;
  const index = Number(button.dataset.dishIndex);
  const text = category ? getDishNarration(category, index, speaker) : narration[locale][speaker];
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = localeCodes[locale];
  utterance.pitch = speaker === "esther" ? 1.08 : 0.92;
  utterance.rate = speaker === "esther" ? 1.02 : 0.96;
  utterance.onend = () => {
    if (currentNarrationButton !== button) return;
    button.setAttribute("aria-pressed", "false");
    currentNarrationButton = null;
  };
  utterance.onerror = () => {
    if (currentNarrationButton !== button) return;
    button.setAttribute("aria-pressed", "false");
    currentNarrationButton = null;
    document.querySelector(".audio-disclaimer").textContent = interfaceCopy[locale].audioError;
  };
  currentNarrationButton = button;
  button.setAttribute("aria-pressed", "true");
  speechSynthesis.speak(utterance);
});

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector("#nav-links");
function setMobileMenuOpen(isOpen) {
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Cerrar menú de navegación" : "Abrir menú de navegación");
  menuToggle.textContent = isOpen ? "×" : "☰";
  navLinks.classList.toggle("is-open", isOpen);
}
menuToggle.addEventListener("click", () => setMobileMenuOpen(menuToggle.getAttribute("aria-expanded") !== "true"));
navLinks.addEventListener("click", (event) => {
  if (event.target.closest("a")) setMobileMenuOpen(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
    setMobileMenuOpen(false);
    menuToggle.focus();
  }
});
const desktopQuery = window.matchMedia("(min-width: 1001px)");
const closeMobileMenuOnDesktop = (event) => {
  if (event.matches) setMobileMenuOpen(false);
};
if (desktopQuery.addEventListener) desktopQuery.addEventListener("change", closeMobileMenuOnDesktop);
else desktopQuery.addListener(closeMobileMenuOnDesktop);

function showStatus(element, message, isError = false) {
  element.textContent = message;
  element.classList.toggle("is-invalid", isError);
  element.classList.add("is-visible");
}

async function requestJson(url, options = {}) {
  const response = await fetch(url, {
    ...options,
    headers: { "Content-Type": "application/json", ...options.headers }
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(result.error || `La solicitud falló (${response.status}).`);
  return result;
}

function renderQr(container, value) {
  if (typeof QRCode === "undefined") throw new Error("No se pudo cargar el generador QR local.");
  container.replaceChildren();
  new QRCode(container, {
    text: value,
    width: 168,
    height: 168,
    colorDark: "#111512",
    colorLight: "#fbf9f4",
    correctLevel: QRCode.CorrectLevel.M
  });
}

function downloadQr(container, filename) {
  const canvas = container.querySelector("canvas");
  const image = container.querySelector("img");
  const imageUrl = canvas ? canvas.toDataURL("image/png") : image?.src;
  if (!imageUrl) throw new Error("El código QR todavía no está disponible.");
  const link = document.createElement("a");
  link.href = imageUrl;
  link.download = filename;
  link.click();
}

const reservationForm = document.querySelector("#booking-form");
const reservationDate = document.querySelector("#booking-date");
const today = new Date();
reservationDate.min = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
document.querySelector("#current-year").textContent = today.getFullYear();

reservationForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!reservationForm.reportValidity()) return;
  const status = document.querySelector("#form-message");
  const formData = new FormData(reservationForm);
  const payload = Object.fromEntries(formData.entries());
  payload.consent = formData.get("consent") === "on";
  const submitButton = reservationForm.querySelector('button[type="submit"]');
  submitButton.disabled = true;
  try {
    const result = await requestJson("/api/reservations", { method: "POST", body: JSON.stringify(payload) });
    document.querySelector("#reservation-reference").textContent =
      `Referencia ${result.reservation.id.slice(0, 8).toUpperCase()} · ${result.reservation.date} · ${result.reservation.time} · ${result.reservation.guests} comensales`;
    reservationQrToken = result.reservation.qrToken;
    renderQr(document.querySelector("#reservation-qr"), `RESERVATION:${reservationQrToken}`);
    document.querySelector("#reservation-result").hidden = false;
    showStatus(status, "Hemos registrado tu solicitud. Guarda el QR; el equipo confirmará la mesa contigo.", false);
    reservationForm.reset();
  } catch (error) {
    showStatus(status, error.message, true);
  } finally {
    submitButton.disabled = false;
  }
});

document.querySelector("#download-reservation-qr").addEventListener("click", () => {
  try {
    downloadQr(document.querySelector("#reservation-qr"), `javier-martin-reserva-${reservationQrToken}.png`);
  } catch (error) {
    showStatus(document.querySelector("#form-message"), error.message, true);
  }
});

const giftForm = document.querySelector("#gift-card-form");
const giftStatus = document.querySelector("#gift-payment-status");
giftForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!giftForm.reportValidity()) return;
  const submitButton = giftForm.querySelector('button[type="submit"]');
  submitButton.disabled = true;
  try {
    const result = await requestJson("/api/create-checkout", {
      method: "POST",
      body: JSON.stringify(Object.fromEntries(new FormData(giftForm).entries()))
    });
    window.location.assign(result.checkoutUrl);
  } catch (error) {
    showStatus(giftStatus, error.message, true);
    submitButton.disabled = false;
  }
});

async function showPaidGiftCard(sessionId) {
  const maxAttempts = 8;
  showStatus(giftStatus, "Pago recibido. Verificando la activación segura de tu tarjeta…");
  for (let attempt = 0; attempt < maxAttempts; attempt += 1) {
    try {
      const result = await requestJson(`/api/gift-status?session_id=${encodeURIComponent(sessionId)}`);
      if (result.status === "active") {
        document.querySelector("#gift-card-recipient").textContent = result.recipient ? `Para ${result.recipient}` : "Una experiencia para compartir";
        document.querySelector("#gift-card-value").textContent = `${(result.amountCents / 100).toFixed(2)} €`;
        document.querySelector("#gift-card-code").textContent = result.code;
        document.querySelector("#gift-card-expiry").textContent = `Válida hasta el ${new Date(result.expiresAt).toLocaleDateString(localeCodes[locale])}`;
        renderQr(document.querySelector("#gift-card-qr"), `GIFT:${result.code}`);
        document.querySelector("#gift-card-result").hidden = false;
        showStatus(giftStatus, "Pago verificado. La tarjeta está activa y lista para descargar.");
        history.replaceState(null, "", window.location.pathname);
        document.querySelector("#tarjetas-regalo").scrollIntoView({ behavior: "smooth" });
        return;
      }
    } catch (error) {
      if (attempt === maxAttempts - 1) {
        showStatus(giftStatus, error.message, true);
        return;
      }
    }
    await new Promise((resolve) => window.setTimeout(resolve, 1500));
  }
  showStatus(giftStatus, "El pago está recibido y la activación sigue en proceso. Recarga esta página en un momento.");
}

document.querySelector("#download-gift-card").addEventListener("click", () => {
  try {
    const code = document.querySelector("#gift-card-code").textContent;
    downloadQr(document.querySelector("#gift-card-qr"), `javier-martin-tarjeta-${code}.png`);
  } catch (error) {
    showStatus(giftStatus, error.message, true);
  }
});

const paymentSessionId = new URLSearchParams(window.location.search).get("session_id");
if (new URLSearchParams(window.location.search).get("gift") === "success" && paymentSessionId) {
  showPaidGiftCard(paymentSessionId);
} else if (new URLSearchParams(window.location.search).get("gift") === "cancelled") {
  showStatus(giftStatus, "El pago se canceló; no se ha generado ningún cargo.");
}

const staffLoginForm = document.querySelector("#staff-login");
const staffMessage = document.querySelector("#staff-message");
const staffTools = document.querySelector("#staff-tools");
const staffActionMessage = document.querySelector("#staff-action-message");
const staffQrResult = document.querySelector("#staff-qr-result");
const staffQrInput = document.querySelector("#staff-qr-code");
const staffCamera = document.querySelector("#staff-camera");
const staffScanButton = document.querySelector("#staff-scan");
const staffRedeemButton = document.querySelector("#staff-redeem");
const staffAttendButton = document.querySelector("#staff-attend");
const staffVipButton = document.querySelector("#staff-vip");
const redeemConfirmRow = document.querySelector("#redeem-confirm-row");
const redeemConfirm = document.querySelector("#redeem-confirm");

function staffRequest(action, data = {}) {
  if (!staffAccessToken) return Promise.reject(new Error("Inicia sesión para continuar."));
  return requestJson("/api/staff", {
    method: "POST",
    headers: { Authorization: `Bearer ${staffAccessToken}` },
    body: JSON.stringify({ action, ...data })
  });
}

function setStaffAuthenticated(isAuthenticated) {
  staffTools.hidden = !isAuthenticated;
  document.querySelector("#staff-logout").hidden = !isAuthenticated;
  staffLoginForm.querySelector('button[type="submit"]').hidden = isAuthenticated;
  document.querySelector("#staff-email").disabled = isAuthenticated;
  document.querySelector("#staff-password").disabled = isAuthenticated;
}

staffLoginForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!staffLoginForm.reportValidity()) return;
  try {
    const result = await requestJson("/api/staff-auth", {
      method: "POST",
      body: JSON.stringify({
        email: document.querySelector("#staff-email").value,
        password: document.querySelector("#staff-password").value
      })
    });
    staffAccessToken = result.accessToken;
    setStaffAuthenticated(true);
    showStatus(staffMessage, "Sesión segura iniciada.");
    await loadAmbassadors();
  } catch (error) {
    showStatus(staffMessage, error.message, true);
  }
});

document.querySelector("#staff-logout").addEventListener("click", () => {
  staffAccessToken = null;
  stopStaffScanner();
  setStaffAuthenticated(false);
  staffLoginForm.reset();
  showStatus(staffMessage, "Sesión cerrada.");
});

async function verifyStaffQr(value) {
  const code = value.trim();
  if (!code) return;
  staffRedeemButton.hidden = true;
  staffAttendButton.hidden = true;
  staffVipButton.hidden = true;
  redeemConfirmRow.hidden = true;
  redeemConfirm.checked = false;
  activeGiftCode = null;
  activeStaffReservationToken = null;
  try {
    if (code.toUpperCase().startsWith("GIFT:")) {
      const giftCode = code.slice(5).trim().toUpperCase();
      const result = await staffRequest("validate-gift", { code: giftCode });
      activeGiftCode = giftCode;
      showStatus(staffQrResult, `Tarjeta activa por ${(result.amountCents / 100).toFixed(2)} €. Canjear es una acción irreversible.`);
      staffRedeemButton.hidden = false;
      return;
    }
    const token = code.toUpperCase().startsWith("RESERVATION:") ? code.slice(12).trim() : code;
    const result = await staffRequest("validate-reservation", { qrToken: token });
    activeStaffReservationToken = token;
    showStatus(staffQrResult, `Reserva ${result.status}: ${result.guestName}, ${result.guests} comensales · ${result.date} ${result.time}.`);
    staffAttendButton.hidden = result.status === "ATTENDED";
    staffVipButton.hidden = result.vip;
    if (result.vip) showStatus(staffQrResult, `Cliente VIP · ${result.guestName}, ${result.guests} comensales · ${result.date} ${result.time} · ${result.status}.`);
  } catch (error) {
    showStatus(staffQrResult, error.message, true);
  }
}

document.querySelector("#staff-qr-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  await verifyStaffQr(staffQrInput.value);
});
staffRedeemButton.addEventListener("click", async () => {
  if (!activeGiftCode) return;
  if (!redeemConfirm.checked) {
    redeemConfirmRow.hidden = false;
    showStatus(staffQrResult, "Confirma el canje presencial antes de continuar.");
    redeemConfirm.focus();
    return;
  }
  try {
    const result = await staffRequest("redeem-gift", { code: activeGiftCode });
    showStatus(staffQrResult, `Tarjeta canjeada. Importe: ${(result.amountCents / 100).toFixed(2)} €.`);
    staffRedeemButton.hidden = true;
    redeemConfirmRow.hidden = true;
    redeemConfirm.checked = false;
    activeGiftCode = null;
  } catch (error) {
    showStatus(staffQrResult, error.message, true);
  }
});
staffAttendButton.addEventListener("click", async () => {
  if (!activeStaffReservationToken) return;
  try {
    const result = await staffRequest("attend-reservation", { qrToken: activeStaffReservationToken });
    showStatus(staffQrResult, result.points_awarded
      ? `Asistencia registrada. Se han sumado ${result.points_awarded} puntos al embajador.`
      : "Asistencia registrada. No había un referido asociado.");
    staffAttendButton.hidden = true;
    activeStaffReservationToken = null;
    await loadAmbassadors();
  } catch (error) {
    showStatus(staffQrResult, error.message, true);
  }
});
staffVipButton.addEventListener("click", async () => {
  if (!activeStaffReservationToken) return;
  try {
    await staffRequest("mark-vip", { qrToken: activeStaffReservationToken });
    showStatus(staffQrResult, "Cliente etiquetado como VIP en el CRM.");
    staffVipButton.hidden = true;
  } catch (error) {
    showStatus(staffQrResult, error.message, true);
  }
});

function stopStaffScanner() {
  if (staffCameraFrame !== null) cancelAnimationFrame(staffCameraFrame);
  staffCameraFrame = null;
  if (staffCameraStream) staffCameraStream.getTracks().forEach((track) => track.stop());
  staffCameraStream = null;
  staffCamera.pause();
  staffCamera.srcObject = null;
  staffCamera.hidden = true;
  staffScanButton.textContent = "Escanear con cámara";
}

async function scanStaffFrame(detector) {
  if (!staffCameraStream) return;
  try {
    if (staffCamera.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) {
      const codes = await detector.detect(staffCamera);
      if (codes.length) {
        staffQrInput.value = codes[0].rawValue;
        stopStaffScanner();
        await verifyStaffQr(staffQrInput.value);
        return;
      }
    }
    staffCameraFrame = requestAnimationFrame(() => scanStaffFrame(detector));
  } catch (error) {
    stopStaffScanner();
    showStatus(staffQrResult, `No se pudo leer el QR: ${error.message}`, true);
  }
}

staffScanButton.addEventListener("click", async () => {
  if (staffCameraStream) {
    stopStaffScanner();
    return;
  }
  if (!("BarcodeDetector" in window) || !navigator.mediaDevices?.getUserMedia) {
    showStatus(staffQrResult, "Escáner no disponible en este navegador o contexto. Introduce el código manualmente.", true);
    return;
  }
  try {
    const detector = new BarcodeDetector({ formats: ["qr_code"] });
    staffCameraStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: "environment" } }, audio: false });
    staffCamera.srcObject = staffCameraStream;
    staffCamera.hidden = false;
    await staffCamera.play();
    staffScanButton.textContent = "Detener escáner";
    scanStaffFrame(detector);
  } catch (error) {
    stopStaffScanner();
    showStatus(staffQrResult, error.name === "NotAllowedError" ? "Acceso a la cámara denegado." : `No se pudo abrir la cámara: ${error.message}`, true);
  }
});

document.querySelector("#staff-mention-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  try {
    const result = await staffRequest("verify-mention", {
      referralCode: document.querySelector("#mention-referral").value.trim(),
      url: document.querySelector("#mention-url").value.trim()
    });
    showStatus(staffActionMessage, result.duplicate ? "Esta mención ya se había contabilizado." : `Mención validada: ${result.pointsAwarded} puntos asignados.`);
    form.reset();
    await loadAmbassadors();
  } catch (error) {
    showStatus(staffActionMessage, error.message, true);
  }
});

document.querySelector("#staff-ambassador-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  try {
    const result = await staffRequest("create-ambassador", {
      name: document.querySelector("#ambassador-name").value.trim(),
      email: document.querySelector("#ambassador-email").value.trim()
    });
    showStatus(staffActionMessage, `Embajador creado. Código: ${result.referralCode}`);
    form.reset();
    await loadAmbassadors();
  } catch (error) {
    showStatus(staffActionMessage, error.message, true);
  }
});

async function loadAmbassadors() {
  try {
    const result = await staffRequest("list-ambassadors");
    document.querySelector("#ambassador-list").innerHTML = result.ambassadors.map((ambassador) => `
      <article class="ambassador-entry">
        <strong>${escapeHtml(ambassador.name)}</strong> · ${escapeHtml(ambassador.referralCode)}
        <span> · ${ambassador.points} puntos</span>
      </article>
    `).join("");
  } catch (error) {
    showStatus(staffActionMessage, error.message, true);
  }
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}

if ("serviceWorker" in navigator && window.location.protocol !== "file:") {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("/service-worker.js").catch((error) => {
      console.error("No se pudo registrar el service worker:", error);
    });
  });
}

setLocale("es");
