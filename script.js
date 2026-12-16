/**
 * RAFA 930 — Modular Vanilla JavaScript (ES6+)
 * Zero external libraries or frameworks.
 * Handles: i18n (ES/CA/EN), sticky nav & solid mobile menu, scroll optical focus,
 * discography & collaborator filters, YouTube/Spotify privacy embeds,
 * GDPR cookie consent, contact validation & legal tools.
 */

'use strict';

if ('scrollRestoration' in history) {
  history.scrollRestoration = 'manual';
}

/* ==========================================================================
   1. Data Catalog (Collaborators & Gallery)
   ========================================================================== */

const COLLABORATORS = [
  {
    id: 'incrife',
    name: 'Incrife',
    category: 'prod',
    handle: '@incrife',
    url: 'https://www.instagram.com/incrife/',
    avatar: './assets/colab-incrife.webp',
    position: 'center center',
    role: { es: 'Productor · Foto', ca: 'Productor · Foto', en: 'Producer · Photo' },
    bio: {
      es: 'Responsable de la identidad fotográfica en claroscuro y producción visual oficial.',
      ca: 'Responsable de la identitat fotogràfica en clarobscur i producció visual oficial.',
      en: 'Lead chiaroscuro photographer and official visual producer.',
    },
  },
  {
    id: 'ouxxox',
    name: 'Ouxxox',
    category: 'prod',
    handle: '@ouxxox.res0',
    url: 'https://www.instagram.com/ouxxox.res0/',
    avatar: './assets/colab-ouxxox.webp',
    position: 'center center',
    role: { es: 'Beatmaker', ca: 'Beatmaker', en: 'Beatmaker' },
    bio: {
      es: 'Beatmaker especializado en bases de trap melódico y diseño sonoro.',
      ca: 'Beatmaker especialitzat en bases de trap melòdic i disseny sonor.',
      en: 'Beatmaker specializing in melodic trap instrumentals and sound design.',
    },
  },
  {
    id: 'elnobir',
    name: 'Elnobir',
    category: 'prod',
    handle: '@elnobir',
    url: 'https://www.instagram.com/elnobir/',
    avatar: './assets/colab-elnobir.jpg',
    position: 'center 20%',
    role: { es: 'Artista · Foto', ca: 'Artista · Foto', en: 'Artist · Photo' },
    bio: {
      es: 'Artista visual y fotógrafo colaborador en sesiones editoriales urbanas con RAFA 930.',
      ca: 'Artista visual i fotògraf col·laborador en sessions editorials urbanes amb RAFA 930.',
      en: 'Visual artist and photographer collaborating on urban editorial shoots with RAFA 930.',
    },
  },
  {
    id: 'therassam',
    name: 'Therassam',
    category: 'vocal',
    handle: '@therassam',
    url: 'https://www.instagram.com/therassam/',
    avatar: './assets/colab-therassam.webp',
    position: 'center center',
    role: { es: 'Artista Vocal', ca: 'Artista Vocal', en: 'Vocal Artist' },
    bio: {
      es: 'Artista urbano y colaborador vocal habitual en el estudio y la escena del Besòs.',
      ca: 'Artista urbà i col·laborador vocal habitual a l’estudi i l’escena del Besòs.',
      en: 'Urban artist and regular vocal collaborator in the Barcelona / Besòs scene.',
    },
  },
  {
    id: 'kingsla',
    name: 'Kingsla',
    category: 'vocal',
    handle: '@amine_grafi',
    url: 'https://www.instagram.com/amine_grafi/',
    avatar: './assets/colab-amine.webp',
    position: 'center center',
    role: { es: 'Artista', ca: 'Artista', en: 'Artist' },
    bio: {
      es: 'Artista colaborador en proyectos musicales y visuales de la escena underground.',
      ca: 'Artista col·laborador en projectes musicals i visuals de l’escena underground.',
      en: 'Collaborating artist across underground music and visual projects.',
    },
  },
  {
    id: 'salma',
    name: 'Salma',
    category: 'model',
    handle: '@ssalmaem',
    url: 'https://www.instagram.com/ssalmaem/',
    avatar: './assets/colab-salma.webp',
    position: 'center center',
    role: { es: 'Modelo', ca: 'Model', en: 'Model' },
    bio: {
      es: 'Modelo protagonista en sesiones fotográficas editoriales y visuales oficiales.',
      ca: 'Model protagonista en sessions fotogràfiques editorials i visuals oficials.',
      en: 'Lead model in official editorial photography and visual campaigns.',
    },
  },
  {
    id: 'toliyug',
    name: 'Toliyug',
    category: 'model',
    handle: '@toliyug',
    url: 'https://www.instagram.com/toliyug/',
    avatar: './assets/colab-toliyug.webp',
    position: 'center center',
    role: { es: 'Modelo', ca: 'Model', en: 'Model' },
    bio: {
      es: 'Modelo editorial en campañas de moda urbana y fotografía nocturna en Barcelona.',
      ca: 'Model editorial en campanyes de moda urbana i fotografia nocturna a Barcelona.',
      en: 'Editorial model in urban fashion campaigns and night street shoots.',
    },
  },
  {
    id: 'quiriat',
    name: 'Quiriat Jearim',
    category: 'model',
    handle: '@quiriatmenjivar',
    url: 'https://www.instagram.com/quiriatmenjivar',
    avatar: './assets/colab-derasmenjivar.webp',
    position: 'center center',
    role: { es: 'Modelo', ca: 'Model', en: 'Model' },
    bio: {
      es: 'Modelo en visuales, rodajes y fotografías de portada para sencillos de RAFA 930.',
      ca: 'Model en visuals, rodatges i fotografies de portada per a senzills de RAFA 930.',
      en: 'Model featured in single cover art and music video shoots for RAFA 930.',
    },
  },
];

/* ==========================================================================
   2. Internationalization Dictionary (ES / CA / EN)
   ========================================================================== */

const COOKIE_STORAGE_KEY = 'rafa930_cookie_consent_v1';
const LANG_STORAGE_KEY = 'rafa930_lang';

