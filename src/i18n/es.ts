// Textos en español (idioma principal). en.ts sigue esta misma forma.
const es = {
  lang: 'es',
  htmlLang: 'es',
  ogLocale: 'es_CO',
  ogLocaleAlt: 'en_US',
  home: '/',
  privacyPath: '/privacidad/',
  meta: {
    title: 'bloqui · Bloqueador de llamadas spam para Android',
    description:
      'bloqui cuelga las llamadas spam antes de que timbren y bloquea anuncios, rastreadores y fraude en tu Android. Gratis, sin cuenta y sin enviar tus datos.',
    ogAlt: 'bloqui, la mascota con audífonos, junto al texto «Tu celular, sin spam»',
  },
  skip: 'Saltar al contenido',
  nav: {
    services: 'Servicios',
    privacy: 'Privacidad',
    faq: 'Preguntas',
    download: 'Descargar',
    menu: 'Menú',
    switchLang: 'English',
    switchLangShort: 'EN',
  },
  release: {
    download: 'Descargar APK',
    soon: 'Próximamente',
    soonNote: 'La primera versión está en camino',
    meta: (v: string, mb: string) => `Versión ${v} · ${mb} MB`,
    all: 'Ver todas las versiones',
    requires: 'Android 10 o más nuevo',
  },
  hero: {
    title: 'Tu celular, sin spam.',
    lead: 'bloqui cuelga las llamadas spam antes de que timbren y le cierra la puerta a la web basura. Todo se decide en tu celular.',
    secondary: 'Ver servicios',
    meta: 'Gratis · Android 10+ · Sin cuenta',
    toast: { title: 'Llamada bloqueada', sub: 'No timbró · 12 ms' },
    phoneAlt: 'Pantalla de inicio de bloqui con el estado activo y las últimas llamadas bloqueadas',
  },
  statement: 'Todo se decide en tu celular. Sin cuentas, sin servidores y sin rastreo.',
  services: {
    eyebrow: 'Servicios',
    title: 'Una puerta cerrada para cada tipo de spam.',
    items: [
      {
        id: 'llamadas',
        name: 'Llamadas',
        title: 'Que el spam ni timbre.',
        body: 'Cuelga o silencia las llamadas spam antes de que suenen. Tus contactos siempre pasan.',
        points: ['Detecta llamadas VoIP disfrazadas', 'Reglas por patrón, ráfaga y horario', 'Historial con el motivo de cada bloqueo'],
      },
      {
        id: 'web',
        name: 'Web',
        title: 'Menos basura en todas tus apps.',
        body: 'Bloquea anuncios, rastreadores, fraude y malware con una VPN local que solo mira las consultas DNS.',
        points: ['Tu navegación no se desvía a ningún lado', 'Listas reconocidas, actualizadas cada día', 'Opcional, con su propia pausa'],
      },
      {
        id: 'pronto',
        name: 'Próximamente',
        title: 'Y lo que viene.',
        body: 'bloqui va a cuidar más rincones de tu celular. Nuevos servicios, muy pronto.',
        points: [],
      },
    ],
    callsAlt: 'Detalle de una llamada bloqueada en bloqui, con el motivo y la IP de origen',
    blocked: 'bloqueado',
    allowed: 'permitido',
    dns: [
      { d: 'ads.example.net', kind: 'anuncios', blocked: true, danger: false },
      { d: 'cdn.example.org', kind: '', blocked: false, danger: false },
      { d: 'metrics.example.io', kind: 'rastreador', blocked: true, danger: false },
      { d: 'login-verify.example.co', kind: 'fraude', blocked: true, danger: true },
    ],
  },
  privacy: {
    eyebrow: 'Privacidad',
    title: 'Tus datos se quedan contigo.',
    items: [
      { title: 'Sin servidores', body: 'Ningún dato tuyo sale del teléfono hacia bloqui.' },
      { title: 'Sin cuenta', body: 'Ni registro ni correo. Instalas y listo.' },
      { title: 'Sin rastreo', body: 'Ni analítica ni anuncios, tampoco en este sitio.' },
    ],
    link: 'Leer la política de privacidad',
  },
  faq: {
    eyebrow: 'Preguntas',
    title: 'Preguntas frecuentes',
    items: [
      { q: '¿Cuánto cuesta bloqui?', a: 'Nada. bloqui es gratis y no tiene anuncios.' },
      { q: '¿En qué celulares funciona?', a: 'En cualquier Android 10 o más nuevo. Está probado en Samsung con One UI. No hay versión para iPhone.' },
      { q: '¿Puede bloquear a alguien importante?', a: 'Tus contactos y tu lista blanca siempre pasan. Las reglas más arriesgadas silencian en vez de colgar, así que puedes contestar igual.' },
      { q: '¿Cómo se instala el APK?', a: 'Descárgalo en tu celular y ábrelo. La primera vez, Android te pide permitir que el navegador instale apps; luego eliges a bloqui como app de filtro de llamadas.' },
    ],
  },
  download: {
    title: 'Ponle portero a tu celular.',
  },
  footer: {
    tagline: 'Bloquea con cariño.',
    releases: 'Versiones',
    github: 'GitHub',
    made: 'Pensado para Colombia.',
    rights: 'bloqui',
  },
  privacyPage: {
    title: 'Política de privacidad',
    updated: 'Última actualización: 5 de diciembre de 2026',
    back: 'Volver al inicio',
    intro: 'bloqui está hecho para que tus datos se queden en tu celular. Esta página explica qué guarda la app, qué usa la red y qué pasa en este sitio web.',
    sections: [
      {
        h: 'Qué guarda la app',
        p: [
          'Cada llamada bloqueada o silenciada se guarda en tu celular con el número, el identificador que entregó el operador, la IP si la trae, la regla que actuó y la hora. Si activas el filtro web, también guarda los dominios bloqueados con la hora, la app y la lista; de los permitidos solo guarda conteos por día.',
          'Ese historial se borra solo a los 90 días (puedes cambiarlo) y no entra en las copias de seguridad en la nube. Puedes borrarlo cuando quieras desde Ajustes.',
        ],
      },
      {
        h: 'Qué sale de tu celular',
        p: [
          'Nada va a un servidor de bloqui: no existe ninguno. No hay cuentas, analítica ni anuncios.',
          'El filtro de llamadas no usa internet. El filtro web, solo si lo activas, usa la red para dos cosas: reenviar las consultas DNS permitidas al DNS que elijas (Quad9 por defecto, Cloudflare, AdGuard DNS o el de tu operador) y descargar sus listas de filtros desde las direcciones públicas de cada lista. Esos servicios reciben tu IP como cualquier conexión a internet y se rigen por sus propias políticas.',
          'Si activas el filtrado de contenido avanzado, el proxy local abre en nombre del navegador las mismas conexiones que el navegador pidió, sin guardar el contenido. Nunca descifra bancos, pagos, salud ni sitios del Estado.',
        ],
      },
      {
        h: 'Permisos',
        p: [
          'bloqui pide el rol de filtro de llamadas para decidir sobre cada llamada. El acceso a contactos es opcional y sirve para dejar pasar siempre a tus contactos; la agenda nunca sale del teléfono. Los permisos de VPN, notificaciones e internet solo se piden si activas el filtro web. No pide leer tu registro de llamadas ni el estado del teléfono.',
        ],
      },
      {
        h: 'Este sitio web',
        p: [
          'bloqui.github.io no usa cookies, analítica ni rastreadores, y las fuentes se sirven desde el mismo sitio. Está alojado en GitHub Pages, y GitHub puede registrar datos técnicos de las visitas, como la IP, según su propia declaración de privacidad. El APK se descarga desde GitHub Releases.',
        ],
      },
      {
        h: 'Contacto',
        p: ['Si tienes preguntas sobre esta política, escríbenos abriendo un issue en github.com/bloqui.'],
      },
    ],
  },
  notFound: {
    title: 'Esta página no existe.',
    body: 'bloqui buscó por todas partes y no la encontró.',
    back: 'Volver al inicio',
  },
};

export type Dict = typeof es;
export default es;