const I18N = {
  es: {
    skipLink: 'Saltar al contenido',
    splashLoadingStatus: 'Cargando RAFA 930...',
    navHome: 'Inicio',
    navBio: 'Biografía',
    navDiscography: 'Discografía',
    navGallery: 'Galería',
    navContact: 'Contacto',
    heroCtaPrimary: 'Escuchar Música',
    heroCtaBio: 'Biografía',
    heroCtaSecondary: 'Contacto y Booking',
    bioEyebrow: 'Identidad, Historia & Orígenes',
    bioTitle: 'Biografía Oficial',
    bioLead:
      'Rafael Moreno Román, conocido como RAFA 930, es un artista y compositor nacido en Mataró y criado en el barrio de La Mina (Sant Adrià de Besòs, 08930, Barcelona), que transforma experiencias reales en música urbana directa y honesta.',
    bioBody1:
      'Con temas como «De Vuelta», une emoción y verdad bajo su proyecto artístico independiente RAFA 930, completando su identidad creativa como desarrollador de aplicaciones y webs y fotógrafo y director visual.',
    discEyebrow: 'Catálogo Seleccionado',
    discTitle: 'Discografía Oficial',
    discAll: 'Todos (4)',
    discVideo: 'Videoclips (1)',
    discAudio: 'Singles / Audio (3)',
    track1Sub: 'Videoclip Oficial',
    track2Sub: 'Audio Oficial',
    track3Sub: 'La Vida Es Bella',
    track4Sub: 'Audio Oficial',
    videoPrivacyNote: 'Haz clic para reproducir (modo privacidad YouTube)',
    spotifyCardMeta: 'RAFA 930 · Reproductor oficial',
    spotifyCardBtn: 'Escuchar en Spotify',
    spotifyCardClose: 'Cerrar reproductor ✕',
    galEyebrow: 'Colaboraciones y Créditos',
    galTitle: 'Galería de Colaboradores',
    galAll: 'Todos (8)',
    galProd: 'Producción y Foto',
    galVocal: 'Artistas',
    galModel: 'Modelos',
    contactEyebrow: 'Booking & Management',
    contactTitle: 'Contacto Directo',
    contactLead:
      'Para contratación de conciertos, festivales, colaboraciones musicales o proyectos creativos. Respuesta directa en menos de 24 horas.',
    contactEmailLabel: 'Correo oficial',
    contactSocialsLabel: 'Redes y plataformas',
    lblName: 'Nombre completo *',
    lblEmail: 'Correo electrónico *',
    lblPhone: 'Teléfono / WhatsApp *',
    lblType: 'Tipo de consulta',
    optShow: 'Concierto / Festival',
    optFeat: 'Colaboración / Estudio',
    optVisual: 'Fotografía / Web',
    optPress: 'Prensa / Entrevista',
    lblMessage: 'Detalles del proyecto *',
    lblPrivacyPre: 'He leído y acepto la',
    lblPrivacyLink: 'Política de Privacidad',
    lblPrivacyPost: 'y el tratamiento de mis datos para gestionar esta consulta. *',
    rgpdLayerRespLbl: 'Responsable:',
    rgpdLayerRespVal:
      'Rafael Moreno Román (RAFA 930) · Mataró / Sant Adrià de Besòs (08930), provincia de Barcelona, España · https://rafa930.com · rafa.930music@gmail.com',
    rgpdLayerFinLbl: 'Finalidad y Legitimación:',
    rgpdLayerFinVal:
      'Responder tu consulta o solicitud de booking basada en tu consentimiento expreso (art. 6.1.a RGPD). No se ceden datos a terceros.',
    rgpdLayerDerLbl: 'Derechos:',
    rgpdLayerDerVal: 'Acceso, rectificación, supresión y oposición escribiendo a rafa.930music@gmail.com.',
    rgpdLayerMore: 'Más información',
    btnSubmit: 'Enviar solicitud',
    phName: 'Tu nombre o entidad',
    phEmail: 'nombre@dominio.com',
    phMessage: 'Cuéntame fechas estimadas, ciudad o idea...',
    footerBrandDesc:
      'Música urbana, desarrollo de aplicaciones y webs modernas, y fotografía artística con dirección visual en claroscuro desde Barcelona.',
    footerNavTitle: 'Secciones',
    footerPlatformsTitle: 'Plataformas',
    footerLegalTitle: 'Legal',
    footerCopyright: '© 2026 RAFA 930 · Rafael Moreno Román · rafa930.com. Todos los derechos reservados.',
    footerNotice: 'Aviso Legal',
    footerPrivacy: 'Política de Privacidad',
    footerCookies: 'Política de Cookies',
    footerCookiePrefs: 'Gestionar cookies',
    floatingCookieLabel: 'Gestionar cookies',
    fabContact: 'Contacto',
    cookieBannerTitle: 'Uso de cookies y privacidad (RGPD / LSSI-CE)',
    cookieBannerText:
      'Utilizamos almacenamiento técnico necesario para el funcionamiento básico y, solo con tu consentimiento expreso, categorías opcionales de analítica y reproductores externos (Spotify y YouTube).',
    cookieReadPolicy: 'Ver Política de Cookies',
    cookieConfigure: 'Configurar cookies',
    cookieReject: 'Rechazar opcionales',
    cookieAccept: 'Aceptar todas',
    cookiePrefsEyebrow: 'RGPD · LSSI-CE',
    cookiePrefsTitle: 'Configuración de Cookies',
    cookiePrefsIntro:
      'Elige qué categorías autorizas en rafa930.com. Puedes modificar o revocar tu consentimiento en cualquier momento desde el pie de página.',
    cookieCatTechTitle: '1. Cookies técnicas necesarias',
    cookieCatTechDesc: 'Almacena tu elección de cookies e idioma técnico para garantizar el funcionamiento básico.',
    cookieAlwaysOn: 'Siempre activas',
    cookieCatAnalyticsTitle: '2. Analíticas',
    cookieCatAnalyticsDesc:
      'Medición estadística anónima y agregada sobre rendimiento y uso de secciones del sitio.',
    cookieCatMediaTitle: '3. Multimedia externa (Spotify y YouTube)',
    cookieCatMediaDesc:
      'Carga los videoclips mediante youtube-nocookie.com y el reproductor de Spotify solo cuando interactúas con ellos.',
    cookieSavePrefs: 'Guardar',
    copyEmailLabel: 'Copiar correo oficial rafa.930music@gmail.com',
    copyEmailCopied: 'Correo copiado al portapapeles',
    errName: 'Introduce tu nombre completo (mínimo 2 caracteres).',
    errEmail: 'Introduce un correo electrónico válido.',
    errPhone: 'Introduce un teléfono o WhatsApp válido.',
    errMessage: 'Describe tu propuesta con al menos 15 caracteres.',
    errMessageLinks: 'Por seguridad, evita incluir enlaces o URLs en este formulario.',
    errPrivacy: 'Debes aceptar la política de privacidad para continuar.',
    errBotFast: 'Por seguridad, espera unos segundos antes de enviar la solicitud.',
    errCooldownTpl: 'Por seguridad, espera {s} segundos antes de realizar otro envío.',
    formSuccess: 'Solicitud validada correctamente. Puedes enviarla directamente por correo o WhatsApp:',
  },
  ca: {
    skipLink: 'Saltar al contingut',
    splashLoadingStatus: 'Carregant RAFA 930...',
    navHome: 'Inici',
    navBio: 'Biografia',
    navDiscography: 'Discografia',
    navGallery: 'Galeria',
    navContact: 'Contacte',
    heroCtaPrimary: 'Escoltar Música',
    heroCtaBio: 'Biografia',
    heroCtaSecondary: 'Contacte i Booking',
    bioEyebrow: 'Identitat, Història & Orígens',
    bioTitle: 'Biografia Oficial',
    bioLead:
      'Rafael Moreno Román, conegut com a RAFA 930, és un artista i compositor nascut a Mataró i criat al barri de La Mina (Sant Adrià de Besòs, 08930, Barcelona), que transforma experiències reals en música urbana directa i honesta.',
    bioBody1:
      'Amb temes com «De Vuelta», uneix emoció i veritat sota el seu projecte artístic independent RAFA 930, completant la seva identitat creativa com a desenvolupador d’aplicacions i webs i fotògraf i director visual.',
    discEyebrow: 'Catàleg Seleccionat',
    discTitle: 'Discografia Oficial',
    discAll: 'Tots (4)',
    discVideo: 'Videoclips (1)',
    discAudio: 'Senzills / Àudio (3)',
    track1Sub: 'Videoclip Oficial',
    track2Sub: 'Àudio Oficial',
    track3Sub: 'La Vida Es Bella',
    track4Sub: 'Àudio Oficial',
    videoPrivacyNote: 'Fes clic per reproduir (mode privacitat YouTube)',
    spotifyCardMeta: 'RAFA 930 · Reproductor oficial',
    spotifyCardBtn: 'Escoltar a Spotify',
    spotifyCardClose: 'Tancar reproductor ✕',
    galEyebrow: 'Col·laboracions i Crèdits',
    galTitle: 'Galeria de Col·laboradors',
    galAll: 'Tots (8)',
    galProd: 'Producció i Foto',
    galVocal: 'Artistes',
    galModel: 'Models',
    contactEyebrow: 'Booking & Management',
    contactTitle: 'Contacte Directe',
    contactLead:
      'Per a contractació de concerts, festivals, col·laboracions musicals o projectes creatius. Resposta directa en menys de 24 hores.',
    contactEmailLabel: 'Correu oficial',
    contactSocialsLabel: 'Xarxes i plataformes',
    lblName: 'Nom complet *',
    lblEmail: 'Correu electrònic *',
    lblPhone: 'Telèfon / WhatsApp *',
    lblType: 'Tipus de consulta',
    optShow: 'Concert / Festival',
    optFeat: 'Col·laboració / Estudi',
    optVisual: 'Fotografia / Web',
    optPress: 'Premsa / Entrevista',
    lblMessage: 'Detalls del projecte *',
    lblPrivacyPre: 'He llegit i accepto la',
    lblPrivacyLink: 'Política de Privacitat',
    lblPrivacyPost: 'i el tractament de les meves dades per gestionar aquesta consulta. *',
    rgpdLayerRespLbl: 'Responsable:',
    rgpdLayerRespVal:
      'Rafael Moreno Román (RAFA 930) · Mataró / Sant Adrià de Besòs (08930), província de Barcelona, Espanya · https://rafa930.com · rafa.930music@gmail.com',
    rgpdLayerFinLbl: 'Finalitat i Legitimació:',
    rgpdLayerFinVal:
      'Respondre la teva consulta o sol·licitud de booking basada en el teu consentiment exprés (art. 6.1.a RGPD). No se cedeixen dades a tercers.',
    rgpdLayerDerLbl: 'Drets:',
    rgpdLayerDerVal: 'Accés, rectificació, supressió i oposició escrivint a rafa.930music@gmail.com.',
    rgpdLayerMore: 'Més informació',
    btnSubmit: 'Enviar sol·licitud',
    phName: 'El teu nom o entitat',
    phEmail: 'nom@domini.com',
    phMessage: 'Explica’m dates estimades, ciutat o idea...',
    footerBrandDesc:
      'Música urbana, desenvolupament d’aplicacions i webs modernes, i fotografia artística amb direcció visual en clarobscur des de Barcelona.',
    footerNavTitle: 'Seccions',
    footerPlatformsTitle: 'Plataformes',
    footerLegalTitle: 'Legal',
    footerCopyright: '© 2026 RAFA 930 · Rafael Moreno Román · rafa930.com. Tots els drets reservats.',
    footerNotice: 'Avís Legal',
    footerPrivacy: 'Política de Privacitat',
    footerCookies: 'Política de Cookies',
    footerCookiePrefs: 'Gestionar cookies',
    floatingCookieLabel: 'Gestionar cookies',
    fabContact: 'Contacte',
    cookieBannerTitle: 'Ús de cookies i privacitat (RGPD / LSSI-CE)',
    cookieBannerText:
      'Utilitzem emmagatzematge tècnic necessari per al funcionament bàsic i, només amb el teu consentiment exprés, categories opcionals d’analítica i reproductors externs (Spotify i YouTube).',
    cookieReadPolicy: 'Veure Política de Cookies',
    cookieConfigure: 'Configurar cookies',
    cookieReject: 'Rebutjar opcionals',
    cookieAccept: 'Acceptar totes',
    cookiePrefsEyebrow: 'RGPD · LSSI-CE',
    cookiePrefsTitle: 'Configuració de Cookies',
    cookiePrefsIntro:
      'Tria quines categories autoritzes a rafa930.com. Pots modificar o revocar el teu consentiment en qualsevol moment des del peu de pàgina.',
    cookieCatTechTitle: '1. Cookies tècniques necessàries',
    cookieCatTechDesc: 'Emmagatzema la teva elecció de cookies i idioma tècnic per garantir el funcionament bàsic.',
    cookieAlwaysOn: 'Sempre actives',
    cookieCatAnalyticsTitle: '2. Analítiques',
    cookieCatAnalyticsDesc:
      'Mesurament estadístic anònim i agregat sobre rendiment i ús de seccions del lloc.',
    cookieCatMediaTitle: '3. Multimèdia externa (Spotify i YouTube)',
    cookieCatMediaDesc:
      'Carrega els videoclips mitjançant youtube-nocookie.com i el reproductor de Spotify només quan hi interactues.',
    cookieSavePrefs: 'Desar',
    copyEmailLabel: 'Copiar correu oficial rafa.930music@gmail.com',
    copyEmailCopied: 'Correu copiat al porta-retalls',
    errName: 'Introdueix el teu nom complet (mínim 2 caràcters).',
    errEmail: 'Introdueix un correu electrònic vàlid.',
    errPhone: 'Introdueix un telèfon o WhatsApp vàlid.',
    errMessage: 'Descriu la teva proposta amb almenys 15 caràcters.',
    errMessageLinks: 'Per seguretat, evita incloure enllaços o URLs en aquest formulari.',
    errPrivacy: 'Has d’acceptar la política de privacitat per continuar.',
    errBotFast: 'Per seguretat, espera uns segons abans d’enviar la sol·licitud.',
    errCooldownTpl: 'Per seguretat, espera {s} segons abans de fer un altre enviament.',
  },
  en: {
    skipLink: 'Skip to content',
    splashLoadingStatus: 'Loading RAFA 930...',
    navHome: 'Home',
    navBio: 'Biography',
    navDiscography: 'Discography',
    navGallery: 'Gallery',
    navContact: 'Contact',
    heroCtaPrimary: 'Listen to Music',
    heroCtaBio: 'Biography',
    heroCtaSecondary: 'Booking & Contact',
    bioEyebrow: 'Identity, Story & Roots',
    bioTitle: 'Official Biography',
    bioLead:
      'Rafael Moreno Román, known as RAFA 930, is an artist and songwriter born in Mataró and raised in La Mina (Sant Adrià de Besòs, 08930, Barcelona), turning real-life experiences into direct, honest urban music.',
    bioBody1:
      'With tracks like "De Vuelta", he brings emotion and truth together under his independent artistic project RAFA 930, completing his creative identity as an app and web developer and photographer and visual director.',
    discEyebrow: 'Selected Catalog',
    discTitle: 'Official Discography',
    discAll: 'All (4)',
    discVideo: 'Music Videos (1)',
    discAudio: 'Singles / Audio (3)',
    track1Sub: 'Official Music Video',
    track2Sub: 'Official Audio',
    track3Sub: 'La Vida Es Bella',
    track4Sub: 'Official Audio',
    videoPrivacyNote: 'Click to play (YouTube privacy mode)',
    spotifyCardMeta: 'RAFA 930 · Official player',
    spotifyCardBtn: 'Listen on Spotify',
    spotifyCardClose: 'Close player ✕',
    galEyebrow: 'Collaborations & Credits',
    galTitle: 'Collaborators Gallery',
    galAll: 'All (8)',
    galProd: 'Production & Photo',
    galVocal: 'Artists',
    galModel: 'Models',
    contactEyebrow: 'Booking & Management',
    contactTitle: 'Direct Contact',
    contactLead:
      'For concert bookings, festivals, studio collaborations, or creative direction. Direct response within 24 hours.',
    contactEmailLabel: 'Official email',
    contactSocialsLabel: 'Socials & platforms',
    lblName: 'Full name *',
    lblEmail: 'Email address *',
    lblPhone: 'Phone / WhatsApp *',
    lblType: 'Inquiry type',
    optShow: 'Concert / Festival',
    optFeat: 'Collaboration / Studio',
    optVisual: 'Photography / Web',
    optPress: 'Press / Interview',
    lblMessage: 'Project details *',
    lblPrivacyPre: 'I have read and accept the',
    lblPrivacyLink: 'Privacy Policy',
    lblPrivacyPost: 'and the processing of my data to manage this inquiry. *',
    rgpdLayerRespLbl: 'Controller:',
    rgpdLayerRespVal:
      'Rafael Moreno Román (RAFA 930) · Mataró / Sant Adrià de Besòs (08930), Barcelona, Spain · https://rafa930.com · rafa.930music@gmail.com',
    rgpdLayerFinLbl: 'Purpose & Legal Basis:',
    rgpdLayerFinVal:
      'Respond to your booking or contact inquiry based on your explicit consent (Art. 6(1)(a) GDPR). No data shared with third parties.',
    rgpdLayerDerLbl: 'Rights:',
    rgpdLayerDerVal: 'Access, rectification, erasure, and objection by emailing rafa.930music@gmail.com.',
    rgpdLayerMore: 'More information',
    btnSubmit: 'Send request',
    phName: 'Your name or organization',
    phEmail: 'name@domain.com',
    phMessage: 'Share estimated dates, city, or project details...',
    footerBrandDesc:
      'Urban music, modern web and app development, and chiaroscuro artistic photography from Barcelona.',
    footerNavTitle: 'Sections',
    footerPlatformsTitle: 'Platforms',
    footerLegalTitle: 'Legal',
    footerCopyright: '© 2026 RAFA 930 · Rafael Moreno Román · rafa930.com. All rights reserved.',
    footerNotice: 'Legal Notice',
    footerPrivacy: 'Privacy Policy',
    footerCookies: 'Cookie Policy',
    footerCookiePrefs: 'Manage cookies',
    floatingCookieLabel: 'Manage cookies',
    fabContact: 'Contact',
    cookieBannerTitle: 'Cookies & Privacy (GDPR / LSSI-CE)',
    cookieBannerText:
      'We use essential technical storage for core functionality and, only with your explicit consent, optional analytics and external players (Spotify & YouTube).',
    cookieReadPolicy: 'View Cookie Policy',
    cookieConfigure: 'Cookie settings',
    cookieReject: 'Reject optional',
    cookieAccept: 'Accept all',
    cookiePrefsEyebrow: 'GDPR · LSSI-CE',
    cookiePrefsTitle: 'Cookie Settings',
    cookiePrefsIntro:
      'Choose which categories you authorize on rafa930.com. You can update or withdraw your consent at any time from the footer.',
    cookieCatTechTitle: '1. Strictly necessary cookies',
    cookieCatTechDesc: 'Stores your cookie preference and technical interface language for core site functionality.',
    cookieAlwaysOn: 'Always active',
    cookieCatAnalyticsTitle: '2. Analytics',
    cookieCatAnalyticsDesc:
      'Anonymous, aggregated performance and section usage statistics.',
    cookieCatMediaTitle: '3. External media (Spotify & YouTube)',
    cookieCatMediaDesc:
      'Loads music videos via youtube-nocookie.com and the Spotify player only when you interact with them.',
    cookieSavePrefs: 'Save',
    copyEmailLabel: 'Copy official email rafa.930music@gmail.com',
    copyEmailCopied: 'Email copied to clipboard',
    errName: 'Please enter your full name (at least 2 characters).',
    errEmail: 'Please enter a valid email address.',
    errPhone: 'Please enter a valid phone or WhatsApp number.',
    errMessage: 'Please describe your proposal (at least 15 characters).',
    errMessageLinks: 'For security, please do not include links or URLs in this form.',
    errPrivacy: 'You must accept the privacy notice to proceed.',
    errBotFast: 'For security, please wait a few seconds before submitting.',
    errCooldownTpl: 'For security, please wait {s} seconds before submitting again.',
    formSuccess: 'Request validated. Send directly via email or WhatsApp below:',
  },
};

/* ==========================================================================
   3. Application State & DOM Helpers
   ========================================================================== */

const state = {
  lang: 'es',
  galleryFilter: 'all',
  consent: {
    necessary: true,
    analytics: false,
    media: false,
    hasChoice: false,
  },
};

let pendingMediaAction = null;
let openCookiePrefsModal = () => {};
let revealScrollFocusNow = () => {};
let observeRevealItems = () => {};

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => Array.from(document.querySelectorAll(selector));

function createEl(tag, className, textContent) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (textContent !== undefined) el.textContent = textContent;
  return el;
}

/* ==========================================================================
   4. Media Reveal (Blur-to-Clear) & Collaborators Gallery (Instagram Badge)
   ========================================================================== */

const prefersReducedMotionQuery = () =>
  typeof window.matchMedia === 'function' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function setMediaRevealState(el, revealed) {
  if (!el) return;
  el.classList.toggle('is-revealed', revealed);
  el.classList.toggle('is-blurred', !revealed);
  if (el.getAttribute('role') === 'button' && el.hasAttribute('aria-pressed')) {
    el.setAttribute('aria-pressed', String(revealed));
  }
}

let lastInputModality = 'pointer';
let modalityTracked = false;

function ensureInputModalityTracking() {
  if (modalityTracked) return;
  modalityTracked = true;
  document.addEventListener(
    'keydown',
    (e) => {
      if (e.key === 'Tab' || e.key.startsWith('Arrow') || e.key === 'Enter' || e.key === ' ') {
        lastInputModality = 'keyboard';
      }
    },
    true
  );
  document.addEventListener(
    'pointerdown',
    (e) => {
      lastInputModality = e.pointerType === 'touch' ? 'touch' : 'pointer';
    },
    true
  );
}

function bindMediaRevealEl(el) {
  if (!(el instanceof HTMLElement)) return;
  ensureInputModalityTracking();
  if (el.dataset.revealBound === '1') return;
  el.dataset.revealBound = '1';

  const mode = el.getAttribute('data-reveal-mode') || 'toggle';

  if (mode === 'toggle' && !el.hasAttribute('tabindex')) {
    el.setAttribute('tabindex', '0');
  }

  // El hover en ratón se gestiona en CSS (@media (hover: hover)) para evitar conflictos con taps táctiles
  el.addEventListener('focus', () => {
    if (lastInputModality === 'keyboard' || el.matches(':focus-visible')) {
      setMediaRevealState(el, true);
    }
  });

  el.addEventListener('blur', () => {
    setMediaRevealState(el, false);
  });

  if (mode === 'toggle') {
    el.addEventListener('click', (e) => {
      // Ignora activación sintética de teclado (ya gestionada por keydown)
      if (e.detail === 0) return;
      const nextRevealed = !el.classList.contains('is-revealed');
      setMediaRevealState(el, nextRevealed);
      if (!nextRevealed && lastInputModality === 'touch') {
        el.blur();
      }
    });

    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const nextRevealed = !el.classList.contains('is-revealed');
        setMediaRevealState(el, nextRevealed);
      }
    });
  }
}

function bindAllMediaReveals() {
  $$('.media-reveal').forEach((el) => bindMediaRevealEl(el));
}

function createInstagramIconSvg() {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('width', '13');
  svg.setAttribute('height', '13');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('fill', 'currentColor');
  svg.setAttribute('aria-hidden', 'true');
  const path = document.createElementNS(ns, 'path');
  path.setAttribute(
    'd',
    'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z'
  );
  svg.appendChild(path);
  return svg;
}

function renderGallery() {
  const grid = $('#gallery-grid');
  if (!grid) return;
  grid.textContent = '';

  const filtered =
    state.galleryFilter === 'all'
      ? COLLABORATORS
      : COLLABORATORS.filter((person) => person.category === state.galleryFilter);

  grid.dataset.count = String(filtered.length);
  ensureInputModalityTracking();

  filtered.forEach((person) => {
    const slot = createEl('div', 'gallery-reveal-slot reveal-item');
    slot.setAttribute('data-reveal-item', '');

    const figure = createEl('figure', 'gallery-item');

    const thumb = createEl('div', 'gallery-thumb');
    thumb.setAttribute('tabindex', '0');
    thumb.setAttribute('role', 'button');
    thumb.setAttribute('aria-pressed', 'false');
    thumb.setAttribute(
      'aria-label',
      `${person.name} — ${person.role[state.lang] || person.role.es}. Toca o enfoca para revelar la imagen`
    );

    const img = document.createElement('img');
    img.src = person.avatar;
    img.alt = `${person.name} — ${person.role[state.lang] || person.role.es} colaborador de RAFA 930`;
    img.width = 400;
    img.height = 400;
    img.loading = 'lazy';
    img.decoding = 'async';
    img.draggable = false;
    img.style.objectPosition = person.position || 'center center';
    img.addEventListener('error', () => {
      img.style.opacity = '0.25';
    });

    thumb.appendChild(img);

    const caption = createEl('figcaption', 'gallery-caption');
    const title = createEl('strong', 'gallery-name', person.name);
    const roleText = createEl('span', 'gallery-role-text', person.role[state.lang] || person.role.es);

    const actionsRow = createEl('div', 'gallery-actions-row');

    // Placeholder documentado si falta URL real de Instagram (no se inventan enlaces falsos)
    if (person.url) {
      const igLink = document.createElement('a');
      igLink.className = 'gallery-ig-btn';
      igLink.href = person.url;
      igLink.target = '_blank';
      igLink.rel = 'noopener noreferrer';
      igLink.setAttribute('aria-label', `Instagram de ${person.name}`);

      const iconBadge = createEl('span', 'gallery-ig-icon-badge');
      iconBadge.setAttribute('aria-hidden', 'true');
      iconBadge.appendChild(createInstagramIconSvg());

      igLink.append(iconBadge, document.createTextNode(person.handle || 'Instagram'));
      actionsRow.appendChild(igLink);
    } else {
      const placeholder = createEl('span', 'gallery-ig-placeholder', 'Instagram pendiente');
      placeholder.setAttribute('data-ig-placeholder', 'true');
      actionsRow.appendChild(placeholder);
    }

    // Toggle táctil / clic / teclado sobre .gallery-item sin interferir con el enlace de Instagram
    figure.addEventListener('click', (e) => {
      if (e.detail === 0) return;
      if (e.target instanceof Element && e.target.closest('a, button')) return;
      const revealed = figure.classList.toggle('is-revealed');
      thumb.setAttribute('aria-pressed', String(revealed));
      if (!revealed && lastInputModality === 'touch') {
        thumb.blur();
      }
    });

    thumb.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const revealed = figure.classList.toggle('is-revealed');
        thumb.setAttribute('aria-pressed', String(revealed));
      }
    });

    caption.append(title, roleText, actionsRow);
    figure.append(thumb, caption);
    slot.appendChild(figure);

    grid.appendChild(slot);
  });

  bindAllMediaReveals();
  observeRevealItems();
}

/* ==========================================================================
   5. Internationalization Switcher
   ========================================================================== */

const BIO_KEYWORDS = {
  es: ['RAFA 930', 'Mataró', 'La Mina', 'Sant Adrià de Besòs', 'Barcelona', 'música urbana', 'De Vuelta', 'desarrollador de aplicaciones y webs', 'fotógrafo y director visual'],
  ca: ['RAFA 930', 'Mataró', 'La Mina', 'Sant Adrià de Besòs', 'Barcelona', 'música urbana', 'De Vuelta', 'desenvolupador d’aplicacions i webs', 'fotògraf i director visual'],
  en: ['RAFA 930', 'Mataró', 'La Mina', 'Sant Adrià de Besòs', 'Barcelona', 'urban music', 'De Vuelta', 'app and web developer', 'photographer and visual director'],
};

function renderRichKeywords(el, text, keywords) {
  if (!keywords || keywords.length === 0) {
    el.textContent = text;
    return;
  }
  const sorted = [...keywords].sort((a, b) => b.length - a.length);
  const escaped = sorted.map((kw) => kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const pattern = new RegExp(`(${escaped.join('|')})`, 'g');
  const parts = text.split(pattern);
  const frag = document.createDocumentFragment();

  parts.forEach((part) => {
    if (!part) return;
    if (sorted.includes(part)) {
      frag.appendChild(createEl('strong', 'bio-keyword', part));
    } else {
      frag.appendChild(document.createTextNode(part));
    }
  });

  el.textContent = '';
  el.appendChild(frag);
}

function applyLanguage(lang) {
  if (!I18N[lang]) return;
  state.lang = lang;
  if (!document.body.classList.contains('legal-page-body')) {
    document.documentElement.lang = lang;
  }

  try {
    window.localStorage.setItem(LANG_STORAGE_KEY, lang);
  } catch {
    // Storage unavailable
  }

  const dict = I18N[lang];
  const bioKeys = new Set(['bioLead', 'bioBody1']);

  $$('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (key && dict[key]) {
      if (bioKeys.has(key)) {
        renderRichKeywords(el, dict[key], BIO_KEYWORDS[lang]);
      } else {
        el.textContent = dict[key];
      }
    }
  });

  $$('[data-i18n-placeholder]').forEach((el) => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (key && dict[key] && 'placeholder' in el) {
      el.placeholder = dict[key];
    }
  });

  const copyEmailBtn = $('#copy-email-btn');
  if (copyEmailBtn && dict.copyEmailLabel) {
    copyEmailBtn.setAttribute('aria-label', dict.copyEmailLabel);
  }

  $$('.lang-btn').forEach((btn) => {
    const active = btn.getAttribute('data-lang') === lang;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  });

  renderGallery();
}

/* ==========================================================================
   6. Accessible Sticky Navigation, Mobile Drawer & Scroll Spy
   ========================================================================== */

function initNavigation() {
  const header = $('.site-header');
  const menuToggle = $('#menu-toggle');
  const primaryNav = $('#primary-nav');
  const navCloseBtn = $('#nav-close-btn');
  const navOverlay = $('#nav-overlay');
  const navLinks = $$('.nav-link, .bottom-nav-link');
  const sections = $$('main section[id]');

  let activeId = 'inicio';
  let scrollLockUntil = 0;

  const setActiveNav = (targetId) => {
    if (!targetId) return;
    activeId = targetId;
    navLinks.forEach((link) => {
      const isMatch = link.getAttribute('href') === `#${targetId}`;
      link.classList.toggle('is-active', isMatch);
      if (isMatch) {
        link.setAttribute('aria-current', 'page');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  };

  const rootEl = document.documentElement;
  const FOCUSABLE_SELECTOR =
    'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

  const getVisibleNavFocusables = () => {
    if (!primaryNav) return [];
    const navItems = Array.from(primaryNav.querySelectorAll(FOCUSABLE_SELECTOR)).filter(
      (el) => el instanceof HTMLElement && (el.offsetParent !== null || window.getComputedStyle(el).position === 'fixed')
    );
    return /** @type {HTMLElement[]} */ (navItems);
  };

  const setScrollbarComp = () => {
    if (rootEl.classList.contains('menu-open')) return;
    const scrollbarWidth = Math.max(0, window.innerWidth - rootEl.clientWidth);
    rootEl.style.setProperty('--scrollbar-comp', `${scrollbarWidth}px`);
  };

  setScrollbarComp();

  const lockScroll = () => {
    setScrollbarComp();
    rootEl.classList.add('menu-open');
    document.body.classList.add('menu-open');
  };

  const unlockScroll = () => {
    rootEl.classList.remove('menu-open');
    document.body.classList.remove('menu-open');
  };

  const closeMenu = ({ restoreFocus = false } = {}) => {
    if (!menuToggle || !primaryNav) return;
    const wasOpen = primaryNav.classList.contains('is-open');
    primaryNav.classList.remove('is-open');
    menuToggle.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Abrir menú de navegación');

    if (navOverlay) {
      navOverlay.classList.remove('is-active');
      navOverlay.setAttribute('aria-hidden', 'true');
    }

    unlockScroll();

    if (wasOpen && restoreFocus) {
      menuToggle.focus();
    }
  };

  const openMenu = () => {
    if (!menuToggle || !primaryNav) return;
    lockScroll();
    primaryNav.classList.add('is-open');
    menuToggle.classList.add('is-open');
    menuToggle.setAttribute('aria-expanded', 'true');
    menuToggle.setAttribute('aria-label', 'Cerrar menú de navegación');

    if (navOverlay) {
      navOverlay.classList.add('is-active');
      navOverlay.setAttribute('aria-hidden', 'false');
    }

    const firstLink = primaryNav.querySelector('.nav-link');
    if (firstLink instanceof HTMLElement) {
      window.requestAnimationFrame(() => firstLink.focus());
    }
  };

  if (menuToggle && primaryNav) {
    menuToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      if (primaryNav.classList.contains('is-open')) {
        closeMenu({ restoreFocus: true });
      } else {
        openMenu();
      }
    });

    if (navCloseBtn) {
      navCloseBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        closeMenu({ restoreFocus: true });
      });
    }

    if (navOverlay) {
      navOverlay.addEventListener('click', () => {
        closeMenu({ restoreFocus: true });
      });
    }

    document.addEventListener('click', (e) => {
      if (
        primaryNav.classList.contains('is-open') &&
        header &&
        !header.contains(/** @type {Node} */ (e.target))
      ) {
        closeMenu({ restoreFocus: false });
      }
    });

    document.addEventListener('keydown', (e) => {
      if (!primaryNav.classList.contains('is-open')) return;

      if (e.key === 'Escape') {
        e.preventDefault();
        closeMenu({ restoreFocus: true });
        return;
      }

      if (e.key === 'Tab') {
        const focusables = getVisibleNavFocusables();
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement;

        if (e.shiftKey) {
          if (active === first || !focusables.includes(/** @type {HTMLElement} */ (active))) {
            e.preventDefault();
            last.focus();
          }
        } else if (active === last || !focusables.includes(/** @type {HTMLElement} */ (active))) {
          e.preventDefault();
          first.focus();
        }
      }
    });

    window.addEventListener(
      'resize',
      () => {
        if (window.innerWidth >= 768 && primaryNav.classList.contains('is-open')) {
          closeMenu({ restoreFocus: false });
        }
        setScrollbarComp();
      },
      { passive: true }
    );
  }

  if (primaryNav) {
    primaryNav.querySelectorAll('a').forEach((navAnchor) => {
      navAnchor.addEventListener('click', () => {
        if (primaryNav.classList.contains('is-open')) {
          closeMenu({ restoreFocus: false });
        }
      });
    });
  }

  $$('a[href^="#"]:not(.skip-link)').forEach((link) => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href') || '';
      if (href.length < 2) return;
      const targetId = href.slice(1);
      const targetEl = document.getElementById(targetId);
      if (!targetEl && targetId !== 'inicio') return;

      closeMenu({ restoreFocus: false });
      setActiveNav(targetId);
      scrollLockUntil = Date.now() + 750;

      if (targetId === 'inicio') {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (targetEl) {
        e.preventDefault();
        targetEl.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  const computeActiveSection = () => {
    if (sections.length === 0) return 'inicio';
    const scrollY = window.scrollY || window.pageYOffset || 0;
    const headerHeight = header ? header.getBoundingClientRect().height : 70;

    if (scrollY <= 60) return 'inicio';
    if (window.innerHeight + scrollY >= document.documentElement.scrollHeight - 24) {
      return sections[sections.length - 1].getAttribute('id') || 'contacto';
    }

    const triggerLine = Math.max(130, headerHeight + 70);
    let current = sections[0].getAttribute('id') || 'inicio';

    for (let i = 0; i < sections.length; i += 1) {
      if (sections[i].getBoundingClientRect().top <= triggerLine) {
        current = sections[i].getAttribute('id') || current;
      } else {
        break;
      }
    }
    return current;
  };

  let scrollTicking = false;
  const syncScrollSpy = () => {
    if (Date.now() < scrollLockUntil) return;
    const nextId = computeActiveSection();
    if (nextId !== activeId) setActiveNav(nextId);
  };

  window.addEventListener(
    'scroll',
    () => {
      if (!scrollTicking) {
        scrollTicking = true;
        window.requestAnimationFrame(() => {
          syncScrollSpy();
          scrollTicking = false;
        });
      }
    },
    { passive: true }
  );

  window.addEventListener('wheel', () => { scrollLockUntil = 0; }, { passive: true });
  window.addEventListener('touchstart', () => { scrollLockUntil = 0; }, { passive: true });
  setActiveNav(computeActiveSection());
}

/* ==========================================================================
   7. Scroll Reveal & Staggered Elements (IntersectionObserver)
   ========================================================================== */

function initScrollFocus() {
  const sections = $$('.scroll-focus-section');

  if (prefersReducedMotionQuery() || typeof window.IntersectionObserver !== 'function') {
    sections.forEach((el) => el.classList.add('is-focused', 'is-settled'));
    $$('.reveal-item').forEach((el) => el.classList.add('is-revealed', 'is-settled'));
    revealScrollFocusNow = () => {};
    observeRevealItems = () => {};
    return;
  }

  document.documentElement.classList.add('scroll-focus-ready');

  /** @type {IntersectionObserver | null} */
  let sectionObserver = null;
  /** @type {IntersectionObserver | null} */
  let itemObserver = null;

  const markFocusedOnce = (el) => {
    if (!el || el.classList.contains('is-focused')) return;
    el.classList.add('is-focused');
    if (sectionObserver) sectionObserver.unobserve(el);
    window.setTimeout(() => {
      el.classList.add('is-settled');
    }, 620);
  };

  const markItemRevealed = (el, delayIndex) => {
    if (!(el instanceof HTMLElement) || el.classList.contains('is-revealed')) return;
    const delayMs = Math.min(delayIndex * 75, 420);
    el.style.setProperty('--reveal-delay', `${delayMs}ms`);
    el.classList.add('is-revealed');
    if (itemObserver) itemObserver.unobserve(el);
    window.setTimeout(() => {
      el.classList.add('is-settled');
      el.style.removeProperty('--reveal-delay');
    }, 650 + delayMs);
  };

  sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          markFocusedOnce(entry.target);
        }
      });
    },
    {
      threshold: 0.06,
      rootMargin: '0px 0px -6% 0px',
    }
  );

  sections.forEach((el) => sectionObserver.observe(el));

  itemObserver = new IntersectionObserver(
    (entries) => {
      let batchIdx = 0;
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          markItemRevealed(entry.target, batchIdx);
          batchIdx += 1;
        }
      });
    },
    {
      threshold: 0.08,
      rootMargin: '0px 0px -5% 0px',
    }
  );

  observeRevealItems = () => {
    if (!itemObserver) return;
    $$('.reveal-item').forEach((el) => {
      if (el instanceof HTMLElement && el.dataset.revealObserved !== '1') {
        el.dataset.revealObserved = '1';
        if (!el.classList.contains('is-revealed')) {
          itemObserver.observe(el);
        }
      }
    });
  };

  observeRevealItems();

  const revealInViewport = () => {
    const vh = window.innerHeight || document.documentElement.clientHeight || 800;
    sections.forEach((el) => {
      if (el.classList.contains('is-focused')) return;
      const rect = el.getBoundingClientRect();
      if (rect.top <= vh * 0.94 && rect.bottom >= 0) {
        markFocusedOnce(el);
      }
    });

    let itemIdx = 0;
    $$('.reveal-item').forEach((el) => {
      if (el.classList.contains('is-revealed')) return;
      const rect = el.getBoundingClientRect();
      if (rect.top <= vh * 0.95 && rect.bottom >= 0) {
        markItemRevealed(el, itemIdx);
        itemIdx += 1;
      }
    });
  };

  revealScrollFocusNow = revealInViewport;
  if (!document.documentElement.classList.contains('is-splash-active')) {
    revealInViewport();
  }
  window.addEventListener('scroll', revealInViewport, { passive: true });
}

/* ==========================================================================
   8. Background Audio, YouTube Privacy Stage & Spotify Official Embed
   ========================================================================== */

let pauseBgMusic = () => {};

function setSafeAudioVolume(audio, value) {
  if (!audio || !Number.isFinite(value)) return;
  try {
    audio.volume = Math.max(0, Math.min(1, value));
  } catch {
    // Ignore hardware volume locks
  }
}

function initBackgroundMusic() {
  const audio = /** @type {HTMLAudioElement | null} */ ($('#bg-music'));
  if (!audio) return;

  const TARGET_VOLUME = 0.4;
  const FADE_DURATION_MS = 1200;

  let fadeRafId = 0;
  let hasStarted = false;
  let isAttemptInFlight = false;
  let pausedByVideo = false;

  const stopFade = () => {
    if (fadeRafId) {
      window.cancelAnimationFrame(fadeRafId);
      fadeRafId = 0;
    }
  };

  const fadeVolumeIn = () => {
    stopFade();
    const startTime = performance.now();
    setSafeAudioVolume(audio, 0);

    const step = (now) => {
      if (audio.paused) {
        fadeRafId = 0;
        return;
      }
      const progress = Math.max(0, Math.min(1, (now - startTime) / FADE_DURATION_MS));
      const eased = 1 - Math.pow(1 - progress, 3);
      setSafeAudioVolume(audio, Number((TARGET_VOLUME * eased).toFixed(3)));
      if (progress < 1) {
        fadeRafId = window.requestAnimationFrame(step);
      } else {
        setSafeAudioVolume(audio, TARGET_VOLUME);
        fadeRafId = 0;
      }
    };

    fadeRafId = window.requestAnimationFrame(step);
  };

  const cleanupGestureListeners = () => {
    document.removeEventListener('touchstart', handleFirstInteraction, true);
    document.removeEventListener('pointerdown', handleFirstInteraction, true);
    document.removeEventListener('click', handleFirstInteraction, true);
    document.removeEventListener('keydown', handleFirstInteraction, true);
  };

  pauseBgMusic = () => {
    pausedByVideo = true;
    stopFade();
    if (!audio.paused) audio.pause();
    cleanupGestureListeners();
  };

  const handleFirstInteraction = async (e) => {
    if (hasStarted || isAttemptInFlight || pausedByVideo || !audio.paused) return;

    const target = e.target instanceof Element ? e.target : null;
    if (target && target.closest('.video-stage, #spotify-open-btn')) return;
    if ($('.video-stage-embedded')) return;

    if (e.type === 'keydown') {
      const ke = /** @type {KeyboardEvent} */ (e);
      if (ke.key === 'Tab' || ke.key === 'Escape' || ke.metaKey || ke.ctrlKey || ke.altKey) {
        return;
      }
    }

    isAttemptInFlight = true;
    try {
      setSafeAudioVolume(audio, 0);
      await audio.play();
      isAttemptInFlight = false;
      if (pausedByVideo) {
        audio.pause();
        return;
      }
      hasStarted = true;
      fadeVolumeIn();
      cleanupGestureListeners();
    } catch {
      isAttemptInFlight = false;
    }
  };

  document.addEventListener('touchstart', handleFirstInteraction, { capture: true, passive: true });
  document.addEventListener('pointerdown', handleFirstInteraction, { capture: true, passive: true });
  document.addEventListener('click', handleFirstInteraction, { capture: true, passive: true });
  document.addEventListener('keydown', handleFirstInteraction, { capture: true, passive: true });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden && !audio.paused) {
      stopFade();
      audio.pause();
    }
  });

  document.addEventListener(
    'click',
    (e) => {
      const anchor = e.target instanceof Element ? e.target.closest('a[href]') : null;
      if (!anchor) return;
      const href = anchor.getAttribute('href') || '';
      if (/open\.spotify\.com|youtube\.com|youtu\.be|music\.apple\.com/i.test(href)) {
        pauseBgMusic();
      }
    },
    { passive: true }
  );
}

const videoStageBackups = new WeakMap();
let openSpotifyPlayerCard = (_opts = { pauseMusic: false }) => {};
let closeSpotifyPlayerCard = () => {};

function extractYoutubeId(rawValue) {
  if (!rawValue) return '';
  const trimmed = rawValue.trim();
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed;

  const shortMatch = trimmed.match(/youtu\.be\/([a-zA-Z0-9_-]{11})/);
  if (shortMatch) return shortMatch[1];

  const watchMatch = trimmed.match(/[?&]v=([a-zA-Z0-9_-]{11})/);
  if (watchMatch) return watchMatch[1];

  const embedMatch = trimmed.match(/\/embed\/([a-zA-Z0-9_-]{11})/);
  if (embedMatch) return embedMatch[1];

  return '';
}

function stopYoutubeStage(stage) {
  if (!stage) return;
  const activeIframe = stage.querySelector('iframe');
  if (activeIframe) {
    activeIframe.src = 'about:blank';
    activeIframe.remove();
  }

  const backup = videoStageBackups.get(stage);
  stage.classList.remove('video-stage-embedded');
  stage.setAttribute('role', 'button');
  stage.setAttribute('tabindex', '0');
  if (backup) {
    if (backup.ariaLabel) {
      stage.setAttribute('aria-label', backup.ariaLabel);
    }
    stage.textContent = '';
    backup.nodes.forEach((node) => stage.appendChild(node));
    const dict = I18N[state.lang] || I18N.es;
    stage.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key && dict[key]) el.textContent = dict[key];
    });
  }
  if (!prefersReducedMotionQuery()) {
    setMediaRevealState(stage, false);
  }
}

function hasMediaConsent() {
  if (state.consent.media) return true;
  try {
    const raw = window.localStorage.getItem(COOKIE_STORAGE_KEY);
    if (!raw) return false;
    const parsed = JSON.parse(raw);
    return Boolean(parsed && parsed.media);
  } catch {
    return false;
  }
}

function embedYoutubeStage(stage, autoplay) {
  if (!stage) return;
  const rawId = stage.getAttribute('data-video-id') || stage.getAttribute('data-youtube-id') || '';
  const ytId = extractYoutubeId(rawId);
  if (!ytId || stage.querySelector('iframe')) return;

  if (!hasMediaConsent()) {
    pendingMediaAction = () => embedYoutubeStage(stage, autoplay);
    openCookiePrefsModal(true);
    return;
  }

  $$('.video-stage.video-stage-embedded').forEach((otherStage) => {
    if (otherStage !== stage) {
      stopYoutubeStage(otherStage);
    }
  });

  closeSpotifyPlayerCard();
  pauseBgMusic();

  if (!videoStageBackups.has(stage)) {
    videoStageBackups.set(stage, {
      ariaLabel: stage.getAttribute('aria-label') || '',
      nodes: Array.from(stage.childNodes),
    });
  }

  const iframe = document.createElement('iframe');
  iframe.src = `https://www.youtube-nocookie.com/embed/${ytId}?${autoplay ? 'autoplay=1&' : ''}rel=0`;
  iframe.title = stage.getAttribute('data-track-title') || 'RAFA 930 — Vídeo Oficial';
  iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
  iframe.referrerPolicy = 'strict-origin-when-cross-origin';
  iframe.allowFullscreen = true;

  const closeBtn = document.createElement('button');
  closeBtn.type = 'button';
  closeBtn.className = 'video-embed-close-btn';
  closeBtn.setAttribute('aria-label', 'Cerrar reproductor de vídeo');
  closeBtn.appendChild(createEl('span', '', '✕'));
  closeBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    stopYoutubeStage(stage);
  });

  stage.classList.add('video-stage-embedded');
  stage.removeAttribute('role');
  stage.removeAttribute('tabindex');
  stage.textContent = '';
  stage.appendChild(iframe);
  stage.appendChild(closeBtn);
}

function initAudioAndVideo() {
  $$('.video-stage').forEach((stage) => {
    const rawId = stage.getAttribute('data-video-id') || stage.getAttribute('data-youtube-id') || '';
    const ytId = extractYoutubeId(rawId);
    if (!ytId) return;

    const activateVideo = () => embedYoutubeStage(stage, true);
    stage.addEventListener('click', activateVideo);
    stage.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        activateVideo();
      }
    });
  });
}

function initSpotifyCard() {
  const card = $('#spotify-player-card');
  const openBtn = $('#spotify-open-btn');
  const closeBtn = $('#spotify-close-btn');
  const panel = $('#spotify-embed-panel');
  const inner = $('#spotify-embed-inner');
  if (!card || !openBtn || !closeBtn || !panel || !inner) return;

  const SPOTIFY_EMBED_SRC =
    'https://open.spotify.com/embed/artist/2YyY3BFuxnqeYXlupNRcng?utm_source=generator&theme=0';

  const mountIframe = () => {
    if (inner.querySelector('iframe')) return;
    const iframe = document.createElement('iframe');
    iframe.style.borderRadius = '12px';
    iframe.src = SPOTIFY_EMBED_SRC;
    iframe.width = '100%';
    iframe.height = '152';
    iframe.setAttribute('frameborder', '0');
    iframe.allowFullscreen = true;
    iframe.allow = 'autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture';
    iframe.loading = 'lazy';
    iframe.title = 'RAFA 930 — Reproductor oficial de Spotify';
    inner.appendChild(iframe);
  };

  const closeSpotifyPlayer = () => {
    card.classList.remove('is-open');
    panel.setAttribute('aria-hidden', 'true');
    openBtn.setAttribute('aria-expanded', 'false');
    closeBtn.hidden = true;
    openBtn.hidden = false;
    const activeIframe = inner.querySelector('iframe');
    if (activeIframe) {
      activeIframe.src = 'about:blank';
      activeIframe.remove();
    }
  };

  closeSpotifyPlayerCard = closeSpotifyPlayer;

  openSpotifyPlayerCard = ({ pauseMusic = true } = { pauseMusic: true }) => {
    if (pauseMusic) {
      pauseBgMusic();
      $$('.video-stage.video-stage-embedded').forEach((activeStage) => {
        stopYoutubeStage(activeStage);
      });
    }
    mountIframe();
    card.classList.add('is-open');
    panel.setAttribute('aria-hidden', 'false');
    openBtn.setAttribute('aria-expanded', 'true');
    openBtn.hidden = true;
    closeBtn.hidden = false;
  };

  openBtn.addEventListener('click', () => {
    if (!hasMediaConsent()) {
      pendingMediaAction = () => openSpotifyPlayerCard({ pauseMusic: true });
      openCookiePrefsModal(true);
      return;
    }
    openSpotifyPlayerCard({ pauseMusic: true });
  });
  closeBtn.addEventListener('click', closeSpotifyPlayer);
}



/* ==========================================================================
   9. GDPR Cookie Consent & Preferences Modal
   ========================================================================== */

function closeDialogEl(dlg) {
  if (!dlg) return;
  try {
    if (typeof dlg.close === 'function' && dlg.open) {
      dlg.close();
    } else {
      dlg.removeAttribute('open');
    }
  } catch {
    dlg.removeAttribute('open');
  }
}

function openDialogEl(dlg) {
  if (!dlg) return;
  try {
    if (typeof dlg.showModal === 'function') {
      if (!dlg.open) dlg.showModal();
    } else {
      dlg.setAttribute('open', '');
    }
  } catch {
    dlg.setAttribute('open', '');
  }
}

function loadSavedCookieConsent() {
  try {
    const raw = window.localStorage.getItem(COOKIE_STORAGE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === 'object') {
      state.consent = {
        necessary: true,
        analytics: Boolean(parsed.analytics),
        media: Boolean(parsed.media),
        hasChoice: true,
      };
    }
  } catch {
    // Storage unavailable
  }
}

function syncFabCookieOffset() {
  const banner = $('#cookie-banner');
  const root = document.documentElement;
  const isBannerVisible = Boolean(banner && !banner.hidden);
  document.body.classList.toggle('has-cookie-banner', isBannerVisible);
  if (!root) return;
  if (isBannerVisible && banner) {
    const h = banner.getBoundingClientRect().height;
    root.style.setProperty('--fab-bottom-offset', `${Math.ceil(h) + 24}px`);
  } else {
    root.style.setProperty('--fab-bottom-offset', 'clamp(1rem, 3vw, 1.5rem)');
  }
}

function applyCookieConsent() {
  document.documentElement.dataset.cookieAnalytics = state.consent.analytics ? 'granted' : 'denied';
  document.documentElement.dataset.cookieMedia = state.consent.media ? 'granted' : 'denied';
  if (!state.consent.media) {
    $$('.video-stage.video-stage-embedded').forEach((activeStage) => {
      stopYoutubeStage(activeStage);
    });
    closeSpotifyPlayerCard();
  }
}

/**
 * @param {boolean} media
 * @param {boolean} [analytics]
 */
function persistCookieConsent(media, analytics = false) {
  state.consent = {
    necessary: true,
    analytics: Boolean(analytics),
    media: Boolean(media),
    hasChoice: true,
  };

  const payload = {
    necessary: true,
    analytics: state.consent.analytics,
    media: state.consent.media,
    version: 2,
    updatedAt: new Date().toISOString(),
  };

  try {
    window.localStorage.setItem(COOKIE_STORAGE_KEY, JSON.stringify(payload));
    window.localStorage.setItem(LANG_STORAGE_KEY, state.lang);
  } catch {
    // Storage unavailable
  }

  applyCookieConsent();

  const banner = $('#cookie-banner');
  if (banner) banner.hidden = true;
  syncFabCookieOffset();

  document.dispatchEvent(new CustomEvent('cookieConsentChanged', { detail: payload }));

  if (state.consent.media) {
    if (typeof pendingMediaAction === 'function') {
      const action = pendingMediaAction;
      pendingMediaAction = null;
      action();
    }
  } else {
    pendingMediaAction = null;
  }
}

function initModals() {
  const cookieBanner = $('#cookie-banner');
  const cookiePrefsDialog = /** @type {HTMLDialogElement | null} */ ($('#cookie-prefs-dialog'));
  const cookiePrefsClose = $('#cookie-prefs-close');
  const prefAnalyticsToggle = /** @type {HTMLInputElement | null} */ ($('#pref-analytics-toggle'));
  const prefMediaToggle = /** @type {HTMLInputElement | null} */ ($('#pref-media-toggle'));
  const mediaPromptEl = $('#cookie-media-prompt');

  applyCookieConsent();

  if (cookieBanner && !state.consent.hasChoice) {
    cookieBanner.hidden = false;
  }
  syncFabCookieOffset();
  window.addEventListener('resize', syncFabCookieOffset, { passive: true });
  if (cookieBanner && typeof ResizeObserver === 'function') {
    const cookieObserver = new ResizeObserver(syncFabCookieOffset);
    cookieObserver.observe(cookieBanner);
  }
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(syncFabCookieOffset).catch(() => {});
  }

  const MEDIA_PROMPT_COPY = {
    es: 'Para reproducir vídeos de YouTube o el reproductor de Spotify debes activar primero la categoría de multimedia externa.',
    ca: 'Per reproduir vídeos de YouTube o el reproductor de Spotify cal activar primer la categoria de multimèdia externa.',
    en: 'To play YouTube videos or the Spotify player, please enable external media first.',
  };

  const openCookiePreferences = (showMediaNotice = false) => {
    if (prefAnalyticsToggle) prefAnalyticsToggle.checked = state.consent.analytics;
    if (prefMediaToggle) prefMediaToggle.checked = state.consent.media;
    if (mediaPromptEl) {
      if (showMediaNotice) {
        mediaPromptEl.textContent = MEDIA_PROMPT_COPY[state.lang] || MEDIA_PROMPT_COPY.es;
        mediaPromptEl.hidden = false;
      } else {
        mediaPromptEl.hidden = true;
        mediaPromptEl.textContent = '';
      }
    }
    openDialogEl(cookiePrefsDialog);
  };

  openCookiePrefsModal = openCookiePreferences;

  const acceptBtn = $('#cookie-accept-btn');
  const rejectBtn = $('#cookie-reject-btn');
  const configureBtn = $('#cookie-prefs-btn');
  const footerPrefsBtn = $('#open-cookie-prefs-btn');
  const floatingCookieBtn = $('#floating-cookie-btn');
  const legalCookieBtn = $('#legal-open-cookie-prefs');
  const legalReopenCookieBtn = $('#legal-reopen-cookie-btn');

  if (acceptBtn) acceptBtn.addEventListener('click', () => persistCookieConsent(true, true));
  if (rejectBtn) rejectBtn.addEventListener('click', () => persistCookieConsent(false, false));
  if (configureBtn) configureBtn.addEventListener('click', () => openCookiePreferences(false));
  if (footerPrefsBtn) footerPrefsBtn.addEventListener('click', () => openCookiePreferences(false));
  if (floatingCookieBtn) floatingCookieBtn.addEventListener('click', () => openCookiePreferences(false));
  if (legalCookieBtn) legalCookieBtn.addEventListener('click', () => openCookiePreferences(false));
  if (legalReopenCookieBtn) legalReopenCookieBtn.addEventListener('click', () => openCookiePreferences(false));

  try {
    if (new URLSearchParams(window.location.search).get('cookies') === '1') {
      openCookiePreferences(false);
    }
  } catch {
    // Ignore URL parsing issues
  }

  const prefsSaveBtn = $('#prefs-save-btn');
  const prefsAcceptAllBtn = $('#prefs-accept-all-btn');
  const prefsRejectBtn = $('#prefs-reject-btn');

  if (prefsSaveBtn) {
    prefsSaveBtn.addEventListener('click', () => {
      persistCookieConsent(
        prefMediaToggle ? prefMediaToggle.checked : false,
        prefAnalyticsToggle ? prefAnalyticsToggle.checked : false
      );
      closeDialogEl(cookiePrefsDialog);
    });
  }

  if (prefsAcceptAllBtn) {
    prefsAcceptAllBtn.addEventListener('click', () => {
      persistCookieConsent(true, true);
      closeDialogEl(cookiePrefsDialog);
    });
  }

  if (prefsRejectBtn) {
    prefsRejectBtn.addEventListener('click', () => {
      persistCookieConsent(false, false);
      closeDialogEl(cookiePrefsDialog);
    });
  }

  if (cookiePrefsDialog) {
    if (cookiePrefsClose) {
      cookiePrefsClose.addEventListener('click', () => {
        pendingMediaAction = null;
        closeDialogEl(cookiePrefsDialog);
      });
    }
    cookiePrefsDialog.addEventListener('click', (e) => {
      if (e.target === cookiePrefsDialog) {
        pendingMediaAction = null;
        closeDialogEl(cookiePrefsDialog);
      }
    });
  }
}

/* ==========================================================================
   10. Anti-Spam & Strict Contact Form Validation
   ========================================================================== */

function initContactForm() {
  const form = /** @type {HTMLFormElement | null} */ ($('#contact-form'));
  if (!form) return;

  const nameInput = /** @type {HTMLInputElement | null} */ ($('#contact-name'));
  const emailInput = /** @type {HTMLInputElement | null} */ ($('#contact-email'));
  const phoneInput = /** @type {HTMLInputElement | null} */ ($('#contact-phone'));
  const typeSelect = /** @type {HTMLSelectElement | null} */ ($('#contact-type'));
  const messageInput = /** @type {HTMLTextAreaElement | null} */ ($('#contact-message'));
  const privacyInput = /** @type {HTMLInputElement | null} */ ($('#contact-privacy'));
  const honeypotInput = /** @type {HTMLInputElement | null} */ ($('#website_url'));
  const feedbackEl = $('#form-feedback');

  if (!nameInput || !emailInput || !phoneInput || !typeSelect || !messageInput || !privacyInput) {
    return;
  }

  const formLoadedAt = Date.now();
  const MIN_FILL_TIME_MS = 3000;
  const COOLDOWN_KEY = 'rafa930_contact_cooldown';
  const COOLDOWN_MS = 60000;

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const phoneRegex = /^[+\d\s()-]{7,20}$/;
  const suspiciousUrlRegex = /(https?:\/\/|www\.|bit\.ly\/|tinyurl\.|t\.me\/|[a-z0-9-]+\.(ru|cn|tk|top|xyz|click|link)\b)/i;

  const disposableEmailDomains = new Set([
    'test.com', 'ejemplo.com', 'mailinator.com', 'tempmail.com', 'example.com',
    'fakeemail.com', 'trashmail.com', '10minutemail.com', 'guerrillamail.com',
  ]);

  const spamPhoneSequences = new Set([
    '000000000', '111111111', '123456789', '999999999', '12345678', '0123456789',
  ]);

  const setError = (field, errId, msg) => {
    const errEl = $(`#${errId}`);
    if (msg) {
      field.setAttribute('aria-invalid', 'true');
      if (errEl) errEl.textContent = msg;
    } else {
      field.removeAttribute('aria-invalid');
      if (errEl) errEl.textContent = '';
    }
  };

  const showFeedbackNotice = (msg, isError) => {
    if (!feedbackEl) return;
    feedbackEl.hidden = false;
    feedbackEl.className = `form-feedback ${isError ? 'is-error' : 'is-success'}`;
    feedbackEl.textContent = '';
    feedbackEl.appendChild(createEl('p', 'feedback-msg', msg));
  };

  [
    [nameInput, 'err-name'],
    [emailInput, 'err-email'],
    [phoneInput, 'err-phone'],
    [messageInput, 'err-message'],
  ].forEach(([field, errId]) => {
    field.addEventListener('input', () => setError(field, errId, ''));
  });

  privacyInput.addEventListener('change', () => {
    if (privacyInput.checked) {
      setError(privacyInput, 'err-privacy', '');
    }
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (honeypotInput && honeypotInput.value.trim() !== '') return;

    const dict = I18N[state.lang] || I18N.es;

    if (Date.now() - formLoadedAt < MIN_FILL_TIME_MS) {
      showFeedbackNotice(dict.errBotFast, true);
      return;
    }

    try {
      const lastSentRaw = window.sessionStorage.getItem(COOLDOWN_KEY);
      if (lastSentRaw) {
        const elapsed = Date.now() - Number(lastSentRaw);
        if (Number.isFinite(elapsed) && elapsed < COOLDOWN_MS) {
          const secsLeft = Math.max(1, Math.ceil((COOLDOWN_MS - elapsed) / 1000));
          showFeedbackNotice(dict.errCooldownTpl.replace('{s}', String(secsLeft)), true);
          return;
        }
      }
    } catch {
      // sessionStorage unavailable
    }

    const nameVal = nameInput.value.trim();
    const emailVal = emailInput.value.trim().toLowerCase();
    const phoneVal = phoneInput.value.trim();
    const phoneDigits = phoneVal.replace(/\D/g, '');
    const msgVal = messageInput.value.trim();
    const privacyOk = privacyInput.checked;

    const repeatedDigitsRegex = /^(\d)\1+$/;
    const repeatedCharsRegex = /(.)\1{4,}/;
    let hasError = false;

    if (nameVal.length < 2 || /^\d+$/.test(nameVal) || repeatedCharsRegex.test(nameVal)) {
      setError(nameInput, 'err-name', dict.errName);
      hasError = true;
    } else {
      setError(nameInput, 'err-name', '');
    }

    const emailDomain = emailVal.split('@')[1] || '';
    if (!emailRegex.test(emailVal) || disposableEmailDomains.has(emailDomain)) {
      setError(emailInput, 'err-email', dict.errEmail);
      hasError = true;
    } else {
      setError(emailInput, 'err-email', '');
    }

    if (
      !phoneRegex.test(phoneVal) ||
      phoneDigits.length < 7 ||
      spamPhoneSequences.has(phoneDigits) ||
      repeatedDigitsRegex.test(phoneDigits)
    ) {
      setError(phoneInput, 'err-phone', dict.errPhone);
      hasError = true;
    } else {
      setError(phoneInput, 'err-phone', '');
    }

    if (msgVal.length < 15) {
      setError(messageInput, 'err-message', dict.errMessage);
      hasError = true;
    } else if (suspiciousUrlRegex.test(msgVal)) {
      setError(messageInput, 'err-message', dict.errMessageLinks);
      hasError = true;
    } else {
      setError(messageInput, 'err-message', '');
    }

    if (!privacyOk) {
      const errPriv = $('#err-privacy');
      privacyInput.setAttribute('aria-invalid', 'true');
      if (errPriv) errPriv.textContent = dict.errPrivacy;
      if (!hasError) privacyInput.focus();
      hasError = true;
    } else {
      const errPriv = $('#err-privacy');
      privacyInput.removeAttribute('aria-invalid');
      if (errPriv) errPriv.textContent = '';
    }

    if (hasError || !feedbackEl) return;

    try {
      window.sessionStorage.setItem(COOLDOWN_KEY, String(Date.now()));
    } catch {
      // sessionStorage unavailable
    }

    const subject = encodeURIComponent(`[RAFA 930 · ${typeSelect.value.toUpperCase()}] ${nameVal}`);
    const body = encodeURIComponent(
      `Nombre: ${nameVal}\nEmail: ${emailVal}\nTeléfono: ${phoneVal}\nConsulta: ${typeSelect.value}\n\nMensaje:\n${msgVal}`
    );
    const mailtoHref = `mailto:rafa.930music@gmail.com?subject=${subject}&body=${body}`;
    const waHref = `https://wa.me/34671591814?text=${encodeURIComponent(
      `Hola RAFA 930, soy ${nameVal} (${emailVal} / ${phoneVal}). Consulta: ${typeSelect.value}. ${msgVal}`
    )}`;

    feedbackEl.hidden = false;
    feedbackEl.className = 'form-feedback is-success';
    feedbackEl.textContent = '';

    const p = createEl('p', 'feedback-msg', dict.formSuccess);
    const linksWrap = createEl('div', 'feedback-actions');

    const mailBtn = createEl('a', 'btn btn-primary btn-sm', 'Email');
    mailBtn.href = mailtoHref;

    const waBtn = createEl('a', 'btn btn-outline btn-sm', 'WhatsApp');
    waBtn.href = waHref;
    waBtn.target = '_blank';
    waBtn.rel = 'noopener noreferrer';

    linksWrap.append(mailBtn, waBtn);
    feedbackEl.append(p, linksWrap);
    form.reset();
  });
}

function initCopyEmailButton() {
  const copyBtn = $('#copy-email-btn');
  const statusEl = $('#copy-email-status');
  if (!copyBtn) return;

  const OFFICIAL_EMAIL = 'rafa.930music@gmail.com';
  let resetTimer = 0;

  copyBtn.addEventListener('click', async () => {
    const dict = I18N[state.lang] || I18N.es;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(OFFICIAL_EMAIL);
      } else {
        const area = document.createElement('textarea');
        area.value = OFFICIAL_EMAIL;
        area.setAttribute('readonly', '');
        area.style.position = 'fixed';
        area.style.opacity = '0';
        document.body.appendChild(area);
        area.select();
        document.execCommand('copy');
        document.body.removeChild(area);
      }

      copyBtn.classList.add('is-copied');
      if (statusEl) {
        statusEl.textContent = dict.copyEmailCopied || 'Correo copiado al portapapeles';
      }

      window.clearTimeout(resetTimer);
      resetTimer = window.setTimeout(() => {
        copyBtn.classList.remove('is-copied');
        if (statusEl) statusEl.textContent = '';
      }, 2400);
    } catch {
      if (statusEl) statusEl.textContent = OFFICIAL_EMAIL;
    }
  });
}

/* ==========================================================================
   11. Filters, Scroll Progress, Floating Controls & Legal Center
   ========================================================================== */

function initFilters() {
  const discFilterBtns = $$('[data-disc-filter]');
  const discCards = $$('#discography-grid .video-feature-card[data-disc-category]');

  discFilterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-disc-filter') || 'all';
      discFilterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });

      discCards.forEach((card) => {
        const matches = filter === 'all' || card.getAttribute('data-disc-category') === filter;
        if (!matches) {
          const activeStage = card.querySelector('.video-stage.video-stage-embedded');
          if (activeStage) stopYoutubeStage(activeStage);
        }
        if (card instanceof HTMLElement) {
          card.hidden = !matches;
        }
      });
    });
  });

  $$('[data-gal-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.galleryFilter = btn.getAttribute('data-gal-filter') || 'all';
      $$('[data-gal-filter]').forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      renderGallery();
    });
  });

  $$('[data-lang]').forEach((btn) => {
    if (!(btn instanceof HTMLElement) || btn.dataset.langBound === '1') return;
    btn.dataset.langBound = '1';
    btn.addEventListener('click', () => {
      const lang = btn.getAttribute('data-lang');
      if (lang) applyLanguage(lang);
    });
  });
}

function initScrollAndFloatingActions() {
  const siteHeader = $('.site-header');
  const progressFill = $('#header-scroll-progress-fill');
  const scrollTopBtn = $('#fab-scroll-top');
  const quickToggle = $('#fab-quick-toggle');
  const fabMenu = $('#fab-menu');
  const fabWrap = $('#floating-actions');

  let ticking = false;
  const updateScrollUI = () => {
    ticking = false;
    const scrollY = window.scrollY || window.pageYOffset || 0;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollY / docHeight) * 100)) : 0;

    if (siteHeader) {
      siteHeader.classList.toggle('is-scrolled', scrollY > 24);
    }
    if (progressFill) {
      progressFill.style.width = `${pct.toFixed(2)}%`;
    }
    if (scrollTopBtn) {
      scrollTopBtn.classList.toggle('is-visible', scrollY > 340);
    }
  };

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateScrollUI);
      }
    },
    { passive: true }
  );
  updateScrollUI();

  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  if (quickToggle && fabMenu) {
    const closeFabMenu = () => {
      fabMenu.hidden = true;
      quickToggle.setAttribute('aria-expanded', 'false');
      quickToggle.classList.remove('is-open');
    };

    quickToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = fabMenu.hidden;
      fabMenu.hidden = !willOpen;
      quickToggle.setAttribute('aria-expanded', String(willOpen));
      quickToggle.classList.toggle('is-open', willOpen);
    });

    $$('.fab-menu-item').forEach((item) => {
      item.addEventListener('click', closeFabMenu);
    });

    document.addEventListener('click', (e) => {
      if (!fabMenu.hidden && fabWrap && !fabWrap.contains(/** @type {Node} */ (e.target))) {
        closeFabMenu();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !fabMenu.hidden) {
        closeFabMenu();
        quickToggle.focus();
      }
    });
  }
}



function initLegalPage() {
  const docEl = $('#legal-document-content');
  if (!docEl) return;

  const printBtn = $('#legal-print-btn');
  const downloadTxtBtn = $('#legal-download-txt-btn');
  const copyBtn = $('#legal-copy-btn');
  const copyLabel = $('#legal-copy-label');
  const statusEl = $('#legal-export-status');
  const tocLinks = $$('.legal-toc-link');
  const clauses = $$('.legal-clause[id]');

  const buildPlainLegalText = () => {
    const lines = [
      '========================================================================',
      'CENTRO LEGAL, PRIVACIDAD Y POLÍTICA DE COOKIES — RAFA 930 (https://rafa930.com)',
      'Titular / Responsable: Rafael Moreno Román (RAFA 930)',
      'Ubicación: Mataró / Sant Adrià de Besòs (08930), provincia de Barcelona, España',
      'Sitio web: https://rafa930.com | Correo de contacto: rafa.930music@gmail.com',
      'Normativa aplicable: Ley 34/2002 (LSSI-CE), RGPD (UE) 2016/679, LOPDGDD 3/2018',
      '========================================================================',
      '',
    ];

    clauses.forEach((clause) => {
      const children = clause.querySelectorAll('h2, h3, p, li, tr');
      children.forEach((node) => {
        const tag = node.tagName;
        if (tag === 'H2') {
          lines.push('');
          lines.push('------------------------------------------------------------------------');
          lines.push((node.textContent || '').trim().toUpperCase());
          lines.push('------------------------------------------------------------------------');
        } else if (tag === 'H3') {
          lines.push('');
          lines.push((node.textContent || '').trim());
        } else if (tag === 'LI') {
          lines.push(`  • ${(node.textContent || '').replace(/\s+/g, ' ').trim()}`);
        } else if (tag === 'TR') {
          const cells = Array.from(node.querySelectorAll('th, td'))
            .map((c) => (c.textContent || '').replace(/\s+/g, ' ').trim())
            .join(' | ');
          if (cells) lines.push(`  ${cells}`);
        } else {
          const txt = (node.textContent || '').replace(/\s+/g, ' ').trim();
          if (txt) lines.push(txt);
        }
      });
      lines.push('');
    });

    return lines.join('\n');
  };

  const setExportStatus = (msg) => {
    if (!statusEl) return;
    statusEl.textContent = msg;
    window.setTimeout(() => {
      if (statusEl.textContent === msg) statusEl.textContent = '';
    }, 4000);
  };

  if (printBtn) {
    printBtn.addEventListener('click', () => window.print());
  }

  if (downloadTxtBtn) {
    downloadTxtBtn.addEventListener('click', () => {
      const content = buildPlainLegalText();
      const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'rafa930-documentacion-legal-rgpd-lssi.txt';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      setExportStatus('Archivo .TXT descargado correctamente.');
    });
  }

  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const content = buildPlainLegalText();
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(content);
        } else {
          const area = document.createElement('textarea');
          area.value = content;
          area.setAttribute('readonly', '');
          area.style.position = 'fixed';
          area.style.opacity = '0';
          document.body.appendChild(area);
          area.select();
          document.execCommand('copy');
          document.body.removeChild(area);
        }
        copyBtn.classList.add('is-copied');
        if (copyLabel) {
          copyLabel.textContent = 'Texto copiado';
          window.setTimeout(() => {
            copyLabel.textContent = 'Copiar texto legal';
            copyBtn.classList.remove('is-copied');
          }, 2600);
        }
        setExportStatus('Texto legal copiado al portapapeles.');
      } catch {
        setExportStatus('No se pudo acceder al portapapeles en este navegador.');
      }
    });
  }

  if (tocLinks.length > 0 && clauses.length > 0) {
    const setActiveToc = (id) => {
      tocLinks.forEach((link) => {
        link.classList.toggle('is-active', link.getAttribute('data-legal-nav') === id);
      });
    };

    tocLinks.forEach((link) => {
      link.addEventListener('click', () => {
        const target = link.getAttribute('data-legal-nav');
        if (target) setActiveToc(target);
      });
    });

    const syncLegalToc = () => {
      const scrollY = window.scrollY || window.pageYOffset || 0;
      if (scrollY <= 120) {
        setActiveToc(clauses[0].id);
        return;
      }
      if (window.innerHeight + scrollY >= document.documentElement.scrollHeight - 24) {
        setActiveToc(clauses[clauses.length - 1].id);
        return;
      }
      let current = clauses[0].id;
      for (let i = 0; i < clauses.length; i += 1) {
        if (clauses[i].getBoundingClientRect().top <= 160) {
          current = clauses[i].id;
        } else {
          break;
        }
      }
      setActiveToc(current);
    };

    window.addEventListener('scroll', syncLegalToc, { passive: true });
    if (window.location.hash) {
      const hashId = window.location.hash.slice(1);
      if (clauses.some((c) => c.id === hashId)) setActiveToc(hashId);
    } else {
      syncLegalToc();
    }
  }
}

/* ==========================================================================
   12. Configurable Splash Screen (3 000 ms Fixed Hold + Cinematic Layers)
   ========================================================================== */

const inlineSplashCfg =
  typeof window !== 'undefined' && window.__RAFA_SPLASH_CONFIG__
    ? window.__RAFA_SPLASH_CONFIG__
    : {};

const SPLASH_CONFIG = {
  alwaysShow:
    typeof inlineSplashCfg.alwaysShow === 'boolean' ? inlineSplashCfg.alwaysShow : true,
  sessionKey: inlineSplashCfg.sessionKey || 'rafa930_splash_seen_v1',
  displayDurationMs: 3000,
  exitDurationMs: 500,
  reducedExitDurationMs: 300,
};

let splashInitialized = false;

function initSplashScreen() {
  if (splashInitialized) return;
  splashInitialized = true;

  const splash = $('#splash-screen');
  const statusEl = $('#splash-status');
  const canvas = $('#splash-dust-canvas');
  const rootEl = document.documentElement;
  const bodyEl = document.body;

  const unlockSplashState = () => {
    rootEl.classList.remove('is-splash-revealing', 'is-splash-active');
    bodyEl.classList.remove('is-splash-revealing', 'is-splash-active');
    revealScrollFocusNow();
  };

  if (!splash) {
    unlockSplashState();
    return;
  }

  rootEl.classList.add('is-splash-active');
  bodyEl.classList.add('is-splash-active');

  const reducedMotion = prefersReducedMotionQuery();
  const exitMs = reducedMotion
    ? SPLASH_CONFIG.reducedExitDurationMs
    : SPLASH_CONFIG.exitDurationMs;

  let exiting = false;
  let finished = false;
  let rafId = 0;
  /** @type {number[]} */
  const timers = [];

  const scheduleTimer = (fn, delay) => {
    const id = window.setTimeout(fn, delay);
    timers.push(id);
    return id;
  };

  const stopCanvasAnimation = () => {
    if (rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = 0;
    }
  };

  const cleanupSplash = () => {
    if (finished) return;
    finished = true;
    timers.forEach((id) => window.clearTimeout(id));
    stopCanvasAnimation();
    window.removeEventListener('resize', resizeCanvas);
    window.removeEventListener('pageshow', onPageShow);
    document.removeEventListener('keydown', onSplashKeyDown);

    if (statusEl) {
      statusEl.textContent = '';
    }

    try {
      window.sessionStorage.setItem(SPLASH_CONFIG.sessionKey, '1');
    } catch {
      // sessionStorage unavailable
    }

    const active = document.activeElement;
    if (active instanceof HTMLElement && splash.contains(active)) {
      active.blur();
    }

    splash.classList.add('is-hidden');
    splash.setAttribute('aria-hidden', 'true');
    unlockSplashState();
  };

  const onPageShow = (event) => {
    if (event.persisted) {
      cleanupSplash();
    }
  };

  /** @type {CanvasRenderingContext2D | null} */
  const ctx = !reducedMotion && canvas instanceof HTMLCanvasElement ? canvas.getContext('2d') : null;
  let width = window.innerWidth;
  let height = window.innerHeight;
  let maxRadius = Math.hypot(width, height) * 0.56;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);

  function resizeCanvas() {
    if (!(canvas instanceof HTMLCanvasElement) || !ctx) return;
    width = window.innerWidth;
    height = window.innerHeight;
    maxRadius = Math.hypot(width, height) * 0.56;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  /** @type {{ angle: number; dist: number; prevDist: number; speed: number; size: number; color: string; alpha: number; }[]} */
  const stars = [];
  const STAR_COUNT = 120;
  const palette = ['255, 255, 255', '216, 180, 254', '168, 85, 247', '96, 165, 250'];

  const createStar = (initialSpread = false) => {
    const angle = Math.random() * Math.PI * 2;
    const dist = initialSpread ? 8 + Math.random() * maxRadius * 0.85 : 4 + Math.random() * 24;
    return {
      angle,
      dist,
      prevDist: dist,
      speed: 0.45 + Math.random() * 1.1,
      size: 0.9 + Math.random() * 1.4,
      color: palette[Math.floor(Math.random() * palette.length)],
      alpha: 0.35 + Math.random() * 0.55,
    };
  };

  function triggerExit() {
    if (exiting || finished) return;
    exiting = true;

    // Pausa el bucle requestAnimationFrame inmediatamente al iniciar la salida
    stopCanvasAnimation();

    if (reducedMotion) {
      splash.classList.add('is-revealing', 'is-cut-fade');
      rootEl.classList.add('is-splash-revealing');
      bodyEl.classList.add('is-splash-revealing');
      revealScrollFocusNow();
      scheduleTimer(cleanupSplash, exitMs);
      return;
    }

    // 0 -> 360 ms: escala 1->1.15, blur 0->12px y corte a negro; 360 -> 500 ms: revela el sitio sin flash blanco
    splash.classList.add('is-revealing');
    scheduleTimer(() => {
      if (finished) return;
      splash.classList.add('is-cut-fade');
      rootEl.classList.add('is-splash-revealing');
      bodyEl.classList.add('is-splash-revealing');
      revealScrollFocusNow();
    }, 360);

    scheduleTimer(cleanupSplash, exitMs);
  }

  function onSplashKeyDown(e) {
    if (finished || splash.classList.contains('is-hidden')) return;
    if (e.key === 'Tab') {
      e.preventDefault();
    }
  }

  document.addEventListener('keydown', onSplashKeyDown);
  window.addEventListener('pageshow', onPageShow);

  // Espera exacta de 3 000 ms antes de iniciar la salida
  scheduleTimer(triggerExit, SPLASH_CONFIG.displayDurationMs);
  scheduleTimer(cleanupSplash, SPLASH_CONFIG.displayDurationMs + exitMs + 250);

  if (reducedMotion || !ctx) {
    return;
  }

  resizeCanvas();
  window.addEventListener('resize', resizeCanvas, { passive: true });

  for (let i = 0; i < STAR_COUNT; i++) {
    stars.push(createStar(true));
  }

  const startedAt = performance.now();

  const renderFrame = (now) => {
    if (exiting || finished) return;
    ctx.clearRect(0, 0, width, height);

    const cx = width * 0.5;
    const cy = height * 0.5;
    const elapsedSec = Math.min(3, Math.max(0, (now - startedAt) / 1000));
    // Velocidad creciente progresiva en hiperspace suave
    const warpFactor = 1 + elapsedSec * 0.85;

    for (let i = 0; i < stars.length; i++) {
      const s = stars[i];
      s.prevDist = s.dist;
      s.speed *= 1.028;
      s.dist += s.speed * warpFactor * (0.45 + s.dist / (maxRadius * 0.55));

      if (s.dist > maxRadius) {
        stars[i] = createStar(false);
        continue;
      }

      const cos = Math.cos(s.angle);
      const sin = Math.sin(s.angle);
      const x1 = cx + cos * s.prevDist;
      const y1 = cy + sin * s.prevDist;
      const x2 = cx + cos * s.dist;
      const y2 = cy + sin * s.dist;

      const progress = Math.min(1, s.dist / (maxRadius * 0.75));
      const opacity = Math.min(1, s.alpha * (0.25 + progress * 0.95));

      ctx.strokeStyle = `rgba(${s.color}, ${opacity.toFixed(3)})`;
      ctx.lineWidth = s.size * (0.65 + progress * 0.95);
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    }

    rafId = window.requestAnimationFrame(renderFrame);
  };

  rafId = window.requestAnimationFrame(renderFrame);
}

function initImageFallbacks() {
  $$('img[data-fallback-src]').forEach((img) => {
    if (!(img instanceof HTMLImageElement)) return;
    const applyFallback = () => {
      const fallback = img.getAttribute('data-fallback-src');
      if (!fallback || img.dataset.fallbackApplied === '1') return;
      img.dataset.fallbackApplied = '1';
      img.src = fallback;
    };

    if (img.complete && img.naturalWidth === 0) {
      applyFallback();
      return;
    }

    img.addEventListener('error', applyFallback, { once: true });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  document.documentElement.classList.add('js-enabled');
  document.body.classList.add('js-enabled');

  loadSavedCookieConsent();

  let initialLang = 'es';
  try {
    const savedLang = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (savedLang && I18N[savedLang]) initialLang = savedLang;
  } catch {
    // Storage unavailable
  }

  initImageFallbacks();
  initNavigation();
  initScrollFocus();
  initSplashScreen();
  initFilters();
  initBackgroundMusic();
  initAudioAndVideo();
  initSpotifyCard();
  initModals();
  initContactForm();
  initCopyEmailButton();
  initScrollAndFloatingActions();
  initLegalPage();
  applyLanguage(initialLang);
  bindAllMediaReveals();
  observeRevealItems();
});
